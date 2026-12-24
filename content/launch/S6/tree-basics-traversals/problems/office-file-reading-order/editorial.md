## Problem

**List the people in the order in which the file reaches them.**

```text
Input            Output
5                10 20 40 50 30
10 20 30 40 50
```

10 is at the top, so it reads first. The team of 20 (20, 40, 50) finishes before 30 gets the file.

## Understand The Problem

- Each number is one person, and `-1` marks a junior who does not exist.
- The first number is the head of the office.
- The left team always reads before the right team.

> **Note:** A team is itself a small office with its own head and two smaller teams, so one rule covers every level.

## Coming Up With The Solution

### Example 1: a head with one deep team

Take `3 8 6 -1 2`. 3 reads. Then the left team starts: 8 reads, and since 8 has no left junior, its right junior 2 reads. Now the left team is done and 6 reads. The order is 3 8 2 6.

**Why this example?** It has a missing junior, and it shows that a deep person on the left comes before a high person on the right.

### Brute force

You can keep your own stack and write down each person the first time you reach them. It is also O(n), but you must manage the stack by hand.

### Optimal

The rule is the same for every team: head, left team, right team. This is called preorder. Write a function for one node. If the node is missing, return. Otherwise add its value, then call the function on the left child and then on the right child. Each node is handled once.

## Writing The Solution

Read the input, call `readOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-file-reading-order-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: reading level by level, the way the input is written. A deep junior on the left must come before the right junior of the head.

**Preorder means the node itself comes before both of its subtrees.**
