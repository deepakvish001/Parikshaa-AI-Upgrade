## Problem

**Leela's bakery puts a small paper banner on every birthday cake box. For a name and an age, the program must print 2 lines: `Happy Birthday, <name>!` and `You are <age> today.`**

```text
Input:  Gauri 9
Output: Happy Birthday, Gauri!
        You are 9 today.
```

The name goes into line 1 and the age goes into line 2. Everything else is fixed text.

## Understand The Problem

Read the statement once for the meaning and once more for the marks. This problem has 3 punctuation marks, and each one must be in its place.

> **Note:** Punctuation marks are characters, just like letters. A comma, an exclamation mark and a full stop each count as one character on the judge.

**Input.** One line with two values, already read by the starter:

- `name`: one word of English letters, 1 to 20 letters long.
- `age`: a whole number from 1 to 120.

Questions to ask about the input:

- Can the age have 3 digits? **Yes.** A great-grandmother can turn 100, and the limit is 120.
- Can the name be in all capitals, like `TANVI`? **Yes.** We print it as typed.
- Is the word `years` anywhere in the output? **No.** The banner says `You are 9 today.` and nothing more.

**Output.** Exactly 2 lines, in this order:

1. `Happy Birthday, `, then the name, then `!`. Both words start with a capital letter. The comma comes right after `Birthday`, then one space.
2. `You are `, then the age, then ` today.`. There is one space before and one space after the age, and a full stop at the very end.

**Process.** None. We place 2 values inside 2 fixed sentences. As in the earlier problems of this chapter, the work is to copy the fixed text exactly.

The shape of the solution:

```text
READ name, age      (already done by the starter)
PRINT "Happy Birthday, " + name + "!"
PRINT "You are " + age + " today."
```

## Coming Up With The Solution

Let us make a few banners by hand.

**Example 1:** `Gauri 9` → `Happy Birthday, Gauri!` and `You are 9 today.`

Why this example? It is the sample. It shows both lines and every mark.

**Example 2:** `Baldev 75` → `Happy Birthday, Baldev!` and `You are 75 today.`

Why this example? The age has 2 digits. The spaces around the age stay exactly one on each side.

**Example 3:** `Dadi 120` → `Happy Birthday, Dadi!` and `You are 120 today.`

Why this example? It is the biggest age, with 3 digits. Nothing in the code depends on how many digits the age has, and this test proves it.

**Example 4:** `Happy 5` → `Happy Birthday, Happy!` and `You are 5 today.`

Why this example? The name is the same as a fixed word. The program must not get confused: the fixed text and the variable are separate things.

We will follow Example 1 in the dry run.

**Observations.**

- Line 1 has the variable in the middle, with fixed text on both sides. Line 2 is the same shape.
- The order of the lines matters. The wish comes first, the age comes second.
- The output never changes the age. We print the number we were given.

> **Note:** "Read the statement twice" is not a slogan. The first reading tells you what to print. The second reading, slowly, finds the comma, the `!` and the full stop.

### Brute force

A very literal way is to make the whole banner as one long text, one character at a time, and add the line breaks by hand. We go over the 8 pieces in order: `Happy Birthday, `, the name, `!`, a line break, `You are `, the age, ` today.`, and a last line break.

```text
out ← empty
FOR each piece in [ "Happy Birthday, ", name, "!", NEWLINE,
                    "You are ", age, " today.", NEWLINE ]:
    FOR each character c in piece: add c to out
PRINT out (as it is, with no extra line end)
```

It works, and it makes one thing very clear: **the output is just a row of characters, and the line break is one of them.**

### Optimal

Print each line with its own print statement. Python's `print` and Java's `System.out.println` end the line for you. In C++ add `"\n"` at the end of each line. In C use 2 `printf` calls, each ending with `\n`.

```text
PRINT "Happy Birthday, " + name + "!"
PRINT "You are " + age + " today."
```

**A wrong turn.** A beginner thinks "the age line is short, let me print it first". The output becomes `You are 9 today.` and then `Happy Birthday, Gauri!`. Each line is correct on its own, but the order is wrong, so the judge says Wrong Answer. **Lesson: the order of the lines is part of the answer.**

**Another wrong turn.** Someone writes the sentence the way people speak: `You are 9 years today.` It sounds natural. But the banner in the statement has no word `years`, so the line does not match.

**One more.** The full stop at the end of line 2 is easy to forget, because the line already "looks finished" without it. `You are 9 today` is one character short and gets Wrong Answer.

## Writing The Solution

Before you submit, check:

- Line 1: capital `H` and capital `B`, a comma after `Birthday`, one space, the name, `!`.
- Line 2: `You are`, one space, the age, one space, `today`, and a full stop.
- Did I use the variables `name` and `age`, not `Gauri` and 9?
- Are the lines in the right order?
- Did I add no extra words like `years`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `Gauri 9`.

[[visual:banner-dry-run]]

| Step | name | age | printed so far |
|---|---|---|---|
| read | `Gauri` | 9 | – |
| wish | `Gauri` | 9 | `Happy Birthday, Gauri!` |
| age | `Gauri` | 9 | 2 lines, ending with `You are 9 today.` |

**What is the time complexity?** O(L), where L is the length of the banner. The longest banner has a name of 20 letters and an age of 3 digits, so it is under 60 characters.

**What is the space complexity?** O(1) extra when you print directly. The brute force keeps the whole banner in a list first, which is O(L).

**Interesting observations.**

- A number can sit in the middle of a sentence. The print statement turns it into digits, and the fixed text on both sides stays the same.
- A wrong answer can have every word right. Order, a comma or a full stop is enough to make it wrong.
- Spaces around a number are easy to lose. In Python, `"You are" + str(age)` with no space gives `You are9`.

**Common mistakes.**

- Lines in the wrong order.
- A missing full stop after `today`.
- Extra words such as `years` or `old`.
- `Happy birthday` with a small `b`.
- No space before or after the age.

**Related problems.** Try `chai-order-slip` (3 lines with labels), then `exam-hall-ticket` (3 labelled lines with 2 numbers).

**Interview follow-up.** What if the banner should also say `Next year you will be 10.`? Then you need `age + 1`, which is arithmetic, and you will meet it soon. For now notice that the output plan stays the same: fixed text, value, fixed text.

> **Note:** Before you submit any output problem, read your output aloud next to the expected one. Your ear catches a missing "full stop" or an extra "years" faster than your eye.

**Every mark and every line is part of the output: copy the fixed text exactly, and print the lines in order.**
