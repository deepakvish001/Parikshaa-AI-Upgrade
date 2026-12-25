## Problem

**Find the lightest-front row that exchanges of pairs with total weight at most `W` can reach.**

```text
Input       Output
5 10        2 3 9 5 6
6 3 9 2 5
```

The lightest bar weighs 2. Bars 6, 3, 2 and 5 can each be carried with it, bar 9 cannot. So four stands receive 2, 3, 5, 6 in order and 9 stays third.

## Understand The Problem

- An exchange is between any two stands, not only neighbours.
- The limit is on the two bars being carried, so it depends on weights, not places.
- A bar that cannot be carried with the lightest one cannot be carried with any bar.

> **Note:** Two bars that can never be exchanged directly can still swap places.

## Coming Up With The Solution

### Example 1: a helper in the middle

Take `W` = 10 and weights 8, 9, 1. Exchange 8 with 1, giving 1, 9, 8. Exchange 1 with 9, giving 9, 1, 8. Exchange 1 with 8, giving 9, 8, 1. So 8 and 9 have changed places.

**Why this example?** It shows that the lightest bar can carry out a swap that two heavy bars cannot do themselves.

### Brute force

Explore every row that can be reached by allowed exchanges. There can be `n!` of them, hopeless for 100000 bars.

### Optimal

Let `m` be the smallest weight. A bar with `a + m > W` can never be exchanged. Every other bar can be exchanged with the lightest one, and such swaps can produce any order. So collect those bars, sort them, and put them back into the stands they came from.

## Writing The Solution

Read the input, call `lightestRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bars-carried-by-two-exchange-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: trying only direct exchanges, or sorting the whole row once some exchange is possible.

**When swaps need a condition, look for one item that can swap with everyone who can swap at all.**
