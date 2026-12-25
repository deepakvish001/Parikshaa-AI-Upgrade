## Problem

**How do you cut a row at a mark and lose no blank box?**

```text
Input          Output
2              3 [Ravi][12][veg]
,Ravi,12,veg   2 [A7][dal]
;A7;dal
```

`Ravi,12,veg` has two commas and gives three boxes; `A7;dal` has one semicolon and gives two.

## Understand The Problem

- A row with `m` marks has `m + 1` boxes, blank ones included.
- `.`, `|`, `+` and `*` are special inside a regular expression.

> **Note:** a blank box at the start is kept by `split` anyway, blank boxes at the end are not.

## Coming Up With The Solution

### Example 1: a dot with blanks

Take the row `k..` with mark `.`. As a plain regular expression `.` matches every character, so nothing useful is left. Quoted, it matches only the two dots and the pieces are `k`, empty and empty. Without a limit the two empty pieces are removed; with `-1` all three boxes stay.

**Why this example?** one short row shows both traps together.

### Brute force

Go through the row with `charAt`, collect the letters in a `StringBuilder`, and add a box at every mark and one more after the last character. It is correct for every mark, only longer to write.

### Optimal

`split` reads its argument as a regular expression. `Pattern.quote(mark)` turns any mark into one that matches only itself. The second argument is the limit: with `0`, which is the default, trailing empty strings are removed; with a negative value every piece is kept. So one line, `row.split(Pattern.quote(mark), -1)`, does the whole work, and an empty row gives one empty piece.

## Writing The Solution

Read the input, call `fields`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: `row.split(".")` returns an empty array, and `split("|")` cuts between every two characters.

**Quote the separator and pass `-1` whenever every field counts.**
