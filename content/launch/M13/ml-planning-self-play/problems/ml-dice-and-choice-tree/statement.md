Zoya plays Ludo and wants to think a few moves ahead. She draws everything that can happen as a tree. Place `0` is the present moment, and every other place `i` hangs under an earlier place `parent[i]`. The number `kind[i]` says what happens at a place:

- `0`: the tree **ends** here. `points[i]` is how good this end is for Zoya; it may be negative.
- `1`: **Zoya** chooses one of the places below it. She takes the one that is best for her.
- `2`: the **rival** chooses. The rival takes the one that is worst for Zoya.
- `3`: the **dice** choose. Place `c` below it comes with a chance in proportion to `weight[c]`.

So the worth of a dice place is a weighted mean of the places below it:

$$V(i) = \frac{\sum_{c} w_c \cdot V(c)}{\sum_{c} w_c}$$

Here $c$ runs over the places directly below $i$, $w_c$ is `weight[c]` and $V(c)$ is the worth of place $c$. The weights are whole numbers, such as how many faces lead there. They need not add up to 6.

**Write `best_turn(parent, kind, weight, points)`.** All four are 1-D arrays of length `n`. Return the worth of place `0` and the place Zoya should go to now. Worths that differ by at most `1e-9` count as equal, and among equally good places she takes the **smallest number**. If the choice at place `0` is not Zoya's, return `-1` for the place.

`points` has no meaning where the tree does not end, and `weight` has none for a place that is not directly below the dice.
