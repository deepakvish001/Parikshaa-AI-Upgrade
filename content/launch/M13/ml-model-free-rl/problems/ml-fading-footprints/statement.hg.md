TD($\lambda$) aur accumulating eligibility traces (**footprints**) se state scores seekho, itna tez ki bahut bade inputs par bhi chale.

**`hunt_scores(S, moves, points, alpha, gamma, lam)` likho.** `moves` integer array `(n, 2)` hai, columns $s$ aur $z$; `points` length `n` ka float array. Saare scores $V$ aur footprints $e$ 0 se shuru.

Move `(s, r, z)` spot $s$ se spot $z$ par jaata hai, $r$ points ke saath. `z` = `-1` matlab hunt khatam; agla move nayi hunt shuru karta hai. Hunt ke andar agla move $z$ se shuru hota hai.

Har move ke liye, isi order mein:

1. $d = r + \gamma \, V[z] - V[s]$ abhi ke scores se; hunt khatam ho to $V[z]$ 0 hai.
2. $e[s] \leftarrow e[s] + 1$ (dobara aaye spot par ek se zyada print).
3. **Har** spot $x$: $V[x] \leftarrow V[x] + \alpha \, d \, e[x]$.
4. Fade: $e[x] \leftarrow \gamma \, \lambda \, e[x]$. Hunt khatam ho to saare $e[x] = 0$.

Yaani $\lambda = 0$ par sirf abhi chhoda spot seekhta hai; $\lambda = 1$ par khabar poori hunt mein peeche tak jaati hai. Beech mein ye 1, 2, 3, ... moves aage dekhne ka mix hai.

**Aakhri move ke baad ke `S` scores return karo.**

Ek hunt mein 100000 moves aur park mein 100000 spots ho sakte hain. Har move mein har spot ke liye step 3 karna NumPy se bhi bahut slow hai.
