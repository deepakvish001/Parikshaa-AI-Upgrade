You get list `a` with `n` numbers and list `b` with `m` numbers. Copy the values of `b`, in their order, to the **end** of `a`. The numbers can be **negative**.

**Print the new size of `a`, and then `a` after the join.**

Write the function `appendAll(a, b)`. It adds every value of `b`, in order, to the end of `a`, and it changes `a` **itself**: it returns nothing. In C++ take `a` by reference (`vector<long long>& a`); in Java the method gets the caller's `ArrayList`. The program around it reads both lists, calls your function, and prints the size of `a` and `a`.

Either list can be empty (`n = 0` or `m = 0`); an empty list is given as an empty line. If both are empty, print `0` and then an empty line.
