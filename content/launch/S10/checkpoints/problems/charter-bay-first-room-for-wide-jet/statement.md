An airport has `n` parking stands in one row, numbered `1` to `n`. After the charter rush, some of them are taken. A string `s` of length `n` shows the row at minute `0`: `s[i] = 1` means stand `i` is taken, `0` means it is free.

Then `m` aircraft leave, one a minute: at minute `t` (from `1` to `m`) the aircraft on stand `a_t` leaves and the stand becomes free. No aircraft arrives. Some taken stands may stay taken for ever.

A wide jet needs `k` free stands **next to each other**. There are `q` separate questions `(x, k)`: stand `x` has the fuel point, so the `k` stands must include stand `x`.

**For every question, find the first minute at which such `k` stands exist.** Print `0` if they exist at the start, and `-1` if they never exist.

Write the function `firstRoom(s, a, x, k)` (in Python and C: `first_room`). It returns one minute for every question, in order.
