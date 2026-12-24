A buried network has `n` joints and `n - 1` cables with lengths in metres. A repair van starts at the depot, joint `s`. There are faults at `k` joints. The van drives only along the cable routes, and may pass the same cable many times.

The van must **visit every faulty joint**, in any order. It does **not** have to come back to the depot: the day ends at the last fault.

**Find the fewest metres the van must drive.**

Write the function `crewMetres(n, s, faults, u, v, w)` (in Python and C: `crew_metres`) that returns this number.
