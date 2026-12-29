Count the ways to give `n` aircraft to `n` pilots without using any banned pair.

Both are numbered `1 … n`. Every pilot takes exactly one aircraft, and no aircraft gets two pilots.

There are `m` bans `(x, y)`: pilot `x` must not take aircraft `y`. **No pilot appears in more than 2 bans, and no aircraft appears in more than 2 bans.** All bans are different.

**Return the number of ways modulo `998244353`.**

Write the function `countAssignments(n, bans)` (in Python and C: `count_assignments`).
