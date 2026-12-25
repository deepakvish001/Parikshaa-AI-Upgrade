## Problem

**Find the longest time in the day when every screen is idle, counting cleaning as busy.**

```text
Input     Output
4 100 5   15
40 50
10 20
12 18
70 90
```

Each show is stretched by 5 minutes. Sorted by start, the gaps are 10 before the first, 15 between 25 and 40, 15 between 55 and 70, and 5 at the end.

## Understand The Problem

- A screen is busy from `s` to `e + c`.
- Busy times of different screens may overlap or contain each other.
- Time before the first show and after the last one counts too.

> **Note:** Cleaning may run past `T`; then there is simply no free time at the end.

## Coming Up With The Solution

### Example 1: one long show hiding a short one

Take a day of 50 minutes, no cleaning, and shows 0 to 30, 5 to 10, 40 to 45. The busy end is 30 after the first two, not 10. So the gap before 40 is 10, and the evening gap is 5.

**Why this example?** The short show ends early, but the long one is still running. This breaks a solution that looks only at the previous show.

### Brute force

A free stretch can only start at 0 or where a busy time ends. Test each such point against all shows. For 40000 shows this is about 10^9 checks.

### Optimal

Sort the shows by start. Keep `reach`, the latest moment any screen seen so far is busy. When the next show starts after `reach`, the difference is a free stretch. Then raise `reach` to `e + c` if that is larger. After the loop, compare with `T - reach`.

## Writing The Solution

Read the input, call `longestQuiet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:multiplex-quiet-repair-window-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: setting `reach` to the end of the latest show instead of the maximum, so a gap is counted while another screen still runs.

**After sorting by start, only the farthest end matters.**
