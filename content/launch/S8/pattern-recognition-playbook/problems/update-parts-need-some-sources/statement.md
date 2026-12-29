**Find the second at which the last part of an update finishes downloading. If some part can never finish, the answer is `-1`.**

- There are `n` parts, numbered 1 to `n`. Part `i` takes `t[i]` seconds to download. It has a list of **source parts** and a number `k[i]`.
- The download of part `i` can start as soon as **any `k[i]`** of its sources have finished. The others do not matter.
- If `k[i] = 0`, it can start at second 0.
- A part starts at the earliest possible second, and any number of parts can download at the same time.
- The sources may point in a circle. A part that can never start stays unfinished.

Write the function `finishTime(t, k, sources)` (in Python and C: `finish_time`) that returns it. `sources[i]` is the list of sources of part `i + 1`.
