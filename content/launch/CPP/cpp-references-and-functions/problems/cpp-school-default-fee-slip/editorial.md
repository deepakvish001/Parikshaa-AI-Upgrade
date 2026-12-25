## Problem

**How can one function `fee` accept a slip with one, two, three or four filled boxes?**

```text
Input   Output
2       2970
1 2     990
2 2 1   3960
```

Class 2 pays 590 a month as tuition. The first slip has only the class, so the call is `fee(2)`: 3 months, no concession, bus 400, giving 2970. The second slip writes 1 month, giving 990. The total is 3960.

## Understand The Problem

- `k` says how many boxes are filled; the boxes are always filled from the left.
- A bus charge of `0` that is written is used as it is.

> **Note:** the concession is on tuition only and is rounded for one month.

## Coming Up With The Solution

### Example 1: a slip with a concession

Take `3 4 2 7`: class 4, 2 months, 7 per cent. Tuition is 680 and 7 per cent of it is 47.6, rounded down to 47. The bus is not written, so it is 400. One month costs 680 - 47 + 400 = 1033, and two months cost 2066.

**Why this example?** it uses a default and needs rounding at the same time.

### Brute force

Write four functions or four copies of the formula, one for each number of boxes. It works, but a change in the formula must be made four times, and one missed copy gives a different fee for the same child.

### Optimal

Put the default values in the header: `months = 3`, `percent = 0`, `bus = 400`. When a call has fewer arguments, the compiler adds the missing defaults from the right end, so only trailing parameters can be skipped. In the body compute the tuition, take `tuition * percent / 100` as integer division for one month, and multiply the monthly amount by `months`. The largest total is far inside `long long`.

## Writing The Solution

Read the input, call `fee`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: applying the percentage to the whole bill of all months, which rounds only once and differs by a few rupees.

**A default argument is one function doing the work of several calls.**
