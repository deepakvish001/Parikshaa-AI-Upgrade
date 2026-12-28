A sari shop app in Surat has a search box. For its results we know two shares from 0 to 1:

- the **precision** $P$: how much of what is shown is really wanted,
- the **recall** $R$: how much of what is wanted is shown.

The team joins them into one score with a number $\beta$ (say "beta"). With $\beta$ above 1 the recall matters more, and with $\beta$ below 1 the precision matters more:

$$F_\beta = \frac{(1 + \beta^2) \cdot P \cdot R}{\beta^2 \cdot P + R}$$

The recall is already fixed. The boss names a target $T$ for the score. **Which precision $P$ makes $F_\beta$ exactly equal to $T$?**

Take a pencil first. Write $T$ in place of $F_\beta$, then move things around until $P$ stands alone. The code is short after that.

**Write `precision_needed(recall, beta, target)`.** All three are 1-D float arrays of the same length, and each place is one question. Return a float array with the needed precision for each question. If no precision above 0 and up to 1 reaches the target, the answer is `-1`.

A precision of exactly 1 is allowed. Because computers round, treat a result up to `1 + 1e-9` as reachable and return 1 for it. Do not change the inputs.

The program around your function reads the cases and prints the results.
