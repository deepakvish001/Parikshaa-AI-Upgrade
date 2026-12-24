## Problem

**Find the joint where the robot is after t minutes on its way from a to b.**

```text
Input           Output
7               3
1 2 3 4 5 6 7
4 6 3
```

In sample 1 the robot crawls from 4 to 2, to 1, down to 3 and to 6. After the third minute it is at joint 3.

## Understand The Problem

- The way goes up from `a` to a turning joint and then down to `b`.
- Each minute is one pipe, so position 0 is `a`.
- A large `t` leaves the robot at `b`.

> **Note:** The turning joint may be `a` or `b` itself. Then the way only goes down or only up.

## Coming Up With The Solution

### Example 1: a turn below the top

Take `1 2 3 4 5 6 7`, a = 4, b = 5, t = 2. Up from 4: 4, 2, 1. Up from 5: 5, 2, 1. Cut the shared 1 and then 2, and remember 2 as the turn. The way is 4, 2, 5. After 2 minutes the robot is at 5.

**Why this example?** The turn is not the top joint. Going all the way up would be wrong.

### Brute force

For each joint, check if it lies on the way and how far it is from `a`, building lists each time. That is about 10^8 steps on a long line of joints.

### Optimal

Keep the parent of every joint. Write the joints from `a` to the top and from `b` to the top. While both lists end with the same joint, remove it from both; the last one removed is the turn. Join what is left of the first list, the turn, and the second list backwards. Read index `t`, or the last index if `t` is larger.

## Writing The Solution

Read the input, call `jointAfter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pipe-crawler-joint-after-t-min-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: losing the turning joint, so every position after it shifts by one.

**A path in a tree is two upward lists glued at their first shared node.**
