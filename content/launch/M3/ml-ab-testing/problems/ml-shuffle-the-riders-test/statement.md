Return the observed gap between the two maps' mean times and its permutation p-value.

Some riders got a new map by a random draw, and each made one delivery.

$$\text{gap} = \text{mean minutes with the new map} - \text{mean minutes with the old map}$$

`shuffles` holds $B$ random reassignments, already drawn. A shuffle is **as extreme** when its gap is at least as far from 0 as the real gap, on either side. An exactly equal distance counts, even when rounding hides it. With $c$ such shuffles:

$$p = \frac{1 + c}{1 + B}$$

**Write `lucky_draw(minutes, new_map, shuffles)`.** `minutes` is an integer array of shape `(n,)`, `new_map` 0/1 of shape `(n,)` (1 is the new map), `shuffles` `(B, n)`, each row a draw with as many ones as `new_map`.

**Return the real gap and $p$.** Do not change the inputs.
