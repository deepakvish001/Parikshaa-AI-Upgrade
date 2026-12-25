`n` bags come out on the belt in a fixed order. Bag `i` belongs to flight `f[i]`. The ground crew loads them on trolleys: each trolley takes a **block of neighbouring bags**, at most `K` of them, and every bag goes on exactly one trolley.

At the other end, a bag is **easy** if no other bag on the same trolley belongs to its flight. The crew earns 1 point for every easy bag. Every trolley used costs `F` points.

**Find the largest total: points of the easy bags minus the cost of the trolleys.** The result can be negative.

Write the function `bestScore(flight, K, F)` (in Python and C: `best_score`) that returns it.
