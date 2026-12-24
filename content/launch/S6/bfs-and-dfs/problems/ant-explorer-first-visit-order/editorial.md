## Problem

**List the chambers in the order the ant first enters them.**

```text
Input   Output
6 6     1 2 4 5 3 6
1 2
1 3
2 4
2 5
3 5
5 6
```

The ant takes 2 before 3, then 4. Chamber 4 is a dead end, so it returns to 2, takes 5, reaches 3 through 5, and last takes 6.

## Understand The Problem

- The next chamber is the smallest unvisited neighbour of the chamber the ant is in.
- Walking back does not add to the diary.
- Only chambers reachable from 1 appear.

> **Note:** Chamber 3 is a neighbour of chamber 1, but the ant enters it later, from chamber 5.

## Coming Up With The Solution

### Example 1: a square of chambers

Take tunnels 1-2, 2-3, 3-4 and 1-4. The ant goes to 2, then 3, then 4. From 4 the neighbour 1 is already visited, so it walks all the way back. The diary is 1 2 3 4.

**Why this example?** Chamber 4 touches chamber 1, yet it is entered last. This shows depth before breadth.

### Brute force

At every move read all tunnels to find the smallest unvisited neighbour. With 60000 chambers and tunnels that is far too slow.

### Optimal

Sort each neighbour list. The stack holds the path from chamber 1. Look at the top chamber and take the next unread neighbour. If it is unvisited, mark it, write it and push it. If the list is finished, pop. Recursion gives the same order, but a long chain can overflow it.

## Writing The Solution

Read the input, call `visitOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ant-explorer-first-visit-order-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: marking all neighbours as visited when you push them on a stack. The order then changes.

**Mark a node when you really enter it, and keep the whole path on the stack.**
