Ravi's phone keeps a list of `n` notifications in the order they came. Each one shows only the number of the app that sent it.

Inside a stretch of **consecutive** notifications, a notification is a **repeat** if the same app already sent an earlier one inside that stretch. For example, `7 7 7 9` has 2 repeats. A stretch is **calm** if it has at most `k` repeats in total.

**Find the length of the longest calm stretch.**

Write the function `longestCalm(apps, k)` (in Python and C: `longest_calm`) that returns this length.
