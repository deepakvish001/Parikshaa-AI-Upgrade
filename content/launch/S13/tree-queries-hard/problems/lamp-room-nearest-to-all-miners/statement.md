A coal mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. All tunnels have the same length. The **part below** a cave `v` is `v` itself, all caves dug from it, all caves dug from those, and so on.

At the start no miner works in the mine. Then `q` things happen, one after another:

- `1 u v x`: `x` new miners start work in **every** cave on the route from `u` to `v`, both ends too.
- `2 v x`: `x` new miners start work in **every** cave of the part below `v`.
- `3`: the manager wants to put the lamp room in one cave. Each miner walks from his cave to the lamp room by the shortest way. The manager wants the total number of tunnels walked by all miners to be as small as possible.

**For every line `3`, find the best cave for the lamp room.** If several caves are equally good, take the one that is the fewest tunnels away from cave `1`. (There is always exactly one such cave.) The lamp room is only planned, so nothing changes.

Write the function `lampRoom(n, p, ops)` (in Python and C: `lamp_room`) that returns the answers in order.
