## Problem

**For each tower find the largest XOR of at most L links going up.**

```text
Input   Output
5 2     5 7 6 4
1 5
2 2
3 4
1 4
```

The root values are 0, 5, 7, 3 and 4. Tower 4 may pair with towers 3 and 2: 3 XOR 7 = 4 and 3 XOR 5 = 6, so its answer is 6.

## Understand The Problem

- The stretch starts at `v` and only goes up.
- It has at least one link, so it never is empty.
- A longer stretch is not always better, because XOR can lower the value.

> **Note:** With `x[v]` as the XOR from tower 1, a stretch up to ancestor `u` equals `x[v] XOR x[u]`.

## Coming Up With The Solution

### Example 1: a line where the window matters

Take a line with numbers 8, 1 and 2, and L = 2. Root values are 0, 8, 9 and 11. For tower 4 the allowed ancestors are 3 and 2: 11 XOR 9 = 2 and 11 XOR 8 = 3. The answer is 3, though reaching the main station would give 11.

**Why this example?** The limit removes the best partner, so old ancestors must leave the structure.

### Brute force

Walk up at most L links from every tower. On a long line with large L that is over a billion steps.

### Optimal

Visit the tree depth first and keep a binary trie of the root values of the allowed ancestors. On entering `v` at depth `d`, add the parent and remove the ancestor at depth `d - L - 1`. Query the trie with `x[v]`, taking the opposite bit whenever some value is still there, so counts are needed. On leaving, undo both changes. Each step costs 20 bits. Use an explicit stack because the tree can be 50000 deep.

## Writing The Solution

Read the input, call `bestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:relay-scrambler-strongest-stre-run]]

The time complexity is O(n · 20) and the extra space is O(n · 20).

Common mistake: not restoring the removed ancestor when going back, or letting the window hold one ancestor too many.

**A trie with counts can be a window on the current root path.**
