## Problem

**The reception desk of Nalanda Hostel shows a line when the warden must call a parent. The mobile number `m` and the parent's name are already read. Print `Call <name> at <m>`. The catch: every 10-digit mobile number is too big for an `int`.**

```text
Input:   9876543210 Kavya
Output:  Call Kavya at 9876543210
```

The output is one simple line. The lesson is in the box that holds `m`.

## Understand The Problem

A phone number looks like a normal whole number, so a beginner reaches for `int` without thinking. This problem is built so that this habit fails on every single test. It is a small problem with one sharp lesson.

> **Note:** "It is a number" is not enough to choose a type. Ask how large it can be, then pick the smallest type that is surely big enough.

**Input.** One line with 2 values: the number `m` first, then the name. The starter has read them, `m` into `long long` / `long` and the name into a string.

- How small can `m` be? **6000000000.** Indian mobile numbers start with 6, 7, 8 or 9.
- How large? **9999999999**, ten 9s.
- How long can the name be? **1 to 20 letters**, no spaces.
- Keep the name's case? **Yes**, print it as typed.

Note the order: the input gives the number first, but the output needs the name first.

**Output.** One line in 4 pieces with single spaces between them:

1. The fixed word `Call`.
2. The name.
3. The fixed word `at`.
4. The number, all 10 digits.

**Process.** Keep `m` in a box big enough, then join the pieces in the output order.

```text
READ m, name              (already done by the starter, m in a 64-bit box)
PRINT "Call " + name + " at " + m
```

## Coming Up With The Solution

First, the type. The largest `int` is 2147483647, which has 10 digits too. But it starts with 2, and every mobile number starts with 6 or more. So even the smallest mobile number, 6000000000, is almost 3 times the `int` limit. The answer is `long long` in C++ and C, and `long` in Java. They go up to about 9·10^18, far more than we need.

**Example 1:** `9876543210 Kavya` → `Call Kavya at 9876543210`

Why this example? It is the sample. It shows the order change: the number comes first in the input and last in the output.

**Example 2:** `6000000000 A` → `Call A at 6000000000`

Why this example? It has the smallest number and the shortest name. Even this smallest number does not fit in `int`. So there is no "lucky" test where an `int` program passes.

**Example 3:** `9000000000 Vishwanathanarayanan` → `Call Vishwanathanarayanan at 9000000000`

Why this example? The name has 20 letters, the longest allowed. In C the char array must hold 20 letters and the end marker; 32 is safe.

**Example 4:** `6666666666 Call` → `Call Call at 6666666666`

Why this example? The name is the word `Call`. It looks strange, but the rule does not change: fixed word, name, fixed word, number.

**Observations.**

- Every input breaks `int`. This is different from `big-two-readings`, where small readings could hide the bug.
- The 2 values arrive in one order and leave in the other. Printing them in input order is a real risk.
- The number is printed exactly, all 10 digits, with no spaces or dashes.

### Brute force

The literal way avoids number types completely. Read the number as a word of 10 digit characters, copy the digits one by one into a text box, and glue the line piece by piece.

```text
digits ← ""
FOR each character c in the first word: add c to digits
out ← "Call" + " " + name + " at " + digits
PRINT out
```

This is correct, and for a phone number it is even a sensible idea: you never add or multiply phone numbers. But it does not teach what this chapter is about. When the same size appears in a value you must calculate with, such as a total bill, text will not work. You need to know which number box is big enough.

### Optimal

Keep `m` in `long long` / `long`, as the starter does, and print the line in one go.

```text
line ← "Call " + name + " at " + m
PRINT line
```

In Python, `str(m)` turns the number into text before joining. In C++, `to_string(m)` does it, or you send each piece to `cout`. In Java, `+` after a string joins the `long` as text. In C, one `printf` with `%s` for the name and `%lld` for the number. In JavaScript, a `Number` is exact up to about 9·10^15, so 10 digits are safe.

**A wrong turn.** A beginner declares `int m;`. Here is what each language does with `9876543210`:

- **Java:** `nextInt` throws an exception, because the text does not fit in an `int`. The program stops. Verdict: **Runtime Error**.
- **C++:** `cin >> m` fails quietly. `m` becomes 2147483647, and because the read failed, the name is not read either. The program prints `Call  at 2147483647`. Verdict: **Wrong Answer**.

**Lesson: one wrong type, 2 different verdicts. When you see RE in Java or a strange 2147483647 in C++, check your types first.**

**Another wrong turn.** The input gives the number first, so some learners print the values in that same order: `Call 9876543210 at Kavya`. The words are all there, but in the wrong places. **Read the output format, not the input format, to decide the order.**

> **Note:** In C, the number needs `%lld` in both `scanf` and `printf`. With `%d` the value is read or printed as an `int`, and the 10 digits come out wrong.

## Writing The Solution

Check these before you submit:

- Is `m` still in `long long` / `long`, never copied into an `int`?
- Is the name printed first and the number last?
- Are `Call` and `at` spelled exactly, with one space on each side of `at`?
- In C, is it `%lld` for the number and `%s` for the name?

[[code-tabs]]

> **Note:** When a value is only shown and never used in maths, like a phone number or a roll number, storing it as text is also a fine choice in real programs. In this chapter we keep it as a number to practise choosing a type.

## Testing / Reflection

Let us dry-run the code on the sample `9876543210 Kavya`.

[[visual:call-line-dry-run]]

| Step | m | name | line |
|---|---|---|---|
| read | 9876543210 | `Kavya` | – |
| line | 9876543210 | `Kavya` | `Call Kavya at 9876543210` |
| print | 9876543210 | `Kavya` | `Call Kavya at 9876543210` |

Now trace the `int` version in C++ on the same input. After the read, `m` is 2147483647 and `name` is empty. The line becomes `Call  at 2147483647`. One row is enough to see 2 problems: a wrong number and a missing name.

**What is the time complexity?** O(L), where L is the length of the name (at most 20). The number always has 10 digits, so the line has at most about 40 characters, and building it takes one step per character.

**What is the space complexity?** O(L) for the joined line, plus one 8-byte box for `m`.

**Interesting observations.**

- 2147483647 has 10 digits, and so does a mobile number. Counting digits is not enough; compare the first digit too.
- In C++, one failed read stops all the reads after it. That is why the name disappears too.
- The fixed words make the line easy to read, but each one is a place where a typo can hide.

**Common mistakes.**

- Using `int` for the phone number.
- Printing the number before the name.
- Writing `call` with a small c, or `At`.
- Using `%d` instead of `%lld` in C.

**Related problems.** Go back to `big-two-readings` if the `long long` idea is still new, then try `sum-in-64-bit`, where you add 2 big values and the total itself needs 64 bits.

**Interview follow-up.** Should a phone number be stored as a number or as text? Text is usually better: you never do maths with it, it can start with `+91` or a 0, and its length is fixed. A number type is right for values you calculate with.

**Before you pick a type, find the smallest and the largest value: here even the smallest is past the int limit, so use long long or long.**
