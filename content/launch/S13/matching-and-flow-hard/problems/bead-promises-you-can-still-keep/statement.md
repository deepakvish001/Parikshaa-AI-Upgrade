A necklace workshop keeps its beads on `m` shelves, from the smallest beads to the biggest. Shelf `j` holds `s[j]` beads. The workshop makes `n` necklace models. Model `i` can use beads only from the shelves `L[i], L[i]+1, ..., R[i]`. Later models use bigger beads: `L` never goes down from one model to the next, and `R` never goes down.

There are `q` events, in order. An event is one of two kinds:

- `1 i x`: a shop asks for `x` beads for model `i`. The workshop promises the shop as many beads as it can, but at most `x`. It may promise fewer than `x`, even `0`.
- `2 k`: the promise made in event `k` is cancelled in full.

A promise is only a number. No bead leaves its shelf, and the workshop may change its plan of which bead goes to which shop at any time. The only rule is this: after every event, one plan must exist that keeps **all** the promises that are not cancelled, with no bead used twice. An old promise is never made smaller.

**For every event of kind 1, find how many beads the workshop promises.**

Write the function `promisedBeads(stock, left, right, events)` (in Python and C: `promised_beads`) that returns these numbers in order.
