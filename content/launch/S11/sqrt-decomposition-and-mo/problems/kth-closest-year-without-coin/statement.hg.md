Ek coin museum me ek lambi deewar hai jisme `1` se `m` tak har saal ka ek khaana hai. Ek khaane me us saal ke kai coins aa sakte hain. Jis saal ka **koi coin nahi**, wo ek **gap** hai. Shuru me museum ke paas `n` coins hain. Phir `q` events ek ke baad ek hote hain:

- `1 y`: saal `y` ka ek coin aata hai.
- `2 y`: saal `y` ka ek coin bahar bheja jaata hai (kam se kam ek wahan hai).
- `3 x k`: ek visitor ko saal `x` pasand hai aur wo uske `k`-th sabse paas wala gap poochta hai.

Gaps ko unki doori `|y - x|` ke kram me rakha jaata hai. Barabar doori wale do gaps me **chhota saal pehle** aata hai. Saal `x` khud doori 0 par hai.

**Har type 3 event ke liye is kram ka `k`-th gap wala saal batao, ya `-1` agar us waqt gaps `k` se kam hain.**

Function `closestGaps(m, years, events)` likho (Python aur C me: `closest_gaps`) jo jawab isi kram me lautaye.
