## Problem

**At a free health camp in Barmer, each patient gives a name and an age at the desk. Both come on one line, name first. Read them and print `<name> is <age> years old`.**

```text
Input:  Ritika 14
Output: Ritika is 14 years old
```

The starter is empty. You write both reads. The order of those reads is the lesson.

## Understand The Problem

**Input.** One line with 2 values, separated by one space.

- First value: the **name**. It has 1 to 20 English letters and no spaces, so it is one **word**.
- Second value: the **age**, a whole number from 1 to 120.

**Output.** One line: the name, then ` is `, then the age, then ` years old`.

**Process.** None. The work is only to get each value into the right box.

Turn the format into reads. One row per value, in the statement's order:

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| name | one word, 1 to 20 letters | `cin >> name;` | `in.next()` |
| age | 1 to 120, fits in `int` | `cin >> age;` | `in.nextInt()` |

> **Note:** The order of the table rows is the order of your code lines. The statement says name first, so the first read must be the word read. If your reads are in a different order, the values land in the wrong boxes.

Here is the shape of the solution:

```text
READ name    (a word)
READ age     (an int)
PRINT name, " is ", age, " years old"
```

## Coming Up With The Solution

Let us try some inputs by hand.

**Example 1:** `Ritika 14` → `Ritika is 14 years old`

Why this example? It is the first sample. The word read stops at the space, so `name` gets `Ritika`. The number read skips the space and gets 14.

**Example 2:** `Dhanraj 101` → `Dhanraj is 101 years old`

Why this example? It is the second sample. The age has 3 digits. It still fits easily in an `int`, so nothing special is needed.

**Example 3:** `A 1` → `A is 1 years old`

Why this example? It is the smallest input: a 1-letter name and age 1. The output says "1 years", which is not good English, but the statement asks for this exact form. **Print what is asked, not what sounds nicer.**

**Example 4:** `ANAND 45` → `ANAND is 45 years old`

Why this example? The name is in capital letters. We print it exactly as given. There is no rule to change its case.

We will follow Example 1 in the dry run, because it is the first sample.

**Observations.**

- A word read takes the letters up to the next space. A number read skips the space and takes the digits. So 2 reads in a row split the line for us.
- The name has no spaces. So a word read is enough. We do **not** need a line read here.
- There is no number before a text line, so the getline trap from the lesson does not happen here. You will meet it in `number-then-line`.

### Brute force

The most literal way reads the whole line as text and walks it letter by letter. Letters before the space go into `name`. Letters after the space go into `age_text`.

```text
text ← the whole line
name ← "", age_text ← "", seen_space ← false
FOR each character ch in text:
    IF ch is a space: seen_space ← true
    ELSE IF seen_space: add ch to age_text
    ELSE: add ch to name
PRINT name + " is " + age_text + " years old"
```

This does by hand what the word and number reads already do for us. It also keeps the age as text, so you could not add 1 to it next year. It is useful only to see what the reads do inside.

### Optimal

Read the word, then the number, then print:

```text
name ← read word
age ← read int
PRINT name, " is ", age, " years old"
```

**A wrong turn: reading in the wrong order.** A learner thinks "the age is the important number" and writes `cin >> age >> name;`. The reader is at `Ritika`. It tries to read a number, sees the letter `R`, and fails. In C++ the failed read sets `age` to 0, and after a failure every later read does nothing, so `name` stays empty. The program prints ` is 0 years old`. The judge says Wrong Answer. **Lesson: the reads must follow the statement's order.**

**Another wrong turn: a line where a word is needed.** In Java, a learner writes `String name = in.nextLine();`. But `nextLine()` takes the rest of the line, `Ritika 14`. Now nothing is left for `in.nextInt()`. It gets `null`, `Integer.parseInt` throws an exception, and the program stops: Runtime Error. Python has the same trap: `name = input()` takes the whole line, and then `int(input())` finds no second line and crashes.

> **Note:** Use a line read only when the value can contain spaces. A name with no spaces is a word: `cin >> name` in C++, `in.next()` in Java.

## Writing The Solution

Check these before you submit:

- Is the first read a word read and the second a number read?
- Is `name` a `string` (C++) or `String` (Java)?
- Did I print ` is ` and ` years old` with exactly one space on each side?
- Did I avoid changing the case of the name?
- Did I print nothing else, like "Enter your name"?

[[code-tabs]]

> **Note:** In C, a word is read with `scanf("%31s", name)` into a `char` array. The array must have room for the letters plus 1 more for the ending `'\0'`. With up to 20 letters, a size of 32 is safe.

## Testing / Reflection

Let us dry-run the code on the first sample `Ritika 14`.

[[visual:name-age-dry-run]]

| Step | name | age | printed |
|---|---|---|---|
| read-name | `Ritika` | – | – |
| read-age | `Ritika` | 14 | – |
| build | `Ritika` | 14 | – |
| print | `Ritika` | 14 | `Ritika is 14 years old` |

Now try the wrong order on paper. The first row would try to put `Ritika` into `age`. That row already fails, and the rest of the table is garbage. A reading bug shows up in the very first row of a dry run, so always check it.

**What is the time complexity?** O(L), where L is the length of the line (at most 24 characters). Reading and printing touch each character once.

**What is the space complexity?** O(L) for the name, at most 20 letters.

**Interesting observations.**

- One input line can hold values of different types. Each read takes just its own piece.
- In C++, a failed read does not crash. It quietly gives 0 and blocks later reads. That is why wrong-order bugs can look like "my program printed something strange".
- In Java, the same mistake usually crashes with an exception, which is easier to notice.

**Common mistakes.**

- Reading the age first.
- Reading the name with a line read (`nextLine`, `input()`), which swallows the age too.
- Printing `is` without spaces around it, like `Ritikais14`.
- Writing `year` instead of `years`.

**Related problems.** Go back to `three-readings-one-line` if you skipped it. Next, `full-address-line` has a value with spaces in it, where a line read **is** the right tool.

**Interview follow-up.** What if the input were `14 Ritika`, age first? Then you would read the number first and the word second. The code changes, but the rule stays the same: copy the order from the statement.

> **Note:** Before you code, say the input out loud in order: "a word, then a number". Then write one read for each, in that order.

**Write one read per value, in the statement's order, and use a word read for a value with no spaces.**
