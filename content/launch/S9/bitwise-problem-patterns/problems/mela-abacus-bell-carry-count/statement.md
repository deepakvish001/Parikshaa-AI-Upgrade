**Find the total number of carries made when every pair of bills `i < j` is added in binary.**

- There are `n` bills with values `a[1], ..., a[n]`.
- Addition works from the lowest bit upwards, like column addition: each column adds the two bits and the carry from the column before.
- **Every time a column produces a carry, a bell rings once.** For example, adding 7 and 1 rings it 3 times.
- Each pair is added once, starting fresh. Bills with equal values are still different bills.

Write the function `bellRings(n, a)` (in Python and C: `bell_rings`) that returns this total. It can be larger than 32 bits.
