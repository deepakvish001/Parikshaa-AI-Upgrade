## Problem

**A science fair board shows a visitor's guess for the district's population in the year 3000. The guess can be as large as 10^12. It is already read into `population`. Print `Population: <population>`.**

```text
Input:  45000000000
Output: Population: 45000000000
```

The output is just a label and the number. The real work is choosing a box that is big enough.

## Understand The Problem

The code for this problem is one line. The lesson is in the constraints, so read them first.

**Input.** One line with one whole number. The starter has already read it into `population`. In C++ and C the type is `long long`; in Java it is `long`.

- How small can it be? **1.**
- How big can it be? **10^12**, that is 1000000000000, a 1 followed by 12 zeros.
- Can it have leading zeros, like `007`? **No.** So the digits we print are exactly the digits we read.

**Output.** One line: `Population`, a colon, one space, the number.

**Process.** None. Read, then print. But only if the box can hold the number.

> **Note:** Before you write any code, compare the largest value in the constraints with the limit of `int`. The largest `int` is 2^31 − 1 = 2147483647, about 2·10^9. Here the largest value is 10^12, which is more than 400 times bigger. So `int` is not enough.

Here is the shape of the solution:

```text
READ population      (already done by the starter, into a 64-bit box)
PRINT "Population: ", population
```

## Coming Up With The Solution

Let us try a few inputs by hand, and ask each time: does it fit in an `int`?

**Example 1:** `1830000` → `Population: 1830000`

Why this example? It is the first sample, a normal size. It fits in `int` easily, so it cannot tell a good program from a bad one.

**Example 2:** `45000000000` → `Population: 45000000000`

Why this example? It is the second sample, and it is bigger than 2147483647. Any program that reads it into an `int` fails here. That is why we show it to you.

**Example 3:** `2147483647` → `Population: 2147483647`

Why this example? It is exactly the largest `int`. It still fits. A program with `int` passes this one, which shows that "it worked on a big number" is not proof.

**Example 4:** `2147483648` → `Population: 2147483648`

Why this example? It is one more than the largest `int`. This is the smallest input that breaks an `int` program. Tests at a limit and just past it catch the most bugs.

We will follow Example 1 in the dry run, because it is the first sample.

**Observations.**

- The answer is the input itself, so the largest answer is 10^12. We pick the type from that.
- `long long` in C++ and `long` in Java hold up to about 9·10^18, far more than 10^12.
- In JavaScript a `Number` stores whole numbers exactly up to about 9·10^15, so 10^12 is safe there too. Python's `int` has no limit.

### Brute force

The most literal way never makes a number at all. It treats the input as text: a row of digits. It copies the digits one by one after the label.

```text
digits ← the input word, as text
out ← "Population: "
FOR each digit c in digits: add c to out
PRINT out
```

This works here, because we only print the value. But it hides the real question. In the very next chapters you will add and multiply such values, and you cannot do maths on text. So we want the value in a proper number box.

### Optimal

Keep the value in a 64-bit box and print it:

```text
population ← read as long long / long
PRINT "Population: ", population
```

**A wrong turn.** Many learners write `int population; cin >> population;` out of habit. For `45000000000` the read fails in C++. Since C++11, the variable is then set to the largest `int`, 2147483647, and the program prints `Population: 2147483647` with no error at all. The judge says Wrong Answer. **Lesson: a too-small type gives a wrong answer that looks like a normal number.**

**Another wrong turn.** In Java the same habit is `int population = in.nextInt();`. Here Java is stricter: `Integer.parseInt` sees a number that does not fit, throws an exception, and the program stops. The judge says Runtime Error. The fix is the same in both languages: use `long long` / `long` and `nextLong()`.

> **Note:** In C, the type and the format must match. A `long long` is read and printed with `%lld`. Printing it with `%d` can show a wrong number, even when the variable is right.

## Writing The Solution

If the type is right, the code is one print. Check these before you submit:

- Is the variable `long long` (C++, C) or `long` (Java), and was it read with `nextLong()` in Java?
- Did I avoid copying it into an `int` "to keep it simple"?
- Is the label exactly `Population: `, with a capital P, a colon and one space?
- In C, did I print with `%lld`?
- Did I print nothing else, no comma between digits and no extra words?

[[code-tabs]]

> **Note:** In C++, `to_string(population)` turns the number into text so it can be joined with `+`. You could also write `cout << "Population: " << population;` directly. Both print the same digits.

## Testing / Reflection

Let us dry-run the code on the first sample `1830000`.

[[visual:population-dry-run]]

| Step | population | line | printed |
|---|---|---|---|
| read | 1830000 | – | – |
| build | 1830000 | `Population: 1830000` | – |
| print | 1830000 | `Population: 1830000` | `Population: 1830000` |

Now repeat the table in your head with `45000000000` and an `int` box. The read row already goes wrong: the box shows 2147483647. Every later row copies that wrong value. A type bug happens at the first step and silently spoils all the rest.

**What is the time complexity?** O(D), where D is the number of digits (at most 13). Printing D digits takes D steps.

**What is the space complexity?** O(1) for the number itself: a `long long` is always 8 bytes, whatever its value.

**Interesting observations.**

- The test `2147483647` passes with `int`, and `2147483648` fails. One step past the limit changes everything.
- C++ and Java fail in different ways: a wrong number in C++, a crash in Java. Both are failures.
- Reading a number as text works only while you never calculate with it.

**Common mistakes.**

- Reading into `int` because "it is just one number".
- Using `nextInt()` in Java with a `long` variable. The variable is big, but the read is not.
- Printing a `long long` with `%d` in C.
- Typing `Population:` with no space after the colon.

**Related problems.** Go back to `char-grade-card` if you skipped it. Then try `mobile-number-long`, where a 10-digit number must also go in a 64-bit box.

**Interview follow-up.** If two such populations were multiplied, the result could reach 10^24. Would `long long` hold it? No: it stops near 9·10^18. You will meet this in the chapter on overflow, where the rule is the same: check the largest value the **answer** can reach.

> **Note:** Make this a habit for every problem: read the largest number in the constraints, then write the type down before you write any code.

**Pick the type from the largest value the answer can reach: here 10^12 needs `long long` / `long`.**
