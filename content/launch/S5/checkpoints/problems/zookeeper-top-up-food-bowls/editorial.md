## Problem

**Keep a pile of bowls with put, take and top-up of the top k, and report each taken bowl.**

```text
Input   Output
7       35
1 10    25
1 20    10
1 30
3 2 5
2
2
2
```

After three puts the pile has 10, 20, 30 from bottom to top. The top-up reaches 30 and 20 only. The takes then give 35, 25 and 10.

## Understand The Problem

- Only the top bowl can be taken.
- A top-up affects only bowls already in the pile.
- A take on an empty pile records `-1`.

> **Note:** A bowl's total stays below about 101 million, so normal integers are enough.

## Coming Up With The Solution

### Example 1: two top-ups that overlap

Put 5, 5, 5. Add 2 to the top 3, then 1 to the top 1. The bowls hold 7, 7, 8 from bottom to top. Three takes give 8, 7, 7.

**Why this example?** The two top-ups overlap on one bowl only, so a method must keep them apart.

### Brute force

Keep a list and add to each of the top k bowls. With a pile of 50000 and 50000 top-ups this is billions of additions.

### Optimal

Keep beside every bowl a number that applies to it and all bowls below. A top-up adds `b` at the top and subtracts `b` just under the k-th bowl. When a bowl is taken, add its number to its grams and pass that number to the bowl below.

## Writing The Solution

Read the input, call `bowlLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:zookeeper-top-up-food-bowls-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: forgetting to pass the number down on a take. The bowls below then lose their food.

**When only the top is ever read, store a change once and hand it down as you pop.**
