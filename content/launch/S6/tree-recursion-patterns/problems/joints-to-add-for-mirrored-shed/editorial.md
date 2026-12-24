## Problem

**Find how few joints must be added so that the shape of the frame mirrors itself.**

```text
Input         Output
6             1
1 2 3 4 5 6
```

Below the top there are 5 joints. Two mirrored pairs already exist, using 4 joints. The one joint left over needs a new twin.

## Understand The Problem

- Only the shape matters, not the part numbers.
- You may add joints but never remove them.
- The top joint sits on the mirror line and needs no twin.

> **Note:** Equal joint counts on both sides do not mean the shape is mirrored.

## Coming Up With The Solution

### Example 1: same count, wrong places

Take `1 2 3 4 -1 5`. Each half has 2 joints. Joint 4 is the outer joint on the left, but joint 5 is the inner joint on the right. So only joints 2 and 3 form a pair. That is (6 - 1) - 2 * 1 = 3 joints to add.

**Why this example?** The two halves hold the same number of joints and still need 3 new ones.

### Brute force

Write the turns from the top for each joint, swap left and right, and count the swapped names that are not in the frame. It is right, but long names cost O(n · h).

### Optimal

In the finished frame, every existing joint needs a joint at its mirrored place, and nothing else needs to be added. So only joints that lack a twin cost anything. Walk the two halves together: go left in one and right in the other. Stop when either place is empty, and count a pair otherwise. Then the answer is (n - 1) - 2 * pairs. Both walks visit each joint once, so it is O(n).

## Writing The Solution

Read the input, call `jointsToAdd`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:joints-to-add-for-mirrored-she-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: subtracting the sizes of the two halves. Two halves of equal size can still share very little shape.

**Count what already matches, and the rest must be added.**
