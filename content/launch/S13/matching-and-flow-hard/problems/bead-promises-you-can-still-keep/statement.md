**For every event of kind 1, find how many beads are promised.** There are `m` shelves, smallest beads first; shelf `j` holds `s[j]` beads. Model `i` of `n` can use beads only from shelves `L[i], L[i]+1, ..., R[i]`. `L` never goes down from one model to the next, and neither does `R`.

There are `q` events, in order:

- `1 i x`: a shop asks for `x` beads for model `i`. Promise as many as possible, but at most `x` (possibly `0`).
- `2 k`: the promise made in event `k` is cancelled in full.

A promise is only a number. No bead leaves a shelf, and which bead goes to whom may be replanned any time. After every event one plan must keep **all** uncancelled promises, with no bead used twice. An old promise is never made smaller.

Write `promisedBeads(stock, left, right, events)` (in Python and C: `promised_beads`) that returns these numbers in order.
