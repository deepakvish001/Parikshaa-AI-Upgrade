## Problem

**Which two templates add and count scores for any number of arguments?**

```text
Input       Output
3           79 1
3 20 55 4   0 0
0           40 1
2 50 -10    SEASON 119
```

The first row is 20 + 55 + 4 = 79, with one score of 50 or more. The second has no score. The third is 40 and its 50 counts. The season is 79 + 0 + 40.

## Understand The Problem

- The number of arguments is fixed while compiling; the program has one call for each row length.
- The arguments of one call can have different types.
- The empty call must compile and give 0.

> **Note:** the start value of a fold also decides the type of the sum.

## Coming Up With The Solution

### Example 1: how a fold unfolds

With three scores 7, 80 and 90, `(0LL + ... + scores)` means `((0LL + 7) + 80) + 90`, which is 177, all in `long long`. The count adds 0 for 7, then 1 for 80 and 1 for 90, which gives 2.

**Why this example?** the compiler writes one such chain for every argument list that is used.

### Brute force

Write an overload for each length from 0 to 6. That is fourteen functions, and a seventh score would need two more.

### Optimal

Declare `template <class... Ts>` and take `Ts... scores`. A binary fold has a start value, so it also works when the pack is empty. Starting at `0LL` makes every addition use `long long`. For the count, turn each score into 1 or 0 inside the fold.

## Writing The Solution

Read the input, call `totalRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(1).

Common mistake: adding into an `int`; it looks right for normal scores and is wrong as soon as the total passes about 2 * 10^9.

**Give the fold a start value of the type you want back.**
