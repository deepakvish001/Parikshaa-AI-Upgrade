## Problem

**Find the fewest rides from 1 to t plus from t back to 1.**

```text
Input   Output
5 6 4   5
1 2
2 4
4 5
5 3
3 1
2 3
```

Island 4 is 2 rides from island 1. From island 4 the ferries lead to 5, 3 and then 1, which is 3 rides. The total is 5.

## Understand The Problem

- A ferry is an arrow from its first island to its second.
- The way back is a new question and can have a different length.
- If either part has no route, print -1.

> **Note:** In a directed graph, reaching b from a says nothing about reaching a from b.

## Coming Up With The Solution

### Example 1: a ring of one-way ferries

Take ferries 1-2, 2-3, 3-4, 4-1 and t = 2. Going takes 1 ride. Coming back goes 2, 3, 4, 1, which is 3 rides. The total is 4.

**Why this example?** A ring makes the two parts very different, although they join the same two islands.

### Brute force

Read all ferries again and again and lower ride counts until nothing changes, once for each part. A long ring takes 60000 readings.

### Optimal

Store each ferry only from its start. Run a queue search from 1 and read the count of t. Run a second one from t and read the count of island 1. If neither is -1, add them.

## Writing The Solution

Read the input, call `roundTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-way-ferry-there-and-back-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: doubling the first answer, or storing ferries in both directions.

**With arrows, the way back is its own search.**
