Chemist Meera makes a polymer chain. The chain has `n` places in a row, and each place holds one unit. She has three groups of unit types:

- `a` **paired** types: each of these types must be used an even number of times (0 is allowed);
- `b` **single** types: each of these types must be used an odd number of times;
- `c` **free** types: each of these types may be used any number of times.

All `a + b + c` types are different from each other. Units of one type look the same.

**Count the different chains of exactly `n` units that follow all the rules, modulo `998244353`.** Two chains are different if some place holds a different type. A chain read from the other end is a different chain, unless it is the same row of types.

Write the function `countChains(n, a, b, c)` (in Python and C: `count_chains`) that returns this number.
