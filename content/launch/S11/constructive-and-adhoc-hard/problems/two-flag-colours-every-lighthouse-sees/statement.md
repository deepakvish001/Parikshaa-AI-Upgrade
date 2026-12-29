Colour every route red `R` or white `W` so that as few keepers as possible are unhappy.

- There are `n` lighthouses and `m` boat routes. Each route joins two different lighthouses; no two lighthouses have two routes. The routes need not connect everything.
- A keeper with **two or more** routes wants to see **both colours** among them. One who sees only one colour is **unhappy**.
- A lighthouse with one route or none never counts.

Any colouring that reaches the smallest number is accepted.

Write the function `paintFlags(n, routes)` (in Python and C: `paint_flags`). **Return a string of `m` letters, the colour of each route in the given order.** In C write them into `colour`.
