A cricket scorer gets the scores of a partnership in a row: sometimes none, sometimes six. Some arrive as `int` and some as `long long` (season totals can be large, and corrections can be negative).

**Write two function templates that take any number of arguments:**
- `long long totalRuns(Ts... scores)`: the sum of all the scores. Each score may have its own integer type.
- `int bigScores(Ts... scores)`: how many of the scores are `50` or more.

With no arguments at all, both return `0`. The sum of many large `int` values does not fit in an `int`.

The program around them reads each row and calls your templates with as many arguments as the row holds.
