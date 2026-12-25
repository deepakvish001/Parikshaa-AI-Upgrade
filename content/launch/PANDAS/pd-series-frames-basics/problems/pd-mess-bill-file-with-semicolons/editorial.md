## Problem

**How do you turn a semicolon separated string into a table without damaging the token codes?**

```text
Input               Output
1                   3 155
3                   007 120 045
token;name;amount
007;Asha;60
120;Ravi;45
045;Meena;50
```

The file has three students, so the table has three rows. Their amounts 60, 45 and 50 add up to 155, and the tokens come out exactly as they were written.

## Understand The Problem

- The whole file arrives as one string, not as a file on disk.
- The separator is `;`.
- A token looks like a number but is a code.

> **Note:** once a token has been read as a number, its front zeros cannot be found again.

## Coming Up With The Solution

### Example 1: two students with look-alike tokens

Take the lines `08;Asha;20` and `8;Ravi;30`. If pandas guesses the type, both tokens become the number 8, and nobody can tell the two students apart. If the column is read as text, the first stays `08` and the second stays `8`. The amounts are still numbers, so their total is 50.

**Why this example?** it shows that the damage happens during reading, not during printing.

### Brute force

Split the string into lines and each line at `;`, then keep lists of tokens and amounts. This costs one pass over the text and is perfectly fast, but you write the splitting and the type changes yourself, and every new column needs more code.

### Optimal

`read_csv` expects a file, so wrap the string in `StringIO`, which behaves like an open file. Pass `sep=";"` so that each line breaks at the right place. Pass `dtype={"token": str}` so that this one column is kept as text, while pandas still sees that `amount` holds integers. The first line becomes the column names on its own. The work is one pass over the text, so even all 4000 rows are quick.

## Writing The Solution

Read the input, call `read_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: reading the token as a number and padding it with zeros afterwards; the widths differ from token to token, so the padding guesses wrong.

**Tell read_csv the type of every column that only looks like a number.**
