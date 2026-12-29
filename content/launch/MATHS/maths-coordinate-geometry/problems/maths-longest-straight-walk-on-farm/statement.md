A walk goes from point to point on a flat map; each **step** is a straight line from one point `(x, y)` to the next. **Find the number of steps in the longest straight stretch, and its smallest step.**

- A **straight stretch** is a run of steps, one after another, that all point the **same way**. Turning back along the same line is a different way.
- The **gcd** of two numbers is the largest whole number that divides both.
- The **smallest step** of a move `(dx, dy)` is `(dx/g, dy/g)`, where `g` is the gcd of `|dx|` and `|dy|`.
- If several stretches are longest, take the one walked first.

Write the function `longestStraight(x, y)` (in Python and C: `longest_straight`).
