At Itarsi junction the engine of the Narmada Express moves from the front of the train to the back, and the train leaves in the other direction. The display on the platform lists the `n` coach numbers from the engine end, so now the list must be shown **in reverse order**.

**Print the coach numbers reversed.**

Write it with one recursive function and no loop. It changes the array **in place**:

- `reverseFrom(a, i)` reverses the middle part of the array that starts at index `i`. Let `j = n - 1 - i`, the mirror index of `i`.
- The base case is `i >= j`: the two indexes met in the middle or crossed, so nothing is left to swap.
- In the recursive case, swap `a[i]` and `a[j]`, then call `reverseFrom(a, i + 1)`.
- Pass the array **by reference**, so every call changes the same array.

Call `reverseFrom(a, 0)` and print the array. With an odd `n` the middle coach stays where it is.

The recursion goes at most 2501 calls deep.
