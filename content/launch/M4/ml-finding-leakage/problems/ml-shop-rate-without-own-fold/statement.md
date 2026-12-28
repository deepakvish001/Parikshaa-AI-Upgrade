A kirana chain in Siliguri delivers to homes. For every old delivery it knows the shop and whether the goods came **back** (1) or not (0). A model should see how risky a shop is, so the shop's number is replaced by the shop's rate of returns.

But if a delivery is inside its own rate, the rate whispers the answer to the model. So the deliveries are dealt into folds, and a row's rate is worked out only from the rows of the **other** folds.

Take row $i$ of shop $s$ in fold $f$, and look only at the rows that are **not** in fold $f$:

- $C$ is how many of them belong to shop $s$, and $S$ is how many of those came back;
- $\mu$ is the share that came back among **all** of them, whatever the shop.

With a given whole number `m`, which pulls small shops towards $\mu$, the rate is

$$r_i = \frac{S + m \cdot \mu}{C + m}$$

If shop $s$ has no row outside fold $f$, then $r_i = \mu$, also when `m` is 0.

**Write `fold_rates(shop, back, fold, m)`.** The first three are 1-D integer arrays of equal length. Return a 1-D float array with the rate of every row, in the order of the rows. At least two different folds occur, but some fold numbers may have no row. There may be 50000 rows, so going over all of them again for each row takes too long. Do not change the inputs.

The program around your function reads the cases and prints the results.
