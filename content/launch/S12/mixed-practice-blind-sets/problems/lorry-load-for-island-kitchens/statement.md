The morning catch lies on an island quay as a row of `n` crates. The harbour lorry can load only **one stretch of neighbouring crates**.

There are `m` kitchens. Kitchen `j` needs exactly `need[j]` crates. Each crate holds one kind of fish, so only some kitchens can use it: crate `i` has a number `c[i]`, and kitchen `j` can use it if bit `j - 1` of `c[i]` is `1`. A crate goes to **at most one** kitchen. Crates left over are fine.

**Find the smallest number of crates in a stretch that can give every kitchen all it needs.** If even the whole row cannot, answer `-1`.

Write the function `shortestLoad(need, c)` (in Python and C: `shortest_load`) that returns it.
