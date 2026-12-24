An ant nest needs `n` rooms. Each room is dug either by **red** ants (`R`) or by **black** ants (`B`). A rule `u v` means: room `u` must be dug before room `v`. The rules have no circle.

Work happens in **shifts**, one after another. A shift belongs to one colour. In it, that team can dig as many rooms of its colour as it likes, one after another, so a room dug in a shift can open the way for another in the same shift. Calling a red shift costs `a` grains, and a black shift costs `b` grains. You choose the colour of each shift, the first one too.

**Find the smallest total cost of digging all the rooms.**

Write the function `cheapestShifts(colours, rules, a, b)` (in Python and C: `cheapest_shifts`).
