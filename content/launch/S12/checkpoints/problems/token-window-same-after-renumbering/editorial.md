## Problem

**Find the M-th smallest x whose digit sum does not change when K is added.**

```text
Input   Output
4       1
9 1     11
9 10    -1
10 5    2
18 1
```

For K = 9 exactly one carry must happen. Tokens 1 to 9 do that, 10 does not, and 11 is the tenth.

## Understand The Problem

- The window is only the digit sum, so two different numbers can share it.
- K is the same within one question, so the number of carries needed is fixed.
- Without a multiple of 9 nothing is lucky.

> **Note:** M is up to a million million, so the tokens cannot be walked through.

## Coming Up With The Solution

### Example 1: K = 27

K = 27 has digit sum 9, so exactly one carry is needed. For x = 3: 3 + 7 = 10 is one carry, then 0 + 2 + 1 = 3 with no more, and 30 has sum 3. For x = 1 there is no carry, and 28 has sum 10.

**Why this example?** It shows that only the count of carries matters, not where they happen.

### Brute force

Check the tokens one by one. The answer can be above 10^12, so this never finishes.

### Optimal

Every carry turns 10 in one column into 1 in the next and removes 9 from the digit sum. So x is lucky exactly when the carries are digitsum(K)/9, which also needs K divisible by 9. Let ways[i][o][c] count the lowest i digits that send carry o upward after c carries. Then choose digits from the top: a digit d accepts an incoming carry, and ways tells how many tokens lie under it. Skip that many while M is larger.

## Writing The Solution

Read the input, call `mthToken`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:token-window-same-after-renumb-run]]

The time complexity is O(t · 17 · 40) and the extra space is O(17 · 20).

Common mistake: Forgetting that a carry from below can create the next carry.

**A digit sum after an addition is decided by how many carries happened.**
