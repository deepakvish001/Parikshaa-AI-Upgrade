**Find the member who shares the most friends with member `s`, and how many friends they share.**

- A club has `n` members, numbered `1` to `n`, and `m` friendships that work both ways.
- A member can be suggested only if they are **not** `s`, are **not** already a friend of `s`, and share **at least one** friend with `s`.
- If several members share the same largest number, take the smallest member number.

If nobody can be suggested, the answer is `0 0`.

Write `suggestFriend(n, pairs, s)` (in Python and C: `suggest_friend`).
