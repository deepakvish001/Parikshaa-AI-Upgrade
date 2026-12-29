A grid with `r` rows and `c` columns is made of **rings**: ring `0` is the outer border, ring `1` is the border of what is left inside, and so on. **Move every ring's values `k` cells along the ring and print the grid.**

- Rings `0, 2, 4, ...` move **clockwise** (on the top side, to the right).
- Rings `1, 3, 5, ...` move **anticlockwise**.
- The innermost part can be a **single row or a single column**. That strip is not a ring, so it **does not move**.

Write the function `turnLanes(yard, k)` (in Python and C: `turn_lanes`) that changes the grid and returns it (C and C++ may change it in place).
