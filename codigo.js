let nombre;
let Apellidos;
let nick;
let hombre;
let mujer;
let nacimiento;
let dni;
let displayUno;
let displayDos;

const horasAcumuladas = [];
let horaFormateada = 0;
let contadorJugadas = 0;
const horaInicio = [];
let horaFin = 0;
const dados=['imagenes/uno.jpg','imagenes/dos.jpg','imagenes/tres.jpg','imagenes/cuatro.jpg','imagenes/cinco.jpg','imagenes/seis.jpg']
let saldo=0;



function enviarFormulario(event) {
  // Evita que el formulario se envíe de forma convencional
  nombre = formulario.nombre.value;
  Apellidos = formulario.apellidos.value;
  nick = formulario.nickname.value;
  hombre = formulario.hombre.checked;
  mujer = formulario.mujer.checked;
  nacimiento = formulario.fechaNacimiento.value;
  dni = formulario.dni.value;
  saldo = parseInt(document.getElementById("sald").value);


  
 
   event.preventDefault();
  // Oculta el formulario y muestra la pantalla de éxito
  document.getElementById("form").style.display = "none";
  document.getElementById("btn").style.display = "none";
  document.getElementById("exito").style.display = "block";
  document.getElementById("nom").style.display = "block";
  document.getElementById("app").style.display = "block";
 
  document.getElementById("nom").innerHTML = `Nombre : ${nombre}${Apellidos}`;
  document.getElementById("nic").innerHTML = `Nickname : ${nick}`;
  //  document.getElementById("fec").innerHTML = `Hora : ${horaFormateada}`;
  document.getElementById("sal").innerHTML = `Saldo original : ${saldo}`;

  hombre ==true && !mujer=== true ? document.getElementById("sexo").innerHTML = `Sexo: Hombre`:document.getElementById("sexo").innerHTML = `Sexo: Mujer`;
  document.getElementById("dni").innerHTML = `Dni: ${dni} `
  
  fechaNacimiento(nacimiento);
}

function fechaNacimiento(nacimiento) {

 
 
  let fechaNacimiento = new Date(nacimiento);

  // Obtener la fecha actual
  let fechaActual = new Date();

  // Calcular la diferencia en milisegundos entre la fecha actual y la fecha de nacimiento
  let diferenciaEnMS = fechaActual - fechaNacimiento;

  // Calcular la edad en años
  let edadEnAnios = Math.floor(diferenciaEnMS / (1000 * 60 * 60 * 24 * 365.25));

  // Mostrar el resultado

  if (edadEnAnios < 18) {
    alert("Eres menor de 18 años, no puedes seguir jugando");
  } else {
    let resultadoElemento = document.getElementById("edad");
    resultadoElemento.textContent = "Tu edad: " + edadEnAnios + " años.";

    // let otrOresultadoElemento = document.getElementById("fec");
    // otrOresultadoElemento.textContent = "Hora: " + horaFormateada ;

  }
}

function validarFormulario() {
  // Obtener referencia al formulario
  const formulario = document.getElementById("formulario");

  // Validar el formulario
  if (formulario.checkValidity()) {
    // Si es válido, enviar formulario
    enviarFormulario(new Event("onclick"));
  } else {
    // Si no es válido, mostrar mensaje de error o tomar otras acciones
    alert("Por favor, complete todos los campos correctamente.");
  }
}
    // Cambiar   Fondo...........

let esModoNoche = false;

function cambiarFondo() {
  // Obtener referencia al cuerpo de la página
  const cuerpo = document.body;

  // Definir colores para día y noche
  const colorDiaFondo = "#ffffff"; // blanco
  const colorNocheFondo = "#333333"; // gris oscuro
  const colorDiaTexto = "#000000"; // negro
  const colorNocheTexto = "#ffffff"; // blanco

  // Cambiar el color de fondo y el color de texto del cuerpo
  if (esModoNoche) {
    cuerpo.style.backgroundColor = colorDiaFondo;
    cuerpo.style.color = colorDiaTexto;
  } else {
    cuerpo.style.backgroundColor = colorNocheFondo;
    cuerpo.style.color = colorNocheTexto;
  }

  // Cambiar el estado para el próximo clic
  esModoNoche = !esModoNoche;
}

