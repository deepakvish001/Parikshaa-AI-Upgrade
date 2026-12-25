## Problem

**Count the ways to share the pieces so that Asha and Bittu each get something.**

```text
Input     Output
4         50
1 1 1 1
```

Each of the 4 pieces can go to 3 places, so there are 81 sharings. Asha is empty in 16 and Bittu in 16. The sharing where all pieces stay in the box is inside both, so the answer is 81 - 32 + 1 = 50.

## Understand The Problem

- A sharing is fixed by two numbers for every kind: how many Asha takes and how many Bittu takes.
- Their sum for kind `i` is at most `c[i]`; the rest stays in the box.
- "At least one piece" is about the total over all kinds.

> **Note:** The counts are huge, so only the remainder is printed.

## Coming Up With The Solution

### Example 1: two kinds with 2 and 1 pieces

The kind with 2 pieces has 6 pairs: (0,0), (1,0), (0,1), (2,0), (1,1), (0,2). The kind with 1 piece has 3 pairs. All sharings: 18. Asha empty: 3·2 = 6. Bittu empty: 6. Both empty: 1. Answer: 18 - 12 + 1 = 7.

**Why this example?** It shows a kind with more than one piece, where the number of pairs is not a power.

### Brute force

Try every pair of numbers for every kind and check both children at the end. With `c[i]` up to `10^9` even one kind has far too many pairs.

### Optimal

The kinds do not affect each other, so multiply. A kind with `c` pieces has `(c+1)(c+2)/2` pairs. It is easier to count bad sharings than good ones. If Asha gets nothing, Bittu takes 0 to `c` pieces, so `c+1` choices per kind. The same holds for Bittu. If both get nothing there is exactly 1 way. So the answer is all - 2·(product of `c+1`) + 1. Divide by 2 before taking the remainder.

## Writing The Solution

Read the input, call `shareWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:asha-bittu-share-sweet-box-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: asking each child to get something from every kind, or forgetting the `+1`.

**Multiply independent choices, then subtract the bad cases and repair the double count.**
