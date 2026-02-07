js/validacion.js
function validarEmail() {
  let email = document.getElementById("email").value;

  if (email === "") {
    alert("Debe escribir su correo electrónico.");
    return false;
  }
  return true;
}
