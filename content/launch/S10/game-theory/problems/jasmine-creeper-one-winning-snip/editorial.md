## Problem

**Count the first snips that win, and name the smallest joint among them.**

```text
Input           Output
8               1 8
1 1 1 1 1 1 2
```

Six branches leave joint 1, and only snipping joint 8 makes their XOR 0.

## Understand The Problem

- A snip removes the joint and all above it.
- Joint 1 can never be snipped.
- The answer is a count and a joint number.

> **Note:** A winning snip leaves a creeper of value 0.

## Coming Up With The Solution

### Example 1: a fork

Take joint 2 on the ground joint and joints 3 and 4 on joint 2. Joints 3 and 4 are leaves of value 0, so joint 2 has value 1 XOR 1 = 0 and joint 1 has value 1. Only snipping joint 2 makes value 0. Snipping 3 leaves joint 2 with value 1 and joint 1 with value 2.

**Why this example?** It shows that a change high up is transformed on its way down to the ground.

### Brute force

Search every shape the creeper can take, which is exponential. Even recomputing the values after each possible snip costs about 10^10 steps.

### Optimal

A branch is its stem plus the tree above, worth g + 1. A joint's value is the XOR of its branches, computed from the last joint to the first. Then go from the first joint to the last with want[u], the value u needs so that the root becomes 0. For child v, the other branches give g[u] XOR (g[v] + 1), so the branch of v must become that XOR want[u]. If it must be 0, snipping v wins. Otherwise v itself needs one less. If the wanted value is -1, nothing above can win.

## Writing The Solution

Read the input, call `winningSnips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jasmine-creeper-one-winning-sn-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking only at the parent and forgetting the joints below it.

**Instead of trying every cut, push the needed value down the tree.**
