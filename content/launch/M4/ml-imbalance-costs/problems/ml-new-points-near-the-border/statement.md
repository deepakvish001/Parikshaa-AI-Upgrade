A cotton office in Akola measures plants: each plant is one row of `d` whole numbers. Few plants are sick (label 1), most are healthy (label 0). The office wants more sick rows, but only where sick and healthy plants meet.

The distance of two rows is $\sum_j (a_j - b_j)^2$. When two rows are equally far, the one with the **smaller index** counts as nearer. A row is **never its own neighbour**, but another row with the very same numbers may be.

**Step 1, seeds.** For each sick row take its `k` nearest rows among **all** other rows, and let $c$ be how many of them are healthy. The row is a **seed** when at least half of them, but not all, are healthy: $2c \ge k$ and $c < k$.

**Step 2, new rows.** Write the seeds in rising index and go round them: new row number $j$ (from 0) uses seed number $j \bmod (\text{number of seeds})$. Let $q = \min(k, \text{sick rows} - 1)$. Among the seed's `q` nearest **other sick rows**, nearest first and numbered from 0, take number $\text{pick}_j \bmod q$. With seed $x$, that partner $y$ and $g = \text{gap}_j$, the new row is

$$x + \frac{g}{100}\,(y - x)$$

A partner may be any sick row, seed or not.

**Write `border_points(rows, sick, k, pick, gap)`.** `rows` has shape `(n, d)`, `sick` holds 0 and 1, `pick` and `gap` have length `m`. Return the array of seed indices and the new rows, shape `(m, d)`. If there is no seed, return no new rows: shape `(0, d)`. Do not change the inputs. A case can have 10000 rows with 500 sick ones among them, so the function must be fast.

The program around your function reads the cases and prints the results.
