## Problem

**The display board at Bina Junction tells passengers where a train will stop. The train's name is already read into `train` and the platform number into `p`. The board must show `<train> Express arrives on platform <p>.` on one line.**

```text
Input:  Narmada 4
Output: Narmada Express arrives on platform 4.
```

This time the line uses 2 values: a word at the start and a number near the end.

## Understand The Problem

In `namaste-board` one word sat in the middle of fixed text. In `token-number-call` one number did. Here both kinds come together in one line, and the order matters.

> **Note:** When a line has more than one value, first write down the order in which they appear in the output. The order in the input and the order in the output are not always the same. Here they happen to match: name first, then the number.

**Input.** One line with a word and a number, separated by one space. The starter has already read the word into `train` and the number into the integer `p`.

- How long is the name? **1 to 15 letters**, English only, in any case.
- What platforms exist? **1 to 20.** So `p` has 1 or 2 digits.
- Does the input include the word `Express`? **No.** Only the short name, like `Narmada`. The board adds `Express` itself.

**Output.** One line. Look at it piece by piece:

1. The name, exactly as typed.
2. One space, then `Express` with a capital `E`.
3. One space, `arrives`, one space, `on`, one space, `platform`, one space.
4. The number `p`, with no zeros in front.
5. A full stop `.` right after the number.

**Process.** None. We print 4 pieces in a row: the name, the fixed words, the number, the full stop.

Here is the shape of the solution:

```text
READ train, p        (already done by the starter)
PRINT train + " Express arrives on platform " + p + "."
```

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `Narmada 4` → `Narmada Express arrives on platform 4.`

Why this example? It is the first sample. It shows both values in their places and the full stop at the end.

**Example 2:** `Sabari 12` → `Sabari Express arrives on platform 12.`

Why this example? The platform has 2 digits. A program that keeps only one character of the number would print platform 1, which would send passengers to the wrong place.

**Example 3:** `EXPRESS 7` → `EXPRESS Express arrives on platform 7.`

Why this example? The name is the same word as the fixed text, in capitals. It looks odd, but the rule is clear: print the name as typed, then the fixed words.

**Example 4:** `A 1` → `A Express arrives on platform 1.`

Why this example? It is the smallest input: a 1-letter name and platform 1. Every piece of the line is still there.

We will follow Example 1 in the dry run, because it is the sample you can see.

**Observations.**

- The fixed text between the two values has a space at both ends: ` Express arrives on platform `.
- The length of the output is the name's length plus the number of digits of `p` plus 30.
- Both values come straight from the input. Nothing is calculated.

### Brute force

The most literal way does not trust the starter. Read the whole input line as text. Find the space. The part before it is the name, and the part after it is the platform. Then build the board line one character at a time and print it.

```text
text ← the input line
cut text at the space into train_text and platform_text
out ← empty
FOR each letter c in train_text: add c to out
FOR each character c in " Express arrives on platform ": add c to out
FOR each digit c in platform_text: add c to out
add "." to out
PRINT out
```

This is correct. But it repeats work the starter already did, and the cutting step is one more place to go wrong. It does show the shape clearly: **4 pieces in a row.**

### Optimal

The values are already in `train` and `p`. Join the 4 pieces and print them with one print. In Python convert `p` with `str(p)`, or use an f-string. In Java the `+` does it for you. In C use `printf("%s Express arrives on platform %d.\n", train, p)`. In C++ use `cout` with `<<`, or `to_string(p)`.

```text
line ← train + " Express arrives on platform " + p + "."
PRINT line
```

**A wrong turn.** A C beginner sees that most platforms are a single digit and reads `p` as one `char` with `%c`. For platform 4 it works. For platform 12 it keeps only the `1`, and the board says platform 1. Platform 12 is in the second sample, so this fails right away. **Lesson: a number is not one character. Keep `p` in an `int`.**

**Another wrong turn.** A beginner writes the line from memory and forgets the full stop: `Narmada Express arrives on platform 4`. To a person it is fine. To the judge, one character is missing.

**One more.** In a hurry, someone puts the values in each other's place: `4 Express arrives on platform Narmada.`. Every piece is there, but in the wrong order. The judge reads the line from left to right, so order is part of the answer.

## Writing The Solution

If the examples and the pseudocode are clear, the code is short. Check these before you submit:

- Does the name come first and the number last?
- Is there one space before `Express` and one space after `platform`?
- Is `Express` written with a capital `E` and nothing else changed?
- Is `p` printed as a whole number, so 12 shows as `12`?
- Is there a full stop right after the number?

[[code-tabs]]

> **Note:** In C, `scanf("%31s %d", train, &p)` reads both values from the one line. The space in the format skips the space in the input. The starter already does this, so you only print.

## Testing / Reflection

Let us dry-run the code on the sample `Narmada 4`.

[[visual:platform-dry-run]]

| Step | train | p | line |
|---|---|---|---|
| train | `Narmada` | – | – |
| platform | `Narmada` | `4` | – |
| build | `Narmada` | `4` | `Narmada Express arrives on platform 4.` |
| print | `Narmada` | `4` | printed |

**What is the time complexity?** O(L), where L is the length of the name (at most 15). The rest of the line has a fixed length.

**What is the space complexity?** O(L) for the joined line, at most 47 characters. Printing the pieces one after another needs no extra space.

**Interesting observations.**

- With 2 values, the new risk is order. Read the output format left to right and place each value.
- A space at the start or end of a fixed piece is easy to miss. Look for it in the statement.
- The second sample is there to catch the 1-digit habit. Always run both samples.

**Common mistakes.**

- Reading `p` as a `char`, so 2-digit platforms lose a digit.
- Forgetting the full stop.
- Swapping the name and the number.
- Gluing the name to `Express` with no space: `NarmadaExpress`.

**Related problems.** Go back to `namaste-board` to see the one-value version. Then try `cricket-score-line`, which puts more than one number in a line.

**Interview follow-up.** What if the board also showed the arrival time, like `10:45`? Then the input has a third value, and you place it in the line where the format says. The method stays the same: list the pieces from left to right, then print them in that order.

> **Note:** Before you print a line with many pieces, write it as a list on paper: value, fixed text, value, mark. Then turn each item into one piece of the print. It takes a minute and stops most order mistakes.

**Many values, one line: list the pieces from left to right, keep every space and mark, and print them in that order.**
