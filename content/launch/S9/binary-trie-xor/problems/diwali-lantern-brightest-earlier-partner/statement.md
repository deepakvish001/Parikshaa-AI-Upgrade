At a Diwali stall, `n` lanterns are lit one after another. Lantern `i` has a colour code `code_i`. When two lanterns are held together, the glow is the **XOR** of their codes, and a bigger number is a brighter glow.

The moment a lantern is lit, the stall owner wants to hold it with one of the lanterns lit **before** it.

**For each lantern, find the brightest glow it can make with an earlier lantern, and how many earlier lanterns give that glow.** Lanterns with the same code are still different lanterns.

Write the function `brightestPartners(n, code)` (in Python and C: `brightest_partners`) that returns one pair for each lantern, in the order they are lit.
