## Problem

**Lhamo writes a ladder of letters on a slate for her class in Bomdila. Given `n` (1 ≤ n ≤ 26), print `n` rows. Row `i` holds the first `i` capital letters, from `A`, with no spaces. So row 3 is `ABC`.**

```text
Input:
6

Output:
A
AB
ABC
ABCD
ABCDE
ABCDEF
```

The shape is the plain staircase: row `i` has `i` things. What is new is the thing itself. Each place prints a letter, and the letter changes from column to column. So the inner loop now needs a small formula for **what** to print, not only for how many.

## Understand The Problem

**Input.** One line with one whole number `n`. The starter has already read it.

- How many rows are there? Exactly `n`.
- How many letters are in row `i`? Exactly `i`.
- Where does each row start? Always at `A`. Row 4 is `ABCD`, not `DEFG`.
- Are the letters capital? **Yes.** `abc` is a different text.
- Are there spaces between letters? **No.**
- Why is `n` at most 26? The alphabet has 26 letters, so row 26 is `A` to `Z`, and no row goes past `Z`.

**Output.** `n` lines. The last line has `n` letters.

> **Note:** A character is stored as a number. `'A'` is 65, `'B'` is 66, and so on, one after another. That is why `'A' + 1` is the code of `B`. The letters of the alphabet sit side by side in this order.

## Coming Up With The Solution

Fill the table for a small `n`, but this time with 2 questions per row: how many letters, and which ones.

| row i | count | letters | position j of the last letter |
|---|---|---|---|
| 1 | 1 | `A` | 1 |
| 2 | 2 | `AB` | 2 |
| 3 | 3 | `ABC` | 3 |
| 4 | 4 | `ABCD` | 4 |
| 5 | 5 | `ABCDE` | 5 |

The count is `i`, as in any staircase. Inside the row, the letter at position `j` is the `j`-th letter of the alphabet. Position 1 is `A`, position 2 is `B`. So the letter is `'A' + j - 1`. Test it: `j = 1` gives `'A' + 0`, which is `A`. `j = 5` gives `'A' + 4`, which is `E`. Both match.

The letter depends only on `j`, never on `i`. That is why every row starts at `A` again.

**Example 1:** `n = 6` → `A`, `AB`, ..., `ABCDEF`

Why this example? It is the first sample. Each row is the row above with one more letter at its end.

**Example 2:** `n = 1` → `A`

Why this example? It is the smallest input. The inner loop runs once with `j = 1`, so the formula must give `A` at `j = 1`. A formula like `'A' + j` gives `B` here, so it fails at once.

**Example 3:** `n = 2` → `A`, `AB`

Why this example? It is the second sample. It shows that row 2 does not go on from row 1. A program that continues the alphabet prints `A`, `BC` instead.

**Example 4:** `n = 26` → the last row is the whole alphabet

Why this example? It is the largest input. The last letter is `'A' + 25`, which is `Z`. A formula that mixes in `i` goes far past `Z` in the later rows.

**Observations.**

- Row `i` is the first `i` letters of row 26. Every row is a start of the full alphabet.
- The output has 1 + 2 + ... + 26 = 351 letters at most. It is tiny.
- The same frame with `'A' + i - 1` in the inner loop gives a new shape: `A`, `BB`, `CCC`.

### Brute force

Keep the whole alphabet written out as one text: `ABCDEFGHIJKLMNOPQRSTUVWXYZ`. For each row, walk over all 26 letters with a counter, and print a letter only when the counter is at most `i`.

```text
ALPHABET <- "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
READ n
FOR i FROM 1 TO n:
    place <- 0
    FOR each letter in ALPHABET:
        place <- place + 1
        IF place <= i THEN PRINT letter with no line break
    PRINT a line break
```

It is correct, and it needs no idea of letter codes. But it walks over 26 letters in every row, even when the row needs only 1. It also depends on typing all 26 letters right by hand.

### Optimal

Make each letter from its position with the formula.

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO i:
        PRINT the character 'A' + j - 1 with no line break
    PRINT a line break
```

In C++ and Java, write `(char)('A' + j - 1)`. In Python, write `chr(ord("A") + j - 1)`. In C, `putchar('A' + j - 1)` already prints a character.

**A wrong turn: forgetting the cast.** In Java, `System.out.print('A' + j - 1)` prints `65`, `66`, and so on. The sum of a `char` and an `int` is an `int`, so it is printed as a number. The `(char)` cast turns it back into a letter.

**Another wrong turn: putting `i` in the letter.** Writing `'A' + i + j - 2` feels natural, because both loop values are at hand. But then row `i` starts at the `i`-th letter: row 2 is `BC`, row 3 is `CDE`. Only row 1 is right.

> **Note:** Ask of each value in a formula: does it change from row to row, or from column to column? The count of letters changes with the row, so it uses `i`. The letter itself changes with the column, so it uses `j`.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `i` from 1 to `n`?
- Does the inner loop run `j` from 1 to `i`?
- Is the letter `'A' + j - 1`, with no `i` in it?
- Did you add the `(char)` cast in C++ and Java?
- Is it a capital `'A'`, not a small `'a'`?
- For `n = 6`, is the last row `ABCDEF`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 6`.

[[visual:alphabet-staircase-dry-run]]

| i | j runs over | letters made | printed line |
|---|---|---|---|
| 1 | 1 | A | `A` |
| 2 | 1, 2 | A, B | `AB` |
| 3 | 1, 2, 3 | A, B, C | `ABC` |
| 6 | 1 to 6 | A to F | `ABCDEF` |

Every row makes `A` first, because `j` starts at 1 again in every row.

**What is the time complexity?** The inner loop runs 1 + 2 + ... + n times, so the work is O(n^2). With `n` at most 26, that is at most 351 letters. The brute force does 26 steps per row, so it is O(26 × n).

**What is the space complexity?** O(1). Each letter is made and printed at once. The brute force keeps the 26-letter text, which is also a fixed size.

**Interesting observations.**

- Letter arithmetic works because the codes of `A` to `Z` follow one another with no gaps.
- Small letters work the same way from `'a'`, and digits from `'0'`.
- Only the inner print changed from the `#` staircase. The loops are the same.

**Common mistakes.**

- No `(char)` cast in C++ or Java, so numbers like 65 come out.
- Small `'a'` instead of capital `'A'`.
- `'A' + j` instead of `'A' + j - 1`, so every row starts at `B`.
- Mixing `i` into the formula, so the rows start at later letters.
- Spaces between the letters.

> **Note:** In C++, `cout << 'A' + j - 1;` also prints a number, not a letter, for the same reason as in Java. Store the value in a `char` first, or cast it.

**Related problems.** `hash-staircase` is the same shape with one fixed sign. `countdown-number-rows` prints numbers instead of letters, and counts down.

**Interview follow-up.** How would you print each row backwards, so that row 3 is `CBA`? Run `j` from `i` down to 1 instead. The letter formula `'A' + j - 1` stays the same; only the order of `j` changes.

**Make letter number `j` as `'A' + j - 1`, cast it to `char`, and keep `i` out of the letter so every row starts at `A`.**
