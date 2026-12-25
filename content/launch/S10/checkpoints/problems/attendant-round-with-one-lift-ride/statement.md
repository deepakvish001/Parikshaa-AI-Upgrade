A terminal is a tree: `n` desks and gates, numbered `1` to `n`, joined by `n - 1` corridors, with exactly one route between any two of them. Passengers who need help with boarding are waiting at `k` of these places.

An attendant starts at the help desk and must visit **every** place where a passenger is waiting. He may stop anywhere and need not return. Walking through one corridor costs one step.

**At most once** during his round he may use the staff lift. It carries him, in zero steps, from where he is to **any place he has already been**, the desk included.

The manager has not yet decided where the help desk should be.

**For every place `s` from `1` to `n`, find the smallest number of steps the attendant needs if the desk is at `s`.**

Write the function `leastWalk(n, edges, waiting)` (in Python and C: `least_walk`) that returns the `n` answers.
