## Problem

**Find the smallest number of blankets that surely gives m colours with k blankets each.**

```text
Input     Output
4 3 2     13
5 2 4 6
```

A failing pick may have only one full colour. It takes 6 of colour 4 and 2 of each other colour, 12 in all. So 13 are needed.

## Understand The Problem

- The warden sees nothing, so plan for the worst luck.
- A colour cannot give more blankets than it has.
- If fewer than `m` colours have `k` blankets, print `-1`.

> **Note:** The pigeonhole principle: if 4 pigeons sit in 3 holes, one hole has at least 2. Here the holes are colours.

## Coming Up With The Solution

### Example 1: three colours

Take stocks 1, 6, 6 with k = 3 and m = 2. A failing pick takes 1, then 2 of the second colour, then all 6 of the third: 9 blankets. The 10th blanket must go to the second colour and complete it. The answer is 10.

**Why this example?** One colour is too small to ever count, which shows why the usual formula with endless stock is wrong.

### Brute force

Try every set of `m - 1` colours that are taken in full. The number of sets grows far too fast.

### Optimal

A pick fails when at most `m - 1` colours reach `k`. To make a failing pick as large as possible, take `min(count, k - 1)` from every colour. Then choose `m - 1` colours and take everything from them. Choosing the ones with the most extra gives the biggest total, because swapping in a smaller extra never helps. One blanket more than this cannot fail. If fewer than `m` colours have `k`, even all blankets fail.

## Writing The Solution

Read the input, call `fewestPicks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hostel-blankets-certain-run]]

The time complexity is O(c log c) and the extra space is O(c).

Common mistake: writing `(k - 1) * c + 1` and forgetting that a colour may have less than `k - 1` blankets.

**To be certain, find the largest choice that still fails and add one.**
