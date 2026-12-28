A scooter repair shop builds a chart of questions from its old bills. Every pile of bills could be split again and again, until each pile holds one bill, and then the chart is useless for the next scooter. So the shop has five rules that stop it.

For each pile (a node) the best question is already known. Pile `i` stands at `depth[i]` (the top is 0), holds `rows[i]` bills and is `mix[i]` mixed (0 means that all bills are the same). The question would send `left_rows[i]` bills to the left, the other ones to the right, and these two piles would be `left_mix[i]` and `right_mix[i]` mixed. The whole shop has `total` bills.

How much the question helps is counted against the whole shop. With $n$, $n_L$, $n_R$ bills in the pile and its two parts:

$$\text{fall} = \frac{n}{\text{total}} \left( \text{mix} - \frac{n_L}{n} \cdot \text{mix}_L - \frac{n_R}{n} \cdot \text{mix}_R \right)$$

$\text{mix}_L$ and $\text{mix}_R$ are `left_mix` and `right_mix` of the pile.

Check the rules **in this order**. The first one that is true is the reason to stop:

1. the pile is pure: `mix` is exactly 0;
2. its depth is `max_depth` or more;
3. it has fewer than `min_rows` bills;
4. the smaller of its two parts has fewer than `min_part` bills;
5. `fall` is smaller than `min_fall`. To keep rounding out of it, stop only when `fall < min_fall - 1e-9`.

If no rule is true, the reason is 0 and the question is asked.

**Write `why_stop(depth, rows, left_rows, mix, left_mix, right_mix, total, max_depth, min_rows, min_part, min_fall)`.** The first six are 1-D arrays of length `m`, the rest are single numbers. Return two arrays of length `m`: the reason (0 to 5) and the `fall` of **every** pile, also of the stopped ones. Do not change the inputs.

The program around your function reads the cases and prints the results.
