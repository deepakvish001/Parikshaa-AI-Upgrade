## Problem

**Answer how much water is left after serving every island of a path in order, while island numbers change.**

```text
Input     Output
3 3 10    8
8 -5 3    10
1 2       0
2 3
1 1 3 4
1 3 1 4
1 2 2 3
```

With capacity 10 and islands 8, -5, 3 in a line, starting at island 1 with 4 litres gives 10, then 5, then 8. From island 3 it ends with 10.

## Understand The Problem

- A spring never fills past C and a village never takes the level below 0.
- The same path walked the other way can give another answer.
- An operation of type 2 replaces the number of one island.

> **Note:** One island is the function "add d, then keep between 0 and C".

## Coming Up With The Solution

### Example 1: two islands in two orders

Take capacity 10, a spring of 8 and a village of 5, with 6 litres. Spring first gives 10, then 5. Village first gives 1, then 9. The total of the two numbers is 3 both times, yet the answers differ.

**Why this example?** It shows that neither the sum of the numbers nor its clamp is enough.

### Brute force

Find the path and walk it. A path can have 16000 islands and there are 16000 operations, so this is about 260 million steps.

### Optimal

Applying two clamped additions again gives one: add `a1 + a2`, with the low and high ends of the first moved by a2 and clamped by the second. So a segment of islands is three numbers. Heavy-light decomposition cuts a path into O(log n) runs of positions. Climbing from u uses the bottom-to-top version of a node, descending to v uses the top-to-bottom one, and the descending runs are applied from the meeting island downwards.

## Writing The Solution

Read the input, call `tankLevels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-boat-tank-along-island-r-run]]

The time complexity is O(n + q · log^2 n) and the extra space is O(n).

Common mistake: keeping one direction only, or applying the descending runs in the order they were found.

**When a path query depends on order, store both orders.**
