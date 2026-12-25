## Problem

**Find the secret room with at most floor(log2 n) + 1 distance questions.**

```text
Input               Output
10 7                7
1 1 2 2 3 3 4 4 6
```

The dog at the entrance says the room is 2 tunnels away. A dead end of the big side shows that the way splits at the entrance, and one more dead end shows that it splits at room 3, so the room is 7.

## Understand The Problem

- `ask(v)` gives only a distance, never a direction.
- Each room has at most two rooms below it.
- The limit is about one question for every halving of the rooms.

> **Note:** The distance from the entrance is the depth, and it stays useful for every later step.

## Coming Up With The Solution

### Example 1: a path and one side branch

Take a line 1, 2, 3, 4, 5 and a room 6 below room 3, with 6 secret. The dog says 3 from the entrance. The big path ends at room 5, depth 4. The dog there says 3. So the branching depth is (3 + 4 - 3) / 2 = 2, which is room 3. Its other child is room 6, at depth 3, so it is the answer.

**Why this example?** It shows how two distances give the place where two ways part.

### Brute force

Move down one room at a time and ask which way is nearer. In a long tunnel that needs about n questions instead of 17.

### Optimal

Ask at the entrance to get the depth d. In every room call the child with the larger subtree the big side. Follow big sides from the current top room to a dead end z, and ask there. The secret room leaves this path at depth (d + depth[z] - answer) / 2. If that depth equals d, it is the path room. Otherwise it lies in the other child of that room, which has at most half the rooms. Repeat from there.

## Writing The Solution

Read the input, call `findRoom`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tracker-dog-tunnel-distances-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: following any child instead of the bigger one, which can leave almost the whole tree after a question.

**One distance from a leaf tells where a path to the target splits off.**
