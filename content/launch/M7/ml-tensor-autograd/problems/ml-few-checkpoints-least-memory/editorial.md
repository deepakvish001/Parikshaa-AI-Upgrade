## Problem

**Choose which sheets of a chain stay on the shelf, so that the largest load of the way back is as small as possible.**

```text
Input         Output
1             12 3
6             0 3 5
4 3 5 2 6 1
```

With the sheets 0, 3 and 5 kept the loads are 12, 12 and 7. Keeping only 0 and 3 would end with 4 + 2 + 6 + 1 = 13.

## Understand The Problem

- A kept sheet costs its place in every later stretch, not only its own.
- The last stretch is never made again; it is still there from the way out.

> **Note:** Each sheet is made again at most once, so the extra work is less than one more way out.

## Coming Up With The Solution

### Example 1: a small chain

Take the sizes 2, 5, 1, 5, 1 and a shelf of 8. Sheet 0 has the total 2. Sheet 1 can be kept with 7. Sheet 2 follows sheet 0 over the 5 between them, 2 + 5 = 7 fits: total 3. Sheet 3 follows sheet 2 with total 8. Sheet 4 follows sheet 2, 3 + 5 = 8 fits: total 4. The end follows sheet 4. So 8 is enough with 0, 2 and 4.

**Why this example?** Sheet 1 would be possible too, but its total 7 blocks everything later.

### Brute force

Try all sets of kept sheets. Already 40 sheets give 2 to the power 39 sets.

### Optimal

Ask for a fixed `M` whether it is enough. The future only sees the newest kept sheet and the total of all kept ones, and a smaller total is always at least as good. So store for each sheet its own size plus the least total among the earlier sheets whose stretch up to it fits. That stretch only grows, so a sheet that fails is thrown out for good, and a heap by total gives the best one left. Halving finds the least `M`.

## Writing The Solution

Read the input, call `least_shelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n log S) and the extra space is O(n).

Common mistake: Making every stretch as long as it can be. The sheet after it may be huge, and it then lies on the shelf for all later stretches.

**A kept sheet is rent paid until the way back passes it.**
