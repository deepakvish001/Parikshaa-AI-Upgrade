## Problem

**For each request, find the longest mirror piece that starts at `l` and does not pass `r`.**

```text
Input    Output
aabaab   5
4        2
1 6      3
1 4      1
2 6
6 6
```

In `aabaab` the piece `aabaa` starts at 1 and fits up to 6. Up to 4 only `a` and `aa` work from position 1, so the answer is 2.

## Understand The Problem

- The piece must start exactly at `l`.
- It may end anywhere up to `r`.
- Requests are independent.

> **Note:** Cutting a longer mirror at `r` does not give a mirror, so the longest one on the whole board is no help.

## Coming Up With The Solution

### Example 1: a nested word

Take `abacaba` and the request 1..5. The piece from 1 to 7 is a mirror but is too long. The plank is `abaca`. Its start `aba` is a mirror, and nothing longer is, so the answer is 3.

**Why this example?** The long mirror ends outside the plank, and a shorter one with another middle is the answer.

### Brute force

Try ends from `r` downwards and compare each piece with its reverse. One request can cost about 10^10 steps on a long board.

### Optimal

A piece from `l` to `e` has its middle at `(l + e) / 2`. In the string with separators, centre `c` covers it when `c - d[c] ≤ 2(l - 1)`, and the length is then `c - 2(l - 1)`. The end stays within `r` when `c ≤ l - 1 + r`. So we want the rightmost centre up to that limit whose left reach `c - d[c]` is small enough. A minimum segment tree over left reaches finds it: walk left and up until a block has a small value, then go down, preferring the right child. A single letter always qualifies, so it exists.

## Writing The Solution

Read the input, call `mirrorStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-mirror-start-in-cut-bo-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: taking the longest palindrome at l and clipping its length to r.

**A palindrome inside a range is found through its centre, not through its ends.**
