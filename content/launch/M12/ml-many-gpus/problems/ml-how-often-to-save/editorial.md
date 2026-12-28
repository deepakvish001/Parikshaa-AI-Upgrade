## Problem

**Find the work between two saves that makes the expected time per hour of work smallest, and the best whole number of equal pieces for a given job.**

```text
Input        Output
2            9.344744239 1.279047420 11 127.913792017
100 50 1 2   7.663663364 2.026533544 5 81.090158838
40 20 2 5
```

In job 1 the slope of the slowdown is zero at 9.34 hours; 100 / 9.34 is 10.7, and 11 pieces cost less than 10.

## Understand The Problem

- A failure during the save loses the piece too.
- The gap does not depend on `work` or `restart`.
- Every piece has a save, so `n` pieces pay `n` saves.

> **Note:** The well-known rule √(2 · save · fail) gives 10 for job 1. It is close when a save is short beside the failure time, and poor when it is not.

## Coming Up With The Solution

### Example 1: save 6, fail 10

With c = 0.6 we need $1 - y = e^{-y - 0.6}$. At y = 0.7 the sides are 0.3 and 0.273; at 0.8 they are 0.2 and 0.247. The root is about 0.74, so the gap is 7.4 hours. The rule with the root gives 11, half as long again.

**Why this example?** Here one save takes more than half of the failure time, so the short rule breaks.

### Brute force

Try many gaps on a fine grid. For six right digits that means a million gaps for each job.

### Optimal

A piece of s hours survives with chance $e^{-s/\text{fail}}$. On average $e^{s/\text{fail}} - 1$ failures come first, and running plus restarts give $E = (\text{fail} + \text{restart})(e^{s/\text{fail}} - 1)$. The first factor does not move the best gap. Setting the slope of E/x to zero leaves $1 - y = e^{-y - c}$. Solve it for all jobs at once. The cost of `n` pieces has one valley, so compare the two whole numbers around work / gap.

## Writing The Solution

Read the input, call `plan_saves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: Rounding work / gap to the nearest whole number. The two costs cross below the middle.

**Save so often that one more hour of risk costs what one more save would.**
