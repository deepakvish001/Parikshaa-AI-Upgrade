A village gets power from pole `1`, the transformer. Every other pole `i` gets power through one wire from an earlier pole `p[i]`. Pole `i` serves `h[i]` houses.

The electricity board will cut **exactly one wire** and feed the cut-off part from a second transformer. The part below the wire goes to the new transformer. The rest stays on pole `1`.

**Choose the wire so that the two house counts differ as little as possible.** A wire is named by the pole below it. If several wires give the same smallest difference, take the smallest pole number.

Write the function `bestCut(n, h, parent)` (in Python and C: `best_cut`) that returns that pole and the difference.
