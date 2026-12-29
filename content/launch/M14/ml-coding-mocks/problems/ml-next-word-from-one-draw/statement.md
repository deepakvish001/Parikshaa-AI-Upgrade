Pick the next word from a model's scores with top-`k` and temperature, using a given random number `u`.

**Write `next_word(scores, temperature, k, u)`.** `scores` is a 1-D float array, one score per word.

1. Keep only the `k` words with the largest scores. Equal scores at the cut: keep the smaller word numbers.
2. With temperature $T$, turn kept scores $z_i$ into chances over kept words only:

$$p_i = \frac{\exp(z_i / T)}{\sum_j \exp(z_j / T)}$$

3. Go through kept words in **rising word number**, adding their chances. The answer is the first word at which the running sum is **greater than** `u`.

If `T` is `0`, skip all this: take the largest score (smallest number on a tie), with chance 1.

**Return the word number and its chance $p_i$.** Scores can be as large as 2000, so take care with $\exp$. Do not change the input.
