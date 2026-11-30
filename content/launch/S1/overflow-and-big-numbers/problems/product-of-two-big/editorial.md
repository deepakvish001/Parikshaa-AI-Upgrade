## Problem

**2 students call out `a` and `b`, each up to 10^9. Print the exact product `a × b`. It can reach 10^18: far too big for `int`, just right for a 64-bit box, and too big for a plain JavaScript `Number`.**

```text
Input:  123456789 987654321
Output: 121932631112635269
```

This is the biggest answer in the chapter. It tests whether you know the limit of each type, not just "use the big one".

## Understand The Problem

Start with the bounds.

**Input.** One line with 2 whole numbers, `a` and `b`. The starter has already read them into `long long` (C, C++), `long` (Java) or `BigInt` (JavaScript).

- How big can each number be? Up to 10^9 = 1000000000. That fits in `int`, whose largest value is 2147483647.
- How big can the product be? Up to 10^9 × 10^9 = 10^18, a 1 with 18 zeros.
- Can a number be 1? **Yes.** Then the product is just the other number.

**Output.** One number with every digit. No rounding, no `e+17`.

**Process.** One multiplication. The question is which box can hold 19 digits.

Here are the 3 limits you need, side by side:

| Type | Largest exact whole number | Is 10^18 safe? |
|---|---|---|
| `int` | 2147483647, about 2.1·10^9 | No |
| JavaScript `Number` | 2^53 − 1, about 9·10^15 | No |
| `long long` / `long` | about 9.2·10^18 | Yes, with room to spare |

> **Note:** A quick digit rule for products: the product of a 10-digit number and a 10-digit number has at most 20 digits. Here the largest input, 1000000000, has 10 digits, and the largest product, 10^18, has 19. 64 bits holds every 18-digit number and most 19-digit ones.

What goes wrong in each wrong type? In `int`, the product wraps. In a JavaScript `Number` or a C++ `double`, the product does not wrap: it is **rounded**. A `Number` above 2^53 cannot store every whole number, only some of them, so the last digits change quietly.

## Coming Up With The Solution

Let us try a few pairs by hand and ask: "which types hold this product?"

**Example 1:** `12345 6789` → `83810205`

Why this example? It is the first sample. The product has 8 digits and fits in `int`. Every type gets it right, so it only checks that you multiply and print.

**Example 2:** `123456789 987654321` → `121932631112635269`

Why this example? It is the second sample. 18 digits: past `int`, past 2^53 − 1, inside 64 bits. A plain JavaScript `Number` prints 121932631112635260. The last digit changed from 9 to 0. That is rounding, and the judge calls it Wrong Answer.

**Example 3:** `999999999 999999999` → `999999998000000001`

Why this example? The true product is odd and huge. A `Number` cannot hold any odd number above 2^53, so it prints a value ending in `000`. Odd products are the easiest way for tests to catch rounding.

**Example 4:** `1000000000 1000000000` → `1000000000000000000`

Why this example? The largest possible product. It is about 9 times smaller than the 64-bit limit, so `long long` / `long` is safe for every input. Checking the very top case tells you that your type is enough.

We follow Example 1 in the dry run. Keep Example 2 in mind for the type.

**Observations.**

- 2 numbers that fit in `int` can make a product that does not fit in `int` or in a `Number`.
- `long long` / `long` is exact for every product here.
- In Python every whole number is exact, so `a * b` just works.
- In JavaScript, `BigInt` values are exact at any size. You write them as `BigInt("123")` or `123n`, and you cannot mix them with `Number` in one operation.

### Brute force

Do long multiplication the way you learned in school, on the digit strings. Multiply each digit of `a` by each digit of `b`, add each small result into the right column, and then carry from right to left.

```text
cells ← a row of zeros, one per digit place
FOR each digit i of a, from the right:
    FOR each digit j of b, from the right:
        add digit_i × digit_j into place (i + j)
carry from the lowest place to the highest
PRINT the places from highest to lowest, without leading zeros
```

