A shop signboard has `n` bulbs joined by `n - 1` wires, so that there is exactly one path between any two bulbs. On a given evening bulb `i` glows with probability `a_i / 100`, independently of the others.

A **glowing group** is a largest set of glowing bulbs that are connected through wires using only glowing bulbs. If `X` is the number of glowing groups, the electrician charges `X²` rupees.

**Find the expected bill**, that is the expected value of `X²`, modulo `998244353`. The answer is a fraction `P/Q`; print `P · Q^(-1) mod 998244353`.

Write the function `expectedBill(a, wires)` (in Python and C: `expected_bill`) that returns this value.
