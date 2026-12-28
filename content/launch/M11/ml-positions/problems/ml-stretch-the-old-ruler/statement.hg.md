Ek model position batane ke liye **channels ke pairs ko ghumata** hai: position $p$ wale vector ke channels $2j$ aur $2j+1$ angle $p \cdot w_j$ se ghumte hain, jahan $w_j = \text{base}^{-2j/d}$:

$$(a, b) \rightarrow (a\cos\theta - b\sin\theta,\ a\sin\theta + b\cos\theta), \quad \theta = p \cdot w_j$$

Iski training `old_len` tokens ke texts par hui thi. Ab ise `N` tokens ke texts padhne hain. Dheeme pairs aise angles tak pahunch jaate jo training mein kabhi nahi dikhe, isliye unhe aur dheema kiya jaata hai. Tez pairs, jo padosi tokens ko alag pehchaante hain, waise hi rehte hain.

Ek text ke liye $s = \max(1, N / \text{old\_len})$ uska **stretch** hai. Pair $j$ ne training ke ek text mein $r_j = \text{old\_len} \cdot w_j / (2\pi)$ poore chakkar lagaye. Uska "waise hi rakho" wala hissa hai

$$t_j = \frac{\log(r_j / \text{slow})}{\log(\text{fast} / \text{slow})}, \quad \text{cut to the range 0 to 1}$$

yaani is range se bahar jaaye to kinare par hi ruk jaata hai. Pair **factor** $f_j = s^{1 - t_j}$ se dheema hota hai: nayi speed $w_j / f_j$ hai. Isliye $r_j \ge$ `fast` wala pair apni speed rakhta hai, $r_j \le$ `slow` wala poore $s$ se dheema hota hai, aur baaki beech mein rehte hain.

**`stretch_ruler(q, k, q_pos, k_pos, lengths, old_len, base, slow, fast)` likho**, `B` texts ke batch ke liye, jahan har text ki **apni** lambai hai:

- `q` ki shape `(B, nq, d)` aur `k` ki `(B, nk, d)` hai, dono float64 aur abhi ghume nahi hain.
- `q_pos` `(B, nq)` aur `k_pos` `(B, nk)` integer positions hain, `lengths` `(B,)` mein har text ka `N` hai.

Query `i` ka key `j` ke saath score dono ghume hue vectors ka dot product hai, $\sqrt{d}$ se divide karke. Do arrays return karo:

1. `factors`, shape `(B, d/2)`: har text ke $f_j$;
2. `change`, shape `(B, nq)`: har query ke liye saari `nk` keys mein nayi speeds wale score aur purani speeds wale score ka sabse bada **absolute** farq.

Ek batch mein query aur key ke laakhon pairs ho sakte hain, isliye pairs par Python loop bahut slow hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur dono arrays print karta hai.
