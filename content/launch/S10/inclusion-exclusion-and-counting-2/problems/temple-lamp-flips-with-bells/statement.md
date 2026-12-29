Find the second at which a lamp changes for the `x`-th time.

There are `k` bells. Bell `i` rings at the seconds `p_i, 2·p_i, 3·p_i, ...`. Two bells may have the same period.

**Every single ring flips the lamp,** from off to on or from on to off. So if two bells ring in the same second, the lamp ends that second as it began. If three ring, it changes.

**Return that second.** Print `-1` if the lamp changes fewer than `x` times ever.

Write the function `flipSecond(x, periods)` (in Python and C: `flip_second`).
