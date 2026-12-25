The computer of a newspaper typist has saved a log of `n` keys. Each key is a lowercase letter or `-`, the backspace key. A letter is added at the end of the text. Backspace removes the last letter, and on an empty text it does nothing.

A **run** `(l, r)` means: start with an empty text and press only the keys from position `l` to position `r` of the log, both included. Positions start at 1.

Each query gives two runs. **For each query, find the length of the longest common start of the two final texts.**

Write the function `commonStarts(keys, queries)` (in Python and C: `common_starts`) that returns one length for each query.
