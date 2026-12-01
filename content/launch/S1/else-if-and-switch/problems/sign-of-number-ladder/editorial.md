## Problem

**A whole number `n` from −10^18 to 10^18. Print `POSITIVE` if it is above 0, `NEGATIVE` if it is below 0, and `ZERO` if it is 0, with an `if` / `else if` / `else` ladder.**

```text
Input:  -7
Output: NEGATIVE
```

The logic is the smallest ladder there is: 3 outcomes, 2 tests, 1 final `else`. So why is it a problem at all? Because of 2 traps. The first trap is 0: a plain `if-else` has only 2 doors, and 0 walks through the wrong one. The second trap is size: 10^18 does not fit in a 32-bit `int`, and a number that is read into a box that is too small can even change its sign.

## Understand The Problem

**Input.** One whole number `n`. The starter has already read it into a 64-bit variable: `long long` in C and C++, `long` in Java, a `BigInt` in JavaScript, and a normal `int` in Python, which has no size limit.

- Can `n` be 0? **Yes.** An account with no change at all. 0 is neither positive nor negative, so it prints `ZERO`.
- Can `n` be negative? **Yes**, down to −10^18.
- How big is 10^18? It is 1 with 18 zeros. A 32-bit `int` stops at 2147483647, which is only about 2 × 10^9. A 64-bit integer goes up to about 9.2 × 10^18, so 10^18 fits.

**Output.** One word, in capital letters: `POSITIVE`, `NEGATIVE` or `ZERO`.

**Process.** Compare `n` with 0, and print the word for the side it is on.

> **Note:** "Positive" means strictly more than 0. "Negative" means strictly less than 0. So both tests use a strict sign, `>` and `<`, and 0 is left over for the `else`.

## Coming Up With The Solution

Let us check a few ledger lines by hand.

**Example 1:** `-7` → `NEGATIVE`

Why this example? It is the first sample, and it walks down 2 rungs. Is −7 > 0? No. Is −7 < 0? Yes. It also catches a nested ternary that has its words in the wrong places.

**Example 2:** `5000000000` → `POSITIVE`

Why this example? It is the second sample, and it is bigger than 2147483647. In Java, `nextInt()` cannot parse it, and the program crashes. With `long`, it is just a positive number.

**Example 3:** `0` → `ZERO`

Why this example? It is the case people forget. With only `if (n > 0) ... else ...`, 0 falls into the `else` and prints `NEGATIVE`. The ladder needs a third outcome.

**Example 4:** `1000000000000000000` → `POSITIVE`

Why this example? It is the largest input, 10^18. In C, reading it with `%d` into an `int` keeps only the low 32 bits. Those bits happen to look like a negative number, so the program prints `NEGATIVE` for a huge positive one.

**Observations.**

- There are exactly 3 outcomes, and every number has exactly one of them.
- 2 tests are enough. If `n > 0` is false and `n < 0` is false, only `n == 0` is left, so the `else` needs no test.
- The order of the 2 tests does not matter here, because the 3 groups do not overlap. Checking `n > 0` first is just the usual habit.
- The comparison itself is cheap and safe in 64 bits. The danger is only in the read: the value must land in a box that can hold it.

### Brute force

Do not turn the text into a number at all. Just look at its characters:

```text
READ the text t
IF the first character of t is "-": PRINT "NEGATIVE"
ELSE IF t is "0":                  PRINT "ZERO"
ELSE:                              PRINT "POSITIVE"
```

This works because the input has no leading zeros and no `-0`. It can never overflow, since it never builds a number. It is a good checker for the size trap, but it depends on the exact text format, so it is not how we compare numbers in real code.

### Optimal

```text
READ n as a 64-bit integer
IF n > 0:        PRINT "POSITIVE"
ELSE IF n < 0:   PRINT "NEGATIVE"
ELSE:            PRINT "ZERO"
```

**A wrong turn: only 2 doors.** Many beginners write:

```text
IF n > 0: PRINT "POSITIVE"
ELSE:     PRINT "NEGATIVE"
```

It feels complete, because every number is "positive or not". But "not positive" is not the same as "negative". For 0 this prints `NEGATIVE`, which is wrong. A 3-way answer needs a 3-way ladder.

**Another wrong turn: a 32-bit read.** In Java, `int n = in.nextInt();` throws an error on `5000000000`, so the program crashes. In C, `int n; scanf("%d", &n);` does not crash. It quietly keeps the low 32 bits, and for 10^18 that gives a negative `int`. The logic after it is perfect, and the answer is still wrong.

**A third wrong turn: a mixed-up ternary.** The ternary can write the whole ladder in 1 line: `n > 0 ? "POSITIVE" : n < 0 ? "NEGATIVE" : "ZERO"`. But a ternary inside a ternary is easy to misread. Swap the last 2 words and −7 prints `ZERO` while 0 prints `NEGATIVE`. For 3 outcomes, the ladder is clearer.

> **Note:** Pick the type when you read, not later. If the value can pass 2147483647, read it straight into `long long` or `long`. Once the digits are lost in a small box, no later code can bring them back.

## Writing The Solution

Check these before you submit:

- Is `n` a 64-bit type (`long long`, `long`, or `BigInt` in JavaScript)?
- In C, is the format `%lld`, not `%d`?
- Is the first test `n > 0`, with a strict `>`?
- Is the second test `else if (n < 0)`, with a strict `<`?
- Does the final `else` print `ZERO`?
- Are the 3 words in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `-7`.

[[visual:sign-dry-run]]

| Step | n | ans | what happens |
|---|---|---|---|
| read | −7 | – | the number is read |
| pos | −7 | – | −7 > 0 is false |
| neg | −7 | – | −7 < 0 is true |
| pick | −7 | NEGATIVE | the `else` is skipped |
| print | −7 | NEGATIVE | `NEGATIVE` is printed |

For 0, both tests are false and the program reaches the `else`. For 5000000000, the first test is already true.

**What is the time complexity?** O(1): at most 2 comparisons. The brute force looks at 1 or 2 characters, also O(1).

**What is the space complexity?** O(1): 1 number of 8 bytes.

**Interesting observations.**

- In JavaScript, a normal `Number` is exact only up to about 9 × 10^15. For the sign alone a rounded value would still be right, but `BigInt` keeps the habit honest: compare with `0n`, not `0`.
- A 3-way compare appears everywhere: is the train early, on time or late; did the price go up, stay or go down. The ladder is always the same shape.
- The C bug is the dangerous kind: no crash, no warning at run time, just a wrong word on some inputs.

**Common mistakes.**

- Using a 2-way `if-else`, so 0 prints `NEGATIVE` or `POSITIVE`.
- Using `>=` in the first test, so 0 prints `POSITIVE`.
- Reading into `int` with `nextInt()` or `%d`.
- Writing `%d` in C even though the variable is `long long`.
- Nesting ternaries and swapping the words.

> **Note:** Good tests for a sign problem are 0, 1, −1, the largest and smallest inputs, and numbers just past 2147483647. Here that means 10^18, −10^18, 2147483648 and 4294967296.

**Related problems.** `grade-from-marks` is a longer ladder with 5 bands, where the order of the rungs really matters. `traffic-light-char` picks one of 4 answers too, but by exact values, with `switch`.

**Interview follow-up.** How would you compare 2 big numbers `a` and `b` the same way, printing which is larger? Do not compute `a - b` in 64 bits: with −10^18 and 10^18 the difference is fine, but at the very edge of `long long` it could overflow. Compare `a > b` and `a < b` directly, which never overflows.

**For a 3-way answer, use 2 strict tests and a final `else`, and read the value into a 64-bit type from the start.**
