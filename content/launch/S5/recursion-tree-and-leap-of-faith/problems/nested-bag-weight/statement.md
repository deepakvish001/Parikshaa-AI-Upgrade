A **bag** is written as `(`, its own weight `w` (a whole number from `1` to `1000`), zero or more inner bags written the same way, and `)`. In `(3(4)(2(1)))` a bag of weight `3` holds bags `4` and `2`, and `2` holds `1`.

The outermost bag is at **depth** `1`, bags directly inside at `2`, and so on. A bag of weight `w` at depth `d` pays `w × d`. **For each of `t` lines, print the total pay of all bags.** In the example it is `3 × 1 + 4 × 2 + 2 × 2 + 1 × 3 = 18`.

Write a recursive function `parseBag(s, pos, depth)` (in Python and C: `parse_bag`) that reads the bag starting at `s[pos]` (an opening bracket) and gives back its total pay, inner bags included, and the position just after its closing bracket. In C++ pass the position by reference (`int& pos`); in Java and C use a shared `pos`. Each inner call reads exactly one whole inner bag.

The total can pass `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
