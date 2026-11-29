## Problem

**Kuhu plans a triangle of shells and seeds with `n` rows (1 ≤ n ≤ 100). Row `i` has `i` places. The place in row `i`, column `j` gets `1` if `i + j` is even and `0` if it is odd. Print the plan with 1 space between 2 digits.**

```text
Input:  4
Output: 1
        0 1
        1 0 1
        0 1 0 1
```

In the lesson you saw that one frame of 2 nested loops makes many patterns, and only the printed value changes. Here the value is a small rule over the position: look at `i + j`, and print `1` or `0`. The shape is the plain left triangle. The care is in getting the rule right for **every** place, not just the first one in a row.

## Understand The Problem

**Input.** One line with one whole number `n`. The starter has already read it.

**Output.** Exactly `n` lines.

- How many digits are on row `i`? Exactly `i`, so the last row has `n` digits.
- What does the very first place, row 1 and column 1, get? `1 + 1 = 2` is even, so it gets `1`.
- What does row 2 start with? Row 2, column 1: `2 + 1 = 3` is odd, so `0`. Then column 2: `2 + 2 = 4` is even, so `1`. Row 2 is `0 1`.
- Do the digits change inside a row? **Yes.** Moving one place right adds 1 to `j`, so `i + j` flips between even and odd. Every row alternates.
- Does every row end with `1`? Yes. The last place of row `i` is column `i`, and `i + i` is always even.

> **Note:** A number is even when it leaves no remainder after dividing by 2. In code that is `(i + j) % 2 == 0`. This works the same in C, C++, Java, Python and JavaScript, because `i + j` is never negative here.

## Coming Up With The Solution

Start from the frame: outer loop `i` from 1 to `n`, inner loop `j` from 1 to `i`. At each place, decide the digit and print it. Put a space before it when `j > 1`, and end the row with a line break.

The decision is one `if`. If `(i + j) % 2 == 0`, the digit is `1`; otherwise it is `0`. Nothing else is needed: no counter, no flag carried from the row before.

**Example 1:** `n = 3` → `1`, `0 1`, `1 0 1`

Why this example? It is the first sample. It shows that row 2 starts with `0` and row 3 starts with `1` again.

**Example 2:** `n = 6` → the last row is `0 1 0 1 0 1`

Why this example? It is the second sample. Even rows start with `0`, odd rows start with `1`, and every row ends with `1`.

**Example 3:** `n = 1` → `1`

Why this example? The smallest case. It catches the code that swaps `0` and `1`, because that code prints `0` here.

**Example 4:** `n = 2` → `1`, `0 1`

Why this example? It catches the code that looks only at the row number. That code prints `0 0` for row 2, a row of one digit repeated.

| row `i` | `j = 1` | `j = 2` | `j = 3` | `j = 4` |
|---|---|---|---|---|
| 1 | 1 | | | |
| 2 | 0 | 1 | | |
| 3 | 1 | 0 | 1 | |
| 4 | 0 | 1 | 0 | 1 |

**Observations.**

- Read down any column and the digits alternate too, because moving down adds 1 to `i`.
- Row `i` starts with `1` when `i` is odd and with `0` when `i` is even. That is just the rule at `j = 1`.
- Row `i` has `i` digits and `i - 1` spaces, so its length is `2i - 1` characters.

### Brute force

A more step-by-step way: do not test `i + j` at all. Decide only the first digit of the row, from `i`: `1` if `i` is odd, else `0`. Then print it, flip it (`d = 1 - d`), print the next one, and so on until the row has `i` digits.

```text
READ n
FOR i FROM 1 TO n:
    IF i is odd THEN d ← 1 ELSE d ← 0
    FOR j FROM 1 TO i:
        print d, with 1 space before it if j > 1
        d ← 1 - d
    print a line break
```

It is right, and it shows why the rows alternate. But it keeps a value that changes from step to step, and if you forget to set `d` again at the start of a row, every later row goes wrong. The direct rule has nothing to remember.

### Optimal

Test each place on its own.

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO i:
        IF j > 1 THEN print " "
        IF (i + j) % 2 = 0 THEN print 1 ELSE print 0
    print a line break
```

**A wrong turn: looking only at the row.** It is easy to think "odd rows are ones, even rows are zeros" and print `i % 2` for every place. Row 1 happens to be right. Row 2 becomes `0 0` and row 3 becomes `1 1 1`. The rule uses **both** `i` and `j`.

**Another wrong turn: the swapped rule.** Printing `1` when `i + j` is odd gives the mirror pattern: `0`, `1 0`, `0 1 0`. Every single digit is wrong. Always check the first place by hand: row 1, column 1 must be `1`.

> **Note:** When a pattern depends on the position, write the rule once, then test it on the 4 corners you can reach easily: row 1, the first place of row 2, the last place of row 2, and the last place of row `n`.

## Writing The Solution

Check these before you submit:

- Does the inner loop run `j` from 1 to `i`?
- Does the test use `i + j`, not just `i` or just `j`?
- Is it `== 0` for the digit `1`?
- Is the space printed only when `j > 1`?
- Is each digit a single character, with no extra spaces around it?
- For `n = 4`, is your last row `0 1 0 1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 3`.

[[visual:zero-one-triangle-dry-run]]

| `i` | `i + 1` | first digit | printed row |
|---|---|---|---|
| 1 | 2 | 1 | `1` |
| 2 | 3 | 0 | `0 1` |
| 3 | 4 | 1 | `1 0 1` |

Each row's first digit comes from `i + 1`, and the rest alternate from there. The last digit of every row is `1`, as we predicted.

**What is the time complexity?** The program visits 1 + 2 + ... + n places and does a fixed amount of work at each one. That is n × (n + 1) / 2 steps, so O(n^2). For `n = 100` that is 5050 digits.

**What is the space complexity?** O(1) extra: only `n`, `i`, `j` and the digit. The brute force is also O(n^2) time and O(1) extra space; it just carries one more variable from step to step.

**Interesting observations.**

- If you draw the full square instead of the triangle, the rule `i + j` even gives a chessboard. Our triangle is the lower-left half of that board.
- The count of `1`s in row `i` is `(i + 1) / 2` with whole-number division, and the count of `0`s is `i / 2`.
- The same rule with `*` and a space would draw a dotted triangle.

**Common mistakes.**

- Using only `i` or only `j` in the test.
- Swapping the digits, so row 1 is `0`.
- No space between digits, like `101`.
- 2 spaces between digits, or a space at the start of the row.
- Running the inner loop to `n` instead of `i`, which prints a square.

> **Note:** Many grid patterns, like chessboards and stripes, come from one test on `i + j` or `i - j`. Learn to ask "what is true about the position?" before you reach for a counter.

**Related problems.** `floyd-number-triangle` uses the same left triangle with a counter. `x-cross-pattern` is another rule over the position: a star when `j = i` or `j = n + 1 - i`.

**Interview follow-up.** How would you print the full `n × n` square with the same rule? Change the inner loop to run `j` from 1 to `n`. The test stays exactly the same, which is the advantage of a rule over the position.

**Decide every digit from `i + j` alone: even gives `1`, odd gives `0`, with 1 space between 2 digits.**
