**Reverse the order of the first `k` values of an array and print the whole array.**

The values are `n` book codes on a rack, left to right.

Write the function `reverseFirstK(a, k)`. It changes `a` **in place**: swap `a[0]` with `a[k - 1]`, then `a[1]` with `a[k - 2]`, and walk inwards until the two indexes meet. The boxes from index `k` on must not move. It returns nothing. The surrounding program prints `a` after the call on one line with single spaces.

`k` is between 1 and `n`. If `k` is 1, nothing changes. If `k` is `n`, the whole array is reversed. 2 books can have the same code; print every code, repeats too.
