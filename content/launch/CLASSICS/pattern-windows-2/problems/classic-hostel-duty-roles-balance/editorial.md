## Problem

**Find the shortest block to rewrite so that each of four letters appears length/4 times.**

```text
Input      Output
BPBSBFBF   3
```

In the first sample B appears 4 times and may appear only 2 times outside the block. Two B slots are two apart, so the block has 3 slots.

## Understand The Problem

- The block is one unbroken part of the string.
- Inside the block you may write anything.
- A block of length 0 is enough when the roster is already fair.

> **Note:** You never need to decide which letters to write. Only the letters outside matter.

## Coming Up With The Solution

### Example 1: two letters are too frequent

Take BBSPSPFF, where the limit is 2. B, S, P and F all appear twice, so it is already fair and the answer is 0. Now take BBBPSSFF. B appears 3 times, P once, S twice and F twice. A block of one B is enough, since it can be rewritten as P.

**Why this example?** It shows that the block only has to remove the extra letters. The missing letters are written inside it.

### Brute force

From every start, grow the block until the outside counts fit. When all letters are the same this is billions of steps.

### Optimal

A block is good exactly when each letter appears at most `length / 4` times outside it. The empty places inside can then take the missing letters, because the total is right. Keep the outside counts. Move the right end, which removes a letter from outside. While the counts fit, record the block length and move the left end, which puts a letter back outside. Each end moves at most n times.

## Writing The Solution

Read the input, call `shortestRewrite`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-duty-roles-bala-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: looking only at the most frequent letter. Two letters can be too frequent at once.

**Do not ask what to write inside the window, ask what is left outside it.**
