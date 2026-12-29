**Har sawaal ke liye sections `l` se `r` me se har ek minute `0` se `t` tak kitni der slow raha, un sabka sum print karo.** Flyover me `n` sections, minute `0` par koi barrier nahi.

`q` events, minute kabhi ghatta nahi:

- `1 t l r`: ek team `l` se `r` ke har section par ek naya barrier lagati hai.
- `2 t k`: event number `k` (pehle wala type 1) ki team apne barriers hatati hai. Har team zyada se zyada ek baar.
- `3 t l r`: sawaal.

Bina barrier section khula, do ya zyada par band, **theek ek par slow**. Minute `a` se `b` tak ki haalat `b − a` minute ki hai.

`slowMinutes(n, events)` likho (Python aur C me: `slow_minutes`) jo jawab kram se lautaye.
