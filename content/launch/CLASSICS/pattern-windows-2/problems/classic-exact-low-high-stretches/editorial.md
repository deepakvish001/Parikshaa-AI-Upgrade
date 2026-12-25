## Problem

**Count the stretches whose slowest reading is exactly lo and whose fastest is exactly hi.**

```text
Input         Output
6 1 5         12
3 1 5 2 1 5
```

With lo 1 and hi 5, the right ends at indexes 2 to 5 give 2, 2, 3 and 5 good starts, which add up to 12.

## Understand The Problem

- A stretch is a run of neighbouring readings.
- It must contain `lo` and `hi`, and nothing outside that range.
- Equal readings at different places make different stretches.

> **Note:** With 100000 equal readings the answer is about 5 billion, so use a 64-bit total.

## Coming Up With The Solution

### Example 1: a short line with one reading that is too slow

Take readings 4, 1, 2, 6, 2 with lo 2 and hi 6. The reading 1 at index 1 is bad. At index 3 the last 2 is at index 2 and the last 6 at index 3, so the starts are index 2 only: 1 way. At index 4 the last 2 is 4 and the last 6 is 3, so the starts are 2 and 3: 2 ways. The total is 3.

**Why this example?** A bad reading sits before both bounds, so it limits how far left a start may go.

### Brute force

Start at every index and extend to the right while tracking the smallest and largest value. That is about 5 billion steps for 100000 readings.

### Optimal

Look at all stretches that end at index `i`. A start is good when the stretch has no reading outside the range, so it is after the last bad index. It must also contain a `lo` and a `hi`, so it is at or before the earlier of their last positions. The good starts are one range, of size `max(0, min(atLo, atHi) - bad)`. Add it for every `i`.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-exact-low-high-stretch-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting that a reading below `lo` is bad too, or using else-if so one value cannot be both bounds.

**Fix the right end, and three remembered positions tell you every good left end.**
