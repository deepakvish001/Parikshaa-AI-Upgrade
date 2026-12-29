**Plan a walk of `n` minutes with effort exactly `s`, or say that there is none.** There are `q` patients.

- The walk starts on step `0`.
- Each minute goes **one step up (`U`) or one step down (`D`)**.
- It never goes below step `0`, and after minute `n` it is back on step `0`.
- The **effort** is the sum of the step numbers at the end of each minute. For `UUDD` the steps are 1, 2, 1, 0 and the effort is 4.

Write the function `stairWalk(n, s)` (in Python and C: `stair_walk`) that returns the walk as a string of `U` and `D`, or `NO`. In C, write it into the given array.
