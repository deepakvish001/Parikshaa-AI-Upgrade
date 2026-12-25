A farmer walks across his farm from peg to peg. The pegs are points `(x, y)` on a flat map, and each **step** goes in a straight line from one peg to the next.

A **straight stretch** is a run of steps, one after another, that all point the **same way**. Turning back along the same line is a different way.

The **gcd** of two numbers is the largest whole number that divides both. The **smallest step** of a move `(dx, dy)` is `(dx/g, dy/g)`, where `g` is the gcd of `|dx|` and `|dy|`.

**Find the number of steps in the longest straight stretch, and its smallest step.** If several stretches are longest, take the one walked first.

Write the function `longestStraight(x, y)` (in Python and C: `longest_straight`).
