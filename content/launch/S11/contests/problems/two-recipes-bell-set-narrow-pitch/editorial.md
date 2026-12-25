## Problem

**Choose one recipe for every bell, keep all rules, and make the highest and lowest pitch as close as possible.**

```text
Input     Output
2 1       1
1 8
2 9
1 1 2 1
```

In sample 1 the pair of low pitches is forbidden, and the choice 8 with 9 gives spread 1.

## Understand The Problem

- One rule forbids one pair of choices.
- The spread uses only the recipes you picked.
- If the rules alone cannot be met, the answer is -1.

> **Note:** A forbidden pair becomes two arrows, one in each direction.

## Coming Up With The Solution

### Example 1: two bells with one rule

Take pitches (1, 10) and (3, 12) with a rule that forbids using recipe 1 for both at once. The window 1 to 3 fails. The window 1 to 12 works, and the window 10 to 12 works with spread 2, so the answer is 2.

**Why this example?** It shows that the narrowest window may lie far from the lowest pitches.

### Brute force

Try all choices of recipes. With 400 bells that is 2 to the power 400, which is impossible.

### Optimal

Fix a window. Every recipe outside it is forced off by an arrow to the other recipe, and every rule gives two arrows. The window works if no bell has its two recipes in one strongly connected part. A wider window is never worse, so move the top pointer up until it works, then move the bottom.

## Writing The Solution

Read the input, call `narrowestSet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-recipes-bell-set-narrow-pi-run]]

The time complexity is O(n · (n + m)) and the extra space is O(n + m).

Common mistake: Trying only the lowest window, or forgetting that a recipe outside the window must be switched off in the graph.

**When feasibility grows with the window, two pointers find the narrowest one.**
