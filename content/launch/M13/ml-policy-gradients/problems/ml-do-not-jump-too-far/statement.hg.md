Ek fixed log par linear softmax policy ko PPO clipping se train karo, aur jo epoch bahut door le jaaye use undo karo.

**`careful_training(X, act, old_logp, adv, theta, lr, clip, epochs, size, limit)` likho.** Turn `i` ke features `X[i]` ($x_i$), move `act[i]` ($a_i$), store kiya log chance `old_logp[i]` aur advantage `adv[i]` ($A_i$) hain. `theta`: har feature ki ek row, har move ka ek column. $\pi(\cdot \mid x) = \text{softmax}(x^\top \theta)$, aur

$$r_i = \exp(\log \pi(a_i \mid x_i) - \text{old}_i)$$

Turns ke block $B$ par **ek step**, jahan $\text{clip}(r)$, $r$ ko $1 - c$ se $1 + c$ mein daalta hai aur $c$ = `clip`:

$$L = -\frac{1}{|B|} \sum_{i \in B} \min(r_i \cdot A_i,\ \text{clip}(r_i) \cdot A_i) \qquad \theta \leftarrow \theta - lr \cdot \nabla_\theta L$$

`min` ke dono hisse barabar hon to pehle ka slope lo.

**Ek epoch** turns ko order mein, `size` ke blocks mein chalta hai; aakhri block chhota ho sakta hai ($|B|$ uski asli lambai).

**Har epoch ke baad**, **saare** `n` turns par:

$$K = \frac{1}{n} \sum_{i} (r_i - 1 - \log r_i)$$

$K$, `limit` se **bada** ho to poora epoch undo karo aur ruko. Warna aage, zyada se zyada `epochs` epochs.

**Final `theta`, rakhe gaye epochs ki ginti, aur return kiye weights ka $K$ return karo.** Inputs ko mat badalna.
