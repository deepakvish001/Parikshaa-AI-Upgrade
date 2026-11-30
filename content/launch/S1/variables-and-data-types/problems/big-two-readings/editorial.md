## Problem

**The electricity meter at Shakti Steel Works shows huge numbers. The supervisor notes the reading at the start and at the end of a shift. Each reading can be as large as 10^13. Print both readings on 2 lines, after the labels `Start: ` and `End: `.**

```text
Input:   2984650731 2984659900
Output:  Start: 2984650731
         End: 2984659900
```

The printing is simple. The real lesson is the box: these numbers do not fit in an `int`.

## Understand The Problem

At first this looks like a pure output problem. Read 2 numbers, print 2 numbers. The trap is hidden in the constraints, and that is exactly why we read the constraints before we write code.

> **Note:** Always find the largest value a variable can hold before you pick its type. The type is part of the solution, not a detail you fix later.

**Input.** One line with 2 whole numbers, `start` and `end`. The starter has already read them.

- How small can a reading be? **1.**
- How large? **10^13**, that is 10000000000000 (1 and 13 zeros).
- Can `start` and `end` be equal? **Yes.** If the furnaces were off, the meter did not move.
- Is `end` ever smaller than `start`? **No.** A meter only counts up.

**Output.** 2 lines:

1. `Start: ` (the word, a colon, one space), then `start`.
2. `End: ` (the word, a colon, one space), then `end`.

Print the numbers as plain digits: no commas, no leading zeros, no decimal point.

**Process.** Keep each reading in a box that is big enough, then print it.

```text
READ start, end           (already done by the starter, in 64-bit boxes)
PRINT "Start: " + start
PRINT "End: " + end
```

Now the important question: which box is big enough?

## Coming Up With The Solution

Recall the limits from the lesson. The largest `int` is 2^31 − 1 = 2147483647, about 2·10^9. The largest `long long` (C++) or `long` (Java) is about 9·10^18.

Our readings go up to 10^13. That is about 5000 times more than an `int` can hold. So `int` is out, and `long long` / `long` is the right box. It holds 10^13 with room to spare.

**Example 1:** `2984650731 2984659900` → `Start: 2984650731`, `End: 2984659900`

Why this example? It is the sample. Both readings are a little under 3·10^9, already past the `int` limit. A program with `int` fails right here.

**Example 2:** `15 230` → `Start: 15`, `End: 230`

Why this example? Small readings fit in any type. An `int` program passes this one, which is why one small test tells you nothing about the type.

**Example 3:** `2147483647 2147483648` → `Start: 2147483647`, `End: 2147483648`

Why this example? The start is the largest `int` and still fits. The end is just 1 more and does not fit. This is the exact edge of the box.

**Example 4:** `1 10000000000000` → `Start: 1`, `End: 10000000000000`

Why this example? It has the smallest and the largest allowed values together. The second number has 14 digits.

**Observations.**

- Nothing is calculated. Every digit we print comes from the input.
- The only way to go wrong, apart from the labels, is to put a reading in a box that is too small.
- Different languages fail in different ways when the box is too small. We look at that in the wrong turn below.

### Brute force

The most literal idea avoids numbers completely. A reading is just a row of digit characters. Copy those characters one by one into a text box and print the text.

```text
start_text ← ""
FOR each character c in the first word: add c to start_text
end_text ← ""
FOR each character c in the second word: add c to end_text
PRINT "Start: " + start_text
PRINT "End: " + end_text
```

This is correct for any length, because text has no size limit here. But it walks through every digit by hand. More importantly, it dodges the question of types. In the next chapters you will add and multiply these readings, and text cannot do that. You need a real number box.

### Optimal

Keep both readings in `long long` (C++ and C) or `long` (Java), and print them. In Python an `int` grows as big as it needs to, so there is no limit to worry about. In JavaScript a `Number` is exact up to about 9·10^15, and 10^13 is well below that.

```text
start, end : 64-bit whole numbers
PRINT "Start: " + start
PRINT "End: " + end
```

**A wrong turn.** A beginner writes `int start, end;` because "a reading is a whole number". Here is what happens with the sample:

- **Java:** `nextInt` calls `Integer.parseInt("2984650731")`. The number does not fit, so Java throws an exception and the program stops. The judge says **Runtime Error**.
- **C++:** `cin >> start` sees a number too big for `int`. It gives up quietly: `start` becomes 2147483647, and `end` is not read at all. The program prints wrong numbers and the judge says **Wrong Answer**.

**Lesson: the type must fit the largest value in the constraints, not the value in the sample you happen to look at.**

**Another wrong turn.** In C, the box is `long long` but the print uses `%d`, like `printf("%d", start)`. `%d` is only for `int`, so the number comes out wrong. A `long long` needs `%lld`, both in `scanf` and in `printf`.

> **Note:** In Java, a big number typed in the code also needs care: `10000000000000L` with an `L` at the end. Here we read the numbers from input, so no `L` is needed, but `nextLong` is.

## Writing The Solution

Check these before you submit:

- Are both boxes `long long` (C++ and C) or `long` (Java), with no copy into an `int`?
- In C, did I use `%lld` in both `scanf` and `printf`?
- Does line 1 start with `Start: ` and line 2 with `End: `, each with one space after the colon?
- Did I print the numbers exactly, with no commas or extra text?

[[code-tabs]]

> **Note:** A test with small numbers can never catch a type that is too small. That is why the hidden tests include readings just above 2147483647 and readings near 10^13.

## Testing / Reflection

Let us dry-run the code on the sample `2984650731 2984659900`.

[[visual:meter-dry-run]]

| Step | start | end | printed |
|---|---|---|---|
| read | 2984650731 | 2984659900 | – |
| line 1 | 2984650731 | 2984659900 | `Start: 2984650731` |
| line 2 | 2984650731 | 2984659900 | `End: 2984659900` |

Now trace the same input with `int` in C++. After `cin >> start`, `start` holds 2147483647 and the read has failed. The printed line 1 is `Start: 2147483647`, which is wrong. That one row is enough to see the bug.

**What is the time complexity?** O(D), where D is the number of digits in a reading (at most 14). Reading and printing a number takes about one step per digit. For us that is a fixed small amount of work.

**What is the space complexity?** O(1): 2 boxes of 8 bytes each.

**Interesting observations.**

- 10^13 needs 14 digits, but a `long long` box is always 8 bytes, whatever the value.
- The same mistake can give 2 different verdicts: RE in Java, WA in C++. Learn to read both as "check the type".
- Python and JavaScript hide this problem here, but the idea still matters when you switch languages in an exam.

**Common mistakes.**

- Using `int` because the sample "looks like a normal number".
- Using `%d` instead of `%lld` in C.
- Printing `Start:2984650731` with no space after the colon.
- Printing the numbers with commas, like `2,984,650,731`.

**Related problems.** Try `exchange-house-captains` (2 names that change places), then `mobile-number-long`, where a 10-digit phone number also needs a 64-bit box.

**Interview follow-up.** The factory wants the units used in the shift, `end - start`. Can that difference overflow `long long`? No: both values are at most 10^13, so the difference is too. But if you multiply the units by a price per unit, check the new largest value again before you pick the type.

**Pick the box from the constraints: 10^13 does not fit in int, so use long long or long.**
