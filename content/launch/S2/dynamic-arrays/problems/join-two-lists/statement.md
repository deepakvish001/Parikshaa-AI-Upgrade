The weather club of a school in Kochi writes down one number every day: how much the temperature changed since yesterday, in tenths of a degree. A cooler day gives a **negative** number.

The club has two notebooks. The old notebook holds list `a` with `n` readings. The new notebook holds list `b` with `m` readings, taken after the old ones. Now they want **one** log: the readings of `b`, in their order, copied to the **end** of `a`.

**Print the new size of `a`, and then `a` after the join.**

Write the function `appendAll(a, b)`. It adds every value of `b`, in order, to the end of `a`, and it changes `a` **itself**: it returns nothing. In C++ take `a` by reference (`vector<long long>& a`); in Java the method gets the caller's `ArrayList`. The program around it reads both lists, calls your function, and prints the size of `a` and `a`.

Either list can be empty (`n = 0` or `m = 0`); an empty list is given as an empty line. If both are empty, print `0` and then an empty line.
