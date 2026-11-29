## Problem

**Kaveri Steel has 3 plants. Their monthly salary bills are `salem`, `hosur` and `trichy` rupees, each up to 2·10^9. Print the total. The total can reach 6·10^9, so the adding must happen in a bigger box than `int`.**

```text
Input:  1800000000 1700000000 900000000
Output: 4400000000
```

The sum is school maths. The lesson is that a sum of a few safe values can be unsafe, and that the **order** of the additions matters for the type.

## Understand The Problem

Read the bounds first. They decide the type.

**Input.** One line with 3 whole numbers. The starter has already read them into `long long` (C, C++) or `long` (Java).

- How big can one bill be? Up to 2·10^9 = 2000000000. The largest `int` is 2147483647. So each bill, alone, fits in `int`, but only just.
- How big can the total be? Up to 3 × 2·10^9 = 6·10^9. That is almost 3 times the `int` limit.
- Can a bill be small, like 1? **Yes.** The smallest total is 3.

**Output.** One number, the total. Nothing else.

**Process.** 2 additions. Every one of them must run in a 64-bit box.

> **Note:** Each bill is close to the `int` limit. Even 2 of them, 2·10^9 + 2·10^9, already overflow. When the inputs are near 2·10^9, assume any sum needs 64 bits.

What does an overflow look like? An `int` keeps only the last 32 bits of the true value. For the total 4400000000 that means 4400000000 − 4294967296 = 105032704. That is a normal-looking positive number. The bank would happily pay it, and the workers would be short by crores. A wrong answer from overflow is not always negative, so you cannot rely on spotting a minus sign.

## Coming Up With The Solution

Let us try a few months by hand and ask each time: "does this total fit in `int`?"

**Example 1:** `45000000 38000000 52000000` → `135000000`

Why this example? It is the first sample. Small bills, so every type gets it right. It checks that you add all 3 and print the result.

**Example 2:** `1800000000 1700000000 900000000` → `4400000000`

Why this example? It is the second sample. The total is past 2147483647. An `int` sum gives 105032704, which looks believable. This is why overflow bugs survive a quick glance.

**Example 3:** `715827882 715827882 715827882` → `2147483646`

Why this example? 3 equal bills whose total is just 1 less than the `int` limit. It still fits. Add 1 to each bill, `715827883 715827883 715827883`, and the total 2147483649 does not. Tests sit right on this line.

**Example 4:** `1500000000 1000000000 1` → `2500000001`

Why this example? The third bill is tiny, but the first 2 alone already make 2500000000. Any program that adds the first 2 in `int` breaks here, even if it is careful with the third one. We come back to this in the wrong turns.

We follow Example 1 in the dry run because it is easy to check by heart. Keep Example 2 in mind for the type.

**Observations.**

- 3 values that each fit in `int` can make a total that does not.
- A 64-bit box holds up to about 9·10^18, so 6·10^9 is tiny for it.
- In Python there is no overflow. A JavaScript `Number` is exact up to 2^53 − 1, about 9·10^15, so 6·10^9 is safe there too.

### Brute force

Do what an accountant does in a paper ledger: write the 3 numbers one under the other, line up the right ends, and add column by column from the right. Write the last digit of each column sum and carry the rest to the next column.

```text
pad all numbers with zeros on the left to the same length
carry ← 0
FOR each column from right to left:
    s ← sum of the 3 digits in this column + carry
    write the last digit of s, carry ← s without its last digit
WHILE carry is left: write its digits in front
PRINT the written digits
```

With 3 numbers the carry can be 2, not only 1, because 9 + 9 + 9 + 2 = 29. This method never overflows, since it works on single digits. It is a good checker, but it is long and needs a loop. The language can add for us, if every box on the path is 64-bit.

### Optimal

```text
READ salem, hosur, trichy        (already in long long / long)
total ← salem + hosur + trichy   (total is long long / long too)
PRINT total
```

**A wrong turn.** "Each bill fits in `int`, so I read into `int` and make only the total big." In C++: `int salem, hosur, trichy;` and `long long total = salem + hosur + trichy;`. The additions run on `int` values, so they are done in `int` and overflow. Only the broken result is copied into the 64-bit box.

**Another wrong turn, and a sneaky one.** In Java, with `int` bills, someone writes `long total = salem + hosur + (long) trichy;`. It looks like a cast was added. But Java, like C++, adds **from left to right**: first `salem + hosur`, then that result plus `trichy`. The first addition has 2 `int` values, so it runs in `int`. On Example 4 it gives 2500000000, which wraps, and the cast on `trichy` comes too late to help. The safe forms are `(long) salem + hosur + trichy`, where the very first addition is already 64-bit, or simply keeping all 3 in `long`.

> **Note:** An expression like `a + b + c` is really `(a + b) + c`. Each `+` picks its type from its own 2 sides. A cast helps only the operations that come after it in this order.

**A third wrong turn.** Forgetting one value: `salem + hosur` without `trichy`. It sounds silly, but with 3 or more inputs it happens. Read the statement again and count the inputs you used.

## Writing The Solution

The work is 2 lines. Check these before you submit:

- Are all 3 bills and `total` `long long` (C, C++) or `long` (Java)?
- If any bill is an `int`, is the **first** addition already 64-bit?
- Did I add all 3 values?
- In C, do I use `%lld` in `scanf` and in `printf`?
- Did I test `2000000000 2000000000 2000000000`, the largest month?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `45000000 38000000 52000000`.

[[visual:salary-total-dry-run]]

| Step | salem | hosur | trichy | total | printed |
|---|---|---|---|---|---|
| read | 45000000 | 38000000 | 52000000 | – | – |
| add | 45000000 | 38000000 | 52000000 | 135000000 | – |
| print | 45000000 | 38000000 | 52000000 | 135000000 | `135000000` |

Now trace `1800000000 1700000000 900000000` on paper. With 64-bit boxes the add row shows 4400000000. With `int` boxes it would show 105032704. Notice that you could not tell the second value is wrong just by its look.

**What is the time complexity?** O(1). 2 additions and one print.

**What is the space complexity?** O(1): 4 boxes of 8 bytes each.

**Interesting observations.**

- The largest total, 6000000000, passes even 2^32 = 4294967296. So the wrapped `int` value is 6000000000 − 4294967296 = 1705032704: positive again.
- Moving the cast to the front fixes the Java code: `(long) salem + hosur + trichy`. Moving it to the end does not.
- Reading straight into 64-bit boxes, as the starter does, makes the order question disappear.

**Common mistakes.**

- `int` bills with a `long long` total.
- A cast on the last value only.
- Forgetting one of the 3 bills.
- `%d` instead of `%lld` in C.
- Believing a positive answer must be correct.

> **Note:** Before you trust a big answer, check it roughly. Here, 1.8 + 1.7 + 0.9 is about 4.4 billion. If your program prints about 0.1 billion, something overflowed.

**Related problems.** `field-area-64bit` multiplies 2 safe sides into a big area. `seconds-in-days-big` multiplies a big count of days by 86400, where the order of the cast matters again.

**Interview follow-up.** What if there were 10^5 plants, each bill up to 2·10^9? The total reaches 2·10^14, still far below 9·10^18, so `long long` / `long` is enough, but you would need a loop to add them. What if each bill could be up to 10^18? Then even 10 of them overflow 64 bits, and you would need a big-number type.

**Every `+` picks its type from its own 2 sides: keep the values 64-bit from the start, because a sum of safe bills can be an unsafe total.**
