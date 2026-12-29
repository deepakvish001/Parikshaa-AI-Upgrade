Evaluate a game tree with your choices, the rival's choices and dice, and pick your best move.

**Write `best_turn(parent, kind, weight, points)`.** All four are 1-D arrays of length `n`. Place `0` is the present; every other place `i` hangs under an earlier place `parent[i]`. `kind[i]`:

- `0`: the tree **ends** here; `points[i]` is how good it is for Zoya (may be negative).
- `1`: **Zoya** chooses a child, the best for her.
- `2`: the **rival** chooses, the worst for Zoya.
- `3`: **dice**: child `c` comes with chance in proportion to `weight[c]` (whole numbers, need not add up to 6).

For a dice place:

$$V(i) = \frac{\sum_{c} w_c \cdot V(c)}{\sum_{c} w_c}$$

where $c$ runs over the children of $i$.

**Return the worth of place `0` and the place Zoya should go to now.** Worths within `1e-9` are equal; among equally good places take the **smallest number**. If place `0` is not Zoya's choice, return `-1` for the place.

`points` means nothing where the tree does not end, nor `weight` for a place not directly below dice.
