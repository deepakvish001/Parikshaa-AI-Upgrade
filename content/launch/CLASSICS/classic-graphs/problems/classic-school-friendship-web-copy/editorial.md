## Problem

**Make new nodes that repeat the whole friendship web, starting from the node of student 1.**

```text
Input   Output
3 2     2 2 3
1 2     1 1
1 3     1 1
```

Student 1 has the friends 2 and 3, and each of them has only student 1. So the copy prints `2 2 3`, then `1 1` twice.

## Understand The Problem

- A node holds its number and the list of its friend nodes, not just friend numbers.
- A deep copy shares nothing with the original. The given code checks this node by node.
- With 1 student the copy is one new node with an empty list.

> **Note:** Friendships form circles, so a walk can come back to a student it has already copied.

## Coming Up With The Solution

### Example 1: a triangle with a tail

Friends are 1-2, 2-3, 3-1 and 3-4. Visiting 1 makes new nodes 2 and 3. Visiting 2 meets 3, which already has a node, so we only link it. Visiting 3 makes node 4.

**Why this example?** Student 3 is reachable in two ways. It shows that one student must never get two new nodes.

### Brute force

List all students with a plain list, then for every friendship search that list to find the matching new node. Each search costs up to 10^4 steps over 10^5 list entries, about a billion steps.

### Optimal

The map from a number to its new node answers both questions at once: have I copied this student, and where is the copy? Put the original of student 1 in a queue. For each friend of the node being visited, make a new node if the map has none and queue the friend. Then add the friend's new node to the current new node.

## Writing The Solution

Read the input, call `cloneGraph`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-school-friendship-web-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: linking only when a friend is new. The link that closes a circle joins two students that both exist already, and it gets lost.

**One map, one new node per original, one link per neighbour entry.**
