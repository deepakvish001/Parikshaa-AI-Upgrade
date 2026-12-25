## Problem

**Cover as much of the shelf as possible with a group of pots.**

```text
Input     Output
4 10      10
7 6 4 2
```

With pots 7, 6, 4, 2 and a shelf of 10, the group 6 and 4 covers all 10 cm.

## Understand The Problem

- Each pot is either on the shelf or not.
- The total width of the chosen pots may not be above `L`.
- If nothing fits, the answer is `0`.

> **Note:** The largest total is what counts, not the number of pots.

## Coming Up With The Solution

### Example 1: a greedy trap

Take a shelf of 8 and pots 5, 4, 4. Taking 5 first leaves 3, and no other pot fits, so you get 5. The two pots of 4 give 8.

**Why this example?** It shows that picking the biggest pot first can lose.

### Brute force

Try every group of pots and check its total. With 100 pots there are 2^100 groups, which is impossible.

### Optimal

Different groups often give the same total, so remember only the totals. Start with total 0 as possible. For each pot of width x, go over t from L down to x and mark t possible if t - x is possible. At the end, print the largest possible total. This costs n times L, about one million steps.

## Writing The Solution

Read the input, call `longestFill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kiln-shelf-longest-fill-run]]

The time complexity is O(n · L) and the extra space is O(L).

Common mistake: walking t upwards. Then one pot is counted again and again.

**When each item is used once, loop the totals downwards.**
