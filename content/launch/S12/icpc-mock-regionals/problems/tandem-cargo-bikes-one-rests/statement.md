**Choose who rests and how the others pair up. Find the smallest possible gap, and the stamina of the resting rider.**

- There are `n` riders, and `n` is **odd**. Rider `i` has stamina `a_i`.
- One rider rests. The other `n - 1` form pairs, and each pair rides one two-seat cycle.
- The **strength** of a cycle is the sum of the stamina of its two riders.
- The **gap** is the strength of the strongest cycle minus the strength of the weakest cycle.
- If several riders can rest and still give the smallest gap, take the smallest stamina among them.

Write the function `restRider(n, a)` (in Python and C: `rest_rider`) that returns the gap and that stamina.
