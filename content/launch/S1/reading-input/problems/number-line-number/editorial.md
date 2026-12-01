## Problem

**A dharamshala's guest register gets 3 lines per guest: the room number, the full name (with spaces), and the number of nights. Read all 3 yourself and print `Room <r>: <name> for <n> nights`.**

```text
Input:  204
        Asha Rani Verma
        3
Output: Room 204: Asha Rani Verma for 3 nights
```

There is no maths at all. Every mark is won or lost in the reads, and one read sits right on top of the famous trap.

## Understand The Problem

The starter is empty, so we begin with the table from the lesson: one row per value, in the order of the input.

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| r | small whole number, 1 to 999 | `cin >> r;` | `in.nextInt()` |
| name | a line with spaces, up to 40 characters | `getline(cin >> ws, name);` | `in.nextLine()` |
| n | small whole number, 1 to 30 | `cin >> n;` | `in.nextInt()` |

The three checks:

1. **Same order.** Room, then name, then nights. The print uses the same order, so no reordering is needed.
2. **Right type.** Both numbers are tiny, so `int` is fine.
3. **Word or line?** The name can be `Asha Rani Verma`. It has spaces, so it is a **line**.

**Output.** `Room `, r, `: `, the name, ` for `, n, ` nights`. The word is always `nights`, even for 1 night. We have not met `if` yet, and the register does not need it.

> **Note:** Look at what comes **just before** each line value. Here the name comes right after a number. That is exactly the place where a plain line read goes wrong.

## Coming Up With The Solution

Let us follow the reading finger through a few inputs.

**Example 1:** `204` / `Asha Rani Verma` / `3` → `Room 204: Asha Rani Verma for 3 nights`

Why this example? It is the first sample. After `cin >> r`, the finger stands just **before** the newline at the end of line 1. A plain `getline(cin, name)` reads from there to that newline: nothing. So name is empty. Then `cin >> n` meets `Asha`, which is not a number, so the read fails and n stays 0. The output is `Room 204:  for 0 nights`. One missed newline breaks **two** values: the trap strikes twice.

**Example 2:** `17` / `Gurpreet Singh` / `1` → `Room 17: Gurpreet Singh for 1 nights`

Why this example? It is the second sample. It shows that the word `nights` stays the same for 1. It also has a 2-word name, so a program that reads the name as a word gets only `Gurpreet`.

**Example 3:** `88` / `Bhola` / `7` → `Room 88: Bhola for 7 nights`

Why this example? A 1-word name. A word read (`cin >> name`) passes here, but a plain `getline` still fails, because the leftover newline is there whatever the name is. Different wrong programs fail on different tests, so the tests need both kinds of names.

**Example 4:** `999` / `Bhagwati Prasad Kishore Lal Pandey Rawat` / `30` → `Room 999: Bhagwati Prasad Kishore Lal Pandey Rawat for 30 nights`

Why this example? Every value is at its largest: 3 digits, 40 characters and 30 nights. In C, this is the test that checks the array is big enough for the name, its newline and the `'\0'`.

**Observations.**

- After a **number** read, the finger is before a newline. A line read there needs to skip it first.
- After a **line** read, the finger is at the start of the next line. A number read there needs nothing extra. So between line 2 and line 3 there is no trap.
- `cin >> ws` skips spaces and newlines, then stops at the first real character. Since a name never starts with a space, nothing of the name is lost.

### Brute force

The most literal way does not trust any read at all. It takes the whole input as text and cuts it into lines by hand.

```text
text ← the whole input
lines ← empty list; current ← ""
FOR each character ch of text:
    IF ch is a newline: put current into lines; current ← ""
    ELSE: add ch to current
PRINT "Room ", lines[1], ": ", lines[2], " for ", lines[3], " nights"
```

This works and it has no trap, because it never mixes number reads and line reads. But it needs a loop and a list, and it keeps the numbers as text. In the next problems you will add numbers, and then you need real number reads anyway.

### Optimal

