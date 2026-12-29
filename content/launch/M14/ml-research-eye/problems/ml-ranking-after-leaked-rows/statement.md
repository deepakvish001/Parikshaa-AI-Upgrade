Some test questions leaked into models' training data, differently for each model. Check which places in the ranking still hold.

**Write three functions**, the last using the first two:

- `clean_scores(right, leaked)`: four arrays of `m`: reported, clean, low, high.
- `leads(right, leaked)`: two `(m, m)` arrays: low and high end of the lead of model `i` over `j` (diagonal unused).
- `recheck_table(right, leaked)`: the published order (indices from 0, highest first), and three arrays in that order: leads that hold, reversed, open.

`right`, `leaked` `(m, n)` of 0 and 1. A question not leaked for a model is **clean**; each model has at least one.

**One model:** **reported** = right share of all $n$; **clean** $p$ = right share of its $k$ clean ones; interval with $z = 1.96$:

$$\frac{p + \frac{z^2}{2k}}{1 + \frac{z^2}{k}} \pm \frac{z}{1 + \frac{z^2}{k}} \cdot \sqrt{\frac{p \cdot (1 - p)}{k} + \frac{z^2}{4k^2}}$$

**Two models:** use only the $k$ questions **clean for both**; $b$ = only A right, $c$ = only B right. Add half a question to each of the four outcomes; with $N = k + 2$:

$$d = (b - c) / N, \qquad d \pm z \cdot \frac{\sqrt{b + c + 1 - \frac{(b - c)^2}{N}}}{N}$$

Works for $k = 0$; ends beyond -1 or 1 stay. Whole interval above 0: **holds**; all below: **reversed**; else **open**. No tested end is within `0.000001` of 0.

**Order:** by reported score, highest first, ties: smaller index higher. For each model count, over models **below** it, leads that hold, reversed, open. Do not change the inputs.
