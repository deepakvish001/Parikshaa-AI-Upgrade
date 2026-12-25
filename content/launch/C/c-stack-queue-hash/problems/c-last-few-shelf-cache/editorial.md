## Problem

**How do you run a shelf of limited size whose order changes with every request?**

```text
Input   Output
2 4     0
1 5     0
1 8     -1
1 5     8
1 3     3 5
```

5 is asked twice, so 8 becomes the oldest and returns to the store when 3 needs a place.

## Understand The Problem

- A request of kind `2` or `3` for a medicine that is not there does nothing.
- A free place left by an expired medicine is used before anything is sent back.

> **Note:** the back of the line is the next to leave.

## Coming Up With The Solution

### Example 1: a slow seller

With `cap = 2`, ask 4 then 9: the line is 9, 4. Say 9 is not selling: the line is 4, 9. Now ask 6: the shelf is full, the back is 9, so 9 returns and the line is 6, 4.

**Why this example?** without the send-back request, 4 would have left instead.

### Brute force

Store the line in a list and search it from the front each time. It is right, but with 30000 medicines and 60000 requests it walks up to about a billion nodes.

### Optimal

Each node sits in two places: the doubly linked line and one hash chain. The hash table finds the node, and `prev` and `next` let you take it out without walking. Moving means unhook, then push at the front or back. A medicine leaving the shelf must be removed from the line and from its chain, and its memory freed.

## Writing The Solution

Read the input, call `ask`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) on average and the extra space is O(cap).

Common mistake: forgetting to delete the id from the hash table, so a medicine that left still looks present.

**One structure finds, the other keeps order.**
