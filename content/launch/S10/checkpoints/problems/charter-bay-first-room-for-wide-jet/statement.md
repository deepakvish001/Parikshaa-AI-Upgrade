For each question, find the first minute at which `k` neighbouring free stands include stand `x`.

- There are `n` stands, numbered `1` to `n`. String `s` shows minute `0`: `s[i] = 1` is taken, `0` is free.
- Then `m` aircraft leave, one a minute: at minute `t` (`1` to `m`) stand `a_t` becomes free. No aircraft arrives. Some stands may stay taken for ever.
- There are `q` separate questions `(x, k)`: the `k` free stands must be **next to each other** and include stand `x`.

**For every question print the first such minute**, `0` if true at the start, `-1` if never.

Write the function `firstRoom(s, a, x, k)` (in Python and C: `first_room`). It returns one minute per question, in order.
