**Find the largest total earning of the crates that can be loaded into `m` vans.** Crates come in `z` sizes, `s_1 < s_2 < ... < s_z` kilograms. Every size **divides the next one**.

There are `n` kinds of crates. All crates of kind `i` weigh `s_g` kilograms, where `g` is the kind's size number. Each earns `v` rupees if sold, and there are `c` of them.

Van `j` can carry a total weight of at most `w_j` kilograms. Each van makes one trip. A crate goes whole into one van or stays in the store.

Write `bestLoad(sizes, kinds, vans)` (in Python and C: `best_load`) that returns this number.