Read each value with the read its type needs, and skip the leftover newline before the line:

```text
r    ← READ NUMBER                      (line 1)
name ← SKIP spaces and newlines, then READ LINE   (line 2)
n    ← READ NUMBER                      (line 3)
PRINT "Room ", r, ": ", name, " for ", n, " nights"
```

In C++ the middle line is `getline(cin >> ws, name);`. In Java, our `In` box already does the skip: after `in.nextInt()`, `in.nextLine()` gives the next line. In Python and JavaScript we read line by line, so no newline is left behind at all.

**A wrong turn.** In C the same trap has a different shape. `scanf("%d", &r)` stops before the newline, and `fgets(name, ...)` then reads just that newline. The name becomes empty and the `scanf` for n meets the name and fails. **Lesson: in C, do not mix `scanf` and `fgets`. Read every line with `fgets`, and take a number out of its line with `sscanf(buf, "%d", &r)`.**

**Another wrong turn.** A learner who knows the trap may try to avoid line reads: split the whole input into words and take word 2 as the name. For `Asha Rani Verma` that gives `Asha`, and the output is wrong. Splitting on spaces destroys the very spaces the name needs.

> **Note:** In Java, `in.next()` is a word read, not a line read. For `Asha Rani Verma` it gives `Asha`; then `in.nextInt()` meets `Rani`, `Integer.parseInt` throws, and the program crashes.

## Writing The Solution

Check these before you submit:

- Are the reads in the order room, name, nights?
- In C++, is the name read with `getline(cin >> ws, name)`, not a plain `getline`?
- In C, is every line read with `fgets`, with the newline of the name removed?
- In Java, did I use `in.nextLine()` for the name, not `in.next()`?
- Does the output have `: ` after the room, ` for ` and ` nights` with single spaces?

[[code-tabs]]

> **Note:** A quick way to see the trap is to print the name between two `|` signs while testing, like `|Asha Rani Verma|`. If you see `||`, the name is empty. Remove that test print before you submit.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:register-dry-run]]

| Step | r | name | n | where the finger is |
|---|---|---|---|---|
| read r | 204 | – | – | just before the newline of line 1 |
| skip, read name | 204 | `Asha Rani Verma` | – | at the `3` of line 3 |
| read n | 204 | `Asha Rani Verma` | 3 | after `3` |
| print | 204 | `Asha Rani Verma` | 3 | – |

Now replay it with a plain `getline`. Row 2 gives an empty name, and the finger is still at `A` of `Asha`. Row 3 tries to read `Asha` as a number and fails. The program does not crash in C++; it prints a calm, wrong line.

**What is the time complexity?** O(L), where L is the length of the name (at most 40). Each character is read and printed once.

**What is the space complexity?** O(L) for the name.

**Interesting observations.**

- The trap is not about the name; it is about the number before it. A 1-word name hits it just as hard.
- A mistake on one line can show up on the next line's value. When a number looks wrong, check the read before it.
- Java's `In` and Python's line reads hide the trap, but C++ and C do not.

**Common mistakes.**

- `getline(cin, name)` right after `cin >> r`.
- `scanf` followed by `fgets` in C.
- `in.next()` or a split on spaces for the name.
- Writing `night` for n = 1, or forgetting the space after the colon.

**Related problems.** Compare with `title-then-year`, where the line comes first and there is no trap. Then try `marks-from-four-lines`, which has one line and three numbers to add.

**Interview follow-up.** What if line 1 held two numbers, the room and the floor, and line 2 the name? The fix is the same: after the last number of line 1, skip the newline before reading the line. `cin >> ws` does not care how many numbers came before it.

> **Note:** Make it a rule: in C++, every `getline` that comes after a `cin >>` becomes `getline(cin >> ws, ...)`. It does no harm when there is no leftover newline, as long as the line never starts with a space.

**After a number read, skip the leftover newline before you read a line: `getline(cin >> ws, name)` in C++, `fgets` plus `sscanf` in C.**
