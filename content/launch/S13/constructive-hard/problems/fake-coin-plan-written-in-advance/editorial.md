## Problem

**Print the shortest fixed plan of weighings that always finds the one fake coin.**

```text
Input   Output
5 0     3
        1
        1
        4
        1
        1
        3
        2
        3 4
        1 2
```

Each coin of the plan has its own pair of results, one for heavier and one for lighter. Coin 5 has the result "all equal". Two weighings can handle at most 4 coins.

## Understand The Problem

- The plan is fixed, so a coin has a fixed place in each weighing.
- Both pans need the same number of coins.
- Coin `0` exists only if `g = 1`.

> **Note:** The kind of the fake coin may stay unknown. That allows one coin that is never weighed.

## Coming Up With The Solution

### Example 1: n = 4 and two weighings

Take the row `0 1`. Add 1 to each entry and turn 2 into -1: `1 -1`. Once more: `-1 0`. In each column there is one 1, one -1 and one 0. So weigh 2 against 3, then 1 against 2. Coin 4 stays aside.

**Why this example?** One group of three plus the zero row reaches the largest size for two weighings.

### Brute force

Try all choices of rows. A few hundred coins are far too many.

### Optimal

A coin uses up its row and the opposite row, and only the zero row is its own opposite. So `2n - 1` is at most `3^w`. Without coin 0, `n = (3^w + 1) / 2` would use every row. Then each column has `3^(w-1)` non-zero entries, an odd number, and cannot balance. So `n` is at most `(3^w - 1) / 2`. Build the plan from groups of three. For `n = 3q + 1` add the zero row. For `n = 3q + 2` with coin 0 add a row of ones too, and coin 0 stands against it. Without coin 0 take 4 rows out of two groups that balance: `1 1 -1`, `0 0 -1`, `0 -1 1`, `-1 0 1`, with the last number repeated for a larger `w`. Do not use those two groups again.

## Writing The Solution

Read the input, call `planWeighings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fake-coin-plan-written-in-adva-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: using the famous bound `(3^w - 3) / 2`, which also asks for the kind of the coin.

**Turn a fixed plan into code words, then the limits are counting and balance.**
