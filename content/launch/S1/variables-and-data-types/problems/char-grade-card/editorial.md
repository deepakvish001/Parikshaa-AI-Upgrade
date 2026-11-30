## Problem

**A coaching centre prints a grade card for each student. The name is in `name` and the grade letter is in a `char` called `grade`. Print `<name> got grade <grade>` on one line.**

```text
Input:  Meera B
Output: Meera got grade B
```

The name `Meera` comes first, then the fixed words ` got grade `, then the letter `B`.

## Understand The Problem

This problem is about one type: `char`. You will print it, and you will learn the one way it can surprise you.

**Input.** One line: a name, one space, one capital letter. The starter has already read them. In C++ the letter is read with `char grade; cin >> grade;`. In Java it is `char grade = in.next().charAt(0);`, which takes the first character of the next word.

- Can the name have spaces or digits? **No.** It is 1 to 20 English letters.
- Can the grade be a small letter, or two letters like `A+`? **No.** It is exactly one of `A`, `B`, `C`, `D`, `E`, `F`.
- Can the name be in any case, like `SAANVI` or `iRfAn`? **Yes.** We print it exactly as typed.

**Output.** One line, in 3 pieces:

1. The name, unchanged.
2. The fixed text ` got grade `: a space, `got`, a space, `grade`, a space.
3. The grade letter, with nothing after it.

**Process.** Only joining. The skill is to make sure the char comes out as a **letter**.

> **Note:** A `char` holds exactly one character, written in single quotes: `'B'`. A `string` holds text in double quotes: `"B"`. They look the same on screen, but they are different types, and C++ and Java treat them differently.

Here is the shape of the solution:

```text
READ name, grade      (already done by the starter)
PRINT name + " got grade " + grade
```

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `Meera B` → `Meera got grade B`

Why this example? It is the sample. It shows the normal case and the exact spacing.

**Example 2:** `K A` → `K got grade A`

Why this example? It has the shortest name allowed, just 1 letter, and the first grade. Short inputs show whether your spaces are in the right place.

**Example 3:** `iRfAn A` → `iRfAn got grade A`

Why this example? It checks the case rule. We must not "fix" the name to `Irfan`. The judge wants it as typed.

**Example 4:** `Tanvi C` → `Tanvi got grade C`

Why this example? It is our anti test. If the char is printed as a number, the line becomes `Tanvi got grade 67`.

We will follow Example 1 in the dry run, because it is the sample you can see.

**Observations.**

- Only two pieces of the output change from test to test: the name and the letter.
- The fixed text has a space on **both** sides. Missing either one joins two words.
- Inside the computer, every character is stored as a small number code. `'A'` is 65, `'B'` is 66, `'C'` is 67, and so on. A `char` is printed as a letter only when the language knows it is a char.

### Brute force

The most careful way builds the line one character at a time: each letter of the name, each of the 11 characters of ` got grade `, then the grade.

```text
out ← empty
FOR each letter c in name: add c to out
FOR each character c in " got grade ": add c to out
add grade to out
PRINT out
```

This is correct, but it is more work than the problem needs, and every extra line is one more place for a mistake. It does make one thing clear: **the output is just 3 pieces in a row.**

### Optimal

Print the 3 pieces in a row. In C++, send them to `cout` with `<<`, or join them into a `string` with `+`. Adding a `char` to a `string` with `+` gives a longer string. In Java, join them with `+` inside a `String`. Because the expression starts with a `String`, Java turns the char into its letter.

```text
line ← name + " got grade " + grade
PRINT line
```

**A wrong turn.** Some learners have heard that a char is "really a number" and write `cout << (int)grade;` in C++. That prints the number code: `Meera got grade 66`. The judge says Wrong Answer. The lesson: **print the char itself; a cast to `int` turns the letter into its code.**

**Another wrong turn.** In Java, `grade + 0` looks harmless, but a `char` plus an `int` is an `int`. So `name + " got grade " + (grade + 0)` prints `66`. Without the brackets it would be even stranger: `"..." + grade + 0` prints `B0`, because the joining happens from left to right. Leave the char alone.

> **Note:** If you ever see a number like 65 to 70 where a letter should be, you printed a char as a number. Look for a cast, or for a char that was added to a number.

## Writing The Solution

The code is one line after the input. Check these before you submit:

- Is there a space before `got` and a space after `grade`?
- Did I print the variable `grade`, not a fixed letter from the sample?
- Did I print the char directly, with no `(int)` and no `+ 0`?
- Did I keep the name exactly as typed?
- In C, is the name array big enough for 20 letters and the end marker? (32 is safe.) Did I read the char with `" %c"`, with a space before `%c`, so it skips the space?

[[code-tabs]]

> **Note:** Python has no separate char type. A single letter is just a string of length 1, so this mistake cannot happen there in the same way. In C++ and Java you must know which type you are holding.

## Testing / Reflection

Let us dry-run the code on the sample `Meera B`.

[[visual:grade-card-dry-run]]

| Step | name | grade | line | printed |
|---|---|---|---|---|
| read | `Meera` | `B` | – | – |
| build | `Meera` | `B` | `Meera got grade B` | – |
| print | `Meera` | `B` | `Meera got grade B` | `Meera got grade B` |

Notice that `grade` keeps the letter `B` the whole time. Nothing changed its type. That is why it prints as `B`.

**What is the time complexity?** O(L), where L is the length of the name (at most 20). Printing L letters takes L steps.

**What is the space complexity?** O(L) for the joined line. With `cout << name << " got grade " << grade`, there is no joined line at all.

**Interesting observations.**

- A `char` is one box with one character. It is smaller and simpler than a string.
- The same letter can be printed as `B` or as `66`. The value is the same; the type decides how it is shown.
- C's `printf` makes this choice visible: `%c` prints the letter and `%d` prints the code.

**Common mistakes.**

- Casting the char to `int`, which prints 66 instead of `B`.
- Adding a number to the char in Java, which also prints a number.
- Missing the space before `got` or after `grade`.
- Writing the sample's letter `B` in the code instead of the variable.

**Related problems.** Go back to `update-the-score` if you skipped it. Then try `stall-menu-card`, which puts several types of value on one card.

**Interview follow-up.** What does `char c = 'A'; c = c + 1;` hold in C++? It holds `'B'`, because the code goes from 65 to 66. This is the idea behind many letter tricks you will meet in the strings module.

> **Note:** Add this to your mistake diary: "A char printed as a number means the type changed somewhere." It is a small bug, but it is easy to miss on a busy screen.

**The type decides how a value is shown: keep a letter in a char, and print the char itself.**
