## Problem

**Choose the start of a repair of `d` minutes so that as few students as possible are online during it, and take the earliest such start.**

```text
Input    Output
4 20 4   1 6
0 5
3 8
12 19
10 13
```

Students are online from 0-5, 3-8, 10-13 and 12-19. The window 6-9 touches only 3-8, so one student is disturbed.

## Understand The Problem

- Both `l_i` and `r_i` are online minutes, so touching at one minute already disturbs.
- The window must end by minute `T-1`.
- The day can have 10^9 minutes, far too many to try one by one.

> **Note:** A student is free of the repair only if he ends before it or begins after it, and these two groups never overlap.

## Coming Up With The Solution

### Example 1: a gap that is just long enough

Day of 9 minutes, repair of 3, students 0-2 and 6-8. From minute 0 the first student is hit. Minute 3 is right after he ends: window 3-5 meets nobody. The answer is 0 students at minute 3.

**Why this example?** The best start sits exactly where a student has just left, which is why only those minutes need a check.

### Brute force

Try every start and check every student. With T = 10^9 and n = 40000 this is about 4 · 10^13 checks.

### Optimal

Disturbed = `n` - (ends before `s`) - (starts after `s+d-1`). Sort the starts and the ends to get both by binary search. If moving the start one minute earlier makes things no worse, then `s` is not the earliest best. It gets worse only when some student's last minute is `s-1`. So try only `0` and every `r_i + 1` that still fits.

## Writing The Solution

Read the input, call `quietWindow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-wifi-repair-fewest-cut-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting minute 0, or counting a student who ends exactly at `s` as finished.

**When a window can slide, ask at which positions the count can change in your favour.**
