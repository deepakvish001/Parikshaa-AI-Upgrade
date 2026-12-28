Ek plant nursery ne kuch pattiyan naapi hain aur unka chhota map chahiye: har patti ke liye kuch coordinates. Baad mein **nayi** pattiyan aati hain aur unhe **usi** map par rakhna hai, map hilna nahi chahiye.

Do pattiyan $x$ aur $z$ is tarah compare hoti hain:

$$k(x, z) = \exp(-\gamma \|x - z\|^2)$$

Ye number chhupe hue features $\phi$ ki space mein ek dot product $\phi(x) \cdot \phi(z)$ hai. $\mu$ ko $n$ **purani** pattiyon par $\phi$ ka mean maano. Map un directions ko leta hai jinme centred purani pattiyan $\phi(x_i) - \mu$ sabse zyada failti hain.

Direction $j$ ke liye $u_j$ uska length 1 wala vector hai. Patti $x$ ka coordinate hai

$$p_j(x) = (\phi(x) - \mu) \cdot u_j$$

aur spread $\lambda_j$ hai, yaani purani pattiyon par $p_j(x_i)^2$ ka **sum** (sum, mean nahi).

**`map_leaves(old, new, gamma, k)` likho.** `old` ki shape `(n, d)` hai aur `new` ki `(m, d)`. Do arrays return karo: `k` sabse bade spread, sabse bada pehle, aur nayi pattiyon ke coordinates, shape `(m, k)`. Har direction ko aise ghumao ki **pehli purani patti** ka coordinate positive ho. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
