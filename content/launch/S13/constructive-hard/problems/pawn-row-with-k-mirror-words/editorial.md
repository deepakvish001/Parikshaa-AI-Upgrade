## Problem

**Build a balanced string of zeros and ones with exactly k different palindromes, or say that it cannot be done.**

```text
Input   Output
5       0011
4 4     -1
4 3     0110010110
10 8    0010110011
10 9    001110010110
12 11
```

`0011` has 4 mirror words. With 4 balanced pawns every row has 4, so the count 3 gets -1.

## Understand The Problem

- A mirror word counts once, wherever it appears.
- Both colours appear exactly `n / 2` times.
- The answer -1 is needed for some orders.

> **Note:** Adding one pawn at the end creates at most one new mirror word, so `k` is at most `n`.

## Coming Up With The Solution

### Example 1: n = 16 and k = 13

We need `p + q = 7`. The rest has 9 pawns: `001011001`, with 5 zeros and 4 ones. So we need one more one in front: `p = 3`, `q = 4`. The row is `0001111001011001`. It has 8 zeros and 13 mirror words.

**Why this example?** It shows how the cut block decides the difference of the two runs.

### Brute force

Try both colours for every pawn. This works to about 20 pawns, and it is the tool that shows the pattern.

### Optimal

A search shows that rows with 9 or more pawns have at least 8 mirror words, and that repeating `001011` keeps 8. The row `0^p 1^q` and then the block has `p + q + 6`: the runs, and `010`, `101`, `1001`, `0110`, and two around the front. Choose `p - q` from the colours of the last cut block. Then compare with the search. `k = n` is just two runs. The front `0011` for `k = 10` joins the block when `n` leaves 4 modulo 6, so use another pattern. For `k = 9` there are only a few dozen words of each length. They repeat with `n`, and from 24 on none of them is balanced when 6 divides `n`.

## Writing The Solution

Read the input, call `pawnRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pawn-row-with-k-mirror-words-run]]

The time complexity is O(n) for each order and the extra space is O(n).

Common mistake: trusting the general rule for small `k` without comparing it to the search.

**Let a small search find both the pattern and its exceptions.**
