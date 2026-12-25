A customs officer checks `n` crates one after another, in the order `1, 2, ..., n`. For each crate she either **opens** it or **waves it through**.

Crate `i` carries a tag with a number `tags[i]`: "exactly `tags[i]` crates before me were opened". A crate may be waved through only if its tag is **true** at that moment. A crate that she opens may have any tag, true or false.

**Count the different sets of opened crates that follow this rule.** Two ways are different if some crate is opened in one and waved through in the other. Print the count modulo `1000000007`.

Write the function `countWays(n, tags)` (in Python and C: `count_ways`) that returns this number.
