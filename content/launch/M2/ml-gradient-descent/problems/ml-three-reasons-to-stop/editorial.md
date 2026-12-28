## Problem

**Find the first step where one of three stopping rules holds, and name the rule.**

```text
Input                  Output
2                      progress 3
6 2 2 5 0.5 0.1        progress 4
9 6 5.95 5.92 5 4.99
3 4
2 2
0.4 0.4
1 0
0.3 0.3
0 0
5 1 2 4 0.01 0.1
4 3 3.05 3.04 3.02
2
1
1
1
1
```

In case 1 the loss falls by 0.05 and then 0.03, both below 0.1, so two small changes in a row are complete at step 3.

## Understand The Problem

- Step 0 can already stop the run by `slope` or by `limit`.
- The change from step `i − 1` to `i` belongs to step `i`.
- A rise breaks the row of small changes.

> **Note:** Each rule covers a weakness of the others. The slope rule may wait for ever on a noisy run, the progress rule can be fooled by a level shelf, and the limit only guards the bill.

## Coming Up With The Solution

### Example 1: a run with one bump

Losses 5, 4.99, 5.01, 5, 4.99 with tol_gain 0.1 and patience 2. Step 1 is small, count 1. Step 2 is a rise, count 0. Step 3 is small, count 1. Step 4 is small, count 2: stop at step 4.

**Why this example?** Counting the rise as small would stop at step 2, in the middle of a jump.

### Brute force

At each step look back over the last `patience` changes again. With 20,000 steps and a patience of 1000 that can be 20 million looks.

### Optimal

Ask each rule alone for its first step. For `slope`, take the length of each row and find the first one below the tolerance. For `progress`, count how far each change is from the last one that was not small; the first count that reaches `patience` gives the step. `limit` is `cap`. The smallest of the three wins, and the list order settles ties.

## Writing The Solution

Read the input, call `why_stop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * d) and the extra space is O(m).

Common mistake: Writing only `fall < tol_gain`. A loss that jumps up has a negative fall, and a run in trouble is reported as finished.

**Three first hits, one smallest.**
