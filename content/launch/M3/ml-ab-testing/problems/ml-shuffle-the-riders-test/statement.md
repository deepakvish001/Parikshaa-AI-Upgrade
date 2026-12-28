A food app gave a new map to some of its riders, picked by a draw. Each rider then made one delivery. The **gap** is

$$\text{gap} = \text{mean minutes with the new map} - \text{mean minutes with the old map}$$

Maybe the map did nothing and the draw just happened to pick quick riders. To check, keep every rider's minutes as they are and only hand out the maps again, at random. Each such **shuffle** gives a gap that luck alone can make. The input holds $B$ shuffles, already drawn.

A shuffle is **as extreme** as the real draw when its gap is at least as far from 0 as the real gap, on either side. An exactly equal distance counts, also when rounding hides it. If $c$ of the $B$ shuffles are as extreme, luck explains the result with the share

$$p = \frac{1 + c}{1 + B}$$

because the real draw is itself one of the possible draws.

**Write `lucky_draw(minutes, new_map, shuffles)`.** `minutes` is an integer array of shape `(n,)`, `new_map` holds 0 and 1 with shape `(n,)` (1 is the new map), and `shuffles` has shape `(B, n)`, each row a draw with as many ones as `new_map`. Return the real gap and $p$. Do not change the inputs.
