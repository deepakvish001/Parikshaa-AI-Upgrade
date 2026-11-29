**Example 4: one date, two formats.** The input `5 8 2026` is a day, a month and a year. Print the date twice: first with slashes, `5/8/2026`, then with dashes, `5-8-2026`.

Follow the slider. Each line is built from 5 pieces: value, separator, value, separator, value. There are **no spaces** in these lines, because the expected output has none.

| After | d | m | y | output so far |
|---|---|---|---|---|
| read | 5 | 8 | 2026 | – |
| line 1 | 5 | 8 | 2026 | `5/8/2026` |
| line 2 | 5 | 8 | 2026 | `5/8/2026`, `5-8-2026` |

Notice that the numbers are printed as they are: `5`, not `05`. Printing with leading zeros is a different format, and you will learn it later.
