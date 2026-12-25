A cricket coach has `n` players. There are 17 kinds of shots, and each player is given as one number: bit `b` of the number is 1 if the player can play shot `b`. A **squad** is any non-empty group of players, and it covers a shot if at least one member can play it. So the shots a squad covers are the bitwise OR of its numbers.

**Find the largest OR that any squad can reach, and the number of squads that reach it.** Players are different people, so two squads with different players are different even if their numbers are equal.

Write the function `maxOrCount(n, a)` (in Python and C: `max_or_count`) that returns both values.
