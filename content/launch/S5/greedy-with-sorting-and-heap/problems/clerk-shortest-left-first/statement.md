At the end of the term, everybody needs a certificate from the school office: a bonafide for a bus pass, a character certificate, a marks copy. Joshi ji, the office clerk, types them on the only computer.

On one day there are `n` requests. Request `i` arrives at minute `r[i]` and needs `p[i]` minutes of typing. Joshi ji types one certificate at a time, but he may **pause** a certificate at any moment, start or continue another one, and come back later. Switching costs no time. A request is **finished** at the minute its last bit of typing is done, and that minute is how long its student has waited since the office opened at minute 0.

**For each day, print the smallest possible sum of the finishing minutes of all `n` requests.**

A request cannot be typed before it arrives. Several requests can arrive at the same minute. Joshi ji may stay idle when nobody is waiting.

There are `t` days (test cases). Write the function `smallestTotal(r, p)` (in Python and C: `smallest_total`) that returns the answer for one day. The minutes go up to about `4·10^10` in total, so stepping through them one by one is too slow, and the sum needs a 64-bit integer.
