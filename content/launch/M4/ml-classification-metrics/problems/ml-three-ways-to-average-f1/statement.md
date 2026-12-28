An app in Thanjavur looks at a photo of a paddy leaf and names one of `k` diseases, numbered 0 to `k - 1`. Some diseases fill the fields and some are rare. One number for the whole app can hide a rare disease or show it, and that depends on how you average.

For one disease $c$, let $T_c$ be the leaves that truly have it, $G_c$ the leaves the app **guessed** to have it, and $H_c$ the leaves counted in both (the hits). Its F1 score is

$$F_c = \frac{2 H_c}{T_c + G_c}$$

- **Macro**: the plain mean of $F_c$ over the diseases that count. A disease with $T_c + G_c = 0$ does not count: leave it out of the mean. A disease seen on only one side does count, with $F_c = 0$.
- **Micro**: add up the hits, the true counts and the guessed counts of all diseases first, then use the same formula once on the three sums.
- **Weighted**: the mean of $F_c$ where each disease weighs $T_c$, its number of true leaves.

**Write `three_f1_averages(truth, guess, k)`.** `truth` and `guess` are 1-D integer arrays of the same length. Return macro, micro and weighted, in this order.

The program around your function reads the cases and prints the results. Both `n` and `k` can be large, so avoid a Python loop over the leaves.
