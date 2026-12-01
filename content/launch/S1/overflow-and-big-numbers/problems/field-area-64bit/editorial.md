## Problem

**Harjeet Kaur's farm is a rectangle, `length` metres by `width` metres, each side up to 10^6. Print its area, `length × width`. The area can reach 10^12, so the multiply needs a bigger box than `int`.**

```text
Input:  80000 50000
Output: 4000000000
```

One multiply is the whole program. The lesson is where that multiply happens: in a 32-bit box or in a 64-bit box.

## Understand The Problem

Start with the bounds. They tell you the type before you write any code.

**Input.** One line with 2 whole numbers, `length` and `width`. The starter has already read them into `long long` (C, C++) or `long` (Java).

- How big can one side be? Up to 10^6 = 1000000. The largest `int` is 2^31 − 1 = 2147483647. So each side, alone, fits in `int` with lots of room.
- How big can the area be? Up to 10^6 × 10^6 = 10^12. That is about 465 times the `int` limit.
- Can a side be 1? **Yes.** A strip 1 metre wide is still a farm. The smallest area is 1.

**Output.** One number, the area. No units, no label.

**Process.** One multiplication. But a product grows much faster than a sum. Two 7-digit numbers can make a 13-digit product.

> **Note:** The chapter rule: find the largest value the **answer** can reach. Here the inputs are small, and the answer is huge. For a sum the answer is about the size of the inputs; for a product the digits of the inputs add up.

What does an overflow look like here? In Java, an `int` multiply that passes 2147483647 keeps only the last 32 bits and wraps around. For `80000 50000` it gives -294967296: a negative area for a real farm. In C++ signed overflow is undefined behaviour, so you cannot even trust which wrong number comes out. Either way there is no error message.

## Coming Up With The Solution

Let us try a few farms by hand and ask each time: "does this area fit in `int`?"

**Example 1:** `300 200` → `60000`

Why this example? It is the first sample. A small farm. Every type gets it right, so it only checks that you multiply and print.

**Example 2:** `80000 50000` → `4000000000`

Why this example? It is the second sample. 4000000000 is bigger than 2147483647. An `int` multiply in Java gives -294967296 here. The sides look harmless, and the answer does not fit.

**Example 3:** `46340 46340` → `2147395600`

Why this example? 46340 is the largest square side whose area still fits in `int`. One step more, `46341 46341`, gives 2147488281, and `int` breaks. This shows how low the danger line is: sides of only about 46000.

**Example 4:** `65536 65536` → `4294967296`

Why this example? 65536 = 2^16, so the area is 2^32. An `int` keeps only the last 32 bits, and all of them are 0, so a wrapped `int` area prints `0`. A wrong answer does not have to be negative.

We will follow Example 1 in the dry run, because it is easy to check by heart. Keep Example 2 in mind when you choose the type.

**Observations.**

- 2 sides that fit in `int` can still make an area that does not.
- A 64-bit box holds up to about 9·10^18, so 10^12 is small for it.
- Python whole numbers grow as needed. A JavaScript `Number` is exact up to 2^53 − 1, about 9·10^15, so 10^12 is safe there too.

### Brute force

Count the area the way you might count tiles on a floor. The farm has `length` rows, and each row holds `width` square metres. Start at 0 and add `width` once for every row.

```text
area ← 0
REPEAT length times:
    area ← area + width
PRINT area
```

This gives the right answer if `area` is a 64-bit box. But it does up to 10^6 additions, and it needs a loop, which comes later in the course. Multiplication is exactly "add `width`, `length` times", done in one step.

### Optimal

Keep everything in 64 bits:

```text
READ length, width     (already in long long / long)
area ← length × width  (area is long long / long too)
PRINT area
```

**A wrong turn.** "Each side fits in `int`, so I will read them into `int` and only make the answer big." In C++ that is `int length, width;` and then `long long area = length * width;`. It looks safe, because the box on the left is 64-bit. It is not. The computer first multiplies 2 `int` values **in `int`**. That product overflows. Only then is the broken value copied into the big box.

**Another wrong turn.** In Java: `long area = (long) (length * width);` with `int` sides. The brackets make the `int` multiply happen first, and the cast is applied to a value that has already wrapped. The correct form casts **one side before** the multiply: `(long) length * width`. In C++ the same fix is `1LL * length * width`.

> **Note:** The type of the box on the left of `=` does not change how the right side is computed. The types of the values in the operation decide. Make at least one of them 64-bit before the `*` runs.

**A third wrong turn.** In C the area is a correct `long long`, but it is printed with `printf("%d", area)`. `%d` is the `int` format, so the printed number is wrong for big areas. Use `%lld`.

## Writing The Solution

The work is 2 lines. Check these before you submit:

- Are `length`, `width` and `area` all `long long` (C, C++) or `long` (Java)?
- If any side is an `int`, is there a cast **before** the multiply?
- In C, do I use `%lld` both in `scanf` and in `printf`?
- Do I print only the number, with no `sq m` or label?
- Did I test `1000000 1000000`, the largest farm?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `300 200`.

[[visual:field-area-dry-run]]

| Step | length | width | area | printed |
|---|---|---|---|---|
| read | 300 | 200 | – | – |
| multiply | 300 | 200 | 60000 | – |
| print | 300 | 200 | 60000 | `60000` |

Now trace `80000 50000` on paper. The table has the same 3 rows, with area 4000000000. With an `int` multiply, the multiply row would show -294967296. That one row is the whole bug.

**What is the time complexity?** O(1). One multiply and one print, whatever the sides are.

**What is the space complexity?** O(1): 3 boxes of 8 bytes each.

**Interesting observations.**

- The wrapped value is the true value minus a multiple of 2^32. 4000000000 − 4294967296 = -294967296.
- When both sides are 10^6, the true area 10^12 is about 232 times 2^32. The wrapped `int` value then looks like a normal number, and you cannot spot the bug by eye.
- Reading into 64-bit from the start, as the starter does, is the simplest way to avoid the cast question.

**Common mistakes.**

- `int` sides with `long long area = length * width;`.
- The cast in the wrong place: `(long) (length * width)`.
- `%d` instead of `%lld` in C.
- Printing a unit, like `60000 sq m`.
- Trusting the first sample, which is too small to overflow.

> **Note:** Make it a habit for products: count the digits. A 7-digit number times a 7-digit number can have 13 digits. An `int` holds only 10 digits, and not every 10-digit number.

**Related problems.** `salary-total-three` adds 3 big numbers instead of multiplying 2. `product-of-two-big` multiplies 2 numbers up to 10^9, where the product reaches 10^18 and even JavaScript needs `BigInt`.

**Interview follow-up.** What if the farm were a cube-shaped tank and you needed `length × width × height`, each up to 10^6? The answer reaches 10^18, still below about 9.2·10^18, so 64 bits is just enough. Up to 10^7 each, it would be 10^21, and even 64 bits would overflow.

**The box on the left does not save you: make the multiply itself 64-bit, because 2 small sides can make a huge area.**
