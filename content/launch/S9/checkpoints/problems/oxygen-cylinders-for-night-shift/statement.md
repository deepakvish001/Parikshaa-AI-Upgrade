A patient needs oxygen for `n` hours. In hour `i` he needs `need[i]` litres. The nurse has at most `k` cylinders, all of the same size. She uses them one after another, so every cylinder serves a block of hours that follow each other.

- A cylinder can be changed only between two hours.
- **Every cylinder that is used must serve at least `g` hours**, the last one too.
- The litres needed in its hours must not be more than the size of the cylinder. Oxygen left over is thrown away.

**What is the smallest cylinder size with which all `n` hours can be served?**

Write the function `smallestCylinder(need, k, g)` (in Python and C: `smallest_cylinder`) that returns this size.
