A beam of the old weighbridge has `n` holes. Hole `i` is `i` steps away from the pivot. You have `n` stones of weights `1, 2, ..., n` kg, and every hole must get exactly one stone.

A stone of weight `w` in hole `i` pulls with force `i · w`. The **total pull** is the sum of these `n` products.

The clerk wants the total pull to be exactly `t`.

**Say which stone goes into each hole so that the total pull is `t`.** Return the weights for holes `1` to `n`. If no placing works, return only `-1`. When several placings work, any one of them is accepted.

Write the function `placeStones(n, t)` (in Python and C: `place_stones`).
