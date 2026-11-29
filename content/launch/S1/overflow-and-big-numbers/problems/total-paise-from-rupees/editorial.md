## Problem

**The Anand dairy society keeps its ledger in paise. Given an amount `r` in rupees, up to 10^12, print it in paise: `r * 100`. Here the input itself is too big for an `int`, so the very first step, reading, must use 64 bits.**

```text
Input:  75000000000
Output: 7500000000000
```

In the earlier problems the inputs were small and only the answer was big. Here the input is big too. The type matters from the very first line.

## Understand The Problem

Read the bounds first. They decide the type of every box, including the one you read into.

**Input.** One line with 1 whole number `r`, the amount in rupees. The starter has already read it into a `long long` (C, C++) or `long` (Java).

- How small can `r` be? 1 rupee. The answer is 100 paise.
- How big can `r` be? 10^12 = 1000000000000. That is much more than 2147483647, the largest `int`. So `r` does **not** fit in an `int`, even before any work.
- How big is the answer? 10^12 × 100 = 10^14. A `long long` / `long` holds about 9.2·10^18, so it fits easily.

**Output.** One line with the amount in paise. No `paise` word, no label.

**Process.** One multiply by 100.

> **Note:** Ask the type question 3 times: for the value you **read**, for each value in the **middle**, and for the value you **print**. A bug in any one of the 3 breaks the answer.

Why paise? Money apps often store amounts as whole paise, not as rupees with a decimal point. Whole numbers are exact. A decimal like 0.1 cannot be stored exactly in a `double`, so adding many of them can drift. With paise in a 64-bit integer there is no drift at all.

## Coming Up With The Solution

Let us try a few amounts by hand.

**Example 1:** `250` → `25000`

Why this example? It is the first sample. ₹250 is 250 × 100 = 25000 paise. Small: every type gets this right.

**Example 2:** `75000000000` → `7500000000000`

Why this example? It is the second sample. 75000000000 is past the `int` limit already, as an input. An `int` cannot even hold it after reading, so nothing later can save the answer.

**Example 3:** `21474837` → `2147483700`

Why this example? `r` fits in `int`, but `r * 100` is just past 2147483647. This catches a program that reads correctly but multiplies or prints in 32 bits.

**Example 4:** `2147483648` → `214748364800`

Why this example? It is exactly 1 more than the largest `int`. It is the smallest input that breaks a program which reads into `int`.

**Observations.**

- When the bound of an input is past 2·10^9, the read itself must be 64-bit.
- Times 100 just adds 2 zeros. The danger is not the multiply; it is the size of the box.
- In JavaScript a `Number` is exact up to 2^53 − 1, about 9·10^15. Our biggest answer is 10^14, so a plain `Number` is enough here, and `BigInt` is not needed.

### Brute force

Multiplying by 100 in base 10 just writes 2 zeros at the end. So we can treat the input as text:

```text
READ the digits of r as text
PRINT those digits, then "00"
```

This never overflows, because it never stores a number. It makes a good checker. But it only works because 100 is a power of 10, and real programs usually need the number itself, for example to add many amounts.

### Optimal

Keep `r` and the answer in 64 bits:

```text
READ r            (already in long long / long)
paise ← r * 100   (up to 10^14)
PRINT paise       (%lld in C)
```

**A wrong turn.** "Rupees are small numbers, so `int r` is fine." In C++ `cin >> r` into an `int` fails for 75000000000. The value left in `r` is not the input. In Java `in.nextInt()` calls `Integer.parseInt`, which throws an exception on a number past 2147483647, so the program crashes with a Runtime Error. Multiplying with `1LL` afterwards cannot help, because the input is already lost.

**Another wrong turn.** The C code reads with `%lld` and multiplies in `long long`, then prints with `%d`. `printf` takes a `%d` value as an `int`, so only the low 32 bits come out. For 21474837 it prints a negative number, even though the value in the box is right.

> **Note:** In C, the format must match the type, in `scanf` and in `printf`. `long long` goes with `%lld` both times. The compiler may only warn about this, and a warning is easy to miss.

## Writing The Solution

The work is 2 short lines. Check these before you submit:

- Is `r` read into a `long long` (C, C++) or `long` (Java), not an `int`?
- Is the answer kept in the same 64-bit type?
- In C, is it `%lld` in both `scanf` and `printf`?
- Did I print only the number, without the word `paise`?
- Did I test `2147483648` and `1000000000000`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `250`.

[[visual:paise-ledger-dry-run]]

| Step | r | paise | printed |
|---|---|---|---|
| read | 250 | – | – |
| convert | 250 | 25000 | – |
| print | 250 | 25000 | `25000` |

Now do it on paper for `1000000000000`. The read row must show 1000000000000, and the convert row 100000000000000. With an `int r`, the read row itself would be wrong, before any multiply.

**What is the time complexity?** O(1). One multiply and one print. The text brute force is O(D), where D is the number of digits, at most 13.

**What is the space complexity?** O(1): 2 boxes, `r` and `paise`.

**Interesting observations.**

- Bugs at reading are the hardest to see, because the multiply line looks perfect.
- Java fails loudly here (an exception) while C++ fails quietly (a wrong number). Both are wrong.
- Storing money as whole paise is a real habit in banking software, because whole numbers are exact.

**Common mistakes.**

- `int r`, or `in.nextInt()` in Java.
- `%d` in `scanf` or `printf` for a `long long`.
- Printing `25000 paise` instead of `25000`.
- Using `double` for money: a big amount can lose its last digits.

> **Note:** Look at the input bounds before you look at the formula. If a bound is past 2·10^9, the variable you read into must be 64-bit.

**Related problems.** `seconds-in-days-big` multiplies a day count by 86400 and needs a 64-bit side for the same reason. `stacked-boxes-volume` has small inputs and a big answer, so there only the multiply needs care.

**Interview follow-up.** What if the input had paise too, like `250.75`? Then you would read the 2 parts as whole numbers, rupees and paise, and compute `rupees * 100 + paise` in 64 bits. You would never read it as a `double`, because money must stay exact.

**Check the type of the value you read, not just the answer: a 64-bit multiply cannot rescue an input that was already broken.**
