A bank grows trees on a very long loan file. To save time every feature is kept as a **bin** number from `0` to `B - 1`. For a node of the tree the bank keeps a table: `table[f, b]` holds three sums over the node's loans whose feature `f` is in bin `b`:

- the sum of the slopes $g$,
- the sum of the bends $h$,
- the number of loans.

One node has just been cut into two children. Its table is still in memory. Reading loans is slow, so only the loans of the **smaller child** have been read: `bins` of shape `(m, d)`, one row for each loan and one column for each feature, and its slopes `g` and bends `h`, both of length `m`. All other loans of the node are in the **larger child**, and nobody will read them.

Find the best next cut of each child. A cut `(f, b)` sends a loan left when its feature `f` has a bin `<= b`, for `b` from `0` to `B - 2`. With $G$ and $H$ the sums of slopes and bends in the child, L and R for the two sides, and $\lambda$ the number `lam`, its gain is

$$\text{gain} = \frac{G_L^2}{H_L + \lambda} + \frac{G_R^2}{H_R + \lambda} - \frac{G^2}{H + \lambda}$$

**Write `two_best_cuts(table, bins, g, h, lam, low)`.** `table` has shape `(d, B, 3)`. Return two tuples `(gain, f, b)`, first for the smaller child, then for the larger one.

- A cut is allowed only if both sides get at least `low` loans.
- Gains closer than `1e-9` to the largest count as equal: take the smallest `f`, then the smallest `b`.
- If no allowed cut has a gain above `1e-9`, return `(0, -1, -1)` for that child.

Do not change the inputs. The program around your function reads the cases and prints the results.
