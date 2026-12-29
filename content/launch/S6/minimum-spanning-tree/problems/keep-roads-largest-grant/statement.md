Keep a set of roads that connects all `n` villages with no spare road, so that the total grant is as large as possible.

- There are `m` repaired roads. All villages are connected by them.
- Every kept road gets a yearly grant of `g` rupees.
- The kept roads must connect every village to every other village.
- There must be **no spare road**: removing any one kept road must cut some village off. So exactly `n - 1` roads are kept.

**Return the largest total yearly grant.**

Write the function `bestGrant(n, roads)` (in Python and C: `best_grant`) that returns it.
