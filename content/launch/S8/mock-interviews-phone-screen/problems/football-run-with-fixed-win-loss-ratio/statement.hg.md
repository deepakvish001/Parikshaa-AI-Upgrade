**Results ki string me sabse lambe balanced daur ki length batao.** `W` jeet, `L` haar aur `D` draw hai.

Daur matlab lagataar matches ka hissa. Daur **balanced** hai agar uski jeet aur haar `p : q` ke anupaat me hain, yaani `wins × q = losses × p`. Anupaat me draws gine nahi jaate, isliye sirf draws wala daur bhi balanced hai.

Length me daur ke saare matches gine jaate hain, draws bhi.

Function `longestSpell(n, p, q, result)` likho (Python aur C me: `longest_spell`) jo ye length lautaye, ya koi daur balanced na ho to `0`.
