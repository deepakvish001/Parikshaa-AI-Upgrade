A sweet stall at the mela adds bills on a **binary abacus**. To add two numbers it works from the lowest bit upwards, exactly like column addition: in each column it adds the two bits and the carry from the column before. **Every time a column produces a carry, a bell rings once.** For example, adding 7 and 1 rings it 3 times.

The stall has `n` bills with values `a[1], ..., a[n]`. During the night the owner adds **every pair of bills** `i < j` once, each time starting on an empty abacus.

**Find the total number of times the bell rings.** Bills with equal values are still different bills.

Write the function `bellRings(n, a)` (in Python and C: `bell_rings`) that returns this total. It can be larger than 32 bits.
