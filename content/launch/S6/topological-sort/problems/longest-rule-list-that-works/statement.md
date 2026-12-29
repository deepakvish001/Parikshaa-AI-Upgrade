Find the longest beginning of a rule list that can still be obeyed, and print the smallest visiting order for it.

- There are `n` spots and a list of `m` rules.
- A rule `u v` means: spot `u` must be visited before spot `v`.
- The full list may contradict itself.
- Keep the first `k` rules and throw away all after them. The kept rules must allow some visiting order of all `n` spots.

**Find the largest such `k`, and print the order for those `k` rules that takes the smallest possible spot number at every step.**

Write the function `longestPrefix(n, rules)` (in Python and C: `longest_prefix`) that returns `k` and the order.
