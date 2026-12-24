## Problem

**Close one road so that the two groups of villages are as equal as possible, and give the difference.**

```text
Input                 Output
7                     20
10 20 30 5 15 -1 40
```

All villages together hold 120 people. The group under village 30 holds 70, and the rest hold 50. No other road does better than 20.

## Understand The Problem

- Each number is the people of one village.
- Closing a road cuts off one village together with everything below it.
- The answer is a difference, so it is never negative.

> **Note:** You must close a road, even if that makes the groups very unequal.

## Coming Up With The Solution

### Example 1: a short line with a big end

Take `6 2 -1 9`. The villages form a line: 6, then 2, then 9, and the total is 17. Cutting above the 9 gives 9 and 8, a difference of 1. Cutting above the 2 gives 11 and 6, a difference of 5. The answer is 1.

**Why this example?** The best road is the deeper one, not the one next to the district town.

### Brute force

For every road, walk the part below it and add up the people. A long line of 10^4 villages needs about 5 * 10^7 additions, which is far too slow in Python.

### Optimal

The group cut off by a road is a whole subtree. If it holds `s` people out of `total`, the difference is `|total - 2 * s|`. A bottom-up walk gives every subtree sum once: the village's own people plus the sums of its two sides. The last sum found is the total. Try every other sum with the formula and keep the smallest. This is O(n).

## Writing The Solution

Read the input, call `smallestGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shut-one-road-two-even-halves-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: including the top village as a choice, although no road lies above it, or trying only the roads at the top.

**Cutting an edge of a tree always splits off exactly one subtree.**
