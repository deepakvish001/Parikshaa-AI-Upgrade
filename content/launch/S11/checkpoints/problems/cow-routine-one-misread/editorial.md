## Problem

**Find every length that becomes a period of the record after changing at most one letter.**

```text
Input       Output
abcabdabc   3 3
```

For p = 3 the bad positions are 2 and 5. They are 3 apart, and `s[2]` equals `s[8]`, so changing `s[5]` fixes both. Lengths 6 and 8 work too, so the answer is `3 3`.

## Understand The Problem

- A position `i` is bad for `p` when `s[i] ≠ s[i + p]`.
- Changing letter `x` can only affect the positions `x - p` and `x`.
- `p = n - 1` is always possible.

> **Note:** A single bad position is not automatically fine, because the changed letter has a second neighbour.

## Coming Up With The Solution

### Example 1: a wrong letter inside a chain

Take `aaaabaaaa` and `p = 1`. The bad positions are 3 and 4. They are 1 apart and `s[3]` equals `s[5]`, so changing `s[4]` works. Now take `abababababaa` and `p = 2`. The only bad position is 9, and `9 + 4 ≥ 12`, so the last letter can be changed to `b`.

**Why this example?** One case has two bad positions, the other has one near the end.

### Brute force

For every `p`, group the positions by remainder and count the letters that are not the most common one. That is about 4·10^10 steps.

### Optimal

The first bad position of `p` is the common prefix length of `s` and `s` shifted by `p`, which the Z-array gives. The last one comes from the Z-array of the reversed string. With none, `p` works. With one at `i`, changing `s[i]` is safe if `i < p`, and changing `s[i + p]` is safe if `i + 2p ≥ n`. With two or more, the first and last must be exactly `p` apart, the shared letter must be fixable, and a hash shows that nothing is bad between them.

## Writing The Solution

Read the input, call `routines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cow-routine-one-misread-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Counting bad positions only and accepting one or two of them anywhere.

**When one change is allowed, ask which conditions that single letter appears in.**
