## Problem

**Thomas's tea stall receipt has 6 lines: a 3-line box with the stall's name, an item line and a total line with a tab after the label, and a thank-you line inside real double quotes. Print it exactly.**

```text
Input:  Samosa 20
Output:
+----------------+
| Chai Stall     |
+----------------+
Item:<TAB>Samosa
Total:<TAB>Rs. 20/-
"Thank you, visit again!"
```

`<TAB>` stands for one tab character. This is the stretch problem of the chapter: it mixes every tool you have learned so far.

## Understand The Problem

Split the receipt into two kinds of lines before you write anything.

- **Fixed lines:** 1, 2, 3 and 6. They are the same for every test.
- **Lines with input:** 4 and 5. They use `item` and `p`.

> **Note:** For a long fixed output, do not type it from memory. Copy each fixed line from the statement, then count its special characters: dashes, spaces, quotes.

**Input.** One line: the item name (1 to 12 letters) and the price `p` (1 to 9999). The starter has already read both.

**Output, line by line.**

1. `+`, then 16 dashes, then `+`. That is 18 characters.
2. `| `, then `Chai Stall` (10 characters), then 5 spaces, then `|`. Also 18 characters, so the box has straight sides.
3. The same as line 1.
4. `Item:`, a tab, the item name.
5. `Total:`, a tab, `Rs. ` (with one space after the dot), the price, `/-`.
6. A double quote, `Thank you, visit again!`, a double quote.

**Process.** None. But 3 different "hard" characters appear:

- the **tab**, written `\t`;
- the **double quote**, written `\"` inside a string, because a plain `"` would end the string;
- the **spaces inside line 2**, which are plain spaces, and there must be exactly 5.

A first plan:

```text
READ item, p                       (already done by the starter)
PRINT "+----------------+"
PRINT "| Chai Stall     |"
PRINT "+----------------+"
PRINT "Item:" TAB item
PRINT "Total:" TAB "Rs. " p "/-"
PRINT QUOTE "Thank you, visit again!" QUOTE
```

## Coming Up With The Solution

**Example 1:** `Samosa 20` → the receipt shown above

Why this example? It is the first sample and has every part of the receipt.

**Example 2:** `Pazhampori 145` → the same box, `Item:<TAB>Pazhampori`, `Total:<TAB>Rs. 145/-`, the same last line

Why this example? A longer item and a longer price. Lines 4 and 5 get longer, but the box does not change. The box does not grow to fit the item.

**Example 3:** `Tea 7` → `Item:<TAB>Tea` and `Total:<TAB>Rs. 7/-`

Why this example? A very short total line. If you wrote spaces in place of the tab, or put a space before `/-`, it is easy to spot here.

**Example 4:** `Chai 10` → `Item:<TAB>Chai`

Why this example? The word `Chai` is also in the box. It reminds you that line 2 is fixed text, not the item.

We will follow Example 1 in the dry run.

**Observations.**

- Only 2 of the 6 lines depend on the input.
- The 3 box lines must all be 18 characters wide. Lines 1 and 3 are the same string.
- Inside the code, the last line needs 2 escapes, one for each quote. In the output, each escape becomes 1 character.

### Brute force

Build the hard parts from smaller pieces so you never have to count by eye. The box edge is `"+" + "-" * 16 + "+"`. The title is `"| " + "Chai Stall" + " " * 5 + "|"`. The tab is the character with code 9 and the quote is the character with code 34. Join the 6 lines and print them.

```text
edge  ← "+" + 16 dashes + "+"
title ← "| " + "Chai Stall" + 5 spaces + "|"
PRINT edge, title, edge
PRINT "Item:" + char(9) + item
PRINT "Total:" + char(9) + "Rs. " + p + "/-"
PRINT char(34) + "Thank you, visit again!" + char(34)
```

This is safe, but it needs repetition and character codes, which you have not met yet. It is also harder to read than the receipt itself.

### Optimal

Write 6 print statements and use escapes. In C++: `cout << "\"Thank you, visit again!\"" << "\n";`. In Java: `System.out.println("Total:\tRs. " + p + "/-");`. In C, `printf("Total:\tRs. %d/-\n", p);` handles line 5 in one call.

```text
PRINT "+----------------+"
PRINT "| Chai Stall     |"
PRINT "+----------------+"
PRINT "Item:\t" + item
PRINT "Total:\tRs. " + p + "/-"
PRINT "\"Thank you, visit again!\""
```

**A wrong turn.** You type line 6 as `"Thank you, visit again!"` in your code and the output has no quotes. The quotes in your code only marked where the string starts and ends. To print a quote, you must escape it: `"\"Thank you, visit again!\""`. **Lesson: the outer quotes belong to the code; the escaped quotes belong to the output.**

**Another wrong turn.** In JavaScript or Java, someone writes `"Item:\\t"`. The double backslash prints one real backslash, followed by the letter `t`. The line shows `Item:\tSamosa` as plain text, with no tab at all. One backslash makes an escape; two backslashes make a backslash.

> **Note:** In Python, `print("Total:\tRs.", p, "/-")` adds a space before `/-` because of the commas. Build line 5 with `+` and `str(p)`, so that `/-` comes right after the number.

## Writing The Solution

Checklist before you submit:

- Do lines 1 and 3 have exactly 16 dashes?
- Does line 2 have exactly 5 spaces after `Chai Stall`, then `|`?
- Do lines 4 and 5 use `\t`, with no space before or after the tab?
- Is there one space after `Rs.` and no space before `/-`?
- Does line 6 print 2 real double quotes, using `\"`?
- Exactly 6 lines, and nothing else?

[[code-tabs]]

> **Note:** When an output has many fixed lines, write them first and run the program once. Compare the fixed part with the statement before you add the lines that use the input. Small steps make small bugs.

## Testing / Reflection

Let us dry-run the code on the sample `Samosa 20`.

[[visual:receipt-dry-run]]

| Step | item | p | lines printed |
|---|---|---|---|
| read | `Samosa` | 20 | 0 |
| box | `Samosa` | 20 | 3 (the box) |
| item | `Samosa` | 20 | 4 (`Item:`, tab, `Samosa`) |
| total | `Samosa` | 20 | 5 (`Total:`, tab, `Rs. 20/-`) |
| thanks | `Samosa` | 20 | 6 (the line in quotes) |

**What is the time complexity?** O(L), where L is the length of the item name (at most 12). Everything else is fixed and short.

**What is the space complexity?** O(1) extra with direct prints. The brute force keeps the lines, which is O(L).

**Interesting observations.**

- One output used 3 kinds of tricky characters: tabs, quotes and inner spaces. Each one needs its own care.
- An escape is 2 characters in the code and 1 character in the output.
- The box looks like a picture, but to the judge it is only 3 strings of 18 characters each.

**Common mistakes.**

- No quotes on line 6, or single quotes instead of double quotes.
- Spaces typed where the tab goes.
- `\\t` instead of `\t`.
- 15 or 17 dashes, or 4 or 6 spaces in line 2.
- A space before `/-`, often from Python's `print` with commas.

**Related problems.** Look back at `pipe-row-record` for spaces inside a line, and at `blank-line-letter` for counting lines.

**Interview follow-up.** What if the receipt had to print a backslash, like `C:\stall\bills`? Then you write `\\` for each backslash. It is the same idea as `\"`: escape the character that has a special meaning.

**Escapes turn hard characters into easy ones: `\t` for a tab, `\"` for a quote, and you count the rest.**
