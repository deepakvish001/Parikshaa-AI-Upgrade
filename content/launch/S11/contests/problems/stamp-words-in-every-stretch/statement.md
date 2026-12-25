At a brick kiln, every brick gets one letter stamped on it. The bricks then lie in one row, and their letters form the string `s` of length `n`.

A buyer can be given any `k` bricks that lie next to each other: a **stretch**. A **word** is a non-empty string. It is **sure** if **every** stretch of `k` bricks contains the word on consecutive bricks, wholly inside the stretch.

**Count the different words that are sure.** Two words are different if they differ as strings; where and how often they occur does not matter.

Write the function `countWords(n, k, s)` (in Python and C: `count_words`).
