Wo direction $w$ nikaalo jispar `K` groups ki parchhaiyan $w^\top x$ groups ke beech door aur group ke andar paas hon. Row `i` group `group[i]` ki hai, 0 se `K - 1` tak.

$n_k$ group $k$ ka size, $\mu_k$ uski mean row aur $\mu$ **saari** rows ka mean hai.

$$B = \sum_{k} n_k (\mu_k - \mu)(\mu_k - \mu)^\top$$

$$A = r \cdot I + \sum_{k} \sum_{i \in k} (x_i - \mu_k)(x_i - \mu_k)^\top$$

$i \in k$ matlab group $k$ ki rows, $I$ identity, aur $r > 0$ (`ridge`) $A$ ko invertible rakhta hai. Direction ki quality hai

$$J(w) = \frac{w^\top B w}{w^\top A w}$$

**`best_line(X, group, K, ridge)` likho.** Sabse bade $J(w)$ wala $w$ nikaalo. **Teen cheezein return karo:**

- `w`, length 1 par scale kiya hua, aisa sign ki sabse bade absolute value wali entry **positive** ho;
- `J(w)`;
- groups 0 se `K - 1` ke group means ki `K` parchhaiyan, $w^\top \mu_k$.

Sums ko kisi ginti se divide mat karo, aur inputs mat badalna. Jawab hamesha saaf hai: $v$ jawab ho to $w^\top A v = 0$ wali har direction sabse bade $J$ ka zyada se zyada 0.9 guna paati hai, aur ulte sign wali koi entry sabse badi absolute value ke 0.1 percent ke andar nahi aati.
