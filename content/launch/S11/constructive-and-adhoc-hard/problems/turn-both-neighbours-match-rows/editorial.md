## Problem

**Turn row s into row t by picking face-up boards and turning both their neighbours.**

```text
Input     Output
1         4 5 3 2 4
7
1011101
0111011
```

The picks 5 3 2 4 take 1011101 to all ones and then on to 0111011.

## Understand The Problem

- Picking the same board again undoes the pick, since that board did not change.
- End boards can never be picked.
- The answer need not be short.

> **Note:** A zero moves only by two places, so the parity of its place stays.

## Coming Up With The Solution

### Example 1: a short row

In 11110 the zero is at place 5. Pick 4: the row becomes 11011, the zero is now at place 3. Pick 2: it becomes 01111, the zero is at place 1.

**Why this example?** It shows the jump of two places.

### Brute force

Search all rows from s, up to 2^n of them.

### Optimal

A pick on a 1 does one of three things. It moves a zero two places (110 to 011 or back), creates two zeros two places apart (111 to 010), or removes them. So if each zero is written as odd or even by its place, and equal letters standing side by side are cancelled, the word never changes. That word is also enough. Read the zeros from the left, jump each one left while ones allow. It lands next to the block of kept zeros, or two places after its last one; then one pick removes both. The result is a packed block, fixed by its start and length. Compare the blocks of s and t, and undo t's picks in reverse.

## Writing The Solution

Read the input, call `matchRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turn-both-neighbours-match-row-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: comparing only the number of zeros, or forgetting to reverse the second half.

**With reversible moves, bring both ends to one standard form.**
