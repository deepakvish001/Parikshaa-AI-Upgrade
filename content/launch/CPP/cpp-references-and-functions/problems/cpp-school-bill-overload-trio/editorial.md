## Problem

**Which four functions, all called `bill`, price the four kinds of sale?**

```text
Input   Output
3       24
N 2     15
P 3 5   50
K A     89
```

`bill(2)` is two notebooks, 24. `bill(3, 5)` has two arguments, so it is three things at 5 rupees, 15. `bill('A')` has a `char`, so it is the pack, 50. The total is 89.

## Understand The Problem

- The first letter of a line only tells the program which argument types to read.
- The return type is `int` for all four; overloads never differ by return type alone.

> **Note:** the program passes a real `char` and a real `double`, so those versions must exist.

## Coming Up With The Solution

### Example 1: chart paper and a pack

Take `M 0.75`: the argument is a `double`, so the metre version runs, and 10 times 0.75 is 7.5, rounded up to 8. Take `K B`: the argument is a `char`, so the pack version runs and gives 90. The total is 98.

**Why this example?** two different types lead to two different functions under one name.

### Brute force

Invent four names such as `billBooks` and `billPack`. It gives right amounts, but every caller must remember which name goes with which data, while the types already say it.

### Optimal

C++ allows several functions with one name if their parameter lists differ. For each call the compiler looks at the arguments and takes the best match: an exact type is best, then a promotion such as `char` to `int`, then other conversions. So write one function per list. Chart paper prices are multiples of 2.5, which a `double` holds exactly, so `ceil` is safe.

## Writing The Solution

Read the input, call `bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: leaving out the `char` version. The program still compiles, because `char` becomes `int`, and pack `'A'` is billed as 65 notebooks.

**With overloads, the argument types decide which function runs.**
