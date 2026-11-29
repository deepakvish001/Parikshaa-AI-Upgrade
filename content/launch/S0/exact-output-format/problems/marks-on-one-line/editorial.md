## Problem

**Mr. Tirkey of Sunrise Public School types a student's 3 weekly test marks, one per line. The SMS machine needs them on one line, in the same order, with exactly one space between them.**

```text
Input:
72
88
95
Output: 72 88 95
```

The numbers do not change. Only the way they sit on the screen changes: 3 lines become 1 line.

## Understand The Problem

This problem has almost no process. All the work is in the output. So read the output format slowly, and count every space before you write any code.

> **Note:** The judge compares your output with the expected output character by character. A space is a character. `72 88 95` and `728895` and `72  88 95` are 3 different outputs, and only the first one is right.

**Input.** 3 lines, one whole number on each. The starter has already read them into `hindi`, `science` and `maths`.

- Can a mark be 0? **Yes.** A student can score 0, and it must be printed as `0`.
- Can a mark be 100? **Yes.** So a mark can have 1, 2 or 3 digits.
- Can a mark have a leading zero, like `07`? **No.** We print each number as it is.

**Output.** One line. Look at it piece by piece:

1. The Hindi mark.
2. **One** space.
3. The Science mark.
4. **One** space.
5. The Maths mark, and then the newline.

Count them: 3 values, 2 spaces, 1 newline. There is no space before the first mark and no space after the last one.

**Process.** None. We print the values we already have, with separators between them.

Here is the shape of the solution:

```text
READ hindi, science, maths      (already done by the starter)
PRINT hindi, " ", science, " ", maths, newline
```

## Coming Up With The Solution

Let us try a few inputs by hand and write the exact output for each.

**Example 1:** `72`, `88`, `95` → `72 88 95`

Why this example? It is the sample. It shows the move from 3 lines to 1 line, and the single space between the values.

**Example 2:** `100`, `9`, `64` → `100 9 64`

Why this example? The marks have 3, 1 and 2 digits. The separator does not depend on the width of the numbers. It is always one space.

**Example 3:** `0`, `0`, `0` → `0 0 0`

Why this example? It is the smallest case. A zero is still a value and must be printed. In Java, the wrong code `hindi + science + maths` would print just `0` here.

**Example 4:** `10`, `0`, `1` → `10 0 1`

Why this example? If you forget the spaces, you get `1001`. That looks like a real number, so you might not notice the mistake on screen. The judge will notice.

We will follow Example 1 in the dry run, because it is the sample you can see.

**Observations.**

- The output length is the digits of the 3 marks plus exactly 2 spaces.
- The order of the output is the order of the input. We never sort or swap.
- The newline after each input line is gone. Only the final newline stays.

### Brute force

The most literal way is to write the 5 pieces one at a time: mark, space, mark, space, mark. Then write the newline.

```text
WRITE hindi
WRITE " "
WRITE science
WRITE " "
WRITE maths
WRITE newline
```

This is correct, and it makes the count of pieces easy to see. But it has 6 print calls, and each one is a place where you can drop a space. It shows the key idea clearly: **separators go between values, not after them.**

### Optimal

Join the 5 pieces in one print statement. In C++ chain them with `<<` into `cout`. In Java join them with `+` inside `System.out.println`, and make sure a text piece sits between every 2 numbers.

```text
line ← hindi + " " + science + " " + maths
PRINT line
```

**A wrong turn.** In Java, a beginner writes `System.out.println(hindi + science + maths)`. For the sample it prints `255`. Java sees 3 numbers joined by `+` and adds them. **Lesson: in Java, `+` between 2 numbers is addition. Put `" "` between them, and `+` becomes joining.**

**Another wrong turn.** In C++, `cout << hindi << science << maths` prints `728895`. The `<<` operator prints each value, but it never adds a space for you. You must send `" "` yourself.

**A third wrong turn.** Some learners copy the input shape and print each mark with its own print line. The output then has 3 lines, which is the input, not the answer.

## Writing The Solution

The code is one line of output. Check these before you submit:

- Are there exactly 2 spaces in the line, one between each pair of marks?
- Is there no space or comma after the last mark?
- In Java, is there a text piece `" "` between every 2 numbers?
- Did I use one print, so that everything is on one line?
- Did I keep the order Hindi, Science, Maths?

[[code-tabs]]

> **Note:** C++ and Java look different here, but the pieces are the same: value, `" "`, value, `" "`, value. Learn to see the pieces, and every language becomes easy.

## Testing / Reflection

Let us dry-run the code on the sample `72`, `88`, `95`.

[[visual:marks-dry-run]]

| Step | hindi | science | maths | line |
|---|---|---|---|---|
| read | 72 | 88 | 95 | – |
| build | 72 | 88 | 95 | `72 88 95` |
| print | 72 | 88 | 95 | `72 88 95` |

**What is the time complexity?** O(1). We always print 3 small numbers and 2 spaces, whatever the marks are.

**What is the space complexity?** O(1). We keep 3 numbers and one short line.

**Interesting observations.**

- The same 3 numbers can be printed in many shapes: one per line, with spaces, with commas. The statement decides the shape, not you.
- Our judge forgives a space at the very end of a line. Do not lean on that. Stricter judges do not forgive it, so print separators only between values.
- The tests include a case where glued digits look like a real number, so the mistake cannot hide.

**Common mistakes.**

- No spaces at all (`728895`).
- Java adding the marks instead of joining them (`255`).
- Each mark on its own line.
- 2 spaces between marks, or a comma where a space is asked.

**Related problems.** Try `comma-separated-runs` next (a comma and a space between values), then `line-per-value` (the same words printed in 2 shapes).

**Interview follow-up.** What if there were 50 marks, not 3? Writing 49 separators by hand is not practical. You will learn loops in a later stage, and then the rule stays the same: print a separator before every value except the first.

> **Note:** When you read an output format, say it out loud: "mark, space, mark, space, mark, newline". If your code does not say the same thing, fix the code before you run it.

**Count the values, count the separators, and print separators only between values.**
