There are `n` halts, numbered `1` to `n`. Every halt has a signboard that names the single halt a bus drives to next, or `0` if the road ends there. A bus route starts at some halt and follows the signboards. It may end, or it may go round in a circle for ever.

Route A starts at halt `a` and route B starts at halt `b`. A halt is **shared** if both routes visit it. **Find the first shared halt on route A, in the order route A visits them.** Print `0` if the routes share no halt.

Write the function `firstShared(nxt, a, b)` (in Python and C: `first_shared`), where `nxt[h]` is the halt after `h` and `nxt[0]` is unused. It returns the halt number. Try to use only a constant amount of extra memory.
