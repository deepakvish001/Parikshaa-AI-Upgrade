## Problem

**How do you lock several sheds for one order so that two orders at once can never wait for each other for ever?**

```text
Input               Output
4 2                 20
10 20 30 40         21 27
1 1 2 2 3 5
2 1 1 2 1 3 1 4 2
```

The first order moves 10 sacks into shed 1 while sheds 2 and 3 give 5 each. The second line runs two separate orders at once, and each changes only its own sheds.

## Understand The Problem

- All sheds of an order must be locked together while the counts change.
- Two orders may name the same sheds in opposite roles.
- A single lock for the whole farm is not allowed: separate orders must go on side by side.

> **Note:** the direction of the sacks says nothing about the order of locking.

## Coming Up With The Solution

### Example 1: two crossing orders

One order moves sacks from shed 2 into shed 7, another from shed 7 into shed 2. If each locks its receiving shed first, one holds 7, the other holds 2, and both wait for ever. If both lock 2 and then 7, the second one waits at shed 2 and holds nothing that the first one needs.

**Why this example?** it shows the smallest circle of waiting and how a common order breaks it.

### Brute force

Applying the orders one by one needs no locks and gives the same counts, but here two threads really run together.

### Optimal

Collect the sheds of the order, sort them by `id()` and lock them in that order. Change the counts, then unlock in `finally`. A thread only ever waits for a shed with a higher number than all it holds, so a circle of threads waiting for each other cannot form. Sheds of other orders are never touched.

## Writing The Solution

Read the input, call `gather`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(s).

Common mistake: locking `into` first and then the sources, even if the sources are sorted.

**Give every lock a number and only ever climb.**
