**Choose one wire to cut so that the house counts of the two parts differ as little as possible.**

- Pole `1` is the transformer. Every other pole `i` gets power through one wire from an earlier pole `p[i]`. Pole `i` serves `h[i]` houses.
- **Exactly one wire** is cut. The part below the wire goes to a second transformer. The rest stays on pole `1`.
- A wire is named by the pole below it. If several wires give the same smallest difference, take the smallest pole number.

Write `bestCut(n, h, parent)` (in Python and C: `best_cut`) that returns that pole and the difference.
