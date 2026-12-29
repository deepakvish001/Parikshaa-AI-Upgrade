Updates ke saath, gharon `l` se `r` me sender aur uske baad wale receiver ka sabse keemti deal nikaalo.

`n` ghar bijli ke behne ki direction me numbered hain. Ghar `i` `s[i]` keemat ki bijli **bhej** sakta hai, aur `w[i]` fayde ke saath **le** sakta hai.

Deal ek sender `i` aur receiver `j` chunta hai jahan `i < j`. Padosiyon ke beech taar ka har hissa `c` units khota hai, to keemat `s[i] + w[j] - c * (j - i)` hai. Wo negative ho sakti hai.

`q` events hain, kram se:

- `1 i x y`: ab `s[i] = x` aur `w[i] = y`.
- `2 l r 0`: **`l ≤ i < j ≤ r` wale deal ki sabse badi keemat print karo.**

Theek ek sender aur ek receiver chunna hai. Function `bestDeals(c, send, receive, events)` likho (Python aur C me: `best_deals`) jo type 2 events ke jawab lautaye.
