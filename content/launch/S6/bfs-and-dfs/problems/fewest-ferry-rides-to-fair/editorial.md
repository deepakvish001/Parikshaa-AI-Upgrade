## Problem

**Find the fewest rides from island 1 to island t.**

```text
Input   Output
6 6 5   3
1 2
1 3
2 4
3 4
4 5
5 6
```

Ride 1 goes to island 2 or 3, ride 2 to island 4, and ride 3 to island 5. So island 5 needs 3 rides.

## Understand The Problem

- One ferry crossing is one ride, in either direction.
- We want the smallest number of rides, not any route.
- The answer is 0 when t is 1, and -1 when there is no route.

> **Note:** Several routes can exist. Only the shortest one matters.

## Coming Up With The Solution

### Example 1: two ways of different length

Take ferries 1-2, 2-3, 3-4 and 1-4. The queue starts with island 1. Islands 2 and 4 get 1 ride. Then island 3 gets 2 rides from island 2. Island 4 is already counted, so it does not get 3.

**Why this example?** A search that goes deep first could reach island 4 after 3 rides. The queue cannot.

### Brute force

Keep a ride count for every island and read all ferries again and again, lowering counts until nothing changes. This can take 60000 readings of 60000 ferries.

### Optimal

Put island 1 in a queue with count 0. Take islands from the front. Every neighbour that has no count yet gets the count of this island plus 1 and joins the back. All islands with k rides leave the queue before any island with k + 1, so the first count is the smallest.

## Writing The Solution

Read the input, call `fewestRides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-ferry-rides-to-fair-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: using a stack or recursion for shortest distance. It gives a route, not the shortest one.

**For fewest steps with every step equal, use a queue.**
