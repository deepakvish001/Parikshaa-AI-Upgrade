Schedule one typist so that the sum of the finishing minutes of all requests is as small as possible.

There are `n` requests. Request `i` arrives at minute `r[i]` and needs `p[i]` minutes. One request is typed at a time, but it may be **paused** at any moment and resumed later, at no cost. A request cannot be typed before it arrives, several may arrive together, and the typist may idle when nothing is waiting. A request's **finishing minute** is when its last bit is done, counted from minute 0.

There are `t` days. **For each day, print the smallest possible sum of the finishing minutes.**

Write `smallestTotal(r, p)` (in Python and C: `smallest_total`). Minutes go up to about `4·10^10` in total, so stepping one by one is too slow, and the sum needs a 64-bit integer.
