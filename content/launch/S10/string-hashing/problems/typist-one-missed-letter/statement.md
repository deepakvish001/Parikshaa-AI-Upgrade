A newspaper keeps one long `page` of typed text. A trainee typist copies parts of it, and each copy misses **exactly one** letter.

For each query `(a, b, m)`: the original piece has `m + 1` letters and starts at position `a` of the page. The copy has `m` letters and starts at position `b`. Positions start at 1.

**For each query, count the positions of the original piece such that deleting the letter there gives exactly the copy.** Two different positions count twice, even if they give the same text. If no deletion works, the answer is `0`.

Write the function `missedLetter(page, queries)` (in Python and C: `missed_letter`) that returns one answer for each query.
