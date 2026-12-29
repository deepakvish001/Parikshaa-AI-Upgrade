Find the lamp room cave that makes all miners walk the fewest tunnels in total.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from. Exactly one route joins any two caves. All tunnels are equally long.
- The **part below** a cave `v` is `v` itself, all caves dug from it, all caves dug from those, and so on.
- At first there are no miners.

Then `q` things happen:

- `1 u v x`: `x` new miners start work in **every** cave on the route from `u` to `v`, both ends too.
- `2 v x`: `x` new miners start work in **every** cave of the part below `v`.
- `3`: each miner would walk the shortest way from their cave to the lamp room. Which cave gives the smallest total of tunnels walked?

**For every line `3`, return the best cave.** If several are equally good, take the one fewest tunnels away from cave `1`. (There is always exactly one such cave.) It is only a plan; nothing changes.

Write `lampRoom(n, p, ops)` (in Python and C: `lamp_room`) that returns the answers in order.
