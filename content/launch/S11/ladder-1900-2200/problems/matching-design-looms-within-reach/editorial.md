## Problem

**For two designs, count the pairs of their looms that are at most `d` places apart.**

```text
Input         Output
6 3 2         4
1 2 1 3 2 1   4
1 2           0
2 1
2 9
```

Design 1 is at 1, 3, 6 and design 2 at 2, 5. Loom 2 is close to looms 1 and 3, and loom 5 to looms 3 and 6, so the answer is 4.

## Understand The Problem

- `d` is the same for all questions, so the answer depends only on the two designs.
- The order of `a` and `b` does not change the answer.
- A design with no loom gives 0.

> **Note:** Since the order does not matter, store the answer under the smaller number first.

## Coming Up With The Solution

### Example 1: three looms against one

Let design 4 be at places 1, 5, 6 and design 8 at place 4, with `d = 2`. Design 8 has fewer looms, so loop over it. The window is places 2 to 6, and it holds places 5 and 6 of design 4. The answer is 2.

**Why this example?** It shows that looping over the small side does one step instead of three.

### Brute force

For each question look at every loom of `a` and every loom of `b`. Large designs asked 30000 times cost billions of steps.

### Optimal

Keep a sorted list of places for each design. For a new pair, loop over the shorter list and use two binary searches in the longer one. Save the result. A saved pair costs nothing. The different pairs together cost at most about `n · √q` loop steps, because a long list can meet only few other long lists.

## Writing The Solution

Read the input, call `closePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:matching-design-looms-within-r-run]]

The time complexity is O(n · √q · log n) and the extra space is O(n + q).

Common mistake: doing only one of the two tricks. Without memory, two big designs are recomputed all the time. With merging both lists, one huge design is walked again for every small partner.

**Loop over the smaller group and never compute the same pair twice.**
