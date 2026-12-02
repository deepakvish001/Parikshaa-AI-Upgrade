A computer keeps every whole number as a row of **bits**: 0s and 1s. Most of the time you never think about them. But some problems become short and fast once you look at the bits directly.

- **A set of small things in 1 number.** 7 days of a week, 20 features of an app, 30 switches on a panel: each thing is 1 bit, and the whole set is 1 integer. Adding a thing, removing it and asking "is it there?" take 1 step each.
- **Cancelling pairs with XOR.** Every value appears 2 times except one? XOR all of them and the pairs cancel. No sort, no hash map, 1 variable of memory.
- **Fast counts.** How many bits are 1, where the lowest 1 is, where the highest 1 is: each is often 1 machine instruction, through `__builtin_popcountll` in C++ and `Long.bitCount` in Java.
- **Powers of two.** "Is x a power of two?" is 1 line: `x > 0 && (x & (x - 1)) == 0`.
- **The chapters after this one.** Subsets as masks, bitmask DP, Fenwick trees (`i & -i`) and fast power (the bits of the exponent) all stand on this chapter.

Interviewers like bit questions because they are short, and they show whether you know how numbers really sit in memory. Contests use bits as the main idea in easy problems (rating 800 to 1200) and as a tool in hard ones.

Keep 3 rules from the start. You will use them in every section.

1. **Bits are numbered from 0.** Bit 0 is the lowest and is worth 1; bit i is worth 2^i. We write bit 0 on the right, like the units digit.
2. **Check the type before you shift.** `1 << 40` on a 32-bit `int` is wrong in both languages. For 64-bit work write `1LL << 40` in C++ and `1L << 40` in Java.
3. **Put brackets around bit operators.** `&`, `|` and `^` bind weaker than `==` in C++ and Java, so `x & 1 == 0` does not mean what it looks like.

The chapter goes in this order: binary and negative numbers, the 6 operators, 1 bit at a time, XOR, the 2 tricks `x & (x - 1)` and `x & -x` with the built-in counts, and then the shift traps. After that come the worked examples, a dry run, the C++ and Java differences, the common mistakes, interview questions and a summary.
