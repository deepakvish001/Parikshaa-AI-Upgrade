Member-by-film watch table $V$ ko do non-negative tables mein todo: $W$ `(m, k)` (members ki pasand) aur $H$ `(k, n)` (films ki), taaki $W H$ $V$ ke paas ho.

Diye tables se `steps` rounds dohraao, do hisse **isi kram mein**:

$$H \leftarrow H \odot \frac{W^\top V}{W^\top W H + \text{eps}}$$

$$W \leftarrow W \odot \frac{V H^\top}{W H H^\top + \text{eps}}$$

Doosra usi round ke **naye** $H$ ko use karta hai. $\odot$ aur fraction entry-by-entry chalte hain, $W^\top$ transpose hai, aur `eps` neeche wali har entry mein judta hai.

**`split_tastes(V, W0, H0, steps, eps)` likho.** `V` `(m, n)` shape ka integer array; `W0`, `H0` float arrays. Aakhri round ke baad **`W`, `H` aur error return karo**,

$$\text{error} = \sqrt{\sum_{i,j} (V_{ij} - (WH)_{ij})^2}$$

`steps = 0` par shuru wale tables aur unki error do. Inputs mat badalna: program ye check karta hai.
