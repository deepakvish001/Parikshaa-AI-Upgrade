## Problem

**Find the largest rectangle under a fence when at most one plank may be swapped for a spare of fixed height.**

```text
Input       Output
5 6         20
5 5 1 5 4
```

The plank of height 1 cuts the fence in two. The spare of height 6 takes its place, and then every plank is at least 4 tall, so the area is 4 × 5 = 20.

## Understand The Problem

- The poster stands on the ground and covers neighbouring planks.
- The spare has one fixed height, so it can never make a poster taller than `spare` across the replaced place.
- Keeping the fence unchanged is allowed.

> **Note:** A poster of height t fits a run if all its planks reach t, or if only one is shorter than t and t is at most spare.

## Coming Up With The Solution

### Example 1: two low planks and one spare

Take heights 6 1 6 1 6 6 with spare 5. Only one low plank can change. Replace the second 1: the run 6, 5, 6, 6 allows height 5 over four planks, area 20. The longer run cannot cross both low planks.

**Why this example?** It shows that a run may hold only one plank below the poster, and that the spare height itself can be the best height.

### Brute force

Take every run and remember its smallest and second smallest plank. That is correct, but 100000 planks give 5 billion runs.

### Optimal

Choose the plank that sets the height t. If t is above spare, take the usual width up to the first shorter plank on both sides. If t is at most spare, one shorter plank may be crossed: go to the second shorter plank on one side and the first on the other. Two stacks give both in one pass, as a plank popped from the first stack waits on the second. Finally try t equal to spare with a sliding run that holds at most one shorter plank.

## Writing The Solution

Read the input, call `biggestPoster`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fence-poster-one-spare-plank-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: replacing only the shortest plank, forgetting the height spare itself, or keeping the area in a 32-bit number.

**One allowed exception turns the next smaller element into the second next smaller element.**
