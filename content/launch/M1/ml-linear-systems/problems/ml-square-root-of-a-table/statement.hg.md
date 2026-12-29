Symmetric table ko $S = L L^\top$ me todo aur $S w = b$ solve karo, ya wo row batao jahan aisa factor nahi banta.

`S` `n × n` hai aur $S_{ij} = S_{ji}$. `S` ka **root** `n × n` table `L` hai jisme diagonal ke upar zeros aur diagonal par **positive** numbers hon, aisi ki har $i, j$ ke liye

$$S_{ij} = \sum_{m=0}^{n-1} L_{im} \cdot L_{jm}$$

Root ek se zyada kabhi nahi, aur kabhi ek bhi nahi. Tab `S` ki sirf pehli `k + 1` rows aur columns dekho, `k = 0, 1, 2, ...` ke liye. Pehla `k` jiske is kone ka root nahi, wo **stuck row** hai.

**`root_and_mix(S, b)` likho.** `S` `n × n` float array hai aur `b` lambai `n` ka 1-D float array.

**Ek pair return karo:**

- `S` ka root ho to `(L, w)`, jahan `w` $S w = b$ wala 1-D array hai;
- na ho to `(None, k)`, jahan `k` stuck row hai, 0 se gini.

Rounding se asli 0 `1e-15` jaisa ban sakta hai. Isliye row tab bhi stuck hai jab uske diagonal number $L_{kk}$ ka **square** `S` ki sabse badi absolute value ke $10^{-9}$ guna tak aaye. Koi test is line ke paas nahi aata.

Poora NumPy allowed hai, `np.linalg` bhi, par koi ready call stuck row nahi batata. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
