A new parliament has `n` members and `m` committees. Member `i` agrees to sit on **at most** `a[i]` committees. Committee `j` has `b[j]` seats. A member can take at most one seat in the same committee. Any member may sit on any committee.

The speaker fills as many seats as possible. Then, during the week, `q` changes arrive one after another, and each change stays:

- `1 i c`: the limit `a[i]` changes by `c`;
- `2 j c`: the number of seats `b[j]` changes by `c`.

Here `c` is `1` or `-1`. All seats are filled again from the start after every change, so nobody has to keep an old seat.

**After each change, find the smallest possible number of seats that stay empty.**

Write the function `emptySeats(n, m, a, b, changes)` (in Python and C: `empty_seats`) that returns one number for every change.
