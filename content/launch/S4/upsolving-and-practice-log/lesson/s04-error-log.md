The S3 error log had 1 row per mistake. Now give every row a **category**. With categories you can count, and counting shows you what to fix first.

| category | what happened | a typical row |
|---|---|---|
| **misread** | you solved a different problem from the one asked | "at most k" read as "exactly k"; a 1-based answer printed 0-based |
| **edge** | the idea was right, a special case was not | n = 1, all values equal, an empty answer, the last element |
| **overflow** | a value went past 2^31 - 1 (or 2^63 - 1) | a sum of 2·10^5 values up to 10^9 kept in `int` |
| **algorithm** | the idea itself was wrong or too slow | a greedy idea with no reason behind it; O(n^2) for n = 2·10^5 |
| **io-lang** | slow input or output, or a language trap | `endl` in a loop of 10^6 lines; `Scanner` in Java; `-7 / 2` is -3 |

A row has 6 short fields: the date, the problem, the verdict, the category, what went wrong, and the rule for next time. 1 line each, no essays:

```text
12 Mar | stall-rent | WA test 14 | overflow | rent * days in int | a product of 2 values up to 10^5: use long long / long
```

2 habits make the log useful:

- **1 category per row: the first cause.** If you misread the statement and the code also overflowed, the row is a misread. The overflow gets its own row only if it would have failed anyway.
- **Count every week.** A category that shows up 3 or more times goes into your pre-submit checklist as 1 question, such as "Did I try n = 1?". Worked example 2 does this count.

Where to keep it: a plain text file or a spreadsheet is enough. In Parikshaa you can write the row in the note on the problem's page. An automatic mistake notebook, which sorts each WA and TLE into a category by itself, is planned but not built yet.
