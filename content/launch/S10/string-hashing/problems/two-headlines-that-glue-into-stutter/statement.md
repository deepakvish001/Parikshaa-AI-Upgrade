A night editor has `n` headlines, each a word of small letters. She calls a string a **stutter** if it is some string written twice in a row, like `papa` or `newsnews`.

She picks two different headlines `i < j` and prints headline `i` followed at once by headline `j`.

**Count the pairs `(i, j)` whose joined text is a stutter.** Two headlines with the same text are still two headlines.

Write the function `countStutters(words)` (in Python: `count_stutters`; in C: `count_stutters(n, words)`) that returns the count.
