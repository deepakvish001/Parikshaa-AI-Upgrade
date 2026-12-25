## Problem

**Find the longest stretch of bills with exactly twice as many UPI bills as cash bills, and where it starts.**

```text
Input    Output
CCUUCU   3 2
```

The log is `CCUUCU`. Bills 2 to 4 hold one `C` and two `U`. No longer stretch keeps that balance, and no good stretch of length 3 starts earlier.

## Understand The Problem

- Each letter is one bill, and a stretch is a run of neighbouring bills.
- The condition is `U = 2 × C` inside the stretch, not in the whole log.
- The answer is the length first and the start second, or `0 0`.

> **Note:** A stretch that works always has a length that is a multiple of 3, but checking only lengths is not enough, because the order of the letters changes the counts.

## Coming Up With The Solution

### Example 1: one cash bill between UPI bills

Take `UUC`. The running total goes 1, 2, 0. It started at 0 before the first bill, so all three bills form a good stretch of length 3 starting at 1.

**Why this example?** It shows why the total before the first bill must be remembered.

### Brute force

Try every start and every end while counting both letters. With 100000 bills this is about 5 billion pairs, which is far too slow.

### Optimal

Give `U` the value +1 and `C` the value -2. A stretch is good exactly when its values add up to zero, which happens when the running total is equal before and after it. Walk once. Store the first position of each total. When a total appears again, the distance to its first position is a candidate. Replace the best only when the candidate is strictly longer, so the earliest start wins.

## Writing The Solution

Read the input, call `fairStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stationery-shop-two-upi-per-ca-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using -1 for cash. That finds equal counts, which is a different question.

**Turn a ratio into weights, and the question becomes a zero-sum stretch.**
