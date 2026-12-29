Find the expected value of `X²`, where `X` is the number of glowing groups on a tree of bulbs.

There are `n` bulbs joined by `n - 1` wires, with exactly one path between any two. Bulb `i` glows with probability `a_i / 100`, independently of the others.

A **glowing group** is a largest set of glowing bulbs connected through wires using only glowing bulbs. If there are `X` groups, the bill is `X²` rupees.

**Return the expected bill modulo `998244353`.** The answer is a fraction `P/Q`; print `P · Q^(-1) mod 998244353`.

Write the function `expectedBill(a, wires)` (in Python and C: `expected_bill`).
