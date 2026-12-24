## Problem

**Join all pipes into one with the least total work, where a join costs the longer of the two.**

```text
Input     Output
4         13
5 1 1 5
```

Joining the small middle pieces to the ends one at a time keeps the longer side of each join short.

## Understand The Problem

- Only neighbours can be joined.
- The new pipe has the sum of both lengths.
- The work of a join is the longer length, not the sum.

> **Note:** State: a block of neighbouring pipes. Transition: choose where the last join splits it. Base case: one pipe needs no work.

## Coming Up With The Solution

### Example 1: three pipes

Take 2, 7 and 3. Joining 2 and 7 first costs 7, then 9 with 3 costs 9, total 16. Joining 7 and 3 first costs 7, then 2 with 10 costs 10, total 17. So the answer is 16.

**Why this example?** The two orders differ, which shows that the choice of the first join matters.

### Brute force

Try every neighbour pair as the next join. With 200 pipes the number of orders is about the factorial of 199.

### Optimal

The last join puts together a left block and a right block, and their lengths are fixed sums. So cost of a block is the smallest, over all split places, of the left block cost, the right block cost and the larger of the two sums. Running totals give each sum at once. Solve blocks in order of size so the smaller ones are ready. This is about 1.3 million steps.

## Writing The Solution

Read the input, call `leastLabour`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pipe-joining-longer-cost-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: always joining the cheapest pair first, or adding both lengths as in the usual joining problem.

**When neighbours merge, think of the last merge and split there.**
