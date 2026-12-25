## Problem

**Count the pairs up to (X, Y) whose binomial coefficient has exactly e factors p.**

```text
Input     Output
3         3
2 3 3 1   8
1 3 5 0   0
2 3 3 2
```

Adding 1 and 2 in base 3 carries once, and C(3, 1) = 3 has one factor 3. The same holds for (2, 1) and (2, 2).

## Understand The Problem

- `x` and `y` have separate limits.
- Depth is exactly `e`, not at least `e`.
- Only the count is taken modulo 1000000007.

> **Note:** The number of factors p in C(x + y, x) equals the number of carries when x and y are added in base p.

## Coming Up With The Solution

### Example 1: walking two digits in base 2

Take X = 1 and Y = 2, with e = 1. Only the pair (1, 1) carries, since 1 + 1 = 10 in binary. The pair (1, 2) is 01 + 10 with no carry. So the count is 1.

**Why this example?** The carry goes out of the digit of 1, which the DP must keep.

### Brute force

Visit every pair and count the factors. With limits 10^18 this is impossible.

### Optimal

Read X and Y in base p from the lowest digit. A state holds the carry, the carries so far, and whether the lower parts of x and y are within the lower parts of X and Y. A new digit below the limit digit makes the flag true, above makes it false, equal keeps it. So x splits into three ranges, and so does y. In a w by h rectangle of digit pairs, those with sum at most s are counted with triangle numbers. The rest carry. At the end take e carries with both flags true, whatever the last carry.

## Writing The Solution

Read the input, call `countPlots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garden-plots-with-exact-depth-run]]

The time complexity is O(t · L · e), L is the number of base-p digits and the extra space is O(L).

Common mistake: ignoring the carry from below when deciding whether the next digit pair carries.

**Two free limits need two flags, and digit pairs are counted by area.**
