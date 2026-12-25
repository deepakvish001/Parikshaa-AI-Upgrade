## Problem

**How do you add two values of different types, once keeping the natural result type and once forcing a chosen one?**

```text
Input         Output
4             double 12.50
1 10 2.50     int 4
4 2.50 2.75   text sugarbag
3 sugar bag   double 7.00
6 3 4
```

`10 + 2.50` mixes `int` and `double`, so the result is a `double`, `12.50`. In `totalAs<int>(2.5, 2.75)` both become `2` first, giving `4`. The words are joined, and `totalAs<double>(3, 4)` is `7.00`.

## Understand The Problem

- The type printed before the value comes from the type your function returns.
- In `totalAs` the conversion happens before the addition, and the order changes the answer.

> **Note:** `R` appears in no parameter, so the caller must name it.

## Coming Up With The Solution

### Example 1: two half rupees

Call `totalAs<int>(1.5, 3.5)`. `R` is `int`; `A` and `B` are deduced as `double`. First `1.5` becomes `1` and `3.5` becomes `3`, so the answer is `4`. Adding first would give `5.0` and then `5`.

**Why this example?** the two orders differ by one rupee.

### Brute force

Write `total(int, double)`, `total(int, int)`, `total(string, string)` and so on by hand. It works for the calls you thought of, and every new pair needs one more function.

### Optimal

Two type parameters `A` and `B` let the entries differ. With return type `auto` the compiler takes the type of `a + b`. For the second template, list `R` first: the call `totalAs<int>(a, b)` fixes `R`, and `A` and `B` are still deduced. Convert each entry with `static_cast<R>` and add.

## Writing The Solution

Read the input, call `totalAs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: declaring `total` to return `A`, which silently cuts the paise when the first entry is whole.

**Deduce what the arguments tell, and name what they cannot.**
