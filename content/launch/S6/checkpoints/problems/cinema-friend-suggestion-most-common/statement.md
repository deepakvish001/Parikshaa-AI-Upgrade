A cinema club has `n` members, numbered `1` to `n`. There are `m` friendships, and each one works both ways.

The club app wants to suggest one new friend to member `s`. A member can be suggested only if they are **not** `s`, are **not** already a friend of `s`, and share **at least one** friend with `s`.

**Find the member who shares the most friends with `s`, and how many friends they share.** If several members share the same largest number, take the smallest member number. If nobody can be suggested, the answer is `0 0`.

Write the function `suggestFriend(n, pairs, s)` (in Python and C: `suggest_friend`).
