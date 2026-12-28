Ek chai ka thela `S` jagahon ke beech ghoomta hai, har ghante ek jagah. Kisi ne nahi likha ki wo kahan khada tha, par maalik ne har ghante ka sabse zyada bikne wala snack likha, `M` tarah mein se ek. Kuch ghanton mein ek dost ne thela dekha bhi, isliye wahan jagah pakki pata hai.

Model diya hua hai:

- `start[i]`: pehla ghanta jagah `i` par hone ka chance;
- `trans[i][j]`: jagah `i` ke baad jagah `j` aane ka chance;
- `emit[i][o]`: jagah `i` par snack `o` sabse zyada bikne ka chance.

Din mein `n` ghante hain. `sold[t]` ghante `t` ka snack hai, aur `seen[t]` wo jagah hai jahan dost ne thela dekha, ya `-1` agar kisi ne nahi dekha. Jagahon ki jo list $z$ `seen` se mel nahi khaati, uska chance 0 hai. Baaki har list ka weight hai

$$w(z) = \text{start}[z_0] \cdot \prod_{t=1}^{n-1} \text{trans}[z_{t-1}][z_t] \cdot \prod_{t=0}^{n-1} \text{emit}[z_t][\text{sold}_t]$$

aur **poore** record ko dekhkar uska chance $w(z)$ ko sab weights ke sum se divide karke milta hai. Yaani shaam ko jo likha gaya wo subah ke andaaze ko bhi badalta hai.

**`look_back(start, trans, emit, sold, seen, ask)` likho.** Shapes hain `(S,)`, `(S, S)`, `(S, M)`, `(n,)`, `(n,)` aur `(q,)`. Do arrays return karo:

- `spot`, shape `(q, S)`: `spot[k][i]` wo chance hai ki ghante `ask[k]` mein thela jagah `i` par tha, poora record dekhkar;
- `moves`, shape `(S, S)`: `moves[i][j]` expected ginti hai ki kitni baar jagah `i` ke turant baad jagah `j` aayi, poora record dekhkar. Yaani `t` par sum, is chance ka ki ghanta `t` jagah `i` par tha aur ghanta `t + 1` jagah `j` par.

Ghante 0 se gine jaate hain. Ek hi ghanta ho to `moves` poora 0 hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
