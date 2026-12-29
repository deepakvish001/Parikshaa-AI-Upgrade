For every walk on a tree path, count how many times a gauge needle turns up.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from, so there is exactly one route between any two caves.
- The gas level in cave `i` is `a_i`.
- In each cave the gauge compares the cave's gas level with the value it shows. If the level is **strictly larger**, the needle turns up to this level. If it is equal or smaller, nothing happens. The needle never goes down by itself.

Then `q` things happen:

- `1 v y`: the gas level in cave `v` is now `y`.
- `2 u v h`: the gauge is set to `h`, then carried from cave `u` to cave `v`. It checks every cave on the route in order, `u` first and `v` last.

**Return, for every walk, how many times the needle turns up.** Setting the gauge to `h` does not count. A walk does not change the gas levels.

Write `gaugeTurns(n, p, a, ops)` (in Python and C: `gauge_turns`) that returns the answers in order.
