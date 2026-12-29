Compute macro, micro and weighted F1 for a `k`-class prediction.

For class $c$ (0 to `k - 1`): $T_c$ true leaves, $G_c$ guessed, $H_c$ hits.

$$F_c = \frac{2 H_c}{T_c + G_c}$$

- **Macro:** mean of $F_c$ over classes with $T_c + G_c > 0$ (those with $T_c + G_c = 0$ are left out; one seen on only one side counts, with $F_c = 0$).
- **Micro:** add hits, true and guessed counts over all classes, then apply the same formula.
- **Weighted:** mean of $F_c$ weighted by $T_c$.

**Write `three_f1_averages(truth, guess, k)`.** `truth`, `guess` are 1-D integer arrays of the same length.

**Return macro, micro and weighted, in this order.** `n` and `k` can be large, so avoid a Python loop over leaves. The surrounding program reads the cases and prints the results.
