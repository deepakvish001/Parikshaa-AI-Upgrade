There are `n` lighthouses along a bay. Between **every two** of them one lamp signal is set up, and it works in **one direction only**: either keeper `i` can signal keeper `j`, or `j` can signal `i`.

A keeper is called a **chief** if a message from them can reach every other keeper **directly or through one keeper in between**.

The harbour office wants **exactly `k` chiefs**.

**Choose the direction of every signal so that there are exactly `k` chiefs, or say that it cannot be done.** Any correct plan is accepted.

Write the function `chiefKeepers(n, k)` (in Python and C: `chief_keepers`) that returns `n` strings of length `n`. Character `j` of string `i` is `1` if `i` signals `j`, else `0`. Return an empty list if it is impossible. In C write the `n·n` characters row by row into `board` and return 1, or return 0.
