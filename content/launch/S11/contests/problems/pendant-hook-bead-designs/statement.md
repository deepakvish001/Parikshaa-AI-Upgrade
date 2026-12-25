Jeweller Farida has made a pendant of `n` coloured beads. Thin wires join the beads, `n - 1` wires in all, and the whole pendant is one piece. Bead `i` has colour `c[i]`.

To wear it, she fixes a hook to **one** bead and lets everything else hang down from it. The wires bend freely, so the parts hanging below a bead have no left-to-right order.

Two hooked pendants **look the same** if their hook beads have the same colour and the parts hanging directly below the two hooks can be matched one to one, so that matched parts again look the same, all the way down.

**Find how many different-looking pendants she can get, and for how many beads the look is theirs alone** (no other bead as the hook gives the same look).

Write the function `hookDesigns(n, colour, wires)` (in Python and C: `hook_designs`) that returns these two numbers.
