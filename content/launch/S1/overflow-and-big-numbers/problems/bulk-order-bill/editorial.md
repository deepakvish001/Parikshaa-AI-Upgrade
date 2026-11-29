## Problem

**A saree costs `p` rupees and a buyer orders `q` of them. The shop gives `d` percent off, rounded down to whole rupees. Print `p × q − p × q × d / 100`. The bill can reach 10^12, so every step needs a 64-bit box, and the order of `×` and `/` matters.**

```text
Input:  800000 5000 15
Output: 3400000000
```

This problem has 2 traps. One is the size of the numbers. The other is the order of the steps.

## Understand The Problem

Read the bounds and find the biggest value the program will make.

**Input.** One line with 3 whole numbers: the price `p`, the quantity `q` and the discount percent `d`. The starter has already read them into `long long` (C, C++) or `long` (Java).

- The price and the quantity are each at most 10^6. Each one fits in `int` easily.
- The bill `p × q` is at most 10^6 × 10^6 = 10^12. That is about 500 times the `int` limit 2147483647.
- The middle value `p × q × d` is at most 10^12 × 100 = 10^14. A `long long` / `long` holds about 9·10^18, so it is safe.
- Can `d` be 0? **Yes:** no discount, pay the full bill. Can `d` be 100? **Yes:** everything is free, pay 0.

**Output.** One line with one whole number: the amount to pay.

**Process.** 3 small steps: make the bill, make the discount, take it off.

> **Note:** "Rounded down" here means the shop never gives a part of a rupee. If the discount works out to 41.79 rupees, the buyer gets 41 rupees off. Whole-number division in C, C++ and Java does this by itself. In Python use `//`.

Why does the order matter? Whole-number division throws away the part after the point **at that moment**. If you divide early, you throw away a bigger piece, and the multiply after it makes the loss even bigger. If you divide last, you only throw away the final part below 1 rupee, which is exactly what the shop wants.

## Coming Up With The Solution

Let us work some orders by hand. For each one, ask 2 questions: how big is the bill, and is the bill a multiple of 100?

**Example 1:** `250 12 10` → `2700`

Why this example? It is the first sample. The bill 3000 is a multiple of 100, so the discount 300 has no rounding at all. It checks the basic steps.

**Example 2:** `800000 5000 15` → `3400000000`

Why this example? It is the second sample. The bill 4000000000 does not fit in `int`. An `int` program wraps here and prints a nonsense number.

**Example 3:** `99 1 50` → `50`

Why this example? The bill is 99, less than 100. Half off is 49.5, rounded down to 49, so the buyer pays 50. If you divide by 100 first, 99 / 100 is 0, the discount vanishes, and the buyer pays 99.

**Example 4:** `1 1 99` → `1`

Why this example? The bill is 1 rupee and the discount is 0.99 rupee. Rounded down, it is 0, so the buyer still pays 1. It shows that rounding down can make a discount disappear, and that this is correct.

**Observations.**

- Both samples have bills that are multiples of 100. So the samples cannot tell "divide first" from "divide last". Only the hidden tests can.
- The answer is never negative, and it is never more than the bill.
- In JavaScript a `Number` is exact up to 2^53 − 1, about 9·10^15. The middle value 10^14 is below that, so plain `Number` works if you divide carefully.

### Brute force

A second, independent way: think about what the buyer pays, not what the shop takes off. The buyer pays `(100 − d)` percent of the bill.

```text
part ← p × q × (100 − d)       (the pay, times 100)
pay  ← part / 100, rounded UP
PRINT pay
```

Why round **up**? The shop rounds the discount down, so any part of a rupee stays with the bill. That part is added to what the buyer pays. For `99 1 50`: part = 99 × 50 = 4950, and 4950 / 100 = 49.5, rounded up to 50. It matches. This way is a good checker, but rounding up is one more idea to get right, so it is not the first code to write.

### Optimal

Follow the shop's own steps, in a 64-bit box:

```text
READ p, q, d                   (already in long long / long)
bill     ← p × q
discount ← bill × d / 100      (multiply first, divide last)
pay      ← bill − discount
PRINT pay
```

**A wrong turn.** "Percent means divide by 100, so I will write `bill / 100 * d`." It looks the same on paper. But on `99 1 50`, `99 / 100` is already 0, and 0 × 50 is 0. The buyer gets no discount and pays 99. On `12345 7 37` the bill is 86415, and `86415 / 100` keeps only 864, so the discount comes out 31968 instead of 31973.

**Another wrong turn.** "Each input fits in `int`, and I put the bill in a big box, so I am safe": `int p, q;` and `long long bill = p * q;`. The multiply happens first, in `int`, and wraps. Only then is the broken value copied into the big box. The type on the left does not save the work on the right.

> **Note:** Cast before the operation, not after. If the inputs were `int`, the fix is `1LL * p * q` in C++ or `(long) p * q` in Java. Here the starter avoids the problem by reading straight into `long long` / `long`.

## Writing The Solution

The code is 3 lines of work. Check these before you submit:

- Are `bill`, `discount` and `pay` all `long long` (C, C++) or `long` (Java)?
- Is the discount `bill * d / 100`, with the multiply first?
- In C, do I print with `%lld`?
- In Python, did I use `//`? In JavaScript, is the division exact for numbers up to 10^14?
- Did I print only the number?
- Did I test `99 1 50`, `1 1 100` and `1000000 1000000 1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `250 12 10`.

[[visual:saree-bill-dry-run]]

| Step | p | q | d | bill | discount | pay |
|---|---|---|---|---|---|---|
| read | 250 | 12 | 10 | – | – | – |
| bill | 250 | 12 | 10 | 3000 | – | – |
| discount | 250 | 12 | 10 | 3000 | 300 | – |
| pay | 250 | 12 | 10 | 3000 | 300 | 2700 |

Now do it on paper with `99 1 50`. The discount row shows 4950 / 100 = 49, and the pay row shows 50. With `bill / 100 * d`, the discount row would show 0. That one row is the bug.

**What is the time complexity?** O(1). 2 multiplies, 1 division, 1 subtraction and 1 print.

**What is the space complexity?** O(1): 6 boxes.

**Interesting observations.**

- `bill * d / 100` and `bill / 100 * d` are equal only when the bill is a multiple of 100. That is why shop examples with round prices hide the bug.
- The biggest number in the program is not the answer and not the bill. It is `bill × d`, up to 10^14. Size the box for that.
- With `d = 0` the discount is 0, and with `d = 100` it is the whole bill. Both ends work with no special case.

**Common mistakes.**

- An `int` bill, or `long long bill = p * q;` with `int` inputs.
- Dividing by 100 before multiplying by `d`.
- Using `double`: `bill * 0.15` can come out as 599999999.99999 and round to the wrong rupee.
- `%d` instead of `%lld` in C.

> **Note:** For percent and ratio work with whole numbers, the safe habit is: multiply everything first, divide once, at the end. Then check that the multiplied value still fits in 64 bits.

**Related problems.** `average-of-two-big` meets a middle step that is bigger than the answer. `field-area-64bit` multiplies 2 `int` sides and needs the cast in the right place.

**Interview follow-up.** What if the price and quantity could each be up to 10^9? Then the bill is up to 10^18, and `bill × d` up to 10^20, which does not fit in 64 bits. You could split the bill: `bill / 100 * d + bill % 100 * d / 100`. The first part is exact, and the second part handles the leftover below 100 rupees. It gives the same answer without ever making the huge middle value.

**Multiply first, divide last, and size the box for the biggest middle value: here that is `bill × d`, not the bill.**
