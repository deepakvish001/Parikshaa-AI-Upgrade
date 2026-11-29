## Problem

**At Gyan Jyoti School in Bhopal, the class tablet marks attendance. The roll number is already read into `r`. The tablet must add the line `Roll <r>: Present`.**

```text
Input:  23
Output: Roll 23: Present
```

The number goes between the fixed start `Roll ` and the fixed end `: Present`.

## Understand The Problem

This looks like `token-number-call`, and the shape is the same: fixed text, a number, fixed text. Two things are new. The mark after the number is a colon, which has its own spacing rule. And the number can be much bigger, up to 100000.

> **Note:** Before you write code, read the bounds. A bound tells you which type the variable needs. The starter already uses an `int` for `r`, and you should keep it that way.

**Input.** One line with one integer: the roll number. The starter has already read it into an integer variable called `r`.

- What is the smallest roll number? **1.**
- What is the largest? **100000.** That is 6 digits.
- Can it have a sign or zeros in front? **No.** The input is plain digits.

**Output.** One line. Look at it piece by piece:

1. `Roll`, with a capital `R`, then **one** space.
2. The number `r`, with no zeros in front.
3. A colon `:` right after the number, with no space before it.
4. **One** space after the colon.
5. `Present`, with a capital `P`.

**Process.** None. We print fixed text, the number, and fixed text.

Here is the shape of the solution:

```text
READ r               (already done by the starter)
PRINT "Roll " + r + ": Present"
```

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `23` → `Roll 23: Present`

Why this example? It is the first sample. It shows the space after `Roll`, the colon touching the number, and the space after the colon.

**Example 2:** `1` → `Roll 1: Present`

Why this example? It is the smallest roll number. The line is as short as it gets: 15 characters.

**Example 3:** `1000` → `Roll 1000: Present`

Why this example? It ends in zeros. They are real digits and must stay.

**Example 4:** `100000` → `Roll 100000: Present`

Why this example? It is the largest roll number. It is too big for a `short` in C, C++ or Java, so it catches the wrong type.

We will follow Example 1 in the dry run, because it is the sample you can see.

**Observations.**

- The length of the output is the number of digits of `r` plus 14.
- The colon is like a comma in English writing: it touches the word before it, and one space comes after it.
- The type of `r` matters even though we do no maths. A variable must be able to hold every allowed value.

### Brute force

The most literal way is to print every small piece with its own print call, in order: `Roll`, a space, the number, the colon, a space, `Present`, and the line end.

```text
WRITE "Roll"
WRITE " "
WRITE r
WRITE ":"
WRITE " "
WRITE "Present"
WRITE NEWLINE
```

This is correct, and it makes every space visible. It is also 7 lines for one line of output. With so many pieces, it is easy to lose one space or add an extra one.

### Optimal

Join the three real pieces, `Roll `, the number and `: Present`, and print them with one print. In Python use `"Roll " + str(r) + ": Present"`. In Java the `+` turns `r` into text. In C use `printf("Roll %d: Present\n", r)`. In C++ use `cout` with `<<`, or `to_string(r)`.

```text
line ← "Roll " + r + ": Present"
PRINT line
```

**A wrong turn.** A C beginner thinks, "Roll numbers are small, so a `short` is enough." A `short` holds numbers only up to 32767. Roll number 100000 does not fit. The value wraps around, and the program prints `Roll -31072: Present`. A beginner who tests only with a small number like 23 never sees this. The second sample, 40817, is already too big for a `short`, and it fails. **Lesson: pick the type from the bound in the statement, not from a feeling.** In C, C++ and Java, an `int` holds up to 2147483647, which is plenty here.

**Another wrong turn.** In Java, a beginner writes `"Roll" + r + ": Present"`. The `+` joins text with no space at all, so the output is `Roll23: Present`. Java never adds a space for you. The space must be inside the text: `"Roll "`.

**One more.** Writing `":Present"` without the space after the colon gives `Roll 23:Present`. It is one missing space in the middle of the line, so the judge says Wrong Answer.

## Writing The Solution

If the examples and the pseudocode are clear, the code is short. Check these before you submit:

- Is `r` an `int` (not a `short`) in C, C++ and Java?
- Is there one space between `Roll` and the number?
- Does the colon touch the number, with one space after it?
- Did I copy `Present` with a capital `P`?
- Did I use the variable `r`, not the sample's 23?

[[code-tabs]]

> **Note:** The judge ignores spaces at the end of a line, but never in the middle. `Roll 23:Present` and `Roll23: Present` are both Wrong Answer.

## Testing / Reflection

Let us dry-run the code on the sample `23`.

[[visual:roll-dry-run]]

| Step | r | line | printed |
|---|---|---|---|
| read | `23` | – | – |
| build | `23` | `Roll 23: Present` | – |
| print | `23` | `Roll 23: Present` | `Roll 23: Present` |

**What is the time complexity?** O(1). The number has at most 6 digits and the fixed text never changes.

**What is the space complexity?** O(1). The joined line has at most 20 characters.

**Interesting observations.**

- The second sample, 40817, already breaks a `short`. Samples are chosen to help you, so run them.
- A type is a promise about which values a variable can hold. Here the bound 100000 decides it.
- Every language has its own way to join text and numbers, but the output must be the same in all 5.

**Common mistakes.**

- Using `short` for `r`, so big roll numbers turn negative.
- No space after `Roll` because `+` adds no space in Java or JavaScript.
- No space after the colon, or a space before it.
- Small `p` in `present`.

**Related problems.** Compare with `token-number-call`, where a comma touches the number. Then try `exam-hall-ticket`, which builds a longer line from more than one value.

**Interview follow-up.** What if the roll numbers went up to 10000000000? That is more than 2147483647, so an `int` is too small. You would use `long long` in C and C++ and `long` in Java. Python's `int` grows by itself.

> **Note:** Make it a habit: for every number in the input, look at its largest value and say which type holds it. It takes 5 seconds and saves you from wrong answers that only show up on big tests.

**Read the bound, choose the type, and copy every space around the colon.**
