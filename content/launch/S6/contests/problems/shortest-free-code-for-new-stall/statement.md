**Find the shortest new code that clashes with none of the codes in use.** If several shortest codes exist, give the one that comes first in dictionary order. If no code of any length works, give `-`.

- A code has at least one letter and is made of the first `k` small letters.
- Two codes **clash** if one is a beginning of the other, or if they are the same. For example `ab` clashes with `ab`, `a` and `abca`, but not with `aa` or `b`.
- `n` codes are already in use. Some of them may clash with each other.

Write `freeCode(k, codes)` (in Python and C: `free_code`) that returns the code.
