A number pattern has the same shape as a star pattern; only **what** you print changes. Keep the counts, and swap the `"*"` for a number.

Example 3 prints, for n = 4:

```text
1
1 2
1 2 3
1 2 3 4
```

Row i prints 1 to i with a space **between** the numbers. The quick way, printing `j` and then `" "`, leaves a space at the end of every row. Example 3 prints the space **before** each number except the first, with `if (j > 1)`, so no row ends with a space.

The same frame gives many patterns. Only the printed value changes:

| pattern (n = 3) | what row i prints |
|---|---|
| 1 / 22 / 333 | the row number `i`, i times |
| 1 / 12 / 123 | the column number `j` |
| 1 / 2 3 / 4 5 6 | a counter `k`: set `k = 1` before both loops, print it, then `k++` |
| A / AB / ABC | the letter `(char)('A' + j - 1)` |

The letter needs the cast: `'A' + j - 1` alone is a number such as 65, because a char is stored as a number. With the cast, j = 1 gives A, j = 2 gives B, and so on.
