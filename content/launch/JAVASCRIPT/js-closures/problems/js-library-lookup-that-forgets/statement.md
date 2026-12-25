A library computer asks a slow server how many copies of a book are on a shelf. You must remember recent answers, but only a few, and not for long.

**Write `remember(lookup, cap, life, now)`.** It returns a function `get(shelf, title)` that gives the answer for this pair. `lookup(shelf, title)` is the slow call, and `now()` returns the current minute. Both words are made of small letters.

- A stored answer is **fresh** while `now() - savedAt < life`, where `savedAt` is the minute it came from `lookup`. Asking it again does not make it younger.
- If the pair has a fresh stored answer, return it without calling `lookup`. This counts as a **use**.
- Else remove the old answer if there is one, and call `lookup`. If the result is `-1` (no such book), return it and store nothing. Else store it (this also counts as a use) and return it.
- At most `cap` answers are stored. When a new one needs room, first remove the one whose last use is the oldest, fresh or not.
