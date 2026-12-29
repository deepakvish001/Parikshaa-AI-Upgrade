**For each lantern, find the brightest glow it can make with an earlier lantern, and how many earlier lanterns give that glow.**

- `n` lanterns are lit one after another. Lantern `i` has a colour code `code_i`.
- The glow of two lanterns together is the **XOR** of their codes. A bigger number is brighter.
- Lanterns with the same code are still different lanterns.

Write the function `brightestPartners(n, code)` (in Python and C: `brightest_partners`) that returns one pair for each lantern, in the order they are lit.
