## Problem

**Count the boards a visitor can be at after exactly k arrows from s.**

```text
Input   Output
4 4 4   1
1 2     2
2 3     1
3 1     0
2 4
1 1
1 2
1 3
4 5
```

Board 1 leads to 2, board 2 to 3 and 4, board 3 to 1. After 1, 2 and 3 arrows the sets are {2}, {3, 4} and {1}.

## Understand The Problem

- Exactly k, not at most k.
- A board with no arrow ends the walk, so it drops out of the set.
- k is far beyond any loop.

> **Note:** The set after k arrows depends only on the set after k - 1, so large jumps can be prepared.

## Coming Up With The Solution

### Example 1: a ring of two with a way out

Take arrows 1-2, 2-1 and 2-3. From board 1 after 1 arrow we are at 2, after 2 arrows at 1 or 3, after 3 arrows at 2 again, and after 4 at 1 or 3.

**Why this example?** The sets swing between two states, so parity of k matters.

### Brute force

Follow one arrow at a time and watch for a repeated set. With rings of many prime lengths the sets repeat only after about 10^16 arrows.

### Optimal

Store, for every board, the set reachable in exactly 2^b arrows. The row for 2^(b+1) is the OR of the rows of level b over the boards in the row of level b. With 60 levels, apply those for the 1 bits of k to the set holding s. Bitsets make each OR five word operations.

## Writing The Solution

Read the input, call `afterArrows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:arrow-signboards-after-many-tu-run]]

The time complexity is O((60 · n + 60 · q) · n · n / 64) at most and the extra space is O(60 · n² / 64).

Common mistake: assuming the sets repeat every n arrows. Different rings make much longer periods.

**Yes-or-no matrices have fast powers, and a bitset row divides the work by 64.**
