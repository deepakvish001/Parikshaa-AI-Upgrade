## Problem

**Count the stretches of days whose sum minus XOR is at most `k`.**

```text
Input     Output
4 2       6
1 2 3 1
```

In sample 1 the four single days count, and so do 1,2 (difference 0) and 3,1 (difference 2). That gives 6.

## Understand The Problem

- The XOR of a stretch is its sum with every carry thrown away.
- So `sum - XOR` is the value of the lost carries.
- A stretch of one day always has difference 0.

> **Note:** `k` and the sum can be far above 32 bits, and so can the answer.

## Coming Up With The Solution

### Example 1: one day added at a time

Take 6, 3, 5 with `k = 4`. The stretch 6 has difference 0. Adding 3 gives sum 9 and XOR 5, difference 4. Adding 5 gives sum 14 and XOR 0, difference 14, too big. Dropping 6 leaves 3,5 with sum 8 and XOR 6, difference 2.

**Why this example?** It shows the difference only rising as days join, and falling as they leave.

### Brute force

Try every first day and extend it. With 100000 days there are about 5 billion stretches, too many.

### Optimal

Adding `y` to a stretch with XOR `x` changes the difference by `y - ((x ^ y) - x)`, which equals `2 (x & y)`. That is never negative, so a longer stretch never has a smaller difference. For every right end the trusted left ends are all those from some point onward. Move the right end, and while the difference is above `k` remove the left day from the sum and XOR it out. Add the window length to the count.

## Writing The Solution

Read the input, call `trustedStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweet-seller-forgetful-calcula-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: thinking XOR makes a window impossible. XOR itself goes up and down, but `sum - XOR` does not.

**When a measure can only grow as a stretch grows, a window counts it.**
