A mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. So there is exactly one route between any two caves. The **part below** a cave `v` is `v` itself, all caves dug from it, all caves dug from those, and so on.

Several digging teams work in the mine. A team has a number from `1` to `n`. A cave belongs to at most one team at a time, and at minute 0 no cave belongs to a team. Then `q` things happen, in the order of time:

- `1 t u v c`: at minute `t` team `c` takes over **every** cave on the route from `u` to `v`, both ends too. A cave that belonged to another team is lost for that team from this minute on. A cave that already belongs to team `c` stays with it.
- `2 t v c`: the pay clerk wants to know the **cave-minutes** of team `c` in the part below `v` up to minute `t`. For each cave of this part, count the minutes from 0 to `t` in which the cave belonged to team `c`, and add these numbers up.

For example, a team that holds 3 caves from minute 5 to minute 9 gets 12 cave-minutes. Times that lie apart count too: a team may lose a cave and take it again later.

**Answer every question of the clerk.**

Write the function `caveMinutes(n, p, ops)` (in Python and C: `cave_minutes`) that returns the answers in order.
