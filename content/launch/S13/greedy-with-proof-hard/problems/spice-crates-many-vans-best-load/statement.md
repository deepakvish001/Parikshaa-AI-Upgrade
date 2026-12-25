A spice trader in Kochi packs everything in crates of `z` sizes, `s_1 < s_2 < ... < s_z` kilograms. Every size **divides the next one**, so small crates fill a big one's place exactly.

The store has `n` kinds of crates. All crates of kind `i` weigh `s_g` kilograms, where `g` is the size number of the kind. Each of them earns `v` rupees if it is sold, and there are `c` of them.

There are `m` vans. Van `j` can carry crates with a total weight of at most `w_j` kilograms. Each van makes one trip. A crate goes whole into one van or stays in the store.

**Find the largest total earning of the crates that go into the vans.**

Write the function `bestLoad(sizes, kinds, vans)` (in Python and C: `best_load`) that returns this number.
