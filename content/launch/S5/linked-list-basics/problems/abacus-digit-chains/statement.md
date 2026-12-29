Two numbers are given as linked lists of digits, **units digit first**: the chain `6 → 7 → 4 → 9 → 9` is the number 99476. **For each of the `t` pairs, build the list of the sum, also units digit first, and print its digits.**

Write a function `addLists(a, b)` (in Python and C: `add_lists`) that takes the heads of the two lists and returns the head of a **new** list with the digits of the sum. The input gives each list as its digits in list order; build the lists first (real nodes, or an array pool where an index plays the role of a pointer and `-1` plays the role of `nullptr` / `null`), then add.

A number can have up to `10^5` digits, far more than any built-in integer type can hold. The numbers have no leading zeros, and neither does the sum.

> **Note:** The two numbers can have different lengths, and the last column can still carry: 5 + 5 = 10 is the list `0 → 1`.
