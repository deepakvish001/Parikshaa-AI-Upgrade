## Problem

**List every different sequence of two or more numbers, in stop order, that never goes down.**

```text
Input   Output
3       3 5
3 5 5   3 5 5
        5 5
```

With 3 5 5 you can take 3 with one 5, 3 with both 5s, or the two 5s. That gives three different sequences.

## Understand The Problem

- The order of the stops must stay; you may only skip stops.
- Equal neighbours are fine, a fall is not.
- Sequences are compared by their numbers, not by the stops they use.

> **Note:** Sorting the array would destroy the order of the stops, so the usual trick of skipping equal neighbours does not work here.

## Coming Up With The Solution

### Example 1: a repeat that is far away

Take 2 4 3 4. Start with 2. The next value may be 4, 3, or 4 again, but the second 4 is already used at this depth, so it is skipped. Under 2 4 we can still add the later 4, giving 2 4 4. Under 2 3 we add 4, giving 2 3 4.

**Why this example?** The two 4s are not next to each other, so only a set at each depth notices the repeat.

### Brute force

Make all 2^n groups of positions, keep the never falling ones, and drop repeats with a set. It works for 15 numbers, but storing and comparing whole rows costs much more than needed.

### Optimal

Grow a path one value at a time from a start index. At one depth, a value should be tried only once, at its first possible place, because that place leaves the most stops for later. So keep a fresh set of used values in every call. Save the path whenever it has at least two numbers.

## Writing The Solution

Read the input, call `listRising`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-bus-never-falling-pick-run]]

The time complexity is O(2^n · n) and the extra space is O(n) besides the output.

Common mistake: skipping `a[i] == a[i-1]` as in sorted arrays. In 4 1 4 the two 4s are apart and both would start the same sequences.

**In an unsorted array, remember used values per depth.**
