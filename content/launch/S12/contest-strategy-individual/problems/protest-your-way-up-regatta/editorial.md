## Problem

**Find the fewest protests that bring you to the wanted place.**

```text
Input        Output
3 100 10 1   3
150 30
135 20
125 40
```

With 3 protests your score is 130, and no boat stays above it.

## Understand The Problem

- Every protest adds the same `gain` to you, whichever boat it hits.
- A boat only matters if it is above your final score.
- A boat with equal points is not ahead.

> **Note:** Which boats to protest is easy once the number of protests is fixed.

## Coming Up With The Solution

### Example 1: two boats to pull down

Take score 40, gain 5, place 1, and boats (52, 10) and (44, 0). With 0 protests both are above. With 1 you have 45: the first boat can fall to 42, and the second is already below. So one protest is enough.

**Why this example?** It shows that your own gain can pass a boat that no protest would touch.

### Brute force

For every k, scan all boats, pull down up to k of those that can reach your score, and count the rest. With 50000 boats that is about 2.5 billion steps.

### Optimal

Fix k, so your score is `X = score + k * gain`. Boats with `marks > X` are above. Among them, those with `marks - drops ≤ X` can be pulled down, at most k of them; extra protests may hit any other boat and still give you points. Sort the marks and the values `marks - drops`; two binary searches give both counts. The first k that works is the answer.

## Writing The Solution

Read the input, call `fewestProtests`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:protest-your-way-up-regatta-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: protesting the strongest boats first. Some of them stay above you anyway, so the protest removes nobody.

**Fix the number of moves first; then the choice often becomes a count.**
