## Problem

**Flows are capped and raised on ranges at given minutes. Find how many cars have passed over a range so far.**

```text
Input       Output
3 5         46
4 9 1       44
1 2 1 3 4   85
3 4 1 3
2 5 2 3 3
3 7 2 2
3 7 1 3
```

The cap at minute 2 touches only stretch 2, because the other flows are 4 or less. So the road gives 14 cars a minute at first and then 9.

## Understand The Problem

- A cap changes only the flows above `x`, and they may drop by different amounts.
- After a cap a flow may grow past `x` again.

> **Note:** The minutes can be far apart, up to 100000. Only the events matter, not the minutes between them.

## Coming Up With The Solution

### Example 1: one stretch with two changes

A stretch has flow 8. At minute 3 it drops to 5, and at minute 10 it grows to 6. The debt is `3 · (-3) + 10 · 1 = 1`. At minute 12 the formula gives `12 · 6 − 1 = 71`. By hand it is 24 + 35 + 12 = 71.

**Why this example?** The formula uses only the present flow and one saved number, and still knows the whole past.

### Brute force

Move the count of every stretch forward at every event. That is 40000 · 20000 = 800 million steps.

### Optimal

Keep `debt`, the sum of (minute · change). The total at minute `T` is `T · flow − debt`, and the same holds for sums over blocks. Now an event is only an addition to flows and debts. For a cap, each block knows its largest flow, its second largest and the count of the largest. If the cap is between them, the drop is one number for the whole largest group. Send it as a tag for that group only. If the cap is not above the second largest, go down: groups merge there, and this pays for the extra steps.

## Writing The Solution

Read the input, call `carTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:capped-road-car-totals-run]]

The time complexity is O((n + q log n) log n) amortized and the extra space is O(n).

Common mistake: giving the tag of the largest group to both children. Only a child that holds the block's largest flow may take it.

**A sum over time is the present value times the clock, minus a debt that only changes when the value does.**
