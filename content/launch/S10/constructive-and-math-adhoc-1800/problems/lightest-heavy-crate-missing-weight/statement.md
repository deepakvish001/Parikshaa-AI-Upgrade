A clerk at the weighbridge lost his list. He remembers three things about the `n` crates:

- every crate weighed a whole number of kilos, `0` or more (an empty crate counts as `0`);
- there was a crate of every weight `0, 1, ..., k-1`, but **no crate weighed exactly `k`**;
- all crates together weighed `total` kilos.

**Make a list of `n` weights that fits all three, with the heaviest crate as light as possible.** Print that heaviest weight and then the list. If no list fits, print only `-1`. Any correct list is accepted.

Write the function `packCrates(n, k, total)` (in Python and C: `pack_crates`).
