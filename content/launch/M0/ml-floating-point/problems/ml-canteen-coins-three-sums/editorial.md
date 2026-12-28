## Problem

**Add the same coins in float32 in three ways: one after another, with a box for the lost part, and by halves.**

```text
Input            Output
1                16777216 16777220 16777218
4
16777216 1 1 1
```

The plain total stays at 16777216, the box reaches 16777220, and the halves give 16777218; the true total is 16777219.

## Understand The Problem

- Every step is rounded to float32, so the order of the steps changes the answer.
- The first half has `n // 2` coins, so with 5 coins the halves have 2 and 3.
- 9 digits are enough to tell any two float32 numbers apart.

> **Note:** `np.sum` uses a mix of these ideas: it adds blocks and then joins them in pairs. That is why it often beats a plain loop, in speed and in digits.

## Coming Up With The Solution

### Example 1: a box with 3 digits

Say we keep only 3 digits. The total is 100 and two coins of 0.4 come. Plain: 100.4 is stored as 100, twice. With the box: after coin 1 the box holds -0.4. Coin 2 becomes 0.4 + 0.4 = 0.8, and 100.8 is stored as 101. The true total is 100.8.

**Why this example?** With 3 digits you can follow the lost part by hand and see it come back.

### Brute force

Python floats have more digits than float32, so round every result by packing it into 4 bytes. It is right but slow.

### Optimal

`np.cumsum` works from first to last, so its last value is the plain total. The box depends on the step before, so it needs a loop; start with `np.float32(0)` to stay in float32. The halves are a function that calls itself, only about 16 levels deep.

## Writing The Solution

Read the input, call `three_totals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Letting one number become float64. One `np.float64(0)` at the start turns every later step into float64.

**The order of adding is part of the answer when digits are few.**
