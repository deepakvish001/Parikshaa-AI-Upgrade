## Problem

**Trucks in a range must not be earlier than trucks of that range ahead of them. Give sums of the times.**

```text
Input     Output
5 6       31
13020     24
2 2 3 5   37
3 1 5
1 1 4
3 3 5
1 4 5
3 1 5
```

The check moves trucks 2 and 3 to the time 9. The two flyovers then lift trucks 4 and 5 to 9, one after the other.

## Understand The Problem

- A flyover uses the times just before it, and only of trucks inside `l..r`.
- Equal times are fine: a truck may arrive together with the one ahead.

> **Note:** Times never get smaller.

## Coming Up With The Solution

### Example 1: one late truck

Take the times 2, 8, 3, 5, 9. There is one drop, between 8 and 3. Carry the largest time from the left: 2, then 8. Trucks 3 and 4 get 8. The last one has 9 already, so nothing changes from there on. Now there is no drop, and a second flyover does nothing.

**Why this example?** It shows that the work is at the drop, and that it is paid only once.

### Brute force

Walk over the group with the largest time so far. That is 500000 · 18000 = 9 billion steps.

### Optimal

Call a place a drop if its time is smaller than the one before. A flyover removes every drop of its range. A check adds at most one, right after `r`. The start has none, so there are at most `q` drops in all. In a block keep first, last, sum and "no drop". Pass the largest time from left to right. A block without drops stays as it is if its first time is not smaller, and is assigned if its last time is not larger. A block in between has one border, so it opens one path. Blocks with drops are opened too, and each drop pays for its own path of `log n` blocks.

## Writing The Solution

Read the input, call `exitTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:no-overtaking-flyover-times-run]]

The time complexity is O((n + q) log n) amortized and the extra space is O(n).

Common mistake: calling a block free of drops when its two halves are, without comparing the times at the middle.

**To prove an update cheap, look for the thing it destroys for good.**
