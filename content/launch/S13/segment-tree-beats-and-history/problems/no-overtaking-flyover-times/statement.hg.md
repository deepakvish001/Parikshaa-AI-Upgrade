**Har sawaal ke liye trucks `l` se `r` ke abhi ke times ka sum batao.** `n` trucks kram me chalte hain, truck `1` aage. Truck `1` ka time `d_1`, aur har truck `i > 1` ka time truck `i - 1` ka time plus `d_i`; har `d_i` `0` se `9` ka ek digit.

`q` events:

- `1 l r`: overtaking mana: `l` se `r` tak har truck `i` ka time **trucks `l, l + 1, ..., i` ke abhi ke times me sabse bada** ho jaata hai. `l..r` ke bahar ka matlab nahi.
- `2 l r v`: `l` se `r` ka har time `v` badhta hai.
- `3 l r`: sawaal.

Delay ke baad kisi truck ka time peeche walon se zyada ho sakta hai. Truck numbers nahi badalte.

`exitTimes(gaps, events)` likho (Python aur C me: `exit_times`) jo order me jawab lautaye.
