## Problem

**Cut a row of tokens into windows that share a few tokens, and stop when the last token is covered.**

```text
Input                  Output
2                      2
7 4 1                  0 11 12 13 14
11 12 13 14 15 16 17   3 14 15 16 17
8 4 1                  3
5 6 7 8 9 10 11 12     0 5 6 7 8
                       3 8 9 10 11
                       6 11 12 -1 -1
```

The windows start at 0 and 3. The second one ends on the last token, so a third would only repeat token 17.

## Understand The Problem

- The step between two starts is `size - overlap`, not `overlap`.
- `-1` is never a real token id, so it can mark an empty place.
- A page shorter than `size` still gives one window.

> **Note:** A piece that lies inside another one does harm later: the search returns the same words twice and a useful piece loses its place.

## Coming Up With The Solution

### Example 1: a short notice

Take 10 tokens, `size` 4 and `overlap` 1. The step is 3. After the first window 6 tokens are left over, and 6 / 3 = 2 more windows cover them. The starts are 0, 3 and 6, and the last window ends at place 9.

**Why this example?** Here the division is exact. A window at place 9 looks natural, but it would hold one token that the window at 6 already has.

### Brute force

Copy each window token by token in two loops. It is right, but in Python every token costs a step of the slow loop.

### Optimal

First count the windows: 1 plus `n - size` divided by the step, rounded up, and never less than 1. Then add a column of starts to a row of offsets. This gives a table of places. Hold the places inside the page, pick all tokens at once, and write `-1` where the real place was past the end.

## Writing The Solution

Read the input, call `cut_page`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · size) and the extra space is O(m · size).

Common mistake: Looping over starts from 0 to `n` in steps. It cuts extra windows at the end whenever the overlap is larger than what is left.

**Count what is left after the first window, not the length of the page.**
