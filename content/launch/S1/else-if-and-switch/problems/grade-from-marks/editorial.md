## Problem

**Marks `m` from 0 to 100. Print the grade: 90 to 100 is `A`, 75 to 89 is `B`, 60 to 74 is `C`, 33 to 59 is `D`, and below 33 is `F`.**

```text
Input:  95
Output: A
```

This is the classic job for an else-if ladder. There are 5 bands, and every mark falls in exactly one of them. A ladder asks its questions from the top, one by one, and stops at the first "yes". So the real skill here is not the comparisons. It is the **order** of the rungs, and the exact sign (`>=` or `>`) at each line.

## Understand The Problem

**Input.** One whole number `m`. The starter has already read it into an `int` called `m`.

- Can `m` be 0? **Yes.** 0 is below 33, so it is `F`.
- Can `m` be 100? **Yes.** 100 is in the top band, so it is `A`.
- Where does a mark that sits exactly on a line go? Look at the table: 90 is in "90 to 100", so it is `A`. 75 is `B`, 60 is `C` and 33 is `D`. **A mark on a line always belongs to the higher band.**
- Is there a gap or an overlap between bands? **No.** 89 is `B` and 90 is `A`; 32 is `F` and 33 is `D`. Every mark has exactly one grade.

**Output.** One capital letter: `A`, `B`, `C`, `D` or `F`. Nothing else on the line.

**Process.** Find the band that holds `m`, and print its letter.

> **Note:** Each band is written with 2 ends, like "75 to 89". In a ladder you only need the lower end. When the program reaches the rung for `B`, it already knows that `m >= 90` was false, so `m` is at most 89.

## Coming Up With The Solution

Let us grade a few report cards by hand. For each one, ask the questions from the top: "is it at least 90? at least 75? at least 60? at least 33?" and stop at the first yes.

**Example 1:** `95` → `A`

Why this example? It is the first sample. The very first question, 95 >= 90, is already yes. A ladder that starts from the bottom asks 95 >= 33 first, also gets yes, and wrongly prints `D`.

**Example 2:** `74` → `C`

Why this example? It is the second sample, and it is 1 mark below the `B` line. 74 >= 90 is no, 74 >= 75 is no, and 74 >= 60 is yes. It checks that the line for `B` is not off by one.

**Example 3:** `90` → `A`

Why this example? It sits exactly on the top line. With `m >= 90` it is `A`, which is right. With `m > 90` the first question is no, and the mark slides down to `B`.

**Example 4:** `33` → `D`

Why this example? It is exactly the pass mark. With `m >= 33` the student passes with `D`. With `m > 33` the student fails with `F`, which is a very unfair bug on a real report card.

**Observations.**

- The bands are "at least" rules: at least 90, at least 75, at least 60, at least 33.
- For "at least" rules, the biggest line goes first. Then each rung can trust that every rung above it was false.
- A line belongs to the band above it, so each test is `>=`.
- The final `else` needs no test at all. If all 4 questions were no, `m` is below 33.

### Brute force

Check each band on its own, with both of its ends written out, exactly as the table says. The order does not matter here, because the bands never overlap:

```text
READ m
IF 90 <= m AND m <= 100: PRINT "A"
IF 75 <= m AND m <= 89:  PRINT "B"
IF 60 <= m AND m <= 74:  PRINT "C"
IF 33 <= m AND m <= 59:  PRINT "D"
IF 0 <= m AND m <= 32:   PRINT "F"
```

This works, and it is a good checker, because it is the table copied line by line. But it writes every number 2 times, and it asks all 5 questions even after the answer is found. If you type 88 instead of 89 in one place, a mark falls into no band at all.

### Optimal

```text
READ m
IF m >= 90:       grade ← "A"
ELSE IF m >= 75:  grade ← "B"
ELSE IF m >= 60:  grade ← "C"
ELSE IF m >= 33:  grade ← "D"
ELSE:             grade ← "F"
PRINT grade
```

Each rung writes only 1 number. The upper end of each band comes for free from the rung above it.

**A wrong turn: starting from the bottom.** Many beginners write the ladder in the order they think of it: pass first, then better grades.

```text
IF m >= 33:       "D"
ELSE IF m >= 60:  "C"     (never reached)
ELSE IF m >= 75:  "B"     (never reached)
ELSE IF m >= 90:  "A"     (never reached)
ELSE:             "F"
```

For 95, the first rung `m >= 33` is true, so the program prints `D` and jumps past the rest. In fact every mark from 33 to 100 gets `D`. The rungs for `C`, `B` and `A` can never run, because anything that reaches them is already below 33.

**Another wrong turn: plain `if`s.** If you drop the word `else`, every check runs. For 95, the checks for `A`, `B`, `C` and `D` are all true, and 4 lines come out. A ladder stops at the first true rung; separate `if`s do not.

> **Note:** For "at least" rules, go from the highest line down. For "at most" rules, like electricity bill slabs, go from the lowest line up. Ask yourself which rule you have before you write the first rung.

## Writing The Solution

Check these before you submit:

- Is the first rung `m >= 90`, the highest line?
- Do the rungs go down in order: 90, 75, 60, 33?
- Does every rung use `>=`, not `>`?
- Are the rungs joined with `else if`, not plain `if`?
- Is there a final `else` for `F`, with no condition?
- Do you print 1 capital letter and nothing else?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `95`.

[[visual:grade-dry-run]]

| Step | m | grade | what happens |
|---|---|---|---|
| read | 95 | – | the marks are read |
| top | 95 | – | 95 >= 90 is true |
| pick | 95 | A | the rest of the ladder is skipped |
| print | 95 | A | `A` is printed |

Only 1 question was asked. For the second sample, 74, the program asks 3 questions: 74 >= 90 (no), 74 >= 75 (no), 74 >= 60 (yes).

**What is the time complexity?** O(1): at most 4 comparisons, whatever the mark. The brute force always does 5 checks with 2 comparisons each, which is still O(1).

**What is the space complexity?** O(1): 1 number and 1 small string.

**Interesting observations.**

- The best tests sit on the lines and 1 below them: 90 and 89, 75 and 74, 60 and 59, 33 and 32. With 0 and 100 that is 10 marks, and they catch every boundary bug.
- `switch` cannot do this job. A `case` must be one exact value, and "75 to 89" is a range. Ranges belong in a ladder.
- The ladder never checks `m <= 100`. The statement promises it, so the code trusts it.

**Common mistakes.**

- Writing the rungs from the bottom up, so higher grades are never reached.
- Using `>` at a line, so 90 or 33 lands in the wrong band.
- Using plain `if`s, so one mark prints many grades.
- Repeating both ends in every rung, like `m >= 75 && m < 90`. It works, but each extra number is one more place for a typo.
- Forgetting the final `else`, so marks below 33 print nothing.

> **Note:** A ladder with a final `else` always runs exactly 1 block. Without the final `else`, it runs at most 1 block, and some inputs may print nothing.

**Related problems.** `day-name-switch` picks one of many outputs too, but from exact values, so it uses `switch`. `sign-of-number-ladder` is a shorter ladder with 3 outcomes and big 64-bit numbers.

**Interview follow-up.** What if the school changes the lines every year? Keep the lines in one place, as named values like `A_LINE = 90`, so the ladder does not hide magic numbers. Later in the course, with arrays and loops, you can store the lines in a list and walk it from the top.

**For "at least" bands, put the highest line first, use `>=` at every line, join the rungs with `else if`, and let the final `else` catch the rest.**
