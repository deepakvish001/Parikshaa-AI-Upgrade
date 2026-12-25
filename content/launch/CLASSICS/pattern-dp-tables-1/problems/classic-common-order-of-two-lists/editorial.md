## Problem

**Find the most stations that both trains visit in the same order.**

```text
Input       Output
5 5         3
5 2 8 9 4
2 9 5 8 4
```

On the second route, stations 2, 8 and 4 stand at positions 0, 3 and 4, which rise. No choice of four stations rises.

## Understand The Problem

- `a` and `b` are routes, so their order matters.
- No code appears twice inside one route.
- With no shared station the answer is 0.

> **Note:** The station codes themselves say nothing about order. Only positions do.

## Coming Up With The Solution

### Example 1: one station that goes too early

Let the first route be 6, 1, 2, 3 and the second be 1, 2, 3, 6. The positions of the first route are 3, 0, 1, 2. Taking 3 first gives only one station. The ends become 3, then 0, then 0 and 1, then 0, 1 and 2, so the answer is 3.

**Why this example?** It shows that taking a station as soon as possible can block many others.

### Brute force

Try every group of stations of the first route and check it on the second. That is exponential. The table over both prefixes is better, yet 60000 by 60000 is 3.6 billion cells.

### Optimal

A station appears once on the second route, so replace it by its position there. A choice has the same order on both routes exactly when these positions rise. Keep for every length the smallest position a rising choice can end at. This list is sorted, so binary search finds the first end that is not smaller than the new position, and you replace it or add a new one. The list length is the answer.

## Writing The Solution

Read the input, call `sharedStops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-common-order-of-two-li-run]]

The time complexity is O((n + m) · log n) and the extra space is O(n + m).

Common mistake: comparing the station codes instead of their positions.

**No repeats turns a two-list question into a one-list question.**
