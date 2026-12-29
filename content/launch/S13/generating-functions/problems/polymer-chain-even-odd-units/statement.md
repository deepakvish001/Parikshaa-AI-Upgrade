**Count the different chains of exactly `n` units that follow the parity rules, modulo `998244353`.** Each of the `n` places holds one unit. There are three groups of unit types:

- `a` **paired** types: each must be used an even number of times (0 is allowed);
- `b` **single** types: each must be used an odd number of times;
- `c` **free** types: each may be used any number of times.

All `a + b + c` types are different. Units of one type look the same. Two chains are different if some place holds a different type. A chain read from the other end is a different chain, unless it is the same row of types.

Write `countChains(n, a, b, c)` (in Python and C: `count_chains`) that returns this number.
