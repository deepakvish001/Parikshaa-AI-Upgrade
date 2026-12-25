## Problem

**Form crews of one driver and two conductors so that the total shared start is as large as possible.**

```text
Input   Output
2 4     3
ab
cd
abx
aby
ce
cf
```

Driver `ab` takes `abx` and `aby` for 2 points, and `cd` takes `ce` and `cf` for 1 point.

## Understand The Problem

- The score of a crew is the common start of all three codes.
- A person works in one crew at most.
- People may stay unused, and a score of 0 adds nothing.

> **Note:** A crew with score `k` shares the first `k` trie nodes of its codes. So the total is the number of (crew, shared node) pairs.

## Coming Up With The Solution

### Example 1: two branches that each leave one conductor over

One driver `ra`, conductors `rax` and `rby`. At node `ra` there is only one conductor, so no crew. At node `r` there is one driver and two conductors, so one crew, with score 1.

**Why this example?** The two conductors meet only higher in the tree, which a greedy that stops at the leaves would miss.

### Brute force

Try every way of choosing two conductors for each driver. The number of ways explodes even for a few dozen people.

### Optimal

A node passed by `d` drivers and `c` conductors can be shared by at most `min(d, c // 2)` crews. Make crews at the deepest nodes first and send the unused people up: the number of crews inside a node's branch then becomes exactly that limit at every node. So the answer is the sum of `min(d, c // 2)` over all nodes except the root.

## Writing The Solution

Read the input, call `bestCrewScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bus-crews-driver-two-conductor-run]]

The time complexity is O(total letters) and the extra space is O(total letters).

Common mistake: throwing away the single conductors of a branch, although two of them from different branches can still join higher up.

**When every node's limit can be reached at once, the answer is just the sum of the limits.**