This never overflows, because each cell holds small numbers. It is the method a big-number library really uses. But it needs loops, and for 10-digit inputs it does about 100 digit multiplies. The 64-bit multiply does the same job in one step.

### Optimal

```text
READ a, b               (already in long long / long / BigInt)
product ← a × b         (product is the same type)
PRINT product
```

**A wrong turn.** "Each number fits in `int`, so I read into `int`." In C++: `int a, b;` and `long long product = a * b;`. The multiply runs on 2 `int` values, so it is done in `int` and overflows before the big box sees it. Example 2 comes out as nonsense.

**Another wrong turn.** In JavaScript: `Number(data[0]) * Number(data[1])`. For small inputs it is right, which makes it dangerous. For Example 2 it prints 121932631112635260. The fix is `BigInt` for both values, as the starter does, and `product.toString()` to print.

> **Note:** In JavaScript, `BigInt` and `Number` cannot be mixed. `a * 2` fails when `a` is a `BigInt`; write `a * 2n`. Keep every value in the calculation as `BigInt`.

**A third wrong turn.** "Big numbers? Use `double`." In C++, `double product = (double) a * b;` and `cout << product;` prints `1.21933e+17`. Even with more digits shown, a `double` keeps only about 15 to 16 correct digits, so an 18-digit answer is rounded. Never use floating point for big whole numbers.

## Writing The Solution

The work is 2 lines. Check these before you submit:

- C, C++: are `a`, `b` and `product` all `long long`? In C, is it `%lld`?
- Java: are they all `long`?
- JavaScript: are both values `BigInt`, and do I print with `toString()`?
- Did I avoid `double` and `float` completely?
- Did I test `999999999 999999999`, where rounding shows?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `12345 6789`.

[[visual:giant-multiply-dry-run]]

| Step | a | b | product | printed |
|---|---|---|---|---|
| read | 12345 | 6789 | – | – |
| multiply | 12345 | 6789 | 83810205 | – |
| print | 12345 | 6789 | 83810205 | `83810205` |

Now trace `123456789 987654321` on paper. In 64 bits the multiply row shows 121932631112635269. With a `Number` it would show 121932631112635260, and with `int` something unrelated. Compare the last digit of your answer with the last digits of the inputs: 9 × 1 ends in 9, so the product must end in 9.

**What is the time complexity?** O(1). One multiply and one print.

**What is the space complexity?** O(1): 3 boxes of 8 bytes each.

**Interesting observations.**

- The last-digit check is free: the last digit of `a × b` is the last digit of (last digit of `a`) × (last digit of `b`). It catches rounding at once.
- 10^18 is the largest power of 10 that fits in 64 bits. 10^19 does not.
- `65536 65536` gives 2^32. An `int` multiply wraps that to 0, which shows how far from the truth a wrapped value can be.

**Common mistakes.**

- `int` inputs with `long long product = a * b;`.
- A plain `Number` in JavaScript.
- `double` for the product.
- `%d` instead of `%lld` in C.
- Thinking "64-bit is enough for everything": it is not for 10^19 and above.

> **Note:** Learn the 3 limits by heart: about 2·10^9 for `int`, about 9·10^15 for a JavaScript `Number`, about 9·10^18 for 64-bit. Compare every largest answer with them before you code.

**Related problems.** `field-area-64bit` multiplies 2 sides up to 10^6, where the product reaches only 10^12. `cube-of-number` multiplies a number by itself 3 times, where the product grows even faster.

**Interview follow-up.** What if `a` and `b` could each be up to 10^10? The product could reach 10^20, past the 64-bit limit. Then you would need a big-number type: `BigInteger` in Java, `BigInt` in JavaScript, Python's built-in numbers, or long multiplication on strings in C++, which is exactly the brute force above.

**Know where each box ends: `int` near 2·10^9, a JavaScript `Number` near 9·10^15, 64 bits near 9·10^18, and choose the first one that holds your largest answer.**
