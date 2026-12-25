## Problem

**Choose one recipe per blacksmith so that no tool is shared and the slowest recipe is as fast as possible.**

```text
Input   Output
3 3     4
5 1 1
2 1 2
3 1 1
7 1 3
4 1 3
6 1 2
```

A day of 4 hours works with recipes B, A and A, which use tools 2, 1 and 3. A day of 3 hours leaves blacksmith 3 with nothing, so 4 is the answer.

## Understand The Problem

- Each blacksmith makes one yes or no choice.
- A day of length `T` forbids every recipe longer than `T`.
- A tool may appear in many recipes, but in at most one chosen recipe.

> **Note:** If a day of `T` hours works, every longer day works too.

## Coming Up With The Solution

### Example 1: a chain on one tool

One tool is listed by recipes p, q and r. Make helper `u`, true if p or q is chosen. Then q forbids p, and r forbids `u`. So r clashes with p without a direct rule between them.

**Why this example?** A tool listed by 10000 recipes would need 50 million pair rules, while the chain needs about 60000 edges.

### Brute force

Try all 2 to the power n choices. Already 40 blacksmiths are too many.

### Optimal

Binary search over the recipe times. For a limit, each long recipe implies its own opposite. For each tool, walk its recipes with a helper meaning that an earlier one is chosen; the helper follows from the earlier helper and from the recipe, and it forbids the next recipe. All rules join two choices, so this is 2-SAT: it fails only when a variable and its opposite lie in one strongly connected component.

## Writing The Solution

Read the input, call `shortestDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-recipes-one-rare-tool-run]]

The time complexity is O((n + S) · log n), S is the total list length and the extra space is O(n + S).

Common mistake: a greedy choice, or forbidding only neighbours in a tool's list.

**At most one of many is a chain, not all pairs.**
