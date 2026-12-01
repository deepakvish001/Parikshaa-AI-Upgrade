**"`lower_bound` returns an index."** It returns an iterator: write `lower_bound(...) - v.begin()`.

**"`lower_bound` finds x."** It finds the first element ≥ x, maybe bigger than x, maybe `end`. Check `it != v.end() && *it == x`.

**"`Arrays.binarySearch` gives the first x."** It gives some x: 2, not 1, for 4 in [2 4 4 4 7 9].

**"A miss returns −(insertion point)."** It returns −(insertion point) − 1. Decode with `-r - 1`.

**"`accumulate` with `0` is safe."** The total is an `int`. Use `0LL`.

**"`unique` removes all duplicates."** Only neighbouring ones, and it does not resize. Sort, then erase.

**"`next_permutation` lists every order from any start."** Only the orders after the start. Sort first, and use `do ... while`.
