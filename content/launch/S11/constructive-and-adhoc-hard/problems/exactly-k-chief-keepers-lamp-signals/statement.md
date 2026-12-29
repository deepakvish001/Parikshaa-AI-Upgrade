Choose the direction of every signal so that there are exactly `k` chiefs, or say that it cannot be done.

- There are `n` lighthouses. Between **every two** there is one lamp signal in **one direction only**: either keeper `i` signals `j`, or `j` signals `i`.
- A keeper is a **chief** if a message from them can reach every other keeper **directly or through one keeper in between**.

Any correct plan is accepted.

Write the function `chiefKeepers(n, k)` (in Python and C: `chief_keepers`). **Return `n` strings of length `n`, where character `j` of string `i` is `1` if `i` signals `j`, else `0`.** Return an empty list if it is impossible. In C write the `n·n` characters row by row into `board` and return 1, or return 0.
