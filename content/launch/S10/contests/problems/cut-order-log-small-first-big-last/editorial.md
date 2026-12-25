## Problem

**Count the splits of the log where every shift starts with its smallest bill and ends with its largest.**

```text
Input     Output
4         5
1 3 2 4
```

In `1 3 2 4` the shift `3 2` breaks the rules, so the only long shifts are `1 3`, `2 4` and the whole log.

## Understand The Problem

- Both rules are about one shift only, so splits can be counted shift by shift.
- Equal bills are allowed at both ends.
- The answer is taken modulo `1000000007`.

> **Note:** Single orders are always clean shifts.

## Coming Up With The Solution

### Example 1: a shift blocked in the middle

Take `2 8 5 6`. For the last order 6, the bill 8 is larger, so the last shift must start after it: at 5 or at 6. Both pass, since 5 is not larger than 6. The first two orders `2 8` have 2 ways, so the shift `5 6` adds 2. The first three orders `2 8 5` have 2 ways, so `6` alone adds 2. The total is 4.

**Why this example?** It shows both rules: the wall at 8 and the choice of starts after it.

### Brute force

Try every start for every end. That is about `5·10^9` steps for a rising log of 100000 orders.

### Optimal

Let `ways[i]` count the first `i` orders. A start `s` for a shift ending at `i` needs no smaller bill after it, which means `s` is on the stack of increasing minima, and no larger bill than `bill[i]`, which means `s` comes after the last larger bill. Keep both stacks. Beside the first one keep prefix sums of the `ways` before each start. Binary search for the wall and subtract.

## Writing The Solution

Read the input, call `shiftSplits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cut-order-log-small-first-big-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: getting equal bills wrong: a start with the same bill must stay, and an earlier bill equal to the last one must not block.

**When one end condition is a stack and the other is a wall, prefix sums on the stack finish the job.**
