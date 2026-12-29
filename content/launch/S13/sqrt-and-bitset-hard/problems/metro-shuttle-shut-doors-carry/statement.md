**Count the different minutes from `0` to `T` at which the shuttle can open its doors at platform `n`.** It leaves the depot at any whole minute from `0` to `d` and visits platforms `1` to `n` in order.

For platform `i` the driver picks one of two tracks: the ride takes `a_i` or `b_i` minutes.

Each platform's doors are of one of `p` kinds: a string of `O` (open) and `X` (shut), one character a minute, starting at minute `0` and repeating. At minute `x`, a kind of length `len` shows character `x mod len` (from `0`).

At each platform the doors open at once if open on arrival; else the shuttle waits for the first open minute. It leaves in that same minute.

Plans giving the same minute count once.

Write `doorMinutes(d, T, kinds, stops)` (in Python and C: `door_minutes`) that returns this number.
