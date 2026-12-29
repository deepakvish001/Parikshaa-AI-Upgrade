**Find the largest bitwise OR that any non-empty group of the `n` numbers can reach, and the number of groups that reach it.** Positions count separately, so groups that pick different players are different even if their numbers are equal.

Each number is a cricket player: bit `b` is 1 if the player can play shot `b`, and there are 17 kinds of shots. The OR of a group is the set of shots it covers.

Write the function `maxOrCount(n, a)` (in Python and C: `max_or_count`) that returns both values.
