Find the run with the most questions where two students marked the same wrong option.

There are `q` questions with options `A` to `D`, an answer key and two students' sheets; `-` means blank. For each question:

- If **at least one** of the two left it blank, it is **skipped**: it neither adds to a run nor ends it.
- Else, if both marked the **same wrong** option, it is a **match** and adds `1` to the current run.
- Else (different options, or both correct), the run **ends**.

**Find the run with the most matches and report its number of matches and the question numbers of its first and last match.** Questions are numbered from `1`. Among equal runs, report the earliest.

Write the function `longestRun(q, key, a, b)` (in Python and C: `longest_run`). With no match at all, the answer is `0 0 0`.
