const word = require("fs").readFileSync(0, "utf8").trim();

// Return every short form, keeping a letter before hiding it.
function shortForms(word) {
  const forms = [];
  const go = (i, form, run) => {
    const count = run ? String(run) : "";
    if (i === word.length) {
      forms.push(form + count);
      return;
    }
    go(i + 1, form + count + word[i], 0);
    go(i + 1, form, run + 1);
  };
  go(0, "", 0);
  return forms;
}

console.log(shortForms(word).join("\n"));
