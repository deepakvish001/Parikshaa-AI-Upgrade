**Find the smallest cylinder size with which all `n` hours can be served.**

- In hour `i` a patient needs `need[i]` litres of oxygen.
- There are at most `k` cylinders, all of the same size. They are used one after another, so each serves a block of consecutive hours.
- A cylinder can be changed only between two hours.
- **Every cylinder that is used must serve at least `g` hours**, the last one too.
- The litres needed in its hours must not be more than the size of the cylinder. Oxygen left over is thrown away.

Write the function `smallestCylinder(need, k, g)` (in Python and C: `smallest_cylinder`) that returns this size.
