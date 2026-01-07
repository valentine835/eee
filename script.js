// Esperar a que cargue el documento
document.addEventListener('DOMContentLoaded', () => {
    const buscador = document.getElementById('buscador');
    const materias = document.querySelectorAll('.materia');

    // Función de búsqueda
    buscador.addEventListener('keyup', (e) => {
        const texto = e.target.value.toLowerCase();

        materias.forEach(materia => {
            const contenido = materia.innerText.toLowerCase();
            
            if (contenido.includes(texto)) {
                materia.style.display = "block";
            } else {
                materia.style.display = "none";
            }
        });
    });

    console.log("Sistema de búsqueda listo. ¡Éxito en tu proyecto, Valentine!");
});