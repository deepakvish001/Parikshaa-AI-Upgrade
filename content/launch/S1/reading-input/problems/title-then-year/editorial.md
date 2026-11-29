## Problem

**A cinema puts a card under each old poster. Line 1 of the input is the film title, which may have spaces. Line 2 is the year. Read both yourself and print `<title> (<year>)`.**

```text
Input:  Barish Ki Ek Raat
        1987
Output: Barish Ki Ek Raat (1987)
```

The print is easy. The lesson is in the reads: one value is a whole line, the other is a number, and the line comes first.

## Understand The Problem

This time the starter has no reads. So start where every reading problem starts: turn the **Input** section into a table.

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| title | a line, may have spaces, up to 60 characters | `getline(cin, title);` | `in.nextLine()` |
| year | small whole number, 1950 to 2026 | `cin >> year;` | `in.nextInt()` |

Now the three checks from the lesson.

1. **Same order.** The title is line 1, the year is line 2. So the title read comes first.
2. **Right type.** The year is at most 2026, so an `int` is plenty. Nothing here is big.
3. **Word or line?** The title can be `Barish Ki Ek Raat`, with 3 spaces. So it is a **line**, never a word.

**Output.** One line: the title exactly as read, a space, `(`, the year, `)`.

> **Note:** The size of a value is not the only question. A short value with spaces in it still needs a line read. Ask "can it contain a space?" for every text value in the table.

## Coming Up With The Solution

Let us run a few inputs by hand and watch where the reading finger goes.

**Example 1:** `Barish Ki Ek Raat` / `1987` → `Barish Ki Ek Raat (1987)`

Why this example? It is the first sample. The title has 4 words, so a word read would keep only `Barish`. A line read takes everything up to the newline and then steps past that newline. The finger now sits at the `1` of `1987`, and `cin >> year` reads it at once.

**Example 2:** `Kanpur Express 2` / `2019` → `Kanpur Express 2 (2019)`

Why this example? The title ends with a digit. The `2` belongs to the title because it is on line 1. A line read does not care what the characters are; it stops only at the newline. The year is the number on the next line.

**Example 3:** `1971` / `1972` → `1971 (1972)`

Why this example? Here the whole title is a number. It is still line 1, so it is still read as a line, as text. Reading by position in the format, not by what the text looks like, is the habit we want.

**Example 4:** `Toofan` / `1984` → `Toofan (1984)`

Why this example? A 1-word title. A program that reads the title as a word passes this test. That is why the tests also have long titles with many words: one easy test that passes proves very little.

**Observations.**

- After a line read, the finger is at the start of the next line. So a number read right after it works with no extra step.
- A number read skips spaces and newlines in front of the number, so `cin >> year` would work even if there were a blank before `1987`.
- The order **line, then number** is the safe order. The opposite order, **number, then line**, is the one with the trap.

### Brute force

The most literal way does what the reading finger does, by hand. It looks at the input one character at a time.

```text
text ← the whole input
title ← ""
WHILE the next character is not a newline: add it to title, move on
step over the newline
digits ← the digits that follow
PRINT title, " (", digits, ")"
```

This works, and it shows exactly what a line read does inside. But it is long, and it is easy to get the newline step wrong. The language already has a line read that does all of this for us.

### Optimal

Use one line read and one number read, in the order of the input:

```text
title ← READ LINE          (line 1, spaces and all)
year  ← READ NUMBER        (line 2)
PRINT title + " (" + year + ")"
```

**A wrong turn.** Many learners write `cin >> title >> year;` because it looks neat. For `Barish Ki Ek Raat`, `cin >> title` stops at the first space and gives `Barish`. Then `cin >> year` meets `Ki`. That is not a number, so the read fails and `year` stays 0. The program prints `Barish (0)`. **Lesson: a word read stops at a space, and every read after it is then out of step.**

**Another wrong turn.** In Java, a learner may read the year first: `int year = in.nextInt();`. But line 1 is the title. `nextInt()` gets the word `Barish`, `Integer.parseInt` throws an exception, and the program crashes. The fix is the order from the table.

**Compare it with the opposite order.** Suppose the year came first and the title second. `cin >> year` reads `1987` and stops just **before** the newline. A plain `getline` right after it reads the empty rest of line 1. That is the trap of the next problem, `number-then-line`, and the fix there is `getline(cin >> ws, title)`. Here the line is read first, so there is no newline left behind.

> **Note:** In C, `fgets(title, sizeof title, stdin)` reads a line **and keeps the newline** at its end. Remove it with `title[strcspn(title, "\r\n")] = '\0';`, or the card is printed on 2 lines. Make the array at least 60 + 2 bytes: 60 characters, the newline and the closing `'\0'`.

## Writing The Solution

Check these before you submit:

- Is the title read as a **line** (`getline`, `in.nextLine()`, `fgets`, a line in Python and JavaScript)?
- Is the title read **before** the year?
- In C, did I remove the newline that `fgets` keeps, and is the array big enough?
- In Python and JavaScript, did I turn line 2 into a number, or at least keep it as the exact text?
- Is there exactly one space before `(`, and no space inside the brackets?

[[code-tabs]]

> **Note:** In Python, `sys.stdin.readline()` also keeps the newline, like `fgets`. That is why the code uses `.rstrip("\r\n")`. In JavaScript, splitting the whole input on `"\n"` gives the lines with no newline inside them.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:poster-card-dry-run]]

| Step | title | year | where the finger is |
|---|---|---|---|
| read title | `Barish Ki Ek Raat` | – | at the `1` of line 2 |
| read year | `Barish Ki Ek Raat` | 1987 | after `1987` |
| print | `Barish Ki Ek Raat` | 1987 | – |

Now run the same table in your head for `cin >> title`. After the first row, title is only `Barish` and the finger is at the space before `Ki`. The year row then fails. One wrong read on the first row spoils every row after it.

**What is the time complexity?** O(L), where L is the length of the title (at most 60). Reading and printing each character once takes L steps.

**What is the space complexity?** O(L) for the title text.

**Interesting observations.**

- A line read eats its newline; a number read does not. That one difference decides where the trap is.
- A title that is all digits, like `1971`, is still text, because the format says line 1 is the title.
- The same code reads the title whether it has 1 word or 12.

**Common mistakes.**

- Reading the title with `cin >> title` or `in.next()`.
- Reading the year first, because "the number is the important part".
- Forgetting that `fgets` and `readline` keep the newline.
- Printing `(1987)` with no space before it, or `( 1987 )` with spaces inside.

**Related problems.** Next, try `number-then-line`, where the year-like number comes first and the trap appears. Then try `number-line-number`, which has the trap between line 1 and line 2.

**Interview follow-up.** What if a title line could end with extra spaces that must be kept? Then you must not trim the line, only remove the newline. Ask yourself, for every read, exactly which characters it keeps and which it throws away.

> **Note:** Before writing any read, point at each value in the sample input and say its type out loud: "line, number". Then write the reads in that order.

**Read in the order of the input: a line read first leaves the finger at the next line, so the number after it needs nothing extra.**
