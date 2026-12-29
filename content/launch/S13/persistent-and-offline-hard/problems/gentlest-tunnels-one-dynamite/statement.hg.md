**`q` sawaalon `(c, k)` ka jawab do: cave `c` ki best route list me `k`-th number kya hai?** `n` caves aur `m` one-way tunnels hain. Tunnel `i` `u[i]` se `v[i]` jaati hai, `u[i] < v[i]`, hardness `w[i]`. Same caves ke beech kai tunnels ho sakti hain.

Route cave `1` se shuru hota hai. Uski **zyada se zyada ek** tunnel udaayi ja sakti hai, aur wo nahi ginti. Route ki **list** gini tunnels ki hardness hai, sabse hard pehle. Do lists ki pehli alag position dekho:

- dono me number ho to chhota number behtar;
- ek list khatam ho chuki ho to chhoti list behtar.

Har cave saare routes aur dynamite use me se best list leta hai. Usme `k` se kam numbers hon to `0`. `c` tak pahunch na ho to `-1`. Cave `1` ki list khaali.

`kthHardest(n, tunnels, questions)` likho (Python aur C me: `kth_hardest`) jo order me jawab lautaye.
