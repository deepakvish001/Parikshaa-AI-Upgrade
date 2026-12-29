You get an array of `n` roll numbers, with index `0` on the left, and some numbers repeat. Then you get several queries. **For each `x`, print the index of the first box from the left with the number `x`.** If no box has `x`, print `-1`.

Write one recursive function and no loop for the search:

- `firstIndex(a, i, x)` returns the first index `j ≥ i` with `a[j] = x`, or `-1` if there is none.
- Pass the array by reference (`const vector<long long>&` in C++, the array itself in Java) and move only the index `i`. Never make a copy of the rest of the array.
- The search for each `x` starts with `firstIndex(a, 0, x)`.

The array has at most 5000 values, so the recursion is at most 5001 calls deep.
