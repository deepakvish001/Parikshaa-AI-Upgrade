There are `n` lighthouses and `m` boat routes. Each route joins two different lighthouses, and no two lighthouses have two routes between them. The routes need not connect everything.

Each route gets one flag colour, red `R` or white `W`. A keeper whose lighthouse has **two or more** routes wants to see **both colours** among them. A keeper who sees only one colour is **unhappy**. A lighthouse with one route or none never counts.

**Colour all routes so that the number of unhappy keepers is as small as possible.** Any colouring that reaches the smallest number is accepted.

Write the function `paintFlags(n, routes)` (in Python and C: `paint_flags`) that returns a string of `m` letters, the colour of each route in the given order. In C it writes them into `colour`.
