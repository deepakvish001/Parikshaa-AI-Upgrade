There are `n` boats at a jetty. Boat `i` has a paddle wheel with `t[i]` teeth and a mast of height `h[i]`.

A **fleet** is any group of at least two boats. A fleet is **restless** if no number greater than `1` divides the teeth counts of all its boats. The **mast gap** of a fleet is its tallest mast minus its shortest mast.

**Add up the mast gaps of all restless fleets, and print the sum modulo `998244353`.** Two fleets are different if they use different boats, even if their numbers are equal.

Write the function `mastGapSum(t, h)` (in Python and C: `mast_gap_sum`) that returns this sum.
