At the college fest every stall has a code made of the first `k` small letters. Visitors type a code into the fest app to open a stall.

The app is simple and easily confused. Two codes **clash** if one of them is a beginning of the other, or if they are the same. For example `ab` clashes with `ab`, with `a` and with `abca`, but not with `aa` or `b`.

`n` codes are already in use. They were given out carelessly, so some of them may clash with each other.

A new stall needs a code (at least one letter) that clashes with **none** of the codes in use. **Find the shortest such code. If several shortest codes exist, give the one that comes first in dictionary order.** If no code of any length works, give `-`.

Write the function `freeCode(k, codes)` (in Python and C: `free_code`) that returns the code.
