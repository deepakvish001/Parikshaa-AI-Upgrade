## Problem

**Count the pairs whose sum is divisible by `k` and whose difference is divisible by `m`.**

```text
Input          Output
6 5 2          3
1 9 4 11 3 7
```

In sample 1 the pairs (1, 9), (9, 11) and (3, 7) pass both rules. Other pairs fail at least one of them, so the answer is 3.

## Understand The Problem

- The pair is unordered: (1, 9) and (9, 1) are one pair.
- Equal roll numbers of two students still make a pair if both rules hold.
- The difference can be taken in either order, because `-x` is divisible by `m` exactly when `x` is.

> **Note:** A remainder `x mod d` is what is left after taking out all full groups of `d`; here it is always from `0` to `d - 1`.

## Coming Up With The Solution

### Example 1: two rules at once

Take `k = 3`, `m = 2` and rolls 1, 5, 4. Roll 1 asks for remainders (2, 1) and finds nobody. Roll 5 asks for (1, 1) and finds roll 1. Roll 4 asks for (2, 0) and finds nobody, because roll 5 is odd. There is 1 pair.

**Why this example?** Roll 4 and roll 5 pass the sum rule but not the difference rule.

### Brute force

Test all pairs. With 100000 students there are about 5 billion pairs, which is too slow.

### Optimal

If `a + b = k · t`, then `b` leaves the same remainder as `-a` when divided by `k`. If `a - b = m · s`, then `a` and `b` leave the same remainder by `m`. The reverse is also true in both cases. So the partner of `a` is described fully by the key `((-a) mod k, a mod m)`. Walk the list, add the number of earlier students with that key, then store the own key `(a mod k, a mod m)`.

## Writing The Solution

Read the input, call `countRoomPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hostel-roommate-sum-diff-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: writing the partner remainder as `k - a mod k`. It gives `k` for a multiple of `k`, and no student has that remainder.

**Two remainder rules on the partner make one combined key.**
