## Problem

**Make the string a palindrome with the fewest deletions, never deleting two neighbouring characters.**

```text
Input   Output
abcda   2
```

In `abcda` the two `a` beads can stay, with `c` between them. The pulled beads `b` and `d` are not neighbours, so 2 pulls are enough.

## Understand The Problem

- The rule talks about neighbours in the original garland, not after some beads are gone.
- So two kept beads that follow each other are at most 2 places apart.
- The first kept bead is bead 1 or 2, and the last kept bead is the last or the one before it.

> **Note:** The usual palindrome table lets you skip any number of letters. Here that is wrong, so the table must know which beads are really kept.

## Coming Up With The Solution

### Example 1: a short garland with one extra bead

Take `xyzx`. The two `x` beads match, but between them lie 2 beads, so one of them must stay. Keeping `y` gives `xyx`, which is a palindrome. One pull, of `z`. For `abcd` no letter repeats, so at most 1 bead can stay, and that needs 3 pulls with only 4 beads: not possible.

**Why this example?** It shows that the gap between the innermost pair matters, and that some garlands have no answer.

### Brute force

Try every allowed set of pulls and test what is left. The number of sets grows like the Fibonacci numbers, so 2000 beads can never be tried.

### Optimal

Let `g[l][r]` be the most beads kept when `l` and `r` are the outermost kept beads. They need the same letter. Either nothing is kept between them, which needs `r - l <= 2`, or the next kept pair is at `i = l+1` or `l+2` and `j = r-1` or `r-2`. Then check only the four end pairs for the answer.

## Writing The Solution

Read the input, call `fewestPulls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garland-reads-same-both-ways-run]]

The time complexity is O(n²) and the extra space is O(n²).

Common mistake: running the classic longest palindrome table and subtracting from the length. It pulls neighbouring beads without noticing.

**When deletions have a rule, put the kept positions themselves in the state.**
