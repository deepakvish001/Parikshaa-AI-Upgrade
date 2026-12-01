Worked examples 1 to 3 are in earlier sections. The 4th reads its tests from the input.

Salim runs a sugarcane juice cart in Lucknow. Each day has a profit in rupees, and a rainy day is a loss (a negative number). The first line gives the number of tests. Each test gives n and k, then n profits. For each test, the program prints the number of windows, the best k days in a row and the worst, each with its first day.

| test | what it checks | windows | best | worst |
|---|---|---|---|---|
| 1 | a normal mix | 6 | 1000 from day 3 | 710 from day 1 |
| 2 | every day is a loss | 4 | -340 from day 4 | -570 from day 2 |
| 3 | k = n | 1 | 525 from day 1 | 525 from day 1 |
| 4 | k = 1 | 4 | 130 from day 3 | -20 from day 2 |

Test 2 is why `best` starts from the first window and not from 0. A start of 0 would print a best of 0, which no window has.

Test 3 has 1 window, so the slide loop never runs.

Test 4 has a tie: days 2 and 4 both lose 20. The program uses `<`, not `<=`, so the first of them wins.

> **Note:** Always try k = 1 and k = n. They are the 2 ends of the window size, and both are common hidden tests.
