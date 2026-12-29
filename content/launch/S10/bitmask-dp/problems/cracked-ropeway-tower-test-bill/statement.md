Find the smallest total money spent on tests to locate the one cracked tower, over all past cases.

- There are `n` towers and **exactly one** is cracked. Tower `i` was the cracked one `w[i]` times in the past.
- There are `m` tests. Test `j` costs `price` rupees and checks its own fixed list of towers. The signal is noisy if the cracked tower is on the list, clean if not.
- Tests are run one at a time. The next test may depend on earlier results. You stop only when **exactly one tower is still possible**.

For each tower `i` there are `w[i]` cases where it is cracked. **Find the smallest possible total test money over all these cases**, choosing tests in the best way.

Write the function `cheapestSearch(w, tests)` (in Python and C: `cheapest_search`) that returns it, or `-1` if no way of testing always finds the tower.
