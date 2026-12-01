Worked examples 1 to 3 are in the sections on searching, helpers and permutations. The 4th puts 3 tools together.

**Worked example 4: the best order for 4 jobs.** 4 jobs take 3, 1, 4 and 2 minutes, done 1 after another. We want the smallest total of finish times. With n = 4 there are only 4! = 24 orders, so we try them all: sort, then `next_permutation`. For each order, `partial_sum` gives the finish times and `accumulate` with `0LL` adds them.

| Order | Finish times | Total |
|---|---|---|
| 1 2 3 4 | 1 3 6 10 | 20 |
| 3 1 4 2 | 3 4 8 10 | 25 |
| 4 3 2 1 | 4 7 9 10 | 30 |

The best is 20, shortest first, so the brute force confirms a greedy rule. Testing a greedy idea this way on small n is a common contest habit.
