**After every change, find the largest number of letters that can be sorted in a day on a ring of `n` post offices.**

- Offices are numbered `1` to `n`. The van of office `i` drives only to office `i + 1`, and the van of office `n` drives to office `1`.
- Office `i` receives `a[i]` letters. Its counter can sort at most `c[i]` letters that day, counting both its own letters and letters brought by a van.
- Each of its own letters can be sorted at its own counter, or be put in its van, which carries at most `w[i]` letters.
- A letter that came by van **cannot be sent on** again. Letters may also stay unsorted.
- There are `q` changes. Each gives one office new values of `a`, `c` and `w`, and they stay until changed again.

Write the function `sortedLetters(a, c, w, changes)` (in Python and C: `sorted_letters`). Each change is `i, x, y, z`: office `i` now has `a = x`, `c = y`, `w = z`. Return one number per change. In C, write them into the given array `answer`.
