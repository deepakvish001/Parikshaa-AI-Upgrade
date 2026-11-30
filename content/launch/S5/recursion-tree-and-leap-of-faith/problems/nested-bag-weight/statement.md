At the parcel office of Itarsi Junction, bags often travel inside other bags. The clerk Meena writes every parcel as a line of brackets and numbers. A **bag** is written as:

- an opening bracket `(`,
- its own weight `w`, a whole number from `1` to `1000`,
- zero or more inner bags, each written the same way,
- a closing bracket `)`.

For example, `(3(4)(2(1)))` is a bag of weight `3` with two bags inside it: a bag of weight `4`, and a bag of weight `2` that has a bag of weight `1` inside it.

The outermost bag is at **depth** `1`, the bags directly inside it are at depth `2`, the bags inside those at depth `3`, and so on. The porters are paid for every bag: a bag of weight `w` at depth `d` pays `w × d`, because deeper bags are harder to take out.

**For each line, print the total pay of all the bags in it.** In the example the pay is `3 × 1 + 4 × 2 + 2 × 2 + 1 × 3 = 18`.

Write a recursive function `parseBag(s, pos, depth)` (in Python and C: `parse_bag`). It reads the bag that starts at `s[pos]`, which is an opening bracket, and gives back the total pay of that bag and everything inside it, and the position just after its closing bracket. In C++ the position is passed by reference (`int& pos`); in Java and C it is a shared variable `pos` that the function moves forward. Trust the inner calls: each one reads exactly one whole inner bag.

The total pay can be bigger than `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
