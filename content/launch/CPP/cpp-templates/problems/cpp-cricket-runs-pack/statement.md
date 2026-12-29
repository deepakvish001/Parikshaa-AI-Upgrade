Write two function templates that take any number of score arguments, sometimes none, sometimes six.

- `long long totalRuns(Ts... scores)`: the sum of all the scores. Each score may have its own integer type (`int` or `long long`).
- `int bigScores(Ts... scores)`: how many scores are `50` or more.

With no arguments both return `0`. Scores can be negative (corrections), and the sum of many large `int` values does not fit in an `int`.

The program reads each row and calls your templates with as many arguments as the row holds.
