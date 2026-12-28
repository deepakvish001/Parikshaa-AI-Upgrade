## Problem

**Plan the label questions so that the most you can ever pay is as small as possible, and name the first question.**

```text
Input   Output
1       7 1
3
5 2 4
```

Photo 1 costs 2 and leaves one photo, on the side that costs 5 at worst, so the bill is 7.

## Understand The Problem

- A label 1 settles every photo after it, a label 0 every photo before it.
- You must be ready for the worse answer at every step.
- The labels may be all 0 or all 1, so the end photos are not free.

> **Note:** With equal costs, halving is best. This is why a sorted pool of a thousand photos needs only about ten labels.

## Coming Up With The Solution

### Example 1: a costly middle

Costs 1, 1, 100, 1, 1. Asking the middle first pays 100 plus 2 for the two photos left: 102. Asking photo 1 first pays 1; on the right the stretch 100, 1, 1 is left. There ask photo 3 for 1, then photo 2 for 100: 101. Total 102. Photo 0 first pays 1 and leaves 1, 100, 1, 1, whose best is 102, so 103.

**Why this example?** The costly photo cannot be avoided when the change may be next to it, and the plan only decides what is paid beside it.

### Brute force

Try each question and both answers with no memory. The work triples with every photo, so 500 photos are out of reach.

### Optimal

The unknown photos always form one stretch, and 500 photos have only about 125,000 stretches. Let `F(a, b)` be the smallest worst bill of the photos from `a` up to but without `b`; an empty one costs 0. Asking `i` costs `cost[i]` plus the larger of `F(a, i)` and `F(i + 1, b)`. Take the smallest over `i`. Go from the last `a` back to 0, so shorter stretches are ready. NumPy tries all `i` of a stretch at once.

## Writing The Solution

Read the input, call `cheapest_search`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3), with the inner loop done by NumPy and the extra space is O(n^2).

Common mistake: Adding both sides. After one answer only one side is still open, so take the larger, not the sum.

**Plan for the worse answer, and let small stretches build the large ones.**