function lanzarDados() {

  let apuesta=0;
 
  contadorJugadas++;

  document.getElementById("contador").innerHTML = `Jugada numero: ${contadorJugadas}`;

 if (contadorJugadas % 3 === 0)  { alert(`Llevas ${contadorJugadas} Jugadas, Recuerda que si no hay diversión no hay juego`)};

  // volverAjugar();
  const fechaActual = new Date();
  const horaActual = fechaActual.getHours();
  const minutosActuales = fechaActual.getMinutes();
  const segundosActuales = fechaActual.getSeconds();

  // Formatear la hora para mostrarla
  horaFormateada = `${horaActual}:${minutosActuales}:${segundosActuales}`;
  // horaInicio=`${horaActual}:${minutosActuales}:${segundosActuales}`

  horasAcumuladas.push(horaFormateada);
  
  
  
  mostrarHorasEnLista()
  
  

  // Obtener la apuesta del usuario
  apuesta = parseInt(document.getElementById("apuesta").value);

  // Verificar si la apuesta es válida
  if (isNaN(apuesta) || apuesta <= 0 ) {
    alert("Por favor, ingresa una apuesta válida.");
    return;
  }
  
   // Generar dos números aleatorios entre 1 y 6 para simular el lanzamiento de dados
  let dado1 = Math.floor(Math.random() * 6) + 1;
  let dado2 = Math.floor(Math.random() * 6) + 1;
   // Calcular la suma de los resultados
  let sumaDados = dado1 + dado2;

  document.querySelector("#displayDadoUno").src = dados[dado1-1];
  document.querySelector("#displayDadoDos").src = dados[dado2-1];

   // Verificar el resultado
    let resultadoElemento = document.getElementById("resultado");
    if (sumaDados === 7 || sumaDados === 11) {
    resultadoElemento.textContent = "¡Ganaste! Recibes 2:1 de lo apostado.";
    saldo += apuesta*2;
     } else {
    resultadoElemento.textContent ="Perdiste. Se resta la apuesta de tu saldo.";
    saldo = saldo-apuesta;
     }
   
  if (saldo < 0) { alert("Tu saldo es negativo, NO PUEDES SEGUIR JUGANDO");abandonarJuego() };
  
  document.getElementById("saldo").innerHTML = `Nuevo saldo:${saldo}`;

   // Borrar el contenido del elemento de entrada
  let inputElement = document.getElementById("apuesta");
   inputElement.value = "";

   // Actualizar el saldo en el documento
 // document.getElementById("saldo").textContent ="Saldo actual :" + saldo + " euros";

 
}

function mostrarHorasEnLista() {
  const listaHoras = document.getElementById('listaHoras');
  listaHoras.innerHTML = ''; // Limpiar la lista antes de actualizar

  // Iterar sobre el array de horas y agregar elementos a la lista
  horasAcumuladas.forEach(element => {

    const nuevoElemento = document.createElement('li');
    nuevoElemento.textContent =`Hora:${ element}`;
    listaHoras.appendChild(nuevoElemento);
    
  });
  // for (const hora of horasAcumuladas) {
  //   const nuevoElemento = document.createElement('li');
  //   nuevoElemento.textContent = hora;
  //   listaHoras.appendChild(nuevoElemento);
  // }

 
}

function abandonarJuego() {

  const fechaActual = new Date();
  const horaActual = fechaActual.getHours();
  const minutosActuales = fechaActual.getMinutes();
  const segundosActuales = fechaActual.getSeconds();
 horaFin = `${horaActual}:${minutosActuales}:${segundosActuales}`;

  document.getElementById("finAlerta").style.display = "block";

  // Realiza cualquier lógica necesaria al abandonar el juego, por ejemplo, reiniciar variables, guardar datos, etc.
  const estadistica = ["Nombre:",nombre,"Apellido:", Apellidos,"Nickname:", nick,"Fecha nacimiento",nacimiento,"DNI:", dni,"num Jugadas",contadorJugadas];
  const estad = document.getElementById("listaEstadisticas");
    estad.style.display="block";
  estadistica.forEach(element => {

    const Elemento = document.createElement('li');
    Elemento.textContent =element;
    estad.appendChild(Elemento);
   
    
  });
  // Muestra un mensaje de despedida
  // alert("Has abandonado el juego. ¡Esperamos verte de nuevo!");

  // Puedes redirigir al jugador a la página principal u otra página
  // En este ejemplo, redirigimos al jugador a la página de inicio (puedes ajustar la URL según tu estructura de carpetas y archivos)
 
}

function index(){  window.location.href = "index.html";}


function volverAjugar()
{
// Comprobar el ratio de uso y mostrar mensaje de alerta si es necesario
contadorJugadas % 3 === 0 ?  alert("Recuerda que si no hay diversión no hay juego"): lanzarDados();


}