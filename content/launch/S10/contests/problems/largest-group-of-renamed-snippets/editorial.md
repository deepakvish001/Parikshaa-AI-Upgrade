## Problem

**Group all snippets of length `m` that are equal after renaming variables, and report the largest group.**

```text
Input               Output
8 3                 2 1
4 9 4 -1 -1 7 2 7
```

`4 9 4` starts at position 1 and `7 2 7` at position 6. Both have the shape: new, new, the one from two places back.

## Understand The Problem

- Only the pattern of repeats matters for variables.
- Keywords must be equal as numbers.
- The answer is the group size and the earliest start among the largest groups.

> **Note:** The mapping is one-to-one, so `1 2` and `3 3` are not clones.

## Coming Up With The Solution

### Example 1: repeats inside a window

Take `6 6 1 6` with m = 4. The codes are 0, 1, 0, 2. Now drop the first 6. The next 6 becomes a first use, so the row for `6 1 6` is 0, 0, 2.

**Why this example?** It shows the only code inside the window that changes when a token leaves.

### Brute force

Renumber the variables of each snippet in order of first use and count equal rows. That is O(n · m), about 2.5 billion steps when m is half of n.

### Optimal

Give each variable token the distance to its previous use inside the window, or 0 if there is none; give a keyword a number larger than any distance. Two snippets are clones exactly when the rows are equal. Store the row as a polynomial hash over absolute positions. On a slide, subtract the leaving value, subtract the value of the next use of that variable because it becomes 0, and add the new value. Multiply by a power of the base to remove the position shift, then count hashes.

## Writing The Solution

Read the input, call `cloneGroup`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:largest-group-of-renamed-snipp-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Computing the gaps once for the whole file. A use outside the window must count as no use.

**Turn renaming into distances, then repair only what the window changes.**
