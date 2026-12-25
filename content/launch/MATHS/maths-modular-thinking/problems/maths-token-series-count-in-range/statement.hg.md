Hospital ki screen token numbers ek ek karke dikhati hai. Pehla `a` hai, doosra `b`, aur har agla pichhle do ka jod, modulo `m` (yaani `m` se bhaag dene par bacha remainder):

`x1 = a`, `x2 = b`, `x(i) = (x(i-1) + x(i-2)) mod m`.

**Har query `L R t` ke liye gino ki kitni positions `i` par, jahan `L ≤ i ≤ R`, token `t` hai.**

Function `countShows(m, a, b, queries)` likho (Python aur C me: `count_shows`) jo ginti queries ke kram me lautaye.
