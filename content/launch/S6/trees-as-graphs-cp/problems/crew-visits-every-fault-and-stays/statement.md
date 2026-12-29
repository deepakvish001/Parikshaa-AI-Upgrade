Find the fewest metres a van must drive from joint `s` to visit all faulty joints of a tree.

- There are `n` joints and `n - 1` cables with lengths in metres. The depot is at joint `s`.
- There are faults at `k` joints.
- The van drives only along cables, and may pass the same cable many times.
- It must visit every faulty joint, in any order, and need **not** come back to the depot.

**Return the smallest number of metres.**

Write the function `crewMetres(n, s, faults, u, v, w)` (in Python and C: `crew_metres`) that returns this number.
