You are given `n` scores `a[0]`, `a[1]`, ..., `a[n-1]` in roll-number order: student 1 first, student `n` last. A score can be below zero. **For every student, print how many later students have a strictly lower score**: for each `i`, how many `j > i` have `a[j] < a[i]`. A later equal score does not count.

There can be `5 · 10^4` students, so scanning everyone after every student is too slow.

Write a recursive function `countSmaller(a, idx, tmp, cnt, lo, hi)` (in Python and C: `count_smaller`) that runs merge sort on `idx`, an array of student numbers, comparing their scores `a[idx[k]]`. The scores never move, so `cnt[s]` always belongs to student `s`. While merging, add to each student's count the lower scores from the right half that go before them.
