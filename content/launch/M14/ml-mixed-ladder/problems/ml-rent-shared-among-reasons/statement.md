A rent app works with multipliers. Every flat has `n` of them (lift, floor, distance to the metro, age and so on), and its rent is the base rate times all of them:

$$\text{rent}(x) = \text{base} \cdot x_1 \cdot x_2 \cdots x_n$$

The usual flat of the town has the multipliers `usual`. When a flat costs more or less than the usual one, the tenant asks why, and the app must share the gap $\text{rent}(x) - \text{rent}(\text{usual})$ among the `n` reasons.

The fair way: write the `n` reasons on slips and draw them one by one. Start from the usual flat; when slip $j$ is drawn, change multiplier $j$ from `usual[j]` to $x_j$ and note by how much the rent changes at that moment. The **share** of reason $j$ is the average of this change over all $n!$ orders of the slips, each order counted once.

**Write `share_the_gap(base, usual, flats)`.** `usual` is a 1-D array of `n` numbers and `flats` a 2-D array with shape `(f, n)`, one flat a row. Return an array of shape `(f, n)` with the share of every reason for every flat. The shares can be negative, and in every row they add up to that flat's gap.

The answer must be exact up to rounding, although `n` can be 60. A multiplier may be `0`, in `usual` too. Do not change the inputs. The program around your function reads the cases and prints the results.
