## Problem

**Which macro gives the price of a meal and stays right inside any bigger expression?**

```text
Input   Output
2 3 2   10 18 30 982 44 22
```

With `a` as 2 and `b` as 3, the program asks for the bills of 2, 5 and 3 rotis and then does its own subtraction and multiplication on top of them.

## Understand The Problem

- `r` can be a whole expression, such as `a + b`.
- Something can stand before or after the macro, such as `1000 -` or `* k`.

> **Note:** the preprocessor works before the compiler and knows nothing about order of operations.

## Coming Up With The Solution

### Example 1: two rotis and three more

Write the macro badly as `r * 4 + 10` and use it with `a + b` for 1 and 2. The text becomes `1 + 2 * 4 + 10`, which is 19. The right bill for 3 rotis is 22, because the 1 was never multiplied by 4.

**Why this example?** one missing pair of brackets silently changes the money, with no error from the compiler.

### Brute force

You could keep the bare macro and write extra brackets at every use, such as `BILL((a + b))` and `1000 - (BILL(a))`. It works only while every caller remembers.

### Optimal

Write the body so that it is safe by itself. `(r)` keeps the pasted argument together before it is multiplied. The outer pair keeps the whole price together before anything around it acts on it. The result is `((r) * 4 + 10)`.

## Writing The Solution

Make one `BILL`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: bracketing only `r`: `1000 - BILL(a)` then becomes `1000 - (a) * 4 + 10`.

**Bracket each parameter, and bracket the whole body.**
