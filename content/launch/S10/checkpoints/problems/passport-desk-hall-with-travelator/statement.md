Place one passport desk and one free corridor so that the total is as small as possible.

- `n` halls and `n - 1` corridors form a tree. Corridor `j` takes `w_j` seconds. Hall `i` has `p_i` passengers.
- One desk opens in one hall; every passenger walks to it. Putting it in hall `i` costs `c_i` points.
- One corridor of your choice gets a travelator: walking it takes `0` seconds.
- The **total** is the desk hall's cost plus the walking seconds of all passengers.

**Find the smallest total, and the desk hall that gives it.** On a tie take the smallest hall number.

Write the function `bestDesk(n, p, c, edges)` (in Python and C: `best_desk`) that returns the total and the hall. With one hall there is no corridor, and the total is just `c_1`.
