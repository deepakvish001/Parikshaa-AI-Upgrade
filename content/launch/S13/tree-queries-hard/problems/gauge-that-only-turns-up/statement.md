A mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. So there is exactly one route between any two caves. The gas level in cave `i` is `a_i`.

An inspector carries a gauge. Its needle never goes down by itself: in each cave the gauge compares the gas level of the cave with the value it shows. If the gas level is **strictly larger**, the needle turns up to this level. If it is equal or smaller, nothing happens.

`q` things happen, one after another:

- `1 v y`: the gas level in cave `v` is now `y`.
- `2 u v h`: the inspector sets the gauge to `h` and then walks from cave `u` to cave `v`. The gauge checks every cave on the route in this order, with `u` first and `v` last.

**For every walk, find how many times the needle turns up.** Setting the gauge to `h` before the walk does not count. A walk does not change the gas levels.

Write the function `gaugeTurns(n, p, a, ops)` (in Python and C: `gauge_turns`) that returns the answers in order.
