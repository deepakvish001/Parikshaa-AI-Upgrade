## Problem

**Choose how often each neighbouring pair is turned so that every mark becomes 0 with the fewest turns.**

```text
Input         Output
1             7 0 6 0 5 1
6 10
2 3 4 4 5 4
```

With counts 7 0 6 0 5 1 every screw moves to mark 0. A total of 39 turns also works, but it is not the best.

## Understand The Problem

- A count of `m` or more is never useful, because `m` turns of one pair change nothing.
- The order of turns does not matter, only the counts.
- Screw `i` is touched by pair `i−1` and pair `i`.

> **Note:** The total can reach about `6·10^13`, so sums need 64 bits.

## Coming Up With The Solution

### Example 1: four dials

Take 4 screws with m = 10 and marks 7 5 3 5. The needed turns are 3 5 7 5. With pair 4 turned t times, pair 1 gets 3 − t, pair 2 gets 2 + t, pair 3 gets 5 − t, and the last screw gives t again. At t = 0 the total is 10.

**Why this example?** It shows that one choice fixes all the others, and that the last equation is true by itself for this even ring.

### Brute force

Try every count for every pair. That is m^n choices.

### Optimal

Call the count of pair n `t`. Going around, count `i` is `c_i − t` or `c_i + t` in turn. For odd n the closing equation is `2t = c_n` mod m, with at most two roots. For even n it is `c_n = 0`, and every t works. Then plus and minus terms are equally many, so the total stays level except at wraps: it jumps up by m when a minus term wraps and down by m when a plus term wraps. The best t is 0 or a downward jump. Sort both lists and count with two pointers.

## Writing The Solution

Read the input, call `screwTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-clamp-screws-zero-marks-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping t = 0, or forgetting the second root when m is even.

**A ring of equations often has one free number, and the cost changes only at a few values of it.**
