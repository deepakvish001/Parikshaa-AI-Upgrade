## Problem

**For every knot, find the length of one new string tied there that makes the second keeper win.**

```text
Input   Output
4       3 1 1 -1
1 2
1 3
3 4
```

The branch to knot 2 has number 1 and the branch to knot 3 has number 2. Their XOR is 3, so the first keeper wins now. At knot 1 a string of 3 makes the XOR 0. At knot 2 or 3, one rope makes the two branches equal. The answers are 3, 1, 1, -1.

## Understand The Problem

- A rope cut removes everything below it.
- Every knot is asked on its own, on the original net.
- `L` new ropes form one straight string below knot `u`.

> **Note:** Each branch at a knot is a separate small game, so their numbers join with XOR. A branch with one extra rope on top has its number plus 1.

## Coming Up With The Solution

### Example 1: a single string of 3 ropes

Take knots 1-2-3-4 in one line. Knot 1 has number 3, so the first keeper wins. A new string of 3 ropes at knot 1 makes the XOR 3 XOR 3 = 0. At knot 2, knot 1 needs 0, so knot 2 needs number -1, which does not exist. So only knot 1 has an answer.

**Why this example?** It shows that a knot can have no answer at all, even when the first keeper is winning.

### Brute force

Try every knot and every length and search the game tree. The search grows exponentially, so it only works for a handful of ropes.

### Optimal

A knot's number is the XOR of (child + 1), and knot 1 must reach 0. A new string of length `L` turns the number of `u` into its old value XOR `L`. So we only need the one number that `u` must end with. Go down from knot 1: if `v` must get `w`, its child `c` must satisfy `new + 1 = w XOR value(v) XOR (value(c) + 1)`. If the right side is 0, nothing below `c` can work. Then `L = value(u) XOR wanted(u)`, and it must be at least 1.

## Writing The Solution

Read the input, call `extraRope`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:monkey-net-one-extra-rope-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Assuming that the change at the top equals the length of the string. The +1 at every level changes the difference.

**When a question asks "what should I add", push the wanted value down the tree instead of trying additions.**
