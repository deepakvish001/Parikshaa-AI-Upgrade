Hamari colony ke pandal me `m` lamps ek gol ghere me hain, number `0` se `m - 1`. Har raat theek ek lamp jalta hai. Raat `0` ko lamp `1` jalta hai. Uske baad agar aaj lamp `x` jala, to agli raat lamp `(x · a) mod m` jalta hai. Yaani raat `n` ko `a^n mod m` wala lamp jalta hai. (`mod` matlab bhag dene ke baad remainder, aur `a^0 = 1`.)

**Har case me wo raatein `n` gino jahan `L ≤ n ≤ R` hai aur lamp `b` jalta hai.**

Function `countNights(a, b, m, L, R)` likho (Python aur C me: `count_nights`) jo ginti lautaye.
