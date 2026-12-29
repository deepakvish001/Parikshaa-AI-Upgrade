Measure how well a recipe app's scores put opened rows above the others: over all rows, and per person weighted by rows.

**Write `order_quality(score, label, person)`.** Three 1-D arrays of length `n`: `label` 1 = opened, 0 = not; `person` holds whole numbers in any order, with gaps.

A pair (opened row, not-opened row) is worth 1 if the opened row's score is higher, 0.5 if equal, 0 otherwise. With $P$ opened and $N$ other rows:

$$A = \frac{\text{sum of the worth of all pairs}}{P \cdot N}$$

Then compute $A_u$ for each person $u$ from their rows alone and weight by their number of rows $n_u$:

$$G = \frac{\sum_u n_u A_u}{\sum_u n_u}$$

- A person whose rows are all 1 or all 0 has no pair: leave out of **both** sums.
- If all rows have one label, the first answer is `-1`.
- If no person has a pair, the second is `-1`.

**Return $A$, then $G$.** There can be 50,000 rows and thousands of persons. Do not change the inputs.
