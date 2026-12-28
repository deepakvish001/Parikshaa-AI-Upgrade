Selvi delivers for a kirana store in Madurai. For every old order she knows the lane number and the rupees spent. Her model should get one number per lane: what a home there usually spends. But a lane with one rich order would look like a rich lane, so small lanes are pulled towards the average of the whole town.

Let $T$ be the average of **all old orders**. For lane $c$ let $n_c$ be its number of old orders and $S_c$ the sum of their rupees. With the pull $m \ge 0$, the lane's number is

$$e_c = \frac{S_c + m \cdot T}{n_c + m}$$

A lane that has no old order gets $T$.

**Write `lane_averages(lane, spent, new_lane, m)`.** `lane` and `spent` are 1-D integer arrays of length `n`, `new_lane` is a 1-D integer array of length `q`, and `m` is a whole number. Return a float array of length `q` with the number for the lane of every new order, in the order of the input. Lane numbers can be as large as a billion, so they are names and not positions. Do not change the inputs.

The program around your function reads the cases and prints the results.
