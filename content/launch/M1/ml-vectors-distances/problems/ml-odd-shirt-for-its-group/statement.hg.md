Di hui inverse covariance matrix se wo shirt dhundo jo apne size ke centre se sabse door ho.

Darzi har shirt ke `d` naap leta hai. Di hui table $M$ (`d` × `d`, covariance matrix ka inverse) jaanti hai ki kaunse naap saath badhte hain. Naap $x$ wali shirt, jiske size ka centre $c$ hai, uski **oddness**:

$$\text{odd}(x) = \sqrt{\sum_{i} \sum_{j} (x_i - c_i) \cdot M_{ij} \cdot (x_j - c_j)}$$

$i$, $j$ naap par chalte hain. $M$ identity ho to ye aam doori hai.

**`odd_shirt(shirts, size, centres, m)` likho.** `shirts` ki shape `(n, d)` hai. `size` 1-D integer array hai: shirt `r` size `size[r]` ki hai, jiska centre `centres` (shape `(g, d)`) ki wahi row hai. `m` $M$ hai, shape `(d, d)`, saare sizes ke liye same.

**Sabse odd shirt ka row number (0 se) aur saari `n` oddness values ka 1-D array return karo.** Sabse badi se `0.000000001` ke andar wali barabar maani jaati hain: **sabse chhota** row number lo.

- Inputs ko mat badalna; warna program `the inputs were changed` print karta hai aur jawab galat hai.
- `n` 20000 ho sakta hai: `n` × `n` table ko 3 GB se zyada chahiye, aur judge 256 MB deta hai.

Aas paas ka program cases padhta hai aur results print karta hai.
