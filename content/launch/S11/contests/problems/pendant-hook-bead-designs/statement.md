A pendant has `n` coloured beads joined by `n - 1` wires, all in one piece. Bead `i` has colour `c[i]`.

A hook is fixed to **one** bead and everything else hangs below it. The parts hanging below a bead have no left-to-right order.

Two hooked pendants **look the same** if their hook beads have the same colour and the parts hanging directly below the two hooks can be matched one to one, so that matched parts again look the same, all the way down.

**Find how many different-looking pendants there are, and for how many beads the look is theirs alone** (no other bead as the hook gives the same look).

Write the function `hookDesigns(n, colour, wires)` (in Python and C: `hook_designs`) that returns these two numbers.
