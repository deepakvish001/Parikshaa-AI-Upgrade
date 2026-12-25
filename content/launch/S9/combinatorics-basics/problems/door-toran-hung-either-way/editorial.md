## Problem

**Count the torans that match the slip in at least one of the two directions.**

```text
Input   Output
4 2     7
a???
```

8 strings match `a???`. Among them only `aaba` and `abaa` reverse into each other, so there are 7 torans.

## Understand The Problem

- A toran is a pair: a string and its reverse.
- A palindrome is its own reverse, so its pair has one string.
- The slip may be matched by one direction, by both, or by none.

> **Note:** The slip itself need not be symmetric.

## Coming Up With The Solution

### Example 1: a short slip with one fixed end

Take 2 kinds and the slip `b?`. It matches ba and bb. The reversed slip `?b` matches ab and bb. The union is ab, ba, bb. The only palindrome is bb. So (3 + 1) / 2 = 2 torans.

**Why this example?** The union and the palindrome correction both show in three strings.

### Brute force

Fill every `?` in all ways and put each toran in a set. With many question marks this is `k` to the power of their number.

### Optimal

Let `M` strings match the slip. The reversed slip also matches `M` strings. Let `B` match both: place `i` must fit `s[i]` and `s[n-1-i]` together, so multiply 0, 1 or `k` over the places. The union has `2M - B` strings and is closed under reversal. A palindrome in it matches both, and palindromes are counted by the same numbers over the first half, middle included: `P`. Every non-palindrome toran has 2 strings and every palindrome 1, so the answer is `(2M - B + P) / 2`, using the inverse of 2.

## Writing The Solution

Read the input, call `countTorans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:door-toran-hung-either-way-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: halving `M + P`, which works only when the slip is symmetric.

**To count up to a mirror, first make the set closed under the mirror.**
