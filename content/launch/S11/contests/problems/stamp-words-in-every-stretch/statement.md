A row of bricks spells a string `s` of length `n`. A **stretch** is any `k` neighbouring bricks.

A **word** is a non-empty string. It is **sure** if **every** stretch of `k` bricks contains the word on consecutive bricks, wholly inside the stretch.

**Count the different words that are sure.** Two words are different if they differ as strings; where and how often they occur does not matter.

Write the function `countWords(n, k, s)` (in Python and C: `count_words`).
