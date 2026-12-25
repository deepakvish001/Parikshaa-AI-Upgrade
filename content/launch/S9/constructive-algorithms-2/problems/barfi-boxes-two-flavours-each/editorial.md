## Problem

**Pack n boxes of W grams so that every box has at most 2 kinds of barfi.**

```text
Input    Output
3 10     3 8 2
4 18 8   1 4 2
         2 10 2
```

The two light kinds are each topped up from the heavy one, and what is left of it is exactly one box.

## Understand The Problem

- The total is exactly `n · W`, so nothing is wasted.
- A line `p x q` means `x` grams of `p` and the rest of `q`.
- A kind can appear in many boxes.

> **Note:** With the average at W, some kind has at most W and, unless all are equal to W, some has more.

## Coming Up With The Solution

### Example 1: a heavy kind that turns light

Take W = 10 and amounts 2, 2, 26. Box 1: 2 of kind 2 and 8 of kind 3, leaving 18. Box 2: 2 of kind 1 and 8 of kind 3, leaving 10. Box 3: 10 of kind 3.

**Why this example?** The heavy kind tops up twice and ends as exactly one full box.

### Brute force

For each box, search all kinds for the smallest and the largest leftover. It is right but needs about n^2 steps, too slow for 40000.

### Optimal

Keep two stacks: kinds with at most W and kinds with more. For each box, pop a small kind, use all of it, and take the rest from the top big kind. If that big kind falls to W or less, move it to the small stack. If no small kind exists, give a whole box from a big kind. Each box removes a kind or lowers a big one, so the kinds never outnumber the boxes left.

## Writing The Solution

Read the input, call `packBoxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:barfi-boxes-two-flavours-each-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: sorting once and never moving a heavy kind to the light side after it shrinks.

**When an average is fixed, pair a part below it with a part above it and keep the same average.**
