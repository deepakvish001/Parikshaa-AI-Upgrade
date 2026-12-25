There are `n` post offices on a ring road, numbered `1` to `n`. The mail van of office `i` drives only to office `i + 1`, and the van of office `n` drives to office `1`.

One morning office `i` receives `a[i]` letters. Its counter can sort at most `c[i]` letters that day, counting both its own letters and letters brought by a van. Each of its own letters can either be sorted at its own counter, or be put in its van, which carries at most `w[i]` letters. A letter that came by van **cannot be sent on** again. Letters may also stay unsorted.

There are `q` changes. Each change gives one office new values of `a`, `c` and `w`, and it stays until changed again.

**After every change, find the largest number of letters that can be sorted in a day.**

Write the function `sortedLetters(a, c, w, changes)` (in Python and C: `sorted_letters`). Each change is `i, x, y, z`: office `i` now has `a = x`, `c = y`, `w = z`. Return one number per change. In C, write them into the given array `answer`.
