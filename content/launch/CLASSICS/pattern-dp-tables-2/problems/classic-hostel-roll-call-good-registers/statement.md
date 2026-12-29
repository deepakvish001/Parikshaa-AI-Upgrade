Count the attendance strings of length `n` that follow two rules. Each night a student is marked `P` for present, `A` for absent or `L` for late. A record for `n` nights is a string of these `n` letters.

A record is **clean** if it has **at most one `A`** in all, and **never three `L` in a row**.

**For each given `n`, count the clean records of length `n`.** The count can be huge, so give it modulo `998244353`, which is a prime.

There are `q` questions. Write the function `countRecords(days)` (in Python and C: `count_records`) that returns one count for every value in `days`.
