The last chapter taught the tools: `&`, `|`, `^`, shifts, `x & (x - 1)` and `x & -x`. This chapter puts them to work. It is about 6 ideas that turn up again and again in contests and interviews, and each one is only a few lines of code.

- **Every subset as 1 number.** With n ≤ 20 items, each subset is a mask from 0 to 2^n − 1. A plain `for` loop over the masks visits every subset once. No recursion, no stack.
- **All subset sums in 2^n steps.** The sum of a mask is the sum of a smaller mask plus 1 item. So a table of all 2^n sums costs 1 step per mask, not n.
- **Submasks.** "Every subset of this subset" is 1 short loop, `s = (s - 1) & m`. Over all masks it costs 3^n, not 4^n.
- **Prefix XOR.** You met it with prefix sums. Here we add the XOR of 1 to n in O(1), and the view that a stretch is just a pair of prefixes.
- **Greedy from the high bit.** Bit b is worth more than all the bits below it put together. So the best AND or OR is built 1 bit at a time, from the top.
- **Each bit on its own.** A sum of ANDs, ORs or XORs over all pairs or all stretches splits into 30 small counting problems, 1 per bit.

There is also a short section on **Gray code**, an order of all 2^n masks where each step changes exactly 1 bit.

Why does this matter? Many problems say n ≤ 20 or n ≤ 15 in the constraints. That number is a message: "try all subsets". 2^20 is about 10^6, so a loop over all masks with a little work for each is fast. On the other side, many problems have n up to 2 · 10^5 and ask about all pairs or all stretches. There are about 2 · 10^10 pairs, far too many to visit. Looking at 1 bit at a time brings the work down to about 30 · n.

Keep the 3 rules from the last chapter. **Bits are numbered from 0**, and bit i of a mask means item i. **Check the type before you shift**: `1 << n` is fine for n ≤ 30 in an `int`, past that use `1LL` in C++ and `1L` in Java. **Put brackets around bit operators.**

What this chapter does not cover: the binary trie (for the largest XOR of a pair), SOS DP (sums over all submasks at once) and bitmask DP. They come in later stages and build on what you learn here.
