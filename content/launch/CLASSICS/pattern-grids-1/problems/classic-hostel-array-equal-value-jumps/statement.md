The hostel has `n` lockers in one row, numbered `0` to `n - 1`. Each locker has a tag number. Kabir stands at locker `0` and wants to reach locker `n - 1`.

In one move he can go from locker `i`:
- to locker `i - 1` or `i + 1`, if it exists, or
- to **any** other locker whose tag is the same as the tag of locker `i`.

**Find the fewest moves to reach the last locker.** It can always be reached.

Write the function `fewestHops(n, tag)` (in Python and C: `fewest_hops`).
