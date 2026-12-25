## Problem

**Among all legal connection orders, listed in dictionary order, find number k.**

```text
Input   Output
4 3 3   3 2 4
1 2
1 3
2 4
```

The legal orders are 2 3 4, 2 4 3 and 3 2 4, so number 3 is 3 2 4.

## Understand The Problem

- A village is allowed when it has a track to any connected village, not only to the last one.
- If some village cannot be reached from the town, there is no plan.
- With all tracks present there are 18! plans, about 6 quadrillion.

> **Note:** k can be far larger than the number of plans; then the answer is -1.

## Coming Up With The Solution

### Example 1: the town with three villages around it

Join the town to villages 2, 3 and 4 and ask for plan 4. Starting with 2 leaves two villages in any order: 2 plans. 4 is larger, so skip them and keep k = 2. Starting with 3 also has 2 plans, and k = 2 fits. Next, village 2 has 1 plan, so skip it and keep k = 1. Village 4 comes, then village 2. The plan is 3 4 2.

**Why this example?** It shows whole blocks of plans being jumped over without writing them.

### Brute force

Generate the plans in order and count to k. That can mean more than 10^15 plans.

### Optimal

What can happen later depends only on which villages are connected. So `ways[set]` is the sum of `ways[set + v]` over every allowed v, and the full set has one way. There are only 2^19 sets. Then build the plan month by month: go over the allowed villages from small to large; if k is larger than the block of v, subtract the block, otherwise take v.

## Writing The Solution

Read the input, call `kthPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:road-crew-kth-village-order-run]]

The time complexity is O(2^n · n) and the extra space is O(2^n).

Common mistake: assuming every choice has the same number of completions. The tracks make the blocks very different in size.

**To find the k-th object, count how many begin each way and jump over the blocks.**
