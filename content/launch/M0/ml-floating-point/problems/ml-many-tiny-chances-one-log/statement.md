A child guesses every answer of a very long quiz. The chance of one exact list of answers is tiny: for 2000 questions with 4 choices it is $(1/4)^{2000}$. A float cannot hold that; it becomes 0. So programs keep the **log** of a chance instead, here about -2772.6. (The log is the natural one, the opposite of $\exp$: if $p = \exp(v)$, then $v = \log p$.)

A child can reach the same marks in several different ways. The total chance is the **sum** of the chances of the ways, but we have only their logs, and we want only the log of the sum.

$$L_i = \log \sum_{j=1}^{d} \exp(v_{ij})$$

Here $v_{ij}$ is the log for child $i$ and way $j$, and $L_i$ is the answer for child $i$.

**Write `log_total_chance(logs)`.** `logs` is a 2-D float array with `n` rows (children) and `d` columns (ways). Return a 1-D array with the `n` values $L_i$.

- An entry may be `-inf`: that way is impossible, its chance is 0, and it adds nothing.
- If a whole row is `-inf`, the answer for that row is `-inf`.
- Entries go from -10000 to 10000. Positive ones can appear when a program has not divided by the total yet; the formula stays the same.

Do not change the input. The program around your function reads the cases and prints the results.
