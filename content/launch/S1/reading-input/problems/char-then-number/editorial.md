## Problem

**On school photo day, each student brings a slip with a section letter and a roll number on one line, like `C 17`. Read both and print `Section <c>, roll <r>`.**

```text
Input:  C 17
Output: Section C, roll 17
```

Two values, one line, two different types. The lesson is to pick the right read for each one: a single character for the letter, an `int` for the number.

## Understand The Problem

Make the reading table first.

| Value | Where | Type | Read in C++ | Read in Java |
|---|---|---|---|---|
| section | line 1, first | one character `A`–`Z` | `cin >> section` (a `char`) | `in.next().charAt(0)` |
| roll | line 1, after the space | `int`, 1 to 200 | `cin >> roll` | `in.nextInt()` |

- The letter is always a capital letter from `A` to `Z`.
- The roll number is from 1 to 200. It can have 1, 2 or 3 digits. `int` holds it easily.
- There is exactly one space between them.

**Output.** One line: `Section`, a space, the letter, a comma, a space, `roll`, a space, the number.

> **Note:** A `char` holds exactly **one** character. That is perfect for the section, and wrong for the roll number, because `17` is 2 characters and `200` is 3. Each value needs the type that fits its largest case.

## Coming Up With The Solution

Let us try some slips by hand.

**Example 1:** `C 17` → `Section C, roll 17`

Why this example? It is the first sample. The roll number has 2 digits, so any program that stores it in a `char` keeps only the `1`.

**Example 2:** `H 104` → `Section H, roll 104`

Why this example? It is the second sample, with a 3-digit roll number. A program that reads the character at a fixed position gets only `1` again.

**Example 3:** `A 1` → `Section A, roll 1`

Why this example? It is the smallest slip: the first letter and roll number 1. Here even a `char` roll number prints the right answer. That is why a 1-digit test proves nothing about the roll read.

**Example 4:** `Z 200` → `Section Z, roll 200`

Why this example? It is the largest slip: the last letter and the largest roll number. Testing both ends of every range is the habit that catches type bugs.

We will follow Example 1 in the dry run.

**Observations.**

- The letter comes first and the number second. The reads must follow that order.
- A `char` read skips spaces and newlines before the character, just like a number read. So the reads do not care about the exact spacing.

### Brute force

The most literal way treats the line as plain text. The letter is the character at position 0. The roll number is every digit after the space, copied one by one.

```text
line ← the whole line, as text
section ← line[0]
roll ← ""
FOR each character ch after position 1:
    IF ch is a digit: roll ← roll + ch
PRINT "Section ", section, ", roll ", roll
```

It works, but it depends on the exact layout. If the slip had 2 spaces, or a space before the letter, position 0 would be wrong. It also never makes the roll number a real number.

### Optimal

Use one read per value, with the right type:

```text
section ← read one char
roll    ← read an int
PRINT "Section " + section + ", roll " + roll
```

In C++ this is `char section; cin >> section;` and then `int roll; cin >> roll;`. In Java, `in.next()` gives the word `C`, and `.charAt(0)` takes its first character.

**A wrong turn.** A learner writes `char section, roll; cin >> section >> roll;`, putting both in `char`s because "they are on one slip". The second read takes only the next single character, `1`, and leaves `7` unread. The output `Section C, roll 1` looks fine, but it is wrong. **Lesson: choose the type from the value, not from its neighbour.**

**Another wrong turn.** In Java a learner reads the number first: `in.nextInt()` and then the letter. `nextInt` gets the word `C`, which is not a number, so `Integer.parseInt` throws an exception and the program crashes. Reading in a different order from the statement puts values in the wrong boxes, or stops the program.

> **Note:** In C, write `scanf(" %c %d", &section, &roll)`. The space before `%c` matters: `%c` alone does **not** skip whitespace, unlike `%d` and `%s`. Here the letter is first on the line, so it works without the space too, but the space makes it safe after any earlier read.

## Writing The Solution

Check these before you submit:

- Is the section a `char` (or a 1-letter string), and the roll number an `int`?
- Did I read the letter first and the number second?
- In Java, did I use `in.next().charAt(0)` for the letter and `in.nextInt()` for the number?
- In C, did I use `%c` for the letter and `%d` for the number, with a space before `%c`?
- Is the output exactly `Section C, roll 17`, with a capital S, a comma after the letter and a small r?

[[code-tabs]]

> **Note:** In Python and JavaScript, splitting the line on whitespace gives 2 tokens, `C` and `17`. The first is already a 1-letter string. Only the second needs to become a number, and only if you want to calculate with it.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:photo-slip-dry-run]]

| Step | section | roll | printed |
|---|---|---|---|
| read-section | `C` | – | – |
| read-roll | `C` | 17 | – |
| print | `C` | 17 | `Section C, roll 17` |

Now replay the table with `char roll`. The read-roll row shows `1`, and the `7` stays in the input, unread. The print row then copies the wrong `1`. A type chosen too small breaks the value at the moment it is read.

**What is the time complexity?** O(1). We read 2 short values and print one short line, whatever the input.

**What is the space complexity?** O(1): one `char` and one `int`.

**Interesting observations.**

- `char` is right for a value that is always exactly one character, and for nothing longer.
- A roll number of 1 digit hides the `char` bug. Tests with 2 and 3 digits show it.
- Reading by fixed positions works only while the layout never changes. Token reads do not depend on positions.

**Common mistakes.**

- Storing the roll number in a `char`.
- Reading the number before the letter.
- In C, `scanf("%c")` after an earlier read, which picks up a leftover newline instead of the letter.
- Writing `Section C roll 17` with no comma, or `Roll` with a capital R.

**Related problems.** Go back to `values-across-lines` to see again how reads skip spaces and newlines. Then try `phone-and-pin-long`, where 2 numbers share a line and one of them is too big for `int`.

**Interview follow-up.** What if the slip had no space, like `C17`? In C++, `cin >> section >> roll` still works: the `char` read takes `C`, and the `int` read continues at `17`. In Java, `in.next()` would return the whole word `C17`, so you would take `charAt(0)` for the letter and turn the rest into a number. The same input can need different reads in different languages.

> **Note:** When a value is one character, say so in your reading table: "char". When it is a number, write its largest value next to it. These 2 notes decide the types.

**One value, one read, one type that fits it: a `char` for the section letter, an `int` for the roll number.**
