## Problem

**Add the absent days of every leave that has at least k of them.**

```text
Input    Output
3        3
AAHAPA
```

A holiday sits inside the first leave of `AAHAPA` and does not split it.

## Understand The Problem

- `P` is the only letter that ends a leave.
- `H` neither adds a day nor ends the leave.
- A paid leave is paid for all its absent days.

> **Note:** The last leave may run to the last day.

## Coming Up With The Solution

### Example 1: a holiday in the middle

With `k = 2` and `PAHAPAH`, the first leave has 2 absent days and is paid. The second has 1 and is not. The answer is 2.

**Why this example?** It has both a holiday inside a leave and a short leave at the end.

### Brute force

For each absent day walk left and right to measure its leave. It is quadratic.

### Optimal

Keep one counter for the current leave. Add 1 at `A` and do nothing at `H`. At `P`, add the counter to the total if it is at least `k` and reset it. After the loop do this once more, or put an extra `P` at the end.

## Writing The Solution

Read the input, call `rebateDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-rebate-leave-days-count-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting the leave that is still open after the last day.

**When scanning runs, always close the last one.**
