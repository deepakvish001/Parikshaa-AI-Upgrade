## Problem

**Count the lines of badge numbers that give every written sum and XOR.**

```text
Input      Output
5          2
8 9 7 13
6 5 7 13
```

The ANDs from the notes are 1, 2, 0 and 0. They force every bit of the first badge except the one worth 4, which all four XOR values flip. So two lines fit.

## Understand The Problem

- `s[i]` and `x[i]` describe dancers `i` and `i + 1`.
- Badge numbers can be any non-negative integers.
- A wrong note can make the count 0.

> **Note:** Adding two numbers is adding their XOR and then their carries, so `a + b = (a ^ b) + 2(a & b)`.

## Coming Up With The Solution

### Example 1: three dancers, one bit

Take sums 1 and 1 with XOR values 1 and 1. Both ANDs are 0 and bit 0 flips at each step, so no note fixes it. The first badge is 0 or 1, giving the lines 0, 1, 0 and 1, 0, 1. The count is 2.

**Why this example?** A bit is free only when every single XOR has it.

### Brute force

Try each first badge up to the first sum and follow the XOR values. The sum can be two billion, far too slow.

### Optimal

From each note, `both = (s − x) / 2`; it must be a whole number, not negative, and share no bit with `x`. Badge `i` is `first ^ p`, where `p` is the XOR of the earlier `x` values. Where `x` has a 0 bit, the badge bit equals the bit of `both`, so the first badge bit is `both ^ p`. Keep a mask of fixed bits and their values; a disagreement gives 0. Otherwise the answer is 2 to the number of unfixed bits among the low 30.

## Writing The Solution

Read the input, call `countLines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dandiya-line-from-sum-and-mix-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: checking every note alone and never comparing the bits that two notes force.

**A sum and an XOR give the AND, and then every bit stands alone.**
