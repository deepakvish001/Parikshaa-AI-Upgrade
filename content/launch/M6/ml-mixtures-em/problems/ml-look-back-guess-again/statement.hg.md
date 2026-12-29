Poore din ke record se, jisme kuch spots pata hain, poochhe gaye ghanton mein har chhupe spot ka chance aur spots ke beech expected moves nikaalo.

Chai ka thela `S` spots ke beech ghoomta hai, har ghante ek; har ghante ka sabse zyada bika snack (`M` mein se) likha gaya.

- `start[i]`: pehla ghanta spot `i` par hone ka chance;
- `trans[i][j]`: spot `i` ke baad spot `j` ka chance;
- `emit[i][o]`: spot `i` par snack `o` sabse zyada bikne ka chance.

Din mein `n` ghante hain. `sold[t]` ghante `t` ka snack, `seen[t]` wo spot jahan dost ne thela dekha, ya `-1`. `seen` se na milne wali spots list $z$ ka chance 0. Baaki har list ka weight

$$w(z) = \text{start}[z_0] \cdot \prod_{t=1}^{n-1} \text{trans}[z_{t-1}][z_t] \cdot \prod_{t=0}^{n-1} \text{emit}[z_t][\text{sold}_t]$$

aur **poora** record diya hone par uska chance $w(z)$ bhaag saare weights ka jod.

**`look_back(start, trans, emit, sold, seen, ask)` likho.** Shapes `(S,)`, `(S, S)`, `(S, M)`, `(n,)`, `(n,)`, `(q,)`. **Do arrays return karo:**

- `spot`, shape `(q, S)`: `spot[k][i]` ghante `ask[k]` mein thele ke spot `i` par hone ka chance;
- `moves`, shape `(S, S)`: `moves[i][j]` spot `i` ke turant baad spot `j` aane ki expected ginti: `t` par ghante `t` ke `i` aur `t + 1` ke `j` par hone ke chance ka jod.

Ghante 0 se gine jaate hain. Ek hi ghanta ho to `moves` saara 0. Inputs mat badalna.
