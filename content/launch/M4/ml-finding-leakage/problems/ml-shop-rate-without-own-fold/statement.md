Replace each delivery's shop with that shop's return rate, worked out only from the rows of the **other** folds, so a row never counts itself. `back` is 1 when the goods came back, else 0.

Take row $i$ of shop $s$ in fold $f$, and look only at the rows that are **not** in fold $f$:

- $C$ is how many of them belong to shop $s$, and $S$ is how many of those came back;
- $\mu$ is the share that came back among **all** of them, whatever the shop.

With a given whole number `m`, which pulls small shops towards $\mu$, the rate is

$$r_i = \frac{S + m \cdot \mu}{C + m}$$

If shop $s$ has no row outside fold $f$, then $r_i = \mu$, also when `m` is 0.

**Write `fold_rates(shop, back, fold, m)`.** The first three are 1-D integer arrays of equal length. **Return a 1-D float array** with the rate of every row, in the order of the rows.

At least two different folds occur, but some fold numbers may have no row. There may be 50000 rows, so going over all of them again for each row takes too long. Do not change the inputs.
