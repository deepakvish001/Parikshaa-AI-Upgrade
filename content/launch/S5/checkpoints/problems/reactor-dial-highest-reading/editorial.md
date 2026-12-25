## Problem

**Choose a set of rods so that the total heat modulo m is as large as possible.**

```text
Input     Output
4 10      9
3 9 5 6
```

The dial has the values 0 to 9. The second rod alone shows 9, which is already the highest possible value.

## Understand The Problem

- The empty set is allowed and shows 0.
- Only the remainder of the total matters, so each partial sum can be reduced modulo `m`.
- Both `m` and the heats can be 10^9, so sums need 64 bits in C++, Java and C.

> **Note:** With `n` this small and values this large, a table over all remainders is impossible, but splitting the rods works.

## Coming Up With The Solution

### Example 1: two halves of two rods

Take `m = 100` and rods 60, 70 and 80, 15. The first half makes 0, 60, 70, 30. The second makes 0, 80, 15, 95. For 30 the largest partner below 70 is 15, giving 45. For 0 the partner is 95, giving 95. For 70 it is 15, giving 85. The answer is 95.

**Why this example?** It shows that each value on one side needs its own best partner on the other.

### Brute force

Try all sets of rods. With 36 rods there are about 69 billion sets, much too slow.

### Optimal

Split the rods into two halves of at most 18. Each half has at most 262144 remainders. Sort one list. For each `a` in the other, binary search the largest `b` below `m − a`. A pair with `a + b` of at least `m` shows `a + b − m`, which is below `a`, and `a` alone is already counted with `b = 0`.

## Writing The Solution

Read the input, call `bestReading`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reactor-dial-highest-reading-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: taking rods greedily from the biggest. One big rod can block two smaller rods that fit better.

**When 2^n is too big but 2^(n/2) is small, solve the halves apart and join them by search.**
