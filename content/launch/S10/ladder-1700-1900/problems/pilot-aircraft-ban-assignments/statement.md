An airport has `n` pilots and `n` aircraft, both numbered `1 … n`. Today every pilot takes exactly one aircraft, and no aircraft gets two pilots.

The safety office gives `m` bans `(x, y)`: pilot `x` must not take aircraft `y`. **No pilot appears in more than 2 bans, and no aircraft appears in more than 2 bans.** All bans are different.

**Count the ways to give out the aircraft without breaking any ban.** Print the count modulo `998244353`.

Write the function `countAssignments(n, bans)` (in Python and C: `count_assignments`) that returns the count.
