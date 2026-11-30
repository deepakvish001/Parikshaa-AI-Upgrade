## Problem

**A night bus from Jodhpur to Ahmedabad gives each passenger a ticket number as large as 10^15. One line has the ticket number and then the passenger's first name. Print `<name> holds ticket <t>`.**

```text
Input:  482913075561204 Asha
Output: Asha holds ticket 482913075561204
```

The starter is empty. You must pick the read for each value, and the type for the ticket matters.

## Understand The Problem

**Input.** One line with 2 values, separated by one space.

- First value: the **ticket number** t. It is a whole number from 1 to 10^15, with no leading zeros.
- Second value: the **first name**. It has 1 to 20 English letters and no spaces, so it is one word.

**Output.** One line: the name, then ` holds ticket `, then the number. The output order is the other way round from the input order.

**Process.** None. But the number is big, so the box must be big.

Turn the format into reads:

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| ticket | 1 to 10^15, too big for `int` | `long long ticket; cin >> ticket;` | `in.nextLong()` |
| name | one word, 1 to 20 letters | `cin >> name;` | `in.next()` |

> **Note:** The largest `int` is 2147483647, about 2·10^9. A ticket can be 10^15, which is 1000000000000000. That is far too big for `int`, so the ticket must be read straight into `long long` (C++, C) or `long` (Java).

Here is the shape of the solution:

```text
READ ticket   (a 64-bit number)
READ name     (a word)
PRINT name, " holds ticket ", ticket
```

## Coming Up With The Solution

Let us try some inputs by hand.

**Example 1:** `482913075561204 Asha` → `Asha holds ticket 482913075561204`

Why this example? It is the first sample. The ticket has 15 digits. Only a 64-bit box can hold it. The name comes second in the input but first in the output.

**Example 2:** `1200 Bhavesh` → `Bhavesh holds ticket 1200`

Why this example? It is the second sample, with a small ticket. Even an `int` program passes it. So a test like this cannot catch a type bug.

**Example 3:** `2147483647 Kiran` → `Kiran holds ticket 2147483647`

Why this example? The ticket is exactly the largest `int`. It still fits, so an `int` program passes here too.

**Example 4:** `2147483648 Kiran` → `Kiran holds ticket 2147483648`

Why this example? It is one more than the largest `int`. This is the smallest input that breaks an `int` read. Tests at a limit and just past it catch the most bugs.

We will follow Example 1 in the dry run, because it is the first sample.

**Observations.**

- We read in **input** order (ticket, then name) and print in **output** order (name, then ticket). Reading order and printing order are separate things.
- `long long` and `long` hold up to about 9·10^18, far more than 10^15.
- In JavaScript a `Number` is exact for whole numbers up to about 9·10^15, so 10^15 is safe. Python's `int` has no limit.
- There is no line with spaces here. So no line read and no getline trap.

### Brute force

The most literal way never makes a number. It reads the line as text, finds the space, and cuts the line into 2 pieces: the digits and the name. Then it prints them the other way round.

```text
text ← the whole line
space ← position of the space in text
digits ← text before space
name ← text after space
PRINT name + " holds ticket " + digits
```

This dodges the type question, because text has no size limit here. But it does not really read a number. The moment a problem asks you to add 1 to the ticket, or compare 2 tickets, text is no good. So we want the ticket in a proper number box.

### Optimal

Read a `long long` / `long`, then a word, then print:

```text
ticket ← read long long
name ← read word
PRINT name, " holds ticket ", ticket
```

**A wrong turn: an `int` box.** Many learners write `int ticket; cin >> ticket >> name;` out of habit. For `482913075561204` the read fails. Since C++11, the variable then gets the largest `int`, 2147483647, and after a failed read the next read does nothing, so `name` stays empty. The program prints ` holds ticket 2147483647`: Wrong Answer. In Java, `in.nextInt()` calls `Integer.parseInt`, which throws an exception for a number that does not fit. The program stops: Runtime Error. **Lesson: read a big value straight into a big type.**

**Another wrong turn: copying the output order into the reads.** The output starts with the name, so a learner writes `cin >> name >> ticket;`. But the input starts with the ticket. Now `name` gets the digits, and the number read meets `Asha` and fails, giving 0. The program prints `482913075561204 holds ticket 0`. **Lesson: reads follow the input format, prints follow the output format.**

> **Note:** In C, read and print a `long long` with `%lld`. With `%d` the value can come out wrong even if the variable type is right.

## Writing The Solution

Check these before you submit:

- Is the ticket a `long long` (C++, C) or `long` (Java), read with `nextLong()` in Java?
- Do I read the ticket first and the name second, as in the input?
- Do I print the name first and the ticket second, as in the output?
- Is the text exactly ` holds ticket `, with one space on each side?
- In C, did I use `%lld`?

[[code-tabs]]

> **Note:** In C++, `to_string(ticket)` turns the number into text so that it can be joined with `+`. Printing `cout << name << " holds ticket " << ticket;` gives the same line.

## Testing / Reflection

Let us dry-run the code on the first sample `482913075561204 Asha`.

[[visual:ticket-dry-run]]

| Step | ticket | name | printed |
|---|---|---|---|
| read-ticket | 482913075561204 | – | – |
| read-name | 482913075561204 | `Asha` | – |
| build | 482913075561204 | `Asha` | – |
| print | 482913075561204 | `Asha` | `Asha holds ticket 482913075561204` |

Now redo the first row with an `int` box. The box shows 2147483647, not the real ticket. The second row stays empty, because the failed read blocks it. Both bugs are visible in the first 2 rows.

**What is the time complexity?** O(L), where L is the length of the line (at most 37 characters). Each character is read once and printed once.

**What is the space complexity?** O(L) for the name; the ticket is one 8-byte box.

**Interesting observations.**

- The test `2147483647` passes with `int` and `2147483648` fails. One step past the limit changes everything.
- C++ and Java fail in different ways on the same mistake: a wrong number in C++, a crash in Java.
- The order of reads and the order of prints are 2 separate decisions. Mixing them up is a real bug.

**Common mistakes.**

- Reading the ticket into `int`, or using `nextInt()` in Java.
- Reading the name first because it is printed first.
- Printing a `long long` with `%d` in C.
- Writing `holds ticket` with a missing space, like `Ashaholds ticket`.

**Related problems.** Go back to `full-address-line` if you skipped it. Next, `phone-and-pin-long` also has a value that needs a 64-bit box.

**Interview follow-up.** What if the ticket could have 20 digits? Then even `long long` (about 9·10^18) is not enough. You would read it as a word and keep it as text, which is exactly the brute force idea. It works as long as you never calculate with it.

> **Note:** For each number in the input, compare its largest value with 2147483647 before you choose the read. If it is bigger, use `long long` / `nextLong()`.

**Read big values straight into `long long` / `long`, and read in input order even when you print in a different order.**
