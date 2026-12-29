Barabar cost par antithetic sampling aur plain Monte Carlo ka mean aur standard error compare karo.

`game` 0 se 1 tak ke `d` uniform numbers ko score banata hai. Dono tareeke $2m$ rounds lete hain:

- **Mirror:** round $i$ ke numbers $u_i$ aur uska mirror $1 - u_i$, ek value
$$y_i = \frac{\text{game}(u_i) + \text{game}(1 - u_i)}{2}$$
- **Plain:** $2m$ naye rounds, har score jaisa hai.

Andaaza mean hai; standard error $s / \sqrt{N}$, jahan $N$ **independent** values ki ginti:

$$s = \sqrt{\frac{1}{N - 1} \sum_{i=1}^{N} (y_i - \bar{y})^2}$$

Mirror pair **ek** value gina jaata hai: mirror ke liye $N = m$, plain ke liye $N = 2m$.

**`mirror_and_plain(game, u, v)` likho.** `game` `(rounds, d)` leta hai aur 1-D array lautata hai. `u` `(m, d)` mirror ke liye, `v` `(2m, d)` plain ke liye.

**Chaar numbers return karo: mirror guess, uska standard error, plain guess, uska standard error.** Inputs ko mat badalna.

Aas paas ka program cases padhta hai, `game` banata hai aur results print karta hai.
