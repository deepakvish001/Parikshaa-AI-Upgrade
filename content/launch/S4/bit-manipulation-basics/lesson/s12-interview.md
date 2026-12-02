Bit questions in interviews are short, so the interviewer listens closely to how you explain them. They look for 3 things. Do you know the facts: two's complement, the XOR rules, `x & (x - 1)` and `x & -x`? Do you write the types right, with a 64-bit shift where it is needed? And can you say why a trick works, in 1 sentence?

Questions that come up again and again: is x a power of two (or of 4); count the set bits; how many bits differ between 2 numbers; every number 2 times except one; the missing number in 0 to n; reverse the bits of a 32-bit number; swap 2 numbers without a temporary; add 2 numbers without `+`.

In contests, bits are the main idea of many problems rated 800 to 1200: check a bit, XOR a list, AND or OR of a group. Later they are a tool: masks for subsets in the next chapter, bitmask DP, Fenwick trees with `i & -i`, and `bitset` to do 64 steps in 1.

**A way to answer.** Say the bit fact first, then the code, then the check. For example: "A power of two has exactly 1 set bit. `x & (x - 1)` clears the lowest set bit, so it is 0 only if there was 1 bit. I also check x > 0, since 0 passes the AND test." Then try 1 example by hand, such as 8 = `1000` and 7 = `0111`.

**Say the edge cases.** 0, −1 (all 1s), the smallest negative number, a value with bit 31 or bit 62 set, and a shift by 31 or 63. Naming them before you are asked shows that you know where bit code breaks.

The model answers below are the length an interviewer expects.
