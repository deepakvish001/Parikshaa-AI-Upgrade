## Problem

**Choose working days for the largest total, never three in a row.**

```text
Input       Output
5           24
5 9 8 1 7
```

Offers are 5, 9, 8, 1, 7. Days 2, 3 and 5 give 24. Adding day 1 would make three days in a row, and days 1, 2, 4 and 5 give only 22.

## Understand The Problem

- `earn[i]` is the money for working day `i`.
- Resting earns 0.
- Two working days in a row are fine, three are not.

> **Note:** Offers are all positive, but working every day is still not allowed.

## Coming Up With The Solution

### Example 1: a big pair and a small day

Take 6, 2, 6, 6. The states after each day are (rest, one, two): (0, 6, 0), (6, 2, 8), (8, 12, 8), (12, 14, 18). The answer is 18, from days 1, 3 and 4.

**Why this example?** The small second day is the natural place to rest, and the states find it without any rule about where to rest.

### Brute force

Try every set of days, throw away sets with three in a row, and keep the best sum. That is 2^n sets.

### Optimal

Whether you may work today depends only on the length of the current run of working days: 0, 1 or 2. Keep the best total for each. Resting today can follow any of them, so the new `rest` is their maximum. Working today adds the offer to `rest` (the run becomes 1) or to `one` (the run becomes 2). A run of 2 cannot grow. The answer is the largest of the three at the end.

## Writing The Solution

Read the input, call `bestStitching`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stitching-never-three-days-str-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: resting on every third day by a fixed pattern, or letting a rest day forget the plans with a run of two.

**When a rule limits a run, make the run length part of the state.**
