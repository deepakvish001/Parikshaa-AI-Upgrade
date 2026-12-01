## Problem

**Tanvi's family has moved into a new house in Shanti Nagar colony. The colony office has an old printer that prints only keyboard characters. For every new family it prints a small house sign: a roof made of `/` and `\`, and a box with the house number inside. Given the house number h, print the sign exactly.**

```text
Input:  204
Output:
   /\
  /  \
 /    \
/______\
| 204  |
|______|
```

Only the 3 digits on line 5 come from the input. The other 5 lines are always the same.

## Understand The Problem

This is a stretch problem. It looks like plain printing, and it is. But it hides 2 new ideas: some characters are hard to type inside a string, and spaces at the start of a line are part of the output.

> **Note:** The judge ignores spaces at the **end** of a line. It does **not** ignore spaces at the **start**. Line 1 must begin with exactly 3 spaces, line 2 with 2, and line 3 with 1.

**Input.** One whole number h. The starter has already read it into the variable `h`.

- How many digits does h have? Always 3, because 100 ≤ h ≤ 999.
- Can it start with 0, like `045`? **No.**

**Output.** Exactly 6 lines. Look at each one:

1. 3 spaces, `/`, `\`.
2. 2 spaces, `/`, 2 spaces, `\`.
3. 1 space, `/`, 4 spaces, `\`.
4. `/`, 6 underscores, `\`.
5. `|`, 1 space, the 3 digits of h, 2 spaces, `|`.
6. `|`, 6 underscores, `|`.

Lines 4, 5 and 6 are all 8 characters wide, so the walls stand straight.

**Process.** Print 5 fixed lines, and build 1 line from h. The real work is typing the backslash correctly.

## Coming Up With The Solution

**Why is the backslash hard?** Inside a string in C, C++, Java and JavaScript, the backslash `\` starts an **escape sequence**. For example, `\n` means "new line". So the computer reads the character after a `\` in a special way. To print one real backslash, you must write 2: `\\`. Python works the same way for these strings.

Let us try a few inputs by hand.

**Example 1:** `204` → line 5 is `| 204  |`

Why this example? It is the sample. It shows the full drawing, and every other line stays as it is.

**Example 2:** `100` → line 5 is `| 100  |`

Why this example? It is the smallest h. It still has 3 digits, so the box is still 8 characters wide.

**Example 3:** `999` → line 5 is `| 999  |`

Why this example? It is the largest h. Since every h has 3 digits, the spaces around it never change.

**Example 4:** the same drawing with a typo: `"   /\n"` in C.

Why this example? It shows what one missing backslash does. The program prints `   /` and then jumps to a new line. The roof loses its `\`, and the judge says Wrong Answer.

**Observations.**

- The roof has a pattern: the line number goes up by 1, the spaces in front go down by 1, and the gap inside goes up by 2.
- Only line 5 depends on h. The other 5 lines are fixed text.
- There is no loop and no decision. It is still a printing problem, just with harder characters.

### Brute force

A literal way is to draw on a grid of 6 rows and 8 columns. Fill it with spaces. Then put each `/`, `\`, `_` and `|` in its cell, and the 3 digits of h in row 5, columns 3 to 5. (The code counts from 0, so that is row 4, columns 2 to 4.) Then print each row.

```text
grid ← 6 rows of 8 spaces
FOR r = 0 to 3: grid[r][3 - r] ← "/"; grid[r][4 + r] ← "\"
FOR c = 1 to 6: grid[3][c] ← "_"; grid[5][c] ← "_"
put "|" at both ends of rows 4 and 5
put the digits of h in row 4, columns 2, 3, 4
PRINT each row
```

This is correct, and it is how drawing programs think. For a fixed small drawing it is far too much work. It does show something: **each line has an exact place for every character.**

### Optimal

Write the 6 lines as 6 print statements. Double every backslash. For line 5, join `| `, h and `  |`.

```text
PRINT "   /\\"
PRINT "  /  \\"
PRINT " /    \\"
PRINT "/______\\"
PRINT "| " + h + "  |"
PRINT "|______|"
```

**A wrong turn.** Many beginners copy the drawing and write `"   /\"`, with one backslash. In C, C++, Java and JavaScript the `\"` becomes an escaped quote, the string never ends, and the code does not compile. Python stops with a syntax error too. **Lesson: every `\` you want to see on the screen is `\\` in your code.**

**Another wrong turn.** Some people think spaces at the start do not matter and print `/\` on line 1. The roof then leans to the left, and the judge says Wrong Answer, because leading spaces are compared like letters.

**A third wrong turn.** On line 5, writing `"| " + h + " |"` gives only 1 space after the number. The box becomes 7 characters wide, and the right wall moves in.

> **Note:** In C, the end of a roof line is `\\\n`: 2 backslashes for one real `\`, then `\n` for the new line. Count them: 3 backslashes in a row. With only 2, you get `\\n`, which prints a backslash and the letter `n`, and no new line.

## Writing The Solution

Before you submit, check:

- Does line 1 start with 3 spaces, line 2 with 2, line 3 with 1, and line 4 with none?
- Is every backslash written as `\\` in the code?
- Are there 6 underscores on line 4 and on line 6?
- Is line 5 exactly `|`, 1 space, h, 2 spaces, `|`?
- Did I print exactly 6 lines, with no empty line at the top?

[[code-tabs]]

> **Note:** If your drawing looks a little off, copy your output and the expected output into 2 lines of a text editor, one under the other. The difference jumps out at once.

## Testing / Reflection

Let us dry-run the code on the sample `204`.

[[visual:house-sign-dry-run]]

| Step | h | row | printed so far |
|---|---|---|---|
| read | 204 | – | – |
| roof | 204 | – | lines 1 to 3 |
| base | 204 | – | lines 1 to 4 |
| row | 204 | built: wall, space, 204, 2 spaces, wall | lines 1 to 4 |
| print row | 204 | same | lines 1 to 5 |
| floor | 204 | same | all 6 lines |

**What is the time complexity?** O(1). The drawing always has 6 lines of at most 8 characters, whatever h is.

**What is the space complexity?** O(1) as well: only one short line is built.

**Interesting observations.**

- A backslash in your code is not always a backslash on the screen. The computer reads `\` and the next character together.
- Leading spaces are real output. Trailing spaces are not checked by our judge, but do not depend on that in other places.
- Because h always has 3 digits, the box never changes width. If h could have 1 to 5 digits, you would need to count digits and add spaces. That is a later chapter.

**Common mistakes.**

- One backslash instead of 2.
- `\\n` instead of `\\\n` in C, so the line never ends.
- Missing the spaces at the start of the roof lines.
- 5 or 7 underscores instead of 6.
- Only 1 space after the number on line 5.

**Related problems.** Go back to `price-tag-rupees` for more practice with exact punctuation, and to `namaste-board`, the first problem of this chapter, to see how far you have come.

**Interview follow-up.** What if the roof should be taller, with n lines given in the input? Then line i needs n − i spaces in front and 2 × (i − 1) spaces inside. You would print it with a loop, which you will learn soon. Try to write the pattern for n = 4 on paper now.

> **Note:** Add "escape sequences" to your mistake diary: `\n` is a new line, `\\` is one backslash, `\"` is one quote mark. You will meet them again whenever you print paths, patterns or quotes.

**One real backslash needs 2 in your code, and every space at the start of a line counts.**
