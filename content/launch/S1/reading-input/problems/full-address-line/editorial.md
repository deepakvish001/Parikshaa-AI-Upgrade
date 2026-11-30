## Problem

**A small courier office in Pune prints a label for every parcel. The address comes on one line, and it has spaces and commas in it. Read the whole line and print `Deliver to: <line>`.**

```text
Input:  Flat 4B, Shanti Nagar, Pune 411014
Output: Deliver to: Flat 4B, Shanti Nagar, Pune 411014
```

The starter is empty. Your one read must take the **whole** line, not just its first word.

## Understand The Problem

**Input.** One line, the address.

- How long can it be? 1 to 100 characters.
- What can be in it? Letters, digits, spaces and commas.
- Can it start or end with a space? **No.** But 2 spaces can stand next to each other inside it, and they must be kept.

**Output.** One line: `Deliver to: `, then the address exactly as given.

**Process.** None. Read the line, put the label in front, print.

Turn the format into a read:

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| address | a line with spaces, 1 to 100 characters | `getline(cin, address);` | `in.nextLine()` |

> **Note:** Ask one question for every text value: **can it contain a space?** If no, it is a word and you use a word read. If yes, it is a line and you need a line read. Here the answer is yes, because an address has spaces.

Here is the shape of the solution:

```text
READ address     (the whole line, spaces kept)
PRINT "Deliver to: ", address
```

## Coming Up With The Solution

Let us try some inputs by hand.

**Example 1:** `Flat 4B, Shanti Nagar, Pune 411014` → `Deliver to: Flat 4B, Shanti Nagar, Pune 411014`

Why this example? It is the first sample. It has 5 spaces and 2 commas. A word read would stop at the first space and keep only `Flat`.

**Example 2:** `House 27, Lane 3, Rajarampuri, Kolhapur` → `Deliver to: House 27, Lane 3, Rajarampuri, Kolhapur`

Why this example? It is the second sample. It has digits in the middle of the line. A line read treats them as plain text; it does not try to make numbers out of them.

**Example 3:** `Kolhapur` → `Deliver to: Kolhapur`

Why this example? The address is one word. A word read gives the right answer here, so this test cannot catch the word-read bug. It is a reminder that one passing test proves little.

**Example 4:** `Shop 9,  Station Road` (2 spaces after the comma) → `Deliver to: Shop 9,  Station Road`

Why this example? It has 2 spaces in a row. A line read keeps them. A program that splits the line into words and joins them again with one space would print only one space, and that is wrong.

We will follow Example 1 in the dry run, because it is the first sample.

**Observations.**

- A word read stops at a space. A line read stops only at the newline.
- A line read gives the text **exactly** as it is: every space, every comma.
- There is no number before the line. So in C++ a plain `getline(cin, address)` is right here; the reader is at the start of line 1. The getline trap appears only when a number read comes before, as in `number-then-line`.

### Brute force

The most literal way reads one character at a time. It keeps each character until it sees the newline at the end of the line.

```text
address ← ""
ch ← read 1 character
WHILE ch is not a newline and the input has not ended:
    add ch to address
    ch ← read 1 character
PRINT "Deliver to: " + address
```

This is exactly what a line read does inside. Writing it by hand needs a loop, which you will learn soon. For now, the ready-made line read does the same job in one line of code.

### Optimal

Use the line read of your language:

```text
address ← read line      (getline in C++, nextLine in Java)
PRINT "Deliver to: ", address
```

**A wrong turn: a word read.** The most common mistake is `cin >> address;`. It reads `Flat` and stops at the space. The program prints `Deliver to: Flat`, and the judge says Wrong Answer. In Java the same mistake is `in.next()`. **Lesson: a word read can never give you a space.**

**Another wrong turn: words joined back.** In JavaScript, a learner reads the words with `split(/\s+/)` and joins them with `join(" ")`. On the samples it looks perfect. But on `Shop 9,  Station Road` the 2 spaces become 1. The line is not "exactly as given" any more, and the judge says Wrong Answer. Split the input on `"\n"` and take the first line instead.

> **Note:** In C, `fgets` reads a line but keeps the newline at its end. If you print it as it is, an extra empty line can appear. Cut the newline off first; the C tab does it with `strcspn`.

## Writing The Solution

Check these before you submit:

- Is my read a **line** read: `getline` in C++, `in.nextLine()` in Java, `readline` in Python?
- Did I keep the line exactly, without trimming or joining words?
- Is the label exactly `Deliver to: `, with a capital D, a colon and one space?
- In C, did I remove the newline that `fgets` keeps?
- Did I print nothing else?

[[code-tabs]]

> **Note:** In Python, `sys.stdin.readline()` returns the line **with** its newline. `rstrip("\n")` removes only that newline and keeps every space inside the line.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:address-dry-run]]

| Step | address | label | printed |
|---|---|---|---|
| read-line | `Flat 4B, Shanti Nagar, Pune 411014` | – | – |
| build | `Flat 4B, Shanti Nagar, Pune 411014` | `Deliver to: Flat 4B, Shanti Nagar, Pune 411014` | – |
| print | same | same | `Deliver to: Flat 4B, Shanti Nagar, Pune 411014` |

Now do the same table with a word read. The first row would show only `Flat`. Everything after it would carry that short value. Once more, a reading bug shows up in the first row.

**What is the time complexity?** O(L), where L is the length of the line (at most 100). The read and the print each touch every character once.

**What is the space complexity?** O(L) to keep the line.

**Interesting observations.**

- A test whose address is one word cannot tell a word read from a line read. Tests with spaces can.
- Rebuilding a line from its words is not the same as reading the line: spacing can change.
- Digits inside a line stay text. A line read never turns them into numbers.

**Common mistakes.**

- Reading the address with `cin >>` or `in.next()`.
- Splitting into words and joining them again.
- Forgetting to remove the newline from `fgets` in C.
- Writing `Deliver to:` with no space after the colon.

**Related problems.** Go back to `name-and-age-line` if you skipped it; there a word read was right. Next, `number-then-line` reads a number and **then** a line, where the getline trap waits.

**Interview follow-up.** What if each address could be up to 10^5 characters? The code is the same; a line read has no small limit in C++, Java or Python. Only C needs a bigger `char` array.

> **Note:** If a value in the statement "may contain spaces", that phrase is your signal: use a line read.

**When a value can contain spaces, read it with a line read and keep it exactly as given.**
