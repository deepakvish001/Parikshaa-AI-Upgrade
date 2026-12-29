`1` se `m` tak har saal ka ek khaana hai, aur ek khaane me kai coins aa sakte hain. Jis saal ka **koi coin nahi**, wo ek **gap** hai. Shuru me `n` coins hain. Phir `q` events hote hain:

- `1 y`: saal `y` ka ek coin aata hai.
- `2 y`: saal `y` ka ek coin bahar jaata hai (kam se kam ek wahan hai).
- `3 x k`: saal `x` ke `k`-th sabse paas wala gap dhoondo.

Gaps ko unki doori `|y - x|` ke kram me rakhte hain. Barabar doori wale do gaps me **chhota saal pehle** aata hai. Saal `x` khud doori 0 par hai.

**Har type 3 event ke liye is kram ka `k`-th gap wala saal batao, ya `-1` agar us waqt gaps `k` se kam hain.**

Function `closestGaps(m, years, events)` likho (Python aur C me: `closest_gaps`) jo jawab isi kram me lautaye.
