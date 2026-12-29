For each row of a 2-D array of log chances, return the log of the sum of those chances.

A tiny chance such as $(1/4)^{2000}$ becomes 0 in a float, so programs keep its natural **log** instead (here about -2772.6): if $p = \exp(v)$, then $v = \log p$. A child can reach the same marks in several ways, and the total chance is the **sum** over the ways:

$$L_i = \log \sum_{j=1}^{d} \exp(v_{ij})$$

Here $v_{ij}$ is the log for child $i$ and way $j$.

**Write `log_total_chance(logs)`.** `logs` is a 2-D float array with `n` rows (children) and `d` columns (ways).

**Return a 1-D array with the `n` values $L_i$.**

- An entry may be `-inf`: that way is impossible, its chance is 0, and it adds nothing.
- If a whole row is `-inf`, the answer for that row is `-inf`.
- Entries go from -10000 to 10000. Positive ones can appear when a program has not divided by the total yet; the formula stays the same.
- Do not change the input.

The surrounding program reads the cases and prints the results.
