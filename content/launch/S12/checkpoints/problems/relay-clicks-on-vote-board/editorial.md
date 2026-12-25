## Problem

**Count how many bars switch while the board counts from a to b.**

```text
Input   Output
18 21   12
```

From 18 to 21 the last digit takes 1, 2 and 4 clicks, and the first digit takes 5 once.

## Understand The Problem

- Each place clicks on its own.
- A dark place has no bars on, unlike a shown 0.
- The answer reaches about 3·10^15, so use 64 bits.

> **Note:** The units place is never dark, even for the count 0.

## Coming Up With The Solution

### Example 1: from 98 to 101

98 to 99 changes 8 to 9, 1 click. 99 to 100 changes both 9s to 0, 2 clicks each, and lights a new 1, 2 clicks: 6 in all. 100 to 101 changes 0 to 1, 4 clicks. The total is 11.

**Why this example?** It shows the dark place lighting up and two places rolling over at once.

### Brute force

Draw every number and compare: up to 10^15 numbers, which is far too slow.

### Optimal

Let `f(m)` be the clicks from 0 to m; the answer is `f(b) − f(a)`. The place of value p moves every p votes, so `m // p` times. The moves cost 4, 5, 2, 3, 3, 1, 5, 4, 1, 2 in a circle, 30 a round. Add full rounds and the leftover. For p above 1 the first move starts dark and costs 2 instead of 4.

## Writing The Solution

Read the input, call `boardClicks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:relay-clicks-on-vote-board-run]]

The time complexity is O(log b) and the extra space is O(1).

Common mistake: treating dark as 0, or taking off 2 in every round. It happens only once for each place.

**Count changes place by place, and treat the first time on its own.**
