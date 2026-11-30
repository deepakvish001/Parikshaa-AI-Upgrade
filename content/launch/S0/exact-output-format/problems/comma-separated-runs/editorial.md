## Problem

**Coach Desai writes the last 4 innings scores of each batter on the academy board. The scores stay in order, with a comma and one space between each 2 of them, and nothing after the last score.**

```text
Input:  34 101 0 57
Output: 34, 101, 0, 57
```

The input has a single space between scores. The output has `, ` between scores. That small change is the whole problem.

## Understand The Problem

Read the output format 2 times. The first time, see what it looks like. The second time, count each character that is not a digit.

> **Note:** The judge forgives a space at the very end of a line, but it never forgives a comma. A line that ends with `57,` is a Wrong Answer, even if everything before it is right.

**Input.** One line with 4 whole numbers. The starter has already read them into `r1`, `r2`, `r3` and `r4`.

- Can a score be 0? **Yes.** A batter can get out for 0, and the board shows `0`.
- Can a score be 300? **Yes.** So a score has 1, 2 or 3 digits.
- Can a score start with 0, like `07`? **No.** We print each number as it is.

**Output.** One line, built from 7 pieces:

1. `r1`
2. a comma and one space
3. `r2`
4. a comma and one space
5. `r3`
6. a comma and one space
7. `r4`, and then the newline.

So 4 values have 3 separators. Each separator is 2 characters: `,` then a space.

**Process.** None. We only print the 4 values with the right separator between them.

Here is the shape of the solution:

```text
READ r1, r2, r3, r4             (already done by the starter)
PRINT r1, ", ", r2, ", ", r3, ", ", r4, newline
```

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `34 101 0 57` → `34, 101, 0, 57`

Why this example? It is the sample. It shows a 0 in the middle, and the line ends right after 57.

**Example 2:** `0 0 0 0` → `0, 0, 0, 0`

Why this example? It is the smallest case. Every value is printed, even 0, and there are still 3 separators.

**Example 3:** `300 12 8 250` → `300, 12, 8, 250`

Why this example? The widths change, but the separator does not. We do not pad short numbers with spaces to line them up.

**Example 4:** `57 0 101 34` → `57, 0, 101, 34`

Why this example? These are the sample numbers in another order. The output keeps the input order. A program that prints the sample by heart fails here.

We will follow Example 1 in the dry run.

**Observations.**

- Count of separators = count of values minus 1. For 4 values that is 3.
- Every separator sits **between** 2 values. None sits before the first value or after the last one.
- The output is always 6 characters longer than the digits: 3 commas and 3 spaces.

### Brute force

A literal way is to write down every piece in a list, then join the pieces one at a time into the line.

```text
pieces ← [r1, ", ", r2, ", ", r3, ", ", r4]
line ← empty
FOR each piece p in pieces: line ← line + p
PRINT line
```

This is correct. Writing the list by hand makes you see that there are 7 pieces, and that the list ends with a score, not with a separator. It is more code than we need, though.

### Optimal

Print the 7 pieces in one statement. In C++ chain them into `cout` with `<<`. In Java join them with `+`. In both languages the separator is the text `", "`.

```text
PRINT r1 + ", " + r2 + ", " + r3 + ", " + r4
```

**A wrong turn.** A common idea is "print each score with a comma and a space after it". It feels simple: the same thing 4 times. But it prints `34, 101, 0, 57, `. The judge removes the last space, and the line still ends with a comma. Wrong Answer. **Lesson: a separator goes between values. 4 values, 3 separators.**

**Another wrong turn.** Some learners write `","` without the space and get `34,101,0,57`. It looks neat, but the statement asks for a comma **and** a space.

**A Python trap.** `print(r1, ",", r2, ",", r3, ",", r4)` looks right, but `print` puts a space between its items. You get `34 , 101 , 0 , 57`, with a space before every comma. Join the text yourself, or tell `print` which separator to use.

## Writing The Solution

Check these before you submit:

- Are there exactly 3 commas in the line?
- Is each comma followed by exactly one space?
- Is there no space before any comma?
- Does the line end with the last score, not with a comma?
- Did I keep the input order?

[[code-tabs]]

> **Note:** In Java, `r1 + ", " + r2` is safe because `", "` is text, so every `+` after it joins text. If you wrote `r1 + r2 + ", "`, Java would first add `r1` and `r2` as numbers.

## Testing / Reflection

Let us dry-run the code on the sample `34 101 0 57`.

[[visual:runs-dry-run]]

| Step | r1 | r2 | r3 | r4 | line |
|---|---|---|---|---|---|
| read | 34 | 101 | 0 | 57 | – |
| build | 34 | 101 | 0 | 57 | `34, 101, 0, 57` |
| print | 34 | 101 | 0 | 57 | `34, 101, 0, 57` |

**What is the time complexity?** O(1). The input always has 4 small numbers, and we print a short line.

**What is the space complexity?** O(1). We keep 4 numbers and one line.

**Interesting observations.**

- The input separator (a space) and the output separator (`, `) are different. Many problems work like this: read in one shape, print in another.
- A trailing comma is a real character, so the judge sees it. A trailing space is forgiven only by kind judges. Avoid both.
- The tests include a case like `0 0 0 1`, where a missing space after a comma or an extra comma at the end shows up at once.

**Common mistakes.**

- A comma after the last score.
- A comma with no space after it.
- A space before the comma, from Python's `print` with many items.
- Mixing up the order of the scores.

**Related problems.** Go back to `marks-on-one-line` if the plain space version is not yet easy. Then try `date-three-formats`, where one date is printed with 3 different separators.

**Interview follow-up.** What if the coach wants the scores in square brackets, like `[34, 101, 0, 57]`? Only 2 pieces change: a `[` before the first score and a `]` after the last one. The separators between values stay the same.

> **Note:** Write the expected output for the sample on paper first, and circle every comma and space. Then read your code and find each circled character in it.

**Separators live between values: 4 values, 3 separators, and the line ends with a value.**
