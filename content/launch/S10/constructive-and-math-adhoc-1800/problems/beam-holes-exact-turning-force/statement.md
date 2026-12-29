Place stones in holes so that the total pull is exactly `t`.

- A beam has `n` holes; hole `i` is `i` steps from the pivot.
- You have stones of weights `1, 2, ..., n` kg, one per hole.
- A stone of weight `w` in hole `i` pulls with `i · w`. The **total pull** is the sum of these `n` products.

**Return the weights for holes `1` to `n` giving total pull `t`.** If none works, return only `-1`. Any working placing is accepted.

Write the function `placeStones(n, t)` (in Python and C: `place_stones`).
