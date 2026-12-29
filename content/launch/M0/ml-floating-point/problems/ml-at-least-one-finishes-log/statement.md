Given the logs of $n$ independent chances, return the log of the chance that **at least one** happens.

Child $i$ finishes a run with chance $p_i$, independently of the others. The chance that at least one child finishes is

$$P = 1 - (1 - p_1) \cdot (1 - p_2) \cdots (1 - p_n)$$

Some chances are too tiny for a float, and some are so close to 1 that a float rounds them to 1. So only the natural logs $l_i = \log p_i$ are stored.

- `0` is the log of 1: this child surely finishes.
- `-inf` is the log of 0: this child surely fails.
- Every other log is between `-10000` and `-1e-300`. `-10000` is the log of a chance with more than 4000 zeros after the point; `-1e-300` belongs to a chance just below 1.

**Write `log_any_finishes(logs)`.** `logs` is a 1-D float array with the $n$ values $l_i$.

**Return $\log P$**, a number that is 0 or less, or `-inf` when nobody can finish.

- At least 9 leading digits must be right for **every** allowed input.
- An answer closer to 0 than `1e-290` counts as 0.
- Do not change the input.

The surrounding program reads the cases and prints the results.
