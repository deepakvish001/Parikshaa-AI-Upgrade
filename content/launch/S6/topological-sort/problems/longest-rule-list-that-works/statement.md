The organisers of a treasure hunt have `n` spots. They wrote `m` rules in a list, one after another. A rule `u v` means: spot `u` must be visited before spot `v`. They now see that the full list may contradict itself.

They will keep the first `k` rules of the list and throw away all the rules after them. The kept rules must allow some visiting order of all `n` spots.

**Find the largest such `k`, and print the order for those `k` rules that takes the smallest possible spot number at every step.**

Write the function `longestPrefix(n, rules)` (in Python and C: `longest_prefix`) that returns `k` and the order.
