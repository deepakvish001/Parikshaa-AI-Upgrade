## Problem

**Find the longest walk without repeats where neighbouring buds always differ in colour.**

```text
Input       Output
6           5
abbaba
1 1 2 2 3
```

The walk 4, 2, 1, 3, 6 has colours a, b, a, b, a, so it has 5 buds.

## Understand The Problem

- Bud `i` has the colour at position `i` of the string.
- An edge between equal colours can never be used.
- One bud alone is a walk of length 1.

> **Note:** Parents have smaller numbers, so a loop from n down to 2 handles all children before their parent.

## Coming Up With The Solution

### Example 1: a fork

Take colours `abaa` with parents 1, 1, 2. Bud 4 differs from bud 2, so down of 2 is 2. Bud 3 equals bud 1 in colour, so it is skipped. Bud 2 differs from bud 1, so the best is 3.

**Why this example?** It shows that a same-colour child adds nothing to its parent.

### Brute force

Search from every bud and keep the longest distance. On 100000 buds this can be billions of steps.

### Optimal

Keep `down[x]`, the longest downward walk from x. Go from the last bud to bud 2. If a child differs from its parent, first try to join the parent's current walk with the child's, then update the parent. This order makes sure the two parts come from different children.

## Writing The Solution

Read the input, call `longestSwim`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sea-coral-alternating-colour-p-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: updating the parent before reading its old value, so the child is counted twice.

**A longest path is two downward paths that meet at their highest node.**
