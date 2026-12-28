Often it does not matter where a word stands, only how far it is from the word that is looking. So each attention head learns a small number, a **bias**, for each range of distances, and adds it to its scores. A range is called a **box**. Near distances get a box each; far ones share wide boxes.

A looking word (a query) has seat `q`, the word it looks at (a key) has seat `k`. The distance is `r = |k - q|`. Each side has `c` boxes, numbered by these whole-number rules:

- if `r < e`, the box is `r` itself;
- the box `e + j`, for `j = 0, 1, 2, ...`, holds the distances from `e * g^j` up to `e * g^(j+1) - 1`;
- the last box, `c - 1`, also takes every distance that is farther still.

A key at the same seat or **behind** (`k ≤ q`) uses this box number `b`. A key **ahead** (`k > q`) uses `c + b`. So the boxes run from 0 to `2c - 1`.

With `R` for the table of boxes, head `h` adds its bias to its score and then takes a softmax over the keys (exponentials divided by their sum):

$$W_{h,i,j} = \frac{\exp(S_{h,i,j} + B_{h,\,R_{i,j}})}{\sum_{u=1}^{m} \exp(S_{h,i,u} + B_{h,\,R_{i,u}})}$$

**Write `boxed_weights(S, qpos, kpos, B, e, g)`.** `S` has shape `(H, n, m)` for `H` heads, `n` queries and `m` keys. `qpos`, shape `(n,)`, and `kpos`, shape `(m,)`, are int64 seats in any order. `B` has shape `(H, 2c)`. `S` and `B` are float64; `e` and `g` are whole numbers. Return the int64 table `R`, shape `(n, m)`, and the weights `W`, shape `(H, n, m)`. A distance that sits exactly on the edge of a box must land in the right box. Scores can be as large as 1000.

The program around your function reads the cases and prints the results.
