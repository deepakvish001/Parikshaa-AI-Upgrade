The player runs the dry-run program: the stress loop of example 1, with the buggy Kadane, made small enough to watch. Seed 161, n from 1 to 3, values from -4 to 6. Every test is printed, not only the failing one, and the loop stops at the first mismatch.

| test | a | brute | fast | result |
|---|---|---|---|---|
| 1 | -1 6 | 6 | 6 | ok |
| 2 | 0 5 | 5 | 5 | ok |
| 3 | -3 0 -1 | 0 | 0 | ok |
| 4 | -3 3 | 3 | 3 | ok |
| 5 | 6 0 | 6 | 6 | ok |
| 6 | 2 | 2 | 2 | ok |
| 7 | -1 -3 | -1 | 0 | MISMATCH: stop |

3 things to see:

- **Test 3 was close.** All its values are 0 or below, but it holds a 0, and the stretch `0` really has the sum 0. So `best = 0` gives the right answer by luck. The bug needs every value to be negative.
- **The loop stops at the first mismatch.** Tests 8, 9, ... are never made. The printed line holds everything you need: the input, the right answer and the wrong one.
- **The failing test is tiny.** With 2 values, the stretches are `-1`, `-3` and `-1 -3`, with sums -1, -3 and -4. The largest is -1, and a solution that prints 0 has picked an empty stretch.

In the player, the cells are the values of the current test, the variables show the test number and the 2 answers, and the output grows by 1 line per test. Before you press play, say what the fast solution prints for test 7, and why.
