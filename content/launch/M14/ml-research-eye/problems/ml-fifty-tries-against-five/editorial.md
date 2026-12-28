## Problem

**Find each side's average best of `b` random trials, and the first equal budgets at which our model is ahead and behind.**

```text
Input                     Output
1                         73.333333 72.000000 2 1
4 2 0 2 2
50.00 60.00 90.00 50.00
70.00 72.00
```

One try of ours averages 62.5 against 71. The best of two different tries averages 73.33 against 72, so the order turns at budget 2.

## Understand The Problem

- The budget is the same for both sides, whatever the logs' lengths are.
- `again` decides whether a trial may be drawn twice.
- Two budgets are asked, because the lead can change several times.

> **Note:** A steady model wins at small budgets, a model with a few very good settings wins at large ones. Neither report is wrong, only incomplete.

## Coming Up With The Solution

### Example 1: three trials, two drawn

Scores 10, 40, 70, two different trials. The best is at most 40 in one of three pairs, and never only 10. So the chances of 10, 40, 70 are 0, 1/3, 2/3 and the average is 60. If a trial may repeat, they are 1/9, 3/9, 5/9 and the average is 53.33.

**Why this example?** It shows both ways of drawing on the same three numbers.

### Brute force

List every draw. With 50 trials and budget 5 there are already 2 million sets, and with budget 20 far too many.

### Optimal

Sort, and let $F_b(i)$ be the chance that all `b` draws lie among the lowest `i`. It starts as $i/n$. The next draw multiplies it by $i/n$, or by $(i-b)/(n-b)$ when trials must differ. The differences of `F` times the sorted scores give $E(b)$. One pass gives all budgets.

## Writing The Solution

Read the input, call `fair_tuning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) (log n + top)) and the extra space is O(n + m).

Common mistake: Searching the turning point by halving. The gap need not change sign only once.

**Never compare two bests without comparing how many tries stand behind them.**
