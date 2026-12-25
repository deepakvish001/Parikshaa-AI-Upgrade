An exam has `q` questions, each with options `A` to `D`. The examiner has the answer key and the sheets of two students who sat on the same bench. A question a student left blank is written as `-`.

The examiner looks at each question like this.

- If **at least one** of the two left it blank, the question is **skipped**: it neither adds to a run nor ends it.
- Else, if both marked the **same wrong** option, it is a **match** and adds `1` to the current run.
- Else (different options, or both correct), the current run **ends**.

**Find the run with the most matches.** Report its number of matches, the question number of its first match and of its last match. Questions are numbered from `1`. If several runs have the most matches, report the earliest one.

Write the function `longestRun(q, key, a, b)` (in Python and C: `longest_run`). If there is no match at all, the answer is `0 0 0`.
