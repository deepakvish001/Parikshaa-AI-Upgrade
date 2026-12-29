Training se lambe texts ke liye rotary positions kheencho: slow channel pairs ko aur slow karo aur fast wale waise rakho.

Position $p$ wale vector ke channels $2j$ aur $2j+1$ angle $p \cdot w_j$ se ghumte hain, jahan $w_j = \text{base}^{-2j/d}$:

$$(a, b) \rightarrow (a\cos\theta - b\sin\theta,\ a\sin\theta + b\cos\theta), \quad \theta = p \cdot w_j$$

Model `old_len` tokens wale texts par train hua tha aur ab `N` tokens wale texts padhta hai. Ek text ke liye $s = \max(1, N / \text{old\_len})$ uska **stretch** hai. Pair $j$ ne training text par $r_j = \text{old\_len} \cdot w_j / (2\pi)$ poore chakkar lagaye. Uska "keep" wala hissa hai

$$t_j = \frac{\log(r_j / \text{slow})}{\log(\text{fast} / \text{slow})}, \quad \text{cut to the range 0 to 1}$$

aur wo **factor** $f_j = s^{1 - t_j}$ se slow hota hai: nayi speed $w_j / f_j$. To $r_j \ge$ `fast` wala pair apni speed rakhta hai, $r_j \le$ `slow` wala poore $s$ se slow hota hai, aur baaki beech me.

**`stretch_ruler(q, k, q_pos, k_pos, lengths, old_len, base, slow, fast)` likho**, `B` texts ke batch ke liye, har ek ki **apni** length:

- `q` ki shape `(B, nq, d)`, `k` ki `(B, nk, d)` hai, dono float64 aur abhi ghumaye nahi.
- `q_pos` `(B, nq)` aur `k_pos` `(B, nk)` integer positions hain, `lengths` `(B,)` me har text ka `N`.

Query `i` ka key `j` par score dono ghumaye vectors ka dot product bhaag $\sqrt{d}$ hai. Do arrays return karo:

1. `factors`, shape `(B, d/2)`: har text ke $f_j$;
2. `change`, shape `(B, nq)`: har query ke liye saari `nk` keys par nayi speeds aur purani speeds wale score ka sabse bada **absolute** farak.

Batch me query aur key ke lakhon pairs ho sakte hain, isliye pairs par Python loop bahut slow hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur dono arrays print karta hai.
