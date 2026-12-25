A physiotherapist plans a walk on a staircase for a patient. The patient starts on the ground floor, which is step `0`. In each of `n` minutes he goes **one step up (`U`) or one step down (`D`)**. He can never go below step `0`, and after minute `n` he must be back on step `0`.

The **effort** of a walk is the sum of the step numbers on which he stands at the end of each minute. For `UUDD` the steps are 1, 2, 1, 0 and the effort is 4.

**Plan a walk of `n` minutes with effort exactly `s`, or say that there is none.** There are `q` patients.

Write the function `stairWalk(n, s)` (in Python and C: `stair_walk`) that returns the walk as a string of `U` and `D`, or `NO`. In C, write it into the given array.
