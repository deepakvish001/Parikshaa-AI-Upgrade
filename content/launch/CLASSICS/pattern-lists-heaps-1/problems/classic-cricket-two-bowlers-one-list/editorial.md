## Problem

**Sort the linked list of speeds by changing links, in one or two passes.**

```text
Input               Output
8                   2 3 4 5 7 9 10 12
2 10 5 9 7 4 12 3
```

The odd places hold 2, 5, 7, 12 and the even places hold 10, 9, 4, 3. Read from the back, the even ones are 3, 4, 9, 10. Merging the two rising rows gives the answer.

## Understand The Problem

- Places are counted from 1, so the head belongs to the spinner.
- Both rules are "never": equal speeds may repeat.
- The function returns a node, and it may be a pacer node.

> **Note:** The first node of the old list need not be the first node of the sorted one.

## Coming Up With The Solution

### Example 1: seven balls

Take 4 9 6 8 7 5 11. The odd nodes are 4, 6, 7, 11. The even nodes are met as 9, 8, 5, and each is pushed to the front, giving 5, 8, 9. Now merge: 4, 5, 6, 7, 8, 9, then 11 is left over.

**Why this example?** It has an odd count, and the two chains overlap in value, so both branches of the merge run.

### Brute force

Pick the smallest remaining speed again and again. It is correct, but for 100000 balls it needs about 5 billion looks.

### Optimal

The list already holds two sorted rows. Walk it with a pointer `odd`. Unhook the node after it and push that node on the front of `even_chain`, then step on. Pushing to the front reverses the order, so `even_chain` is rising. Then merge: a dummy node starts the result, the smaller front is linked next, and at the end the unfinished chain is attached whole. Each node is touched a fixed number of times.

## Writing The Solution

Read the input, call `sortReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-cricket-two-bowlers-on-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: keeping the old head as the first node. A tired pacer's last ball can be the slowest of all.

**Before sorting a list, look for the order it already has.**
