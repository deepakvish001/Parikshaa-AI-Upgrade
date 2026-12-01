## Problem

**One visible character `c` is given. If it is one of the 7 capital Roman letters, print its value: `I` 1, `V` 5, `X` 10, `L` 50, `C` 100, `D` 500, `M` 1000. For any other character, print `INVALID`.**

```text
Input:  X
Output: 10
```

This is the cleanest kind of decision problem there is: a few exact values, each with its own answer, and one answer for "everything else". That is exactly what `switch` was made for. The lesson here is not the Roman letters. It is the 3 small things that make a `switch` correct: a `break` after every case, the right case of letter, and a `default` for the rest.

## Understand The Problem

**Input.** One line with one character. It is a visible character, so it is never a space. The starter has already read it into `c`.

- Is `x` (small) the same as `X`? **No.** Only capital letters count. `x` prints `INVALID`.
- Can the character be a digit, like `5`? **Yes**, and it prints `INVALID`. The digit `5` is not the letter `V`.
- Can it be a sign like `#` or `~`? **Yes**, and it also prints `INVALID`.
- Do we ever read a whole Roman number like `XIV`? **No.** Just 1 character.

**Output.** One line: a whole number (`1`, `5`, `10`, `50`, `100`, `500` or `1000`), or the word `INVALID` in capital letters.

**Process.** Compare `c` with each of the 7 letters. The first match gives the value. If nothing matches, the answer is `INVALID`.

> **Note:** In C++, Java and C, `'X'` (single quotes) is one character, and `"X"` (double quotes) is a string. A `switch` on a `char` needs `case 'X':` with single quotes.

## Coming Up With The Solution

Let us try a few characters by hand and make the decision table first: 7 rows for the letters and 1 row for "anything else".

**Example 1:** `X` → `10`

Why this example? It is the first sample, and it is the plain case: `c` matches `case 'X'`, the answer is 10, and `break` jumps out of the `switch`.

**Example 2:** `v` → `INVALID`

Why this example? It is the second sample. `v` looks like `V`, but it is a different character with a different code (118, while `V` is 86). No case matches, so `default` runs. Code that also lists the small letters prints 5 here.

**Example 3:** `I` → `1`

Why this example? It is the first case in the `switch`. If its `break` is missing, the program falls through into `case 'V'` and the answer is changed to 5. Only the input `I` shows that bug.

**Example 4:** `0` → `INVALID`

Why this example? A digit, not a letter. It also checks that `default` is there at all. Without `default`, the program prints nothing useful for it.

**Observations.**

- There are exactly 8 outcomes: 7 values and `INVALID`.
- The 7 letters are exact values, not ranges. That is the clue for `switch`.
- The order of the cases does not matter, because no 2 cases can both match. Only `break` makes that true.
- `default` covers about 90 characters at once, so no input is left without an answer.

### Brute force

Keep the 7 letters in one list and the 7 values in another list, in the same order. Find the place of `c` in the letter list, and print the value at the same place:

```text
letters ← [I, V, X, L, C, D, M]
values  ← [1, 5, 10, 50, 100, 500, 1000]
IF c is in letters:
    PRINT values[place of c in letters]
ELSE:
    PRINT "INVALID"
```

It is short, but it searches a list each time, and it needs lists, which come later in the course. It is a good checker for the `switch`.

### Optimal

```text
READ c
SWITCH c:
    'I': ans ← "1";    BREAK
    'V': ans ← "5";    BREAK
    'X': ans ← "10";   BREAK
    'L': ans ← "50";   BREAK
    'C': ans ← "100";  BREAK
    'D': ans ← "500";  BREAK
    'M': ans ← "1000"; BREAK
    DEFAULT: ans ← "INVALID"
PRINT ans
```

In Python, which has no `switch` in the form used here, the same table is an `if` / `elif` ladder with a final `else`. Each `elif` is one case, and the `else` is the `default`.

**A wrong turn: a missing `break`.** In C++, Java and C, a case does not stop by itself. Without `break`, the program keeps running the next case's lines. If `case 'I':` has no `break`, then `I` sets `ans` to 1, falls into `case 'V':`, and sets `ans` to 5. The program prints 5 for `I`.

> **Note:** A missing `break` is one of the most common `switch` bugs, and the compiler does not stop you. Put `break` at the end of every case as a habit, the moment you type the case.

**Another wrong turn: accepting small letters.** Writing `case 'i': case 'I':` makes 2 labels share one answer. That is a useful trick when the problem wants it. Here it does not: the rule says only capitals count, so `v` must print `INVALID`, not 5.

**A third wrong turn: no `default`.** If the `switch` has no `default` and starts with an empty answer, then `#` matches nothing, and the program prints an empty line. Every decision needs a branch for "none of the above".

## Writing The Solution

Check these before you submit:

- Does every case use single quotes, like `case 'M':`?
- Does every case end with `break`?
- Are there exactly 7 cases, all capital letters?
- Is there a `default` that gives `INVALID`?
- Do you print the number without spaces or extra words?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `X`.

[[visual:roman-dry-run]]

| Step | c | case that matches | ans |
|---|---|---|---|
| read | X | – | – |
| pick | X | `case 'X'` | 10 |
| print | X | – | 10 |

The `switch` jumps straight to `case 'X'`, sets the answer to 10, and `break` leaves the `switch`. Then 10 is printed.

**What is the time complexity?** O(1): one jump to the right case, whatever the character. The `elif` ladder in Python makes at most 7 comparisons, which is also O(1). The brute force searches a list of 7, which is O(1) too.

**What is the space complexity?** O(1): one character and one answer.

**Interesting observations.**

- The value of a whole Roman number, like `XIV` = 14, is built from these 7 values, with a rule for a smaller letter before a bigger one. That needs loops, so it comes later.
- `switch` on a `char` works because a `char` is a small whole number inside the computer. `'I'` is 73.
- A `switch` with many cases and a `default` is the code form of a decision table with one row per exact value.

**Common mistakes.**

- Forgetting a `break`, so a case falls into the next one.
- Accepting small letters when the rule says capitals only.
- Leaving out `default`, so some characters print nothing.
- Writing `case "X":` with double quotes in C++ or C, which does not compile.
- Mixing up the values of `L` (50) and `D` (500).

> **Note:** Test the first case (`I`), the last case (`M`), a small letter, a digit and a sign. Those 5 tests catch every bug in the list above.

**Related problems.** `attendance-eligibility` is a decision with 2 ways in, joined by `||`. `sort-three-numbers` uses `if` and swaps to put 3 values in order.

**Interview follow-up.** How would you print the value of a whole Roman number, like `MCMXLVII`? Read it letter by letter. Add each letter's value, but subtract it instead when the next letter has a bigger value. So `CM` is 900 and `XL` is 40. This needs a loop over the letters, which is in the next module.

**Use `switch` for a few exact values: one case per value, a `break` after each, and a `default` for everything else.**
