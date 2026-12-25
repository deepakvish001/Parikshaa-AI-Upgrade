## Problem

**Find the first minute when the fixed lamps and the k lanterns together light every cell.**

```text
Input    Output
10 2 1   2
2 0
9 1
```

At minute 2 only cells 5 to 7 stay dark, and one lantern of width 5 covers them.

## Understand The Problem

- Light never shrinks, so a minute that works stays working afterwards.
- A lamp with a start minute later than `t` gives nothing at minute `t`.
- A lantern at minute `t` covers a block of `2t + 1` cells.

> **Note:** A lantern does not care whether some cells under it are already lit.

## Coming Up With The Solution

### Example 1: two small gaps and one lantern

Take 9 cells with lamps in cells 1, 5 and 9, all on from minute 0, and one lantern. At minute 1 the dark cells are 3 and 7. A lantern of width 3 cannot hold both. At minute 2 nothing is dark, so the answer is 2.

**Why this example?** It shows that gaps far apart need separate lanterns, while close gaps could share one.

### Brute force

Try every minute and mark every cell. With cells and minutes up to a billion this never finishes.

### Optimal

Binary search the minute between 0 and the earliest start plus L. For a minute `t` every lit interval starts at `x + s - t`, so one sort by `x + s` serves all minutes. Sweep the lamps in that order and keep how far the light reaches. Each dark gap is filled from its left end with lanterns side by side. The last lantern may stick out past the gap, so keep its reach and skip the cells it already covers in the next gap. Filling from the leftmost dark cell is best, because any lantern that covers that cell can be moved right until it starts there without losing anything.

## Writing The Solution

Read the input, call `firstBrightMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dark-channel-and-spare-lantern-run]]

The time complexity is O(n log n + n log(L + max s)) and the extra space is O(n).

Common mistake: rounding up each gap on its own, which can ask for two lanterns where one is enough.

**Search the time, then cover greedily from the left and carry the overhang.**
