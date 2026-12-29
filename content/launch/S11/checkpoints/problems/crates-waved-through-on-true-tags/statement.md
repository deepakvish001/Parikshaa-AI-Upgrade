Count the different sets of crates an officer can open while following one rule.

- She checks `n` crates in the order `1, 2, ..., n`. For each crate she either **opens** it or **waves it through**.
- Crate `i` has a tag `tags[i]` that claims: exactly `tags[i]` crates before it were opened.
- A crate may be waved through only if its tag is **true** at that moment.
- A crate she opens may have any tag, true or false.

Two ways are different if some crate is opened in one and waved through in the other.

Write the function `countWays(n, tags)` (in Python and C: `count_ways`). **Return the number of ways modulo `1000000007`.**
