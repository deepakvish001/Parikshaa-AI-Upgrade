## Problem

**A rider fills a small bag with orders in a row; after changes of orders, find which order starts his trip `t`.**

```text
Input       Output
5 6 5       3
3 2 4 1 2   5
2 1 2       3
2 1 3       -1
1 2 4
2 1 3
2 4 2
```

From order 1 the loads are 5, 5 and 2 boxes, so the trips start at orders 1, 3 and 5.

## Understand The Problem

- A trip ends only when the next order does not fit.
- The starting order `l` decides where all later trips begin, so trips cannot be prepared once for all.
- Orders change between questions.

> **Note:** Boxes of one order stay together, so prefix sums of boxes give wrong trip starts.

## Coming Up With The Solution

### Example 1: the same orders, two starting points

Take boxes 3, 1, 3, 1, 3 with a bag of 4. From order 1 the trips are (3,1), (3,1), (3). From order 2 they are (1,3), (1,3), so trip 2 starts at order 4, not 3.

**Why this example?** A shift of one order moves every trip border, which is why a block must remember its answer for every entry load.

### Brute force

Walk from order `l` for every question. That is up to 60000 steps for each of 60000 questions.

### Optimal

What a block of orders does depends only on the load on entry, at most 11 values. For each value a node stores the number of new trips and the exit load. Two children join by feeding the exit load of the left into the right. Trip `t` starts at the order where new trip number `t - 1` begins. From `l`, skip whole nodes while they hold fewer new trips than needed, then descend into the node that holds it.

## Writing The Solution

Read the input, call `tripStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rider-bag-trip-start-order-run]]

The time complexity is O((n + q · log n) · K) and the extra space is O(n · K).

Common mistake: joining children with the same entry load for both sides.

**A tiny state turns a long walk into functions that a segment tree can join.**
