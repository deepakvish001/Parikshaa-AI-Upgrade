Ek football club apne results ek string me likhta hai: jeet ke liye `W`, haar ke liye `L`, draw ke liye `D`.

Daur matlab lagataar matches ka hissa. Daur **balanced** hai agar uski jeet aur haar `p : q` ke anupaat me hain, yaani `wins × q = losses × p`. Draws gine nahi jaate. Isliye sirf draws wala daur bhi balanced hai.

**Sabse lambe balanced daur ki length batao**, uske saare matches gin kar, draws bhi.

Function `longestSpell(n, p, q, result)` likho (Python aur C me: `longest_spell`) jo ye length lautaye, ya koi daur balanced na ho to `0`.
