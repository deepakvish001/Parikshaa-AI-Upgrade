Purani pattiyon ki measurements se kernel PCA se `k` coordinates ka map banao, aur **nayi** pattiyon ko **usi** map par rakho, map hilaye bina.

Do pattiyan $x$ aur $z$ aise compare hoti hain:

$$k(x, z) = \exp(-\gamma \|x - z\|^2)$$

Ye chhupe features $\phi$ ka dot product $\phi(x) \cdot \phi(z)$ hai. $\mu$ $n$ **purani** pattiyon par $\phi$ ka mean hai. Map un directions ko leta hai jinme centred purani pattiyan $\phi(x_i) - \mu$ sabse zyada phailti hain.

Direction $j$ ka length 1 wala vector $u_j$ hai. Patti $x$ ka coordinate hai

$$p_j(x) = (\phi(x) - \mu) \cdot u_j$$

aur spread $\lambda_j$ hai, purani pattiyon par $p_j(x_i)^2$ ka **jod** (jod, mean nahi).

**`map_leaves(old, new, gamma, k)` likho.** `old` ka shape `(n, d)` aur `new` ka `(m, d)` hai. **Do arrays return karo:** `k` sabse bade spreads, bada pehle, aur nayi pattiyon ke coordinates, shape `(m, k)`. Har direction ko aise ghumao ki **pehli purani patti** ka coordinate positive ho. Inputs mat badalna.
