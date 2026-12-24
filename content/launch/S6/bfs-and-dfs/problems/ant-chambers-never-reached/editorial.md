## Problem

**List the chambers that the ant cannot reach from chamber s.**

```text
Input   Output
7 5 2   3
1 2     5 6 7
2 3
3 4
5 6
6 7
```

The ant starts in chamber 2. It reaches 1 and 3, and from 3 it reaches 4. Chambers 5, 6 and 7 are joined only to each other.

## Understand The Problem

- A tunnel works both ways.
- The ant may walk any number of tunnels, not just one.
- The answer is a count, then the list in increasing order.

> **Note:** A chamber with no tunnel is unreachable, unless the ant is already in it.

## Coming Up With The Solution

### Example 1: a chain and a separate pair

Take 5 chambers, tunnels 1-2, 2-3 and 4-5, and s = 4. The search marks 4 and then 5. There are no more new neighbours. Chambers 1, 2 and 3 are unmarked, so print 3 and then 1 2 3.

**Why this example?** Here the ant is in the small part, so most chambers are in the answer.

### Brute force

Read all tunnels again and again. When one end is marked, mark the other. Stop when a full reading changes nothing. With a long chain in a bad order this takes 60000 readings of 60000 tunnels.

### Optimal

Mark s and put it on a stack. Take a chamber out, and for each neighbour that is not marked, mark it and push it. When the stack is empty, every chamber the ant can reach is marked. Then check chambers 1 to n in order.

## Writing The Solution

Read the input, call `unreachedChambers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ant-chambers-never-reached-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: storing each tunnel in one direction only. The ant then cannot walk back.

**What cannot be reached is what stays unmarked after one search.**
