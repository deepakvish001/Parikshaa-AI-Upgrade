**Part 1: sit the 2 practice contests.** This chapter's 12 problems are 2 fixed sets of 6. Treat each set as 1 round.

| Set A | Set B | Minutes |
|---|---|---|
| A1 `ticket-lead-changes` | B1 `odd-even-stairs` | 8 |
| A2 `double-letter-trim` | B2 `run-length-check` | 10 |
| A3 `shelf-gap-groups` | B3 `one-change-distinct` | 15 |
| A4 `pair-total-count` | B4 `two-seat-boats` | 20 |
| A5 `range-rainfall-queries` | B5 `halve-the-largest` | 25 |
| A6 `budget-basket-queries` | B6 `longest-budget-stretch` | 30 |

The suggested times add up to 108 minutes; a 2-hour block leaves 12 for checks.

1. Pick a quiet 2-hour slot. Set the Studio countdown timer to 120 minutes and start it.
2. Skim all 6 statements (5 minutes), then go from problem 1 to 6, unless a later one is clearly easier for you.
3. The suggested time is your move-on rule.
4. No hints and no searching while the timer runs; do the limits check before every submit.
5. When the timer ends, stop. Note the solved count, minutes and wrong tries.
6. Within 24 hours, upsolve: 20 more minutes alone, then hint 1, then the next hint, then the solution. Write 1 error-log row per WA, TLE or unsolved problem.

Sit set B a few days later and compare: more solved, fewer wrong tries?

**Part 2: the graded warm-up, the passing streak.** Each test gives a pass mark k and n scores. Print the length of the longest block of neighbouring scores that are all at least k.

The starter keeps 2 counters outside `solve()`. It passes both samples and fails the hidden tests, which put many tests in a row. Find the bug.
