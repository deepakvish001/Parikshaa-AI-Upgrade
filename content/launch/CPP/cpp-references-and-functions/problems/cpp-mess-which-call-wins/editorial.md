## Problem

**Which of the functions called `serve` does each call pick, and how do you write them so that it works out?**

```text
Input      Output
4          8 8
1 7        70
2 7        3
5 C        12
9 poha 3
```

The first call gets a variable that may change, so it becomes 8. The second gets a const one and only looks: 70. C is letter 3, and poha served 3 times counts 12.

## Understand The Problem

- The compiler chooses by the types of the arguments, before the program runs.
- An exact type beats a promotion, and a promotion beats a conversion.
- The namespace is chosen first, by what you write before `::`.

> **Note:** a temporary such as `v + 0` can never bind to `int&`.

## Coming Up With The Solution

### Example 1: letter and number

Let `char c = 'B'`. The call `mess::serve(c)` matches `serve(char)` exactly and returns 2. The call `mess::serve(c + 1)` is different: adding an `int` turns the letter into the number 67, a temporary `int`. Only `const int&` takes it without a conversion, so the result is 670.

**Why this example?** one added number sends the call to another function.

### Brute force

Give every case its own name, such as `serveToken` and `serveDal`. It runs in the same one step per request, but then nothing tests whether you know which overload wins.

### Optimal

Write one function per parameter type. For an ordinary `int` variable both reference versions match exactly, and the one without `const` is preferred. A const variable or a temporary fits only `const int&`. A `short` is promoted to `int`, which is better than converting to `char` or `double`. Defaults fill missing arguments, so `serve(s)` means `serve(s, 1)`.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: leaving out the `char` version. The program still compiles, because a `char` promotes to `int`, and every letter silently gives ten times its code.

**Ask what type the argument really has and whether it may be changed; that decides the call.**
