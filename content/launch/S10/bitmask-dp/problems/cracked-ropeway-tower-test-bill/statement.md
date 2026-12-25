A ropeway has `n` towers, and after a storm **exactly one** of them is cracked. The records say that in the past tower `i` was the cracked one `w[i]` times.

The lineman has `m` signal tests. Test `j` costs `price` rupees and sends a signal through its own fixed list of towers. The signal comes back noisy if the cracked tower is on the list, and clean if it is not. He runs one test at a time and may choose the next test after seeing the earlier results. He stops only when **exactly one tower is still possible**.

Imagine all the past cases again: for each tower `i`, there are `w[i]` cases in which it is the cracked one. **Find the smallest possible total money spent on tests over all these cases**, when the lineman follows the best way of choosing tests.

Write the function `cheapestSearch(w, tests)` (in Python and C: `cheapest_search`) that returns it, or `-1` if no way of testing always finds the tower.
