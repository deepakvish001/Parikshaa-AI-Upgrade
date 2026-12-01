## Problem

**Nisha at the District Library writes one return date in 3 styles: with slashes, with dashes and with dots. The day, month and year are already read. Print the 3 lines exactly.**

```text
Input:  5 8 2024
Output: 5/8/2024
        5-8-2024
        5.8.2024
```

The numbers stay the same on every line. Only the character between them changes.

## Understand The Problem

Before you type, read the output format like a judge reads it: one character at a time.

> **Note:** The judge does not know what a "date" is. It sees only characters. `5/8/2024` and `5 / 8 / 2024` are two different texts, even if a person reads them as the same date.

**Input.** One line with 3 whole numbers: the day `d`, the month `m` and the year `y`. The starter has already read them.

- Can the day be one digit? **Yes.** Day 5 is just `5`.
- Can the day and month be the same number, like `12 12 2012`? **Yes.** We still print the day first.
- Is the date always real? **Yes.** We never see 31 April, so we do not check it.

**Output.** Exactly 3 lines. Look at line 1 piece by piece:

1. The day.
2. A slash `/`, with no space before or after it.
3. The month.
4. Another slash.
5. The year.
6. A newline.

Lines 2 and 3 have the same 6 pieces. The only change is the separator: `-` on line 2 and `.` on line 3.

**Process.** None. We do not add, compare or change any number. We only place the 3 numbers between the right separators. That makes this a pure exercise in exact output, which is the whole idea of this chapter.

A first plan:

```text
READ d, m, y          (already done by the starter)
PRINT d "/" m "/" y, then a newline
PRINT d "-" m "-" y, then a newline
PRINT d "." m "." y, then a newline
```

Now let us test this plan on a few dates by hand.

## Coming Up With The Solution

**Example 1:** `5 8 2024` → `5/8/2024`, `5-8-2024`, `5.8.2024`

Why this example? It is the first sample. The day and the month have 1 digit each, so it shows that we must not add a zero in front.

**Example 2:** `23 11 1998` → `23/11/1998`, `23-11-1998`, `23.11.1998`

Why this example? Here both have 2 digits. It shows that the line gets longer, but the pattern does not change.

**Example 3:** `10 10 2000` → `10/10/2000`, `10-10-2000`, `10.10.2000`

Why this example? It has zeros inside the numbers. Those zeros are real digits and must stay. A program that "removes zeros" to fix a leading-zero bug would break here.

**Example 4:** `13 4 2020` → `13/4/2020`, `13-4-2020`, `13.4.2020`

Why this example? The day is bigger than 12. If you print the month first by mistake, you get `4/13/2020`, and it is easy to see that it is wrong.

We will follow Example 1 in the dry run below, because it is the sample you can see.

**Observations.**

- The 3 lines share everything except the separator. So the 3 print statements look almost the same.
- The numbers are printed with their own digits. Nothing is padded or cut.
- Each line has exactly 4 parts around 2 separators, and no space at all.

### Brute force

The most literal way: for each separator in the list `/`, `-`, `.`, build a line one character at a time. Add the digits of the day, the separator, the digits of the month, the separator again and the digits of the year. Keep the 3 lines, then print them.

```text
FOR each sep in ["/", "-", "."]:
    line ← empty
    add each character of d, sep, m, sep, y to line
    keep line
PRINT the 3 lines, one per line
```

This is correct, but it uses a loop and extra variables for a job that 3 print statements can do. Still, it shows the key fact clearly: **only the separator changes from line to line.**

### Optimal

Write the 3 lines as 3 print statements. In C++ send the pieces with `<<` and end with `"\n"`. In Java use `System.out.println(d + "/" + m + "/" + y)`. Because `"/"` is a string, Java joins the pieces as text.

```text
PRINT d + "/" + m + "/" + y
PRINT d + "-" + m + "-" + y
PRINT d + "." + m + "." + y
```

**A wrong turn.** Many beginners write line 2, copy it to make line 3, and forget to change one of the separators. The output is `5-8-2024` twice. On the screen it "looks like a date", so they do not notice. The judge compares line 3 with `5.8.2024` and says Wrong Answer. **Lesson: after you copy a line, read it again and change every piece that must change.**

**Another wrong turn.** In C, someone has seen `%02d` and uses it to make dates "look neat". It prints `05/08/2024`. Neat, but not what the statement asks. The statement says no leading zero, so use plain `%d`.

> **Note:** In Java, `d + '/' + m` with single quotes is a trap. `'/'` is a character, not a string, and Java adds it like a number. Always use double quotes for text you print.

## Writing The Solution

Check this list before you submit:

- Is the order day, month, year on all 3 lines?
- Is line 1 `/`, line 2 `-` and line 3 `.`, and did I change both separators on each line?
- Did I print the numbers as they are, with no `%02d` and no extra zero?
- Is there no space before or after any separator?
- Did I print exactly 3 lines and nothing else, like `Date:`?

[[code-tabs]]

> **Note:** All 3 lines use the same variables. If a line shows a wrong number, the fault is in the order of the pieces, not in the input.

## Testing / Reflection

Let us dry-run the code on the sample `5 8 2024`.

[[visual:date-dry-run]]

| Step | d | m | y | printed so far |
|---|---|---|---|---|
| read | 5 | 8 | 2024 | – |
| slash | 5 | 8 | 2024 | `5/8/2024` |
| dash | 5 | 8 | 2024 | `5/8/2024`, `5-8-2024` |
| dot | 5 | 8 | 2024 | `5/8/2024`, `5-8-2024`, `5.8.2024` |

**What is the time complexity?** O(1). We print 3 short lines, and each has at most 10 characters. The size of the numbers does not change the amount of work in any real way.

**What is the space complexity?** O(1). We keep only 3 numbers.

**Interesting observations.**

- A separator is a character just like a digit. The judge checks it with the same care.
- The same data can be shown in many formats. The statement decides the format, never your habit.
- Tests with a day above 12 catch a swapped order at once. Tests with a day below 10 catch a leading zero.

**Common mistakes.**

- Copying a line and leaving the old separator.
- Printing `05` instead of `5`.
- Putting the month first.
- Adding spaces, like `5 / 8 / 2024`.
- Printing a label such as `Date: ` before the numbers.

**Related problems.** Try `comma-separated-runs` next, where many values share one line with commas, then `tab-separated-bill`, where the separator is a tab that you cannot see on the screen.

**Interview follow-up.** What if the register wanted the day always as 2 digits, like `05/08/2024`? Then `%02d` becomes the right tool. The format in the statement decides which tool is right.

> **Note:** When a test fails, put your output and the expected output one below the other and compare them column by column. The first column that differs is your bug.

**Same numbers, different separators: read the format, then print exactly that.**
