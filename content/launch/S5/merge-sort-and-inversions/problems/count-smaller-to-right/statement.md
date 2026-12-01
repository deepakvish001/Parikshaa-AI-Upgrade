Vidyarthi Classes ran a mock test with negative marking, so a score can be below zero. The results are listed in roll-number order: student 1 first, student `n` last.

After the results, every student asks the same question: **how many students after me in the list scored less than me?** Only strictly lower scores count: a later student with the same score does not.

**For every student, print how many later students have a strictly lower score.** In other words, for each `i` print how many `j > i` have `a[j] < a[i]`.

The list can have `5 · 10^4` students, so scanning everyone after every student is too slow.

Write a recursive function `countSmaller(a, idx, tmp, cnt, lo, hi)` (in Python and C: `count_smaller`) that runs merge sort on `idx`, an array of student numbers, comparing their scores `a[idx[k]]`. The scores themselves never move, so `cnt[s]` always belongs to student `s`. While merging, add to each student's count the lower scores from the right half that go before them.
