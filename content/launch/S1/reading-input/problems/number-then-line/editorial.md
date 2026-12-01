## Problem

**A school library in Shillong is making shelf cards. Line 1 has a shelf number. Line 2 has a book title, and the title has spaces. Print `Shelf <s>: <title>`.**

```text
Input:  12
        The Tiger of Kaziranga
Output: Shelf 12: The Tiger of Kaziranga
```

The starter is empty. You read a number and then a line. Between those 2 reads waits the most famous reading trap in C++.

## Understand The Problem

**Input.** 2 lines.

- Line 1: the shelf number s, a whole number from 1 to 500.
- Line 2: the title. It has 1 to 80 characters: letters, digits and spaces. Words are separated by single spaces, and there is no space at the start or end.

**Output.** One line: `Shelf `, the number, a colon, one space, the title.

**Process.** None. Read 2 values, print one line.

Turn the format into reads:

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| shelf | 1 to 500, fits in `int` | `cin >> shelf;` | `in.nextInt()` |
| title | a line with spaces, after a number | `getline(cin >> ws, title);` | `in.nextLine()` |

> **Note:** The second row is a line read that comes **right after a number read**. Whenever you see this in a table, stop and think about the newline at the end of line 1. That is where the trap is.

Here is the shape of the solution:

```text
READ shelf     (an int)
SKIP the newline after it
READ title     (the whole next line)
PRINT "Shelf ", shelf, ": ", title
```

## Coming Up With The Solution

Let us follow the reading finger through the input `12`, newline, `The Tiger of Kaziranga`, newline.

**Example 1:** `12` / `The Tiger of Kaziranga` → `Shelf 12: The Tiger of Kaziranga`

Why this example? It is the first sample. After `cin >> shelf` the finger stands just after `12`, **before** the newline. If `getline` starts there, it sees the newline at once and returns an empty string.

**Example 2:** `500` / `Maths Made Easy Part 2` → `Shelf 500: Maths Made Easy Part 2`

Why this example? It is the second sample. The shelf is the largest, 500, and the title ends with a digit. The `2` is part of the text; a line read does not turn it into a number.

**Example 3:** `7` / `Atlas` → `Shelf 7: Atlas`

Why this example? The title is one word. A word read gives the right answer here. So this test alone cannot catch a word-read bug, but it still catches the empty-line bug.

**Example 4:** `1` / `A` → `Shelf 1: A`

Why this example? It is the smallest input: shelf 1 and a 1-letter title. Small inputs check that nothing is cut off or added.

We will follow Example 1 in the dry run, because it is the first sample.

**Observations.**

- A number read skips the spaces and newlines **in front of** the number. It does not eat the newline **after** it.
- A line read reads up to the next newline, from wherever the finger is. It does not skip anything first.
- So "number, then line" needs one extra step: skip the leftover newline. In C++ that is `cin >> ws`. Our Java `In.nextLine()` does it for you: when the current line is used up, it gives the next line.

### Brute force

The most literal way reads the whole input as text and cuts it by hand. Everything before the first newline is the shelf number. Everything after it, up to the next newline, is the title.

```text
text ← all the input
cut ← position of the first newline
shelf_digits ← text before cut
title ← text after cut, up to the next newline
PRINT "Shelf " + shelf_digits + ": " + title
```

This avoids the trap, because it finds the newline itself. But it keeps the shelf as text, and it is more code to get right than 2 reads. It is useful to see where the newline really is.

### Optimal

Read the number, skip the newline, read the line:

```text
shelf ← read int
title ← read line, after skipping the newline   (getline(cin >> ws, title) in C++)
PRINT "Shelf ", shelf, ": ", title
```

**The wrong turn: getline without `ws`.** A learner writes:

```text
cin >> shelf;
getline(cin, title);
```

`cin >> shelf` reads `12` and stops before the newline. `getline` reads from there to the newline, which is nothing. `title` is empty, and the real title is still waiting, unread. The program prints `Shelf 12: ` with no title. The judge says Wrong Answer. Nothing crashes, so the bug is easy to miss. **The fix is `getline(cin >> ws, title)`: `ws` skips the newline first.**

**Another wrong turn: a word read for the title.** In Java, `in.next()` for the title gives only `The`. In Python, `sys.stdin.read().split()` breaks the title at its spaces, and `data[1]` is again `The`. Both print `Shelf 12: The`: Wrong Answer. The title has spaces, so it needs a line read.

> **Note:** Python's `sys.stdin.readline()` (and `input()`) read whole lines. After `int(sys.stdin.readline())` the newline of line 1 is already used up, so the next `readline()` gives the title. Python has no getline trap; Java's `In` box also has none.

## Writing The Solution

Check these before you submit:

- C++: is the title read with `getline(cin >> ws, title)`, not plain `getline(cin, title)`?
- Java: is the title read with `in.nextLine()`, not `in.next()`?
- C: does `scanf("%d ", &shelf)` have the space after `%d`, and did I cut the newline that `fgets` keeps?
- Is the output exactly `Shelf `, the number, `: ` and the title?
- Did I print nothing else?

[[code-tabs]]

> **Note:** In C, the space in `scanf("%d ", &shelf)` tells `scanf` to skip all whitespace after the number, newline included. It does the same job as `ws` in C++.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:shelf-dry-run]]

| Step | shelf | title | printed |
|---|---|---|---|
| read-shelf | 12 | – | – |
| read-title | 12 | `The Tiger of Kaziranga` | – |
| build | 12 | `The Tiger of Kaziranga` | – |
| print | 12 | `The Tiger of Kaziranga` | `Shelf 12: The Tiger of Kaziranga` |

Now do the second row without `ws`. The `title` cell would be empty. It looks harmless, but every later row carries the empty title. Print the value you read once while testing, between 2 marks like `[` and `]`, and an empty string shows up at once as `[]`. Remove that print before submitting.

**What is the time complexity?** O(L), where L is the length of the title (at most 80). Each character is read once and printed once.

**What is the space complexity?** O(L) to keep the title.

**Interesting observations.**

- The trap needs both parts: a number read **and then** a line read. A line read first, or 2 number reads, are safe.
- The wrong program does not crash. It prints a believable line with a missing title.
- C++, Java and C each have their own way to skip the newline: `ws`, the `In` box, and a space in the `scanf` format.

**Common mistakes.**

- `getline(cin, title)` right after `cin >> shelf`.
- Reading the title with `cin >>`, `in.next()` or `split()`.
- Calling `cin.ignore()` with no arguments; it skips only 1 character, which breaks if line 1 ends with a space.
- Printing `Shelf 12 :` or `Shelf12:` with the spaces in the wrong place.

**Related problems.** Go back to `big-ticket-number` if you skipped it. Next, `two-full-lines` reads 2 lines in a row, each with spaces.

**Interview follow-up.** What if line 1 had 2 numbers, a shelf and a row, and line 2 the title? The fix stays the same: read both numbers, then `getline(cin >> ws, title)`. The `ws` is needed once, just before the first line read that follows a number read.

> **Note:** Make it a habit: in C++, every `getline` that comes after a `cin >>` is written `getline(cin >> ws, s)`.

**After a number read, skip the leftover newline before you read a line: `getline(cin >> ws, s)` in C++, `in.nextLine()` in Java.**
