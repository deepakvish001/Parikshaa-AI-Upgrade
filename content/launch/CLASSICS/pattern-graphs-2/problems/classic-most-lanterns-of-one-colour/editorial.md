## Problem

**Find the largest number of same-coloured lanterns on one walk, or print -1 if the lanes have a loop.**

```text
Input   Output
5 4     3
abaca
1 2
1 3
3 4
4 5
```

Stall 1 has colour a. The walk goes on to stalls 3, 4 and 5 with colours a, c and a. That gives three lanterns of colour a.

## Understand The Problem

- Lanes can be used only in their direction.
- The score looks at one colour, the one seen most on that walk.
- Any loop, anywhere, gives -1, even if its colours are unhelpful.

> **Note:** The best walk can start at any stall that no lane leads into.

## Coming Up With The Solution

### Example 1: a colour that wins late

Take a single line of 5 stalls with colours b, b, a, a, a. At stall 2 the leader is b with 2. At stall 3 colour a has only 1, and at stall 4 it has 2, equal to b. At stall 5 it has 3 and wins. So the answer is 3.

**Why this example?** Colour a is behind for most of the line. A table that keeps only the leader would forget it.

### Brute force

Follow every walk from every stall and count its colours. The number of walks can double at every fork, so it fails quickly.

### Optimal

Without a loop, a topological sort gives an order where every lane goes forward. Keep 26 counts at each stall: the most lanterns of each colour on a walk ending there. When a stall is taken, its incoming counts are complete. Add its own colour, then push each of the 26 counts to the next stalls with a maximum. The answer is the largest number seen. If fewer than n stalls are taken, the rest sit on or behind a loop.

## Writing The Solution

Read the input, call `mostSameColour`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-most-lanterns-of-one-c-run]]

The time complexity is O(26 · (n + m)) and the extra space is O(26 · n + m).

Common mistake: keeping only the leading colour at each stall, or processing stalls in number order.

**When the state is small, such as 26 letters, carry all of it along the topological order.**
