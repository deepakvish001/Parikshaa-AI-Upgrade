## Problem

**Find the largest number of crystals, and the days that can be closed without making it smaller.**

```text
Input   Output
7 6     6
1 1     0111100
2 5
3 5
3 5
6 7
7 7
```

The plan fills days 1, 2, 3, 4, 6 and 7. Day 5 is empty, and the crystals of days 2, 3 and 4 can all move there. The crystals of days 1, 6 and 7 cannot, so those days are needed.

## Understand The Problem

- Closing a day lets you plan again from the start; you do not have to keep the old plan.
- Some crystals may stay out of every plan. Compare with `M`, not with `m`.
- A day that no crystal wants is harmless.

> **Note:** Any largest plan gives the same marks. So make the one that is easy to build.

## Coming Up With The Solution

### Example 1: a chain of two moves

Take 3 days and two crystals with windows 1-2 and 2-3. The plan puts them on days 1 and 2, and day 3 is empty. The crystal of day 2 can move to day 3, so day 2 is harmless. The crystal of day 1 cannot reach day 3, but it can move to day 2 after that. So day 1 is harmless too. The answer is `2` and `111`.

**Why this example?** Day 1 has no direct way to the empty day. Only the chain shows that it is harmless.

### Brute force

Close each day and plan again. With 60000 days this makes 60000 plans of 60000 days each, billions of steps.

### Optimal

On each day grow the ready crystal with the earliest last day; this gives a largest plan. A busy day is harmless exactly when a chain of moves leads from it to an empty day. So search backwards from the empty days: from day `f`, mark each unmarked day whose crystal has `l ≤ f ≤ r`. Keep the crystals sorted by `l` in a tree with the largest `r`. The leftmost one with `r ≥ f` is the only one to check. After it is found, take it out.

## Writing The Solution

Read the input, call `closableDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crystal-days-you-may-close-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: Testing only if a crystal can go straight to an empty day.

**A day can be removed exactly when a chain of moves connects it to an empty day.**
