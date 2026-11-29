The cold store at Nashik mandi keeps onions fresh. A sensor writes down the temperature `n` times a day, in hundredths of a degree, so `-40` means `-0.40` degrees. Inside the cold room most readings are **negative**, and some can be equal.

The manager wants to check the worst moment: **what is the warmest reading, and at which index did it first appear?** Indexes start at 0.

Write it with one recursive function and no loop:

- `bestIndexFrom(a, i)` returns the index of the largest value in `a[i], a[i + 1], ..., a[n - 1]`.
- The base case is `i == n - 1`: only one reading is left, so its index `i` is the answer.
- In the recursive case, let `j = bestIndexFrom(a, i + 1)`. Return `i` if `a[i] >= a[j]`, otherwise `j`.
- Pass the array **by reference** with an index, never a new shorter copy.

Print `a[k]` and `k`, where `k = bestIndexFrom(a, 0)`. If the warmest reading appears more than once, print its **first** index.

The recursion goes at most 5000 calls deep.
