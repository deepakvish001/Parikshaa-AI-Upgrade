Cut the line of bags into blocks to get the largest total: easy bags minus trolley cost.

`n` bags come in a fixed order, and bag `i` belongs to flight `f[i]`. Each trolley takes a **block of neighbouring bags**, at most `K` of them, and every bag goes on exactly one trolley.

A bag is **easy** if no other bag on the same trolley belongs to its flight. Each easy bag earns 1 point. Every trolley used costs `F` points.

**Return the largest total: points of the easy bags minus the cost of the trolleys.** It can be negative.

Write the function `bestScore(flight, K, F)` (in Python and C: `best_score`).
