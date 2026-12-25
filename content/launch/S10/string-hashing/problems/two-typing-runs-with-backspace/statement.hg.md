Ek newspaper typist ke computer ne `n` keys ka log save kiya hai. Har key ek lowercase letter ya `-` hai, yaani backspace. Letter text ke ant me judta hai. Backspace aakhri letter hatata hai, aur khaali text par kuch nahi karta.

Ek **run** `(l, r)` ka matlab hai: khaali text se shuru karo aur log ki sirf position `l` se position `r` tak ki keys dabao, dono shaamil. Positions 1 se shuru hoti hain.

Har query do runs deti hai. **Har query ke liye dono final texts ki sabse lambi common shuruaat ki length batao.**

Function `commonStarts(keys, queries)` likho (Python aur C me: `common_starts`) jo har query ki ek length lautaye.
