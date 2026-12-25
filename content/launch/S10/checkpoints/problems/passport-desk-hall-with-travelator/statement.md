An airport terminal has `n` halls joined by `n - 1` corridors, so there is exactly one route between any two halls. Walking corridor `j` takes `w_j` seconds. Right now `p_i` passengers wait in hall `i`.

The airport will open **one passport desk in one hall**, and every passenger will walk to it. Fitting the desk in hall `i` has a cost of `c_i` points. The airport will also lay a flat escalator (a travelator) along **one corridor of its choice**. It is so fast that walking that corridor takes `0` seconds.

The **total** of a plan is the cost of the desk's hall plus the walking seconds of all passengers added together.

**Find the smallest total, and the hall of the desk that gives it.** If several halls give the smallest total, take the one with the smallest number.

Write the function `bestDesk(n, p, c, edges)` (in Python and C: `best_desk`) that returns the total and the hall. With one hall there is no corridor, and the total is just `c_1`.
