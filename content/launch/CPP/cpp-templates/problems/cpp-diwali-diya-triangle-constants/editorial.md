## Problem

**Which two templates count diyas and rows both while compiling and while running?**

```text
Input    Output
3        21 13 5000050000 1414213
1 1 4    10
2 1 10   4
2 2 14   4
```

Four rows hold 1 + 2 + 3 + 4 = 10 diyas. Ten diyas fill exactly 4 rows, and 14 diyas are one short of the fifth row.

## Understand The Problem

- The first output line comes from numbers the compiler has to work out itself.
- The same function also gets values that are read from input.

> **Note:** a normal function cannot give an array size or a template argument, so the program would not compile.

## Coming Up With The Solution

### Example 1: twenty diyas

Ask for the rows that 20 diyas make. Search between 0 and a high bound. A middle value of 5 needs 15 diyas, which fits, so keep 5 and look higher. A middle value of 6 needs 21, which does not fit, so look lower. The range closes on 5, and 5 diyas stay unused.

**Why this example?** the answer is the last row count that still fits, not the first that fails.

### Brute force

Subtract 1, then 2, then 3 while enough diyas remain. It is easy to write, but 10^18 diyas need over a billion steps, and the compiler refuses a constant loop that long.

### Optimal

A `constexpr` function may hold loops and local variables, so both templates are ordinary code with one extra word. The diyas are given by `r * (r + 1) / 2`. The number of diyas grows with the rows, so a binary search finds the largest fitting `r` in about 31 steps. All arithmetic is done in `long long` and converted to `T` at the end, which keeps the product from overflowing when `T` is `int`.

## Writing The Solution

Read the input, call `diyasNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log value) per query and the extra space is O(1).

Common mistake: multiplying two `int` row counts; near 65535 rows the product no longer fits.

**`constexpr` means the compiler may run it, and must when a constant is required.**
