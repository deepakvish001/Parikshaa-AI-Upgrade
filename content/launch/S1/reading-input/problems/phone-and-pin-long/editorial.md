## Problem

**At a blood donation camp, a volunteer types a donor's 10-digit phone number and 6-digit PIN on one line. Read both and print 2 lines: `Phone: <p>` and `PIN: <pin>`.**

```text
Input:  9876543210 141001
Output:
Phone: 9876543210
PIN: 141001
```

The reads look easy: 2 numbers, one line. The trap is in the size of the first one. A phone number does not fit in an `int`.

## Understand The Problem

Make the reading table first, and this time write the largest value of each number next to it.

| Value | Where | Largest value | Type | C++ | Java |
|---|---|---|---|---|---|
| phone | line 1, first | 9999999999 | 64-bit | `long long phone; cin >> phone;` | `in.nextLong()` |
| pin | line 1, second | 999999 | 32-bit | `int pin; cin >> pin;` | `in.nextInt()` |

- The phone number is from 6000000000 to 9999999999. Every valid phone number is above 2147483647, the largest `int`. Not just some of them: **all** of them.
- The PIN is from 100000 to 999999, so `int` is fine.
- The 2 numbers are on one line with one space between them.

**Output.** 2 lines: `Phone: ` and the phone number, then `PIN: ` and the PIN.

> **Note:** Here the type is decided by the **read**, before any calculation. If the box is too small, the value is broken at the moment it enters your program, and nothing you do later can repair it.

## Coming Up With The Solution

Let us try some inputs by hand, and for each one ask: does the phone fit in an `int`?

**Example 1:** `9876543210 141001` → `Phone: 9876543210` / `PIN: 141001`

Why this example? It is the first sample. 9876543210 is more than 4 times the largest `int`. Any program with an `int` phone fails here.

**Example 2:** `6000000000 110001` → `Phone: 6000000000` / `PIN: 110001`

Why this example? It is the second sample, with the smallest allowed phone number. Even the smallest one is bigger than 2147483647. So there is no "small" phone number that an `int` could save.

**Example 3:** `9999999999 999999` → `Phone: 9999999999` / `PIN: 999999`

Why this example? Both numbers are at their maximum. A `long long` holds 9999999999 with room to spare, and an `int` holds 999999 easily.

**Example 4:** `7000000001 560001` → `Phone: 7000000001` / `PIN: 560001`

Why this example? The phone has zeros in the middle. We print the number, not a rounded or shortened form, so every digit must come out as it went in.

We will follow Example 1 in the dry run.

**Observations.**

- The phone is a 64-bit value; the PIN is a 32-bit value. 2 numbers on one line can need 2 different types.
- We never calculate with the phone, but we still read it as a number here, so the type must hold it.

### Brute force

The most literal way never makes numbers. It cuts the line at the space and copies both pieces as text.

```text
line ← the whole line, as text
space ← position of the space
phone ← text before space
pin ← text after space
PRINT "Phone: ", phone
PRINT "PIN: ", pin
```

This avoids the type question completely, and for printing only it works. But a phone number read as text cannot be checked against a range, and in later problems, where you add or compare values, text is not enough.

### Optimal

Read each value straight into a type that fits it:

```text
phone ← read long long (Java: nextLong)
pin   ← read int
PRINT "Phone: ", phone
PRINT "PIN: ", pin
```

**A wrong turn.** In C++ a learner writes `int phone = 0, pin = 0; cin >> phone >> pin;`. The read of `9876543210` fails. Since C++11, `phone` is then set to 2147483647, and the stream stops reading, so `pin` is never read and stays 0. The program prints `Phone: 2147483647` and `PIN: 0` with no error message at all. **Lesson: a too-small type breaks the value at the read, and in C++ it can also break every read after it.**

**Another wrong turn.** In Java the same habit is `in.nextInt()` for the phone. `Integer.parseInt` sees 10 digits that do not fit, throws an exception, and the program stops. The judge says Runtime Error.

**A third wrong turn.** A learner reads the PIN first, then the phone. The program prints `Phone: 141001` and `PIN: 9876543210`. Both types may even be big enough, and the output still swaps the values. Read in the order the statement gives.

> **Note:** In C, a `long long` is read with `%lld` and printed with `%lld`. Reading it with `%d` writes into the wrong number of bytes and gives a wrong value.

## Writing The Solution

Check these before you submit:

- Is the phone a `long long` (C++, C) or `long` read with `nextLong()` (Java)?
- Did I read the phone first and the PIN second?
- In C, did I use `%lld` for the phone in both `scanf` and `printf`?
- Are the labels exactly `Phone: ` and `PIN: `, each with one space after the colon, `PIN` in capitals?
- Did I print 2 lines, phone first?

[[code-tabs]]

> **Note:** In JavaScript, a `Number` holds whole numbers exactly up to about 9·10^15, so 9999999999 is safe. In Python, `int` has no limit. Only C, C++ and Java make you choose the size.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:donor-card-dry-run]]

| Step | phone | pin | printed |
|---|---|---|---|
| read-phone | 9876543210 | – | – |
| read-pin | 9876543210 | 141001 | – |
| print-phone | 9876543210 | 141001 | `Phone: 9876543210` |
| print-pin | 9876543210 | 141001 | 2 lines |

Now replay the table with `int phone` in C++. The read-phone row shows 2147483647. The read-pin row shows 0, because the stream gave up. Both later rows copy wrong values. One wrong type spoiled 2 values.

**What is the time complexity?** O(1). We read 2 numbers and print 2 short lines.

**What is the space complexity?** O(1): one `long long` and one `int`.

**Interesting observations.**

- In this problem **every** test breaks an `int` phone, because the smallest phone number is already above 2147483647.
- C++ and Java fail in different ways: a quiet wrong answer in C++, a crash in Java.
- A value that is never used in maths still needs the right type if you read it as a number.

**Common mistakes.**

- `int phone` in C++ or `in.nextInt()` in Java.
- `%d` instead of `%lld` in C.
- Reading the PIN before the phone.
- Writing `Pin:` or `Phone :` with a different case or spacing.

**Related problems.** Go back to `char-then-number`, where 2 values on one line also need 2 different types. Then try `big-ticket-number`, where a single big number decides the type again.

**Interview follow-up.** Would you store a phone number as a number or as text in a real app? Usually as text: phone numbers can start with `+91` or `0`, and nobody adds 2 phone numbers. In a judge problem that says "read a whole number", read it into a type that fits.

> **Note:** Always write the largest value next to each variable in your reading table. If it is more than 2147483647, write `long long` / `long` before you write any code.

**Read each value into a type that fits its largest case: the 10-digit phone needs `long long` / `long`, the 6-digit PIN fits in `int`.**
