Rent is the base times `n` multipliers. Split the gap between a flat's rent and the usual rent fairly among the `n` reasons (Shapley values).

**Write `share_the_gap(base, usual, flats)`.** `usual` is a 1-D array of `n` numbers, `flats` a 2-D array `(f, n)`, one flat per row.

$$\text{rent}(x) = \text{base} \cdot x_1 \cdot x_2 \cdots x_n$$

The gap is $\text{rent}(x) - \text{rent}(\text{usual})$. To share it, order the `n` reasons: start from the usual flat, change multiplier $j$ from `usual[j]` to $x_j$ one at a time, and note the change in rent at that moment. The **share** of reason $j$ is its average change over all $n!$ orders, each counted once.

**Return an array `(f, n)` of shares.** They can be negative, and each row adds up to that flat's gap.

The answer must be exact up to rounding, and `n` can be 60. A multiplier may be `0`, in `usual` too. Do not change the inputs.
