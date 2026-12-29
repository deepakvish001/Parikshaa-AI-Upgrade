Updates ke saath, heat `h` se shuru karke machines `l` se `r` chalane par breaker kitni baar trip karta hai, ye nikaalo.

Breaker ki **heat** `0` se `c - 1` tak ka poora number hai. `n` me se machine `i` chalu karne par `w[i]` judta hai. **Heat `c` ya zyada ho jaaye to breaker trip karta hai. Trip ke baad heat theek `0`**; extra hissa gaya. Use turant reset karte hain aur agli machine chalti hai.

`q` events hain, kram se:

- `1 i x`: ab `w[i] = x`.
- `2 l r h`: heat `h` hai, aur machines `l, l+1, ..., r` isi kram me chalu hoti hain. **Trips ki ginti aur aakhri heat print karo.**

Sawaal kuch nahi badalta. Function `breakerRuns(c, w, events)` likho (Python aur C me: `breaker_runs`) jo har type 2 event ka ek pair (trips, heat) lautaye.
