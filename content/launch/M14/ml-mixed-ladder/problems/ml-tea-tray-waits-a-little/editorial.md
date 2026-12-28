## Problem

**Follow the boy through the day and report the usual wait, the slow wait and how full his trays were.**

```text
Input       Output
2           3 10 0.666667
4 2 10 5    5 9 0.833333
0 3 4 20
5 3 0 10
1 1 2 5 6
```

The trays leave at 3, 14 and 30 with 2, 1 and 1 cups; the waits are 0, 3, 10, 10.

## Understand The Problem

- The boy leaves only when he is at the counter.
- The oldest cup alone decides when the patience ends.
- An order in the leaving second still goes along if there is room.

> **Note:** Servers for large models work this way. They collect requests for a few milliseconds, because one full group costs hardly more than one request.

## Coming Up With The Solution

### Example 1: a tray of 3

Patience 4, trip 10, orders at 0, 1, 6, 7, 12. The third order comes at 6, but the patience of the first ends at 4: leave at 4 with two cups. Back at 14. By then 6, 7 and 12 wait, a full tray: leave at 14. The waits are 4, 3, 8, 7, 2.

**Why this example?** The first trip is started by patience and the second by the boy's return.

### Brute force

Go through every second. With a million seconds and long queues that wastes most steps on moments when nothing happens.

### Optimal

The oldest cup left fixes the trip. Its patience ends at one second, the tray fills when the cup `cups - 1` places later comes in; take the earlier one, but not before the boy is back. A binary search finds the orders up to that second. Then sort the waits and read the places with whole-number rounding up.

## Writing The Solution

Read the input, call `tray_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Starting a new tray while the boy is still away. The waits then look fine exactly when the counter is busiest.

**Jump to the next moment that matters, not to the next second.**
