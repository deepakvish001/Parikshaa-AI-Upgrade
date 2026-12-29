You get a list of `n` coach numbers. **Print the coach numbers in reverse order.** Reverse the array itself, using recursion.

Write it with one recursive function and no loop. It changes the array **in place**:

- `reverseFrom(a, i)` reverses the middle part of the array that starts at index `i`. Let `j = n - 1 - i`, the mirror index of `i`.
- The base case is `i >= j`: the two indexes met in the middle or crossed, so nothing is left to swap.
- In the recursive case, swap `a[i]` and `a[j]`, then call `reverseFrom(a, i + 1)`.
- Pass the array **by reference**, so every call changes the same array.

Call `reverseFrom(a, 0)` and print the array. With an odd `n` the middle coach stays where it is.

The recursion goes at most 2501 calls deep.
