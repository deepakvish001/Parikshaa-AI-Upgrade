## Problem

**Shubham plans a pyramid of lamps on a ghat in Rishikesh. Given `n` (1 ≤ n ≤ 100), print a centred pyramid of `n` rows. Row `i` has `n - i` spaces and then `2 * i - 1` stars. Nothing comes after the last star.**

```text
Input:
5

Output:
    *
   ***
  *****
 *******
*********
```

In a pyramid, each row has **2 parts**: spaces, then stars. So the row/column method gives 2 formulas, and the code gets 2 inner loops, one after the other. The new skill is to count spaces with the same care as stars.

## Understand The Problem

**Input.** One line with one whole number `n`. The starter has already read it.

- How many rows are there? Exactly `n`.
- How many stars are in row `i`? `2 * i - 1`. So 1, 3, 5, and so on.
- How many spaces come before them? `n - i`. Row 1 has `n - 1`, and row `n` has 0.
- Are there spaces between the stars? **No.** Stars in a row touch.
- Is anything printed after the last star? **No.** The line ends right after it.
- What if `n = 1`? Then the output is one `*` with no space.

**Output.** `n` lines. The base, the last line, is `2 * n - 1` stars wide.

> **Note:** The spaces before the stars are real content. They push the stars to the right and make the shape centred. The judge does not ignore them. Only spaces at the **end** of a line are ignored.

## Coming Up With The Solution

Draw the pyramid for `n = 5` on squared paper. Then count, row by row, the spaces first and the stars next.

| row i | spaces | stars | row width |
|---|---|---|---|
| 1 | 4 | 1 | 5 |
| 2 | 3 | 3 | 6 |
| 3 | 2 | 5 | 7 |
| 4 | 1 | 7 | 8 |
| 5 | 0 | 9 | 9 |

The spaces fall by 1 per row and end at 0, so they are `n - i`. The stars start at 1 and grow by 2, so they are `2 * i - 1`. Test on row 1: 5 - 1 = 4 spaces and 2 × 1 - 1 = 1 star. Test on row 5: 0 spaces and 9 stars. Both match.

**Example 1:** `n = 5` → 4 spaces and 1 star, ..., 0 spaces and 9 stars

Why this example? It is the first sample, and it is the table above. Every formula can be checked on it by hand.

**Example 2:** `n = 1` → `*`

Why this example? It is the smallest input. Here `n - i = 0` and `2 * i - 1 = 1`. A program that prints `n - i + 1` spaces puts a space before the star, and that is wrong.

**Example 3:** `n = 2` → ` *` and `***`

Why this example? It is small enough to see each mistake. With `2 * i` stars the top is `**`. With only `i` stars the second row is `**`, and the shape leans.

**Example 4:** `n = 100` → the last row has 199 stars

Why this example? It is the largest input. Row 1 has 99 spaces and 1 star. The whole output is about 15000 characters, which is still small.

**Observations.**

- Spaces plus stars in row `i` is (n - i) + (2 × i - 1) = n + i - 1. So each row ends 1 column further right than the row above.
- The middle star of every row sits in column `n`. That is why the shape looks centred.
- The stars in all rows add up to 1 + 3 + 5 + ... + (2 × n - 1) = n × n.

### Brute force

Think of a box of `n` rows and `2 * n - 1` columns. The middle column is `n`. For every cell, ask: "is column `c` less than `i` steps away from the middle?" If yes, it holds a star. If not, it holds a space. At the end of the row, cut off the spaces on the right.

```text
READ n
FOR i FROM 1 TO n:
    line <- ""
    FOR c FROM 1 TO 2 * n - 1:
        IF distance from c to n < i THEN add "*" ELSE add " "
    remove the spaces at the right end of line
    PRINT line
```

It is correct, and it shows why the shape is centred. But it tests every cell of the box, it needs the idea of distance, and it needs the step of cutting off spaces.

### Optimal

Use the 2 formulas directly. One inner loop prints the spaces, the next prints the stars.

```text
READ n
FOR i FROM 1 TO n:
    spaces <- n - i
    stars <- 2 * i - 1
    FOR s FROM 1 TO spaces:
        PRINT " " with no line break
    FOR t FROM 1 TO stars:
        PRINT "*" with no line break
    PRINT a line break
```

**A wrong turn: `2 * i` stars.** The stars grow by 2 per row, so `2 * i` feels right. But row 1 then has 2 stars. Test the formula on row 1 and the mistake shows at once. An odd count is what lets one star sit in the middle.

**Another wrong turn: `n - i + 1` spaces.** This often comes from copying the inverted-triangle formula. Every row gets one extra space. The whole pyramid moves 1 place right, and even the base starts with a space.

> **Note:** Always test a formula on the first row **and** the last row. A formula that is wrong by 1 often looks fine in the middle rows, but it fails at one of the ends.

## Writing The Solution

Check these before you submit:

- Does the space loop run exactly `n - i` times?
- Does the star loop run exactly `2 * i - 1` times?
- Do the spaces come first and the stars after them?
- Is nothing printed after the last star?
- Is the line break after both inner loops?
- For `n = 5`, does the last row have 9 stars and no space in front?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 5`.

[[visual:star-pyramid-dry-run]]

| i | spaces | stars | printed line |
|---|---|---|---|
| 1 | 4 | 1 | 4 spaces, `*` |
| 2 | 3 | 3 | 3 spaces, `***` |
| 3 | 2 | 5 | 2 spaces, `*****` |
| 4 | 1 | 7 | 1 space, `*******` |
| 5 | 0 | 9 | `*********` |

Each step down, one space turns into 2 more stars. That is the whole pattern in one line.

**What is the time complexity?** Row `i` prints n + i - 1 characters. All rows together print about 1.5 × n × n characters, so the work is O(n^2). For `n = 100` that is about 15000 characters.

**What is the space complexity?** O(1). The loops print each character at once. The brute force builds a line of `2 * n - 1` cells, so it uses O(n).

**Interesting observations.**

- Keep the spaces and change the stars to `i`, and you get a half shape that leans on the right. The 2 formulas are independent.
- Run the rows from `n` down to 1 and the pyramid turns upside down. Only the outer loop changes.
- The base row is the same as a line of `2 * n - 1` stars. It is a good quick check for any `n`.

**Common mistakes.**

- `2 * i` stars, so the top has 2 stars.
- `n - i + 1` spaces, so the whole shape is shifted.
- Printing the stars before the spaces.
- Printing spaces after the stars to "close" the row.
- Putting the line break inside the star loop.

> **Note:** Some learners print `n - i` spaces after the stars too, to make the row look even. This judge ignores spaces at the end of a line, but they add nothing. Stop right after the last star.

**Related problems.** `hash-staircase` has 1 part per row; here each row has 2. `hollow-rectangle-frame` asks a yes-or-no question for each cell, like the brute force above.

**Interview follow-up.** How would you print a pyramid with a space between 2 stars, so that the base of a 3-row shape is `* * *`? Then row `i` has `i` stars with 1 space between 2 stars, and the spaces in front are still `n - i`. Draw it on paper for `n = 3` first, and check that the middle stays in place.

**Spaces first, `n - i` of them, then `2 * i - 1` stars, and test both formulas on the first and the last row.**
