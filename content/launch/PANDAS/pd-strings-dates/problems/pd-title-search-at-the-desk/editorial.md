## Problem

**Which titles contain the typed text, ignoring letter case?**

```text
Input              Output
1                  2|Maths Magic|Fun with maths|
3
maths
|Maths Magic|
|The Sea|
|Fun with maths|
```

`Maths Magic` and `Fun with maths` both hold `maths` once case is ignored, and `The Sea` does not.

## Understand The Problem

- The query is plain text, never a pattern.
- Outer spaces belong to bad typing, so they must not be printed.

> **Note:** spaces inside a title are part of it.

## Coming Up With The Solution

### Example 1: a title with a plus sign

Search `b+` in `  AB+ notes ` and `abbb`. Strip first: `AB+ notes` and `abbb`. As plain text without case, `b+` is inside `AB+ notes` but not inside `abbb`. Read as a pattern, `b+` means one or more `b`, and `abbb` would wrongly match.

**Why this example?** one character changes its meaning completely when the query is read as a pattern.

### Brute force

Lower both texts and try each starting position of every title. It is correct, but pandas already does this for a whole column in one line.

### Optimal

First call `str.strip()` on the column, so both the search and the output use the clean titles. Then `str.contains(query, case=False, regex=False)` gives a column of true and false. Use it to filter the column and return the rows as a list; the order stays as given.

## Writing The Solution

Read the input, call `search_titles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(n).

Common mistake: forgetting `regex=False`, so `.` matches anything and `(2)` matches a plain `2`.

**When the user's text is just text, turn the pattern engine off.**
