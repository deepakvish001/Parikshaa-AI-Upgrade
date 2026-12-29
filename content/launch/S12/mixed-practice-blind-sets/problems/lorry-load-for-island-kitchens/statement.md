**Find the smallest number of crates in a stretch of neighbouring crates that can give every kitchen all it needs.** If even the whole row cannot, answer `-1`.

- There is a row of `n` crates and there are `m` kitchens.
- Kitchen `j` needs exactly `need[j]` crates.
- Crate `i` has a number `c[i]`, and kitchen `j` can use it if bit `j - 1` of `c[i]` is `1`.
- A crate goes to **at most one** kitchen. Crates left over are fine.

Write the function `shortestLoad(need, c)` (in Python and C: `shortest_load`) that returns it.
