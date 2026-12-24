## Problem

**Remove the leaving numbers one by one by the given rule and list what is left.**

```text
Input            Output
8                40 70 60 90
50 2 3
30 4 5
80 6 7
20 0 0
40 0 0
70 8 0
90 0 0
60 0 0
5
50 30 99 80 20
```

50 is replaced by 40 on a tie, 30 by 20, 80 by 70 on a tie, and 20 is then removed, leaving 40 70 60 90.

## Understand The Problem

- Unknown numbers change nothing.
- With two sides the closer neighbour value moves up, the smaller on a tie.
- The list is printed node first, then left, then right.

> **Note:** Which candidate moves up changes the shape, so the usual habit of always taking the next larger one gives another answer.

## Coming Up With The Solution

### Example 1: one removal with two sides

Take 20 with 12 on the left and 40 on the right, and remove 20. 12 is 8 away and 40 is 20 away, so 12 moves up. The list is 12 40.

**Why this example?** The closer candidate is on the smaller side here.

### Brute force

After every leaver, rebuild the whole tree from the list. In a thin tree this costs billions of steps.

### Optimal

Walk down to the leaver, remembering the node above. With two children, find both candidates, pick by distance and copy its number up. Now the node to remove has at most one child: hang that child on the node above. Finally list the tree with a stack.

## Writing The Solution

Read the input, call `removeStaff`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-extension-directory-aft-run]]

The time complexity is O(q · h + n) and the extra space is O(n).

Common mistake: forgetting that the leaver may be the top, which needs the root itself to change.

**Every deletion ends by unlinking a node with at most one child.**
