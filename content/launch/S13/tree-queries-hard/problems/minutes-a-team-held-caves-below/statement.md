Answer how many **cave-minutes** a team has in a subtree, while teams take over tree paths.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from, so there is exactly one route between any two caves.
- The **part below** a cave `v` is `v` itself, all caves dug from it, all caves dug from those, and so on.
- A team has a number from `1` to `n`. A cave belongs to at most one team at a time. At minute 0 no cave belongs to a team.

Then `q` things happen, in time order:

- `1 t u v c`: at minute `t` team `c` takes over **every** cave on the route from `u` to `v`, both ends too. Another team loses such a cave from this minute on. A cave already of team `c` stays with it.
- `2 t v c`: what are the cave-minutes of team `c` in the part below `v` up to minute `t`? For each cave of this part, count the minutes from 0 to `t` in which it belonged to team `c`, and add these numbers.

For example, a team holding 3 caves from minute 5 to minute 9 gets 12 cave-minutes. Separate stretches count too: a team may lose a cave and take it again.

**Return the answer to every question.**

Write `caveMinutes(n, p, ops)` (in Python and C: `cave_minutes`) that returns the answers in order.
