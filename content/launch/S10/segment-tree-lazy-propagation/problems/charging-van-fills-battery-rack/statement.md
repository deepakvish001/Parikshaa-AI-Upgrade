A village charging station has `n` batteries in a rack. Battery `i` can hold `cap[i]` units. All are empty at the start. `q` visits follow:

- `1 p k`: a van arrives with `k` units. It starts at battery `p` and moves to the right. At each battery it pours until the battery is full or the van has nothing left. It stops when it has nothing left or the rack ends.
- `2 l r`: batteries `l` to `r` are sent to the village. Report the total charge inside them. They come back empty.

**For a visit of type 1, print the last battery that received any charge and the units still left in the van. For a visit of type 2, print the total charge.**

Write the function `chargeRack(n, cap, ops)` (in Python and C: `charge_rack`) that returns one entry per visit.
