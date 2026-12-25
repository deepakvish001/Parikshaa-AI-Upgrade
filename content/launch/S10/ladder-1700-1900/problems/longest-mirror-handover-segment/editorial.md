## Problem

**For each range, find the longest piece that mirrors into partner letters.**

```text
Input                        Output
5 4                          3
acbab                        2
bacdefghijklmnopqrstuvwxyz   1
1 5                          0
2 5
1 2
1 1
```

In `acbab` the piece `acb` works because `c` is its own partner and `a` pairs with `b`.

## Understand The Problem

- Position `i` is matched with position `k-1-i`.
- A single letter counts only when it is its own partner.
- Cutting one letter from both ends keeps the piece valid.

> **Note:** The pairing goes both ways, which is exactly what makes the palindrome scan still work.

## Coming Up With The Solution

### Example 1: a short log

Let `a` and `b` be partners and take `aabb`. Around the middle, `a` and `b` match, then `a` and `b` again, so the radius there is 4 letters. Around the second `a` nothing works, since `a` is not its own partner.

**Why this example?** It shows that odd pieces can be impossible while long even pieces exist.

### Brute force

Check every piece of every range. That is cubic per query.

### Optimal

Write a separator between letters so that each centre has one radius. Because the partner rule is symmetric, Manacher's mirror step stays correct, so all radii cost `O(n)`. Valid lengths shrink in steps of 2, so binary search odd and even lengths apart. A length `L` fits if some centre of that parity at distance at least `L` from both ends has radius at least `L`: a range maximum.

## Writing The Solution

Read the input, call `longestHandover`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-mirror-handover-segmen-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: Running one binary search over all lengths, although length 3 may exist without length 2.

**A palindrome scan needs only a matching rule that can be turned around.**
