## Problem

**Shukla ji in the exam office prints a hall ticket for every student. For a name, a roll number and a room number, the program must print 3 lines: `Name: <name>`, `Roll: <roll>` and `Room: <room>`.**

```text
Input:  Nikhil 240517 12
Output: Name: Nikhil
        Roll: 240517
        Room: 12
```

Each line is a label, a colon, one space and one value. The 3 values come in the same order as the 3 lines.

## Understand The Problem

This problem has 2 numbers, and both are "just numbers". The program cannot tell them apart by looking. Only the order of reading and the label we print next to each one give them meaning.

> **Note:** When 2 values have the same type, the compiler will never warn you if you swap them. The tests are the only thing that will catch it.

**Input.** One line with three values, already read by the starter:

- `name`: one word of English letters, 1 to 20 letters long.
- `roll`: the roll number, a whole number from 1 to 1000000.
- `room`: the room number, a whole number from 1 to 500.

Questions to ask:

- Which number comes first in the input? **The roll number.** Then the room number.
- How big can the roll number be? **1000000**, which has 7 digits. Make sure your variable can hold it.
- Can the roll number be smaller than the room number? **Yes.** For example roll 98 and room 305. Do not guess which is which by size.

**Output.** Exactly 3 lines, in this order:

1. `Name: ` and the name.
2. `Roll: ` and the roll number.
3. `Room: ` and the room number.

Every label starts with a capital letter and is followed by a colon and one space.

**Process.** None. We print 3 labelled values. The skill here is to keep each value next to its own label, on its own line.

The shape of the solution:

```text
READ name, roll, room      (already done by the starter)
PRINT "Name: " + name
PRINT "Roll: " + roll
PRINT "Room: " + room
```

## Coming Up With The Solution

Let us fill a few hall tickets by hand.

**Example 1:** `Nikhil 240517 12` → `Name: Nikhil`, `Roll: 240517`, `Room: 12`

Why this example? It is the sample. It shows all 3 lines and a roll number bigger than 32767, the most a 2-byte `short` can hold.

**Example 2:** `Farhana 98 305` → `Name: Farhana`, `Roll: 98`, `Room: 305`

Why this example? Here the roll number is smaller than the room number. A program that swaps them prints `Roll: 305` and `Room: 98`, which looks just as believable. Only the expected output shows the bug.

**Example 3:** `Kartik 1000000 500` → `Name: Kartik`, `Roll: 1000000`, `Room: 500`

Why this example? Both numbers are at their largest. It checks that the roll number fits in the variable.

**Example 4:** `Room 3 9` → `Name: Room`, `Roll: 3`, `Room: 9`

Why this example? The student's name is the same as a label. The output has `Room` twice, once as a value and once as a label. The program must not care.

We will follow Example 1 in the dry run.

**Observations.**

- All 3 lines follow one pattern: label, colon, space, value.
- `Roll` and `Room` differ in only 2 letters. Read them slowly when you type them.
- The input order and the output order are the same, so the simplest code is also the right code.

### Brute force

A literal way is to keep the 3 labels in one list and the 3 values in another list. Then, for each position, build the line one character at a time: the label, `:`, a space, the value.

```text
labels ← ["Name", "Roll", "Room"]
values ← [name, roll, room]
FOR i from 0 to 2:
    line ← each letter of labels[i], then ":", then " ", then each character of values[i]
    PRINT line
```

It is correct, and it shows the pattern well. But for only 3 lines it is more code than we need, and a mistake in the lists would break every line at once.

### Optimal

Print the 3 lines directly, one print statement per line. In C++ end each line with `"\n"`. In Java use `System.out.println` 3 times. In C use 3 `printf` calls.

```text
PRINT "Name: " + name
PRINT "Roll: " + roll
PRINT "Room: " + room
```

**A wrong turn.** A beginner types `cout << "Roll: " << room` by mistake, because the 2 variable names look alike. On the sample this prints `Roll: 12` and `Room: 240517`. Both numbers are on the ticket, just in each other's place. The judge says Wrong Answer. **Lesson: say the label and the variable together as you type: "Roll gets roll, Room gets room".**

**Another wrong turn.** To save a line, someone prints `Roll: 240517 Room: 12` on one line. All the right characters are there, except one line break became a space. The judge sees 2 lines instead of 3, so it is wrong.

**One more, in C.** A beginner thinks "a roll number is a small number" and declares `short roll`, read with `%hd`. A `short` holds at most 32767. The roll number 240517 does not fit, so the program prints a wrong number. Use `int`, which holds numbers up to about 2 billion.

> **Note:** Always look at the largest value in the constraints and ask: "Does my variable type hold this?" Here 1000000 fits in an `int`, but not in a `short`.

## Writing The Solution

Before you submit, check:

- Do I print exactly 3 lines, in the order Name, Roll, Room?
- Is each label followed by a colon and one space?
- Does the `Roll` line print `roll`, and the `Room` line print `room`?
- In C, is `roll` an `int`, not a `short`?
- Did I use the variables, not `Nikhil`, 240517 or 12?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `Nikhil 240517 12`.

[[visual:ticket-dry-run]]

| Step | name | roll | room | printed so far |
|---|---|---|---|---|
| read | `Nikhil` | 240517 | 12 | – |
| name-line | `Nikhil` | 240517 | 12 | `Name: Nikhil` |
| roll-line | `Nikhil` | 240517 | 12 | 2 lines, ending with `Roll: 240517` |
| room-line | `Nikhil` | 240517 | 12 | 3 lines, ending with `Room: 12` |

**What is the time complexity?** O(L), where L is the length of the ticket. The longest ticket has 20 letters in the name, 7 digits in the roll number and 3 digits in the room number, plus the labels: under 50 characters.

**What is the space complexity?** O(1) extra with direct prints. The brute force keeps 2 small lists, still tiny.

**Interesting observations.**

- 2 values of the same type are the easiest to swap and the hardest to notice. Clear names like `roll` and `room` help, but you still have to read them.
- A test where both numbers are equal, like `PRIYANKA 500 500`, cannot catch a swap. Good tests use very different numbers.
- The size of a number matters even when you only print it. The variable must hold it first.

**Common mistakes.**

- Roll and room swapped.
- 2 values on one line.
- `Roll No:` or `Roll no.` instead of `Roll:`.
- A `short` in C for a 7-digit roll number.
- Printing the sample's values.

**Related problems.** Try `birthday-banner` (2 lines with a name and an age), then `roll-call-present` (a roll call in class).

**Interview follow-up.** What if the school wants the roll number always shown with 7 digits, like `Roll: 0000098`? That needs a formatted print, such as `printf("%07d")` in C. The plan stays the same; only the way one value is printed changes.

> **Note:** For every number you print, ask 2 questions: which label goes with it, and does its type hold the largest value? These 2 checks catch most mistakes in this chapter.

**Keep each value next to its own label, on its own line, in a variable big enough to hold it.**
