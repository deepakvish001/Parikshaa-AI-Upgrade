A railway parcel van has a row of `n` slots, numbered `0` to `n-1`, each holding one crate. The crate now in slot `i` carries the label `v[i]`, and the loading chart says it must end up in slot `idx[i]`. No two crates have the same target slot.

**Rearrange the labels so that every crate is in its target slot, using only O(1) extra memory.** There is no spare rack: apart from a few variables, you may only change the arrays `v` and `idx` themselves.

Write the function `rearrange(n, v, idx)` that changes `v` in place.
