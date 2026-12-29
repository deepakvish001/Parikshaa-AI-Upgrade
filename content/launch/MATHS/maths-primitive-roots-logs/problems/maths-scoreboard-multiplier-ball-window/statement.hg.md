Scoreboard pehli ball se pehle (ball number `0`) `1` dikhata hai. Har ball ke baad number `x`, `(a · x) mod m` ban jaata hai, yani `a · x` ko `m` se divide karne ka remainder. `a` aur `m` me **koi common factor nahi**.

**Ball `L` se `R` tak (dono shamil) wo balls gino jin par board `b` dikhata hai, aur pehli aisi ball batao.** Koi na ho to ginti `0` aur pehli ball `-1`.

Function `ballWindow(a, b, m, L, R)` likho (Python aur C me: `ball_window`) jo ginti aur pehli ball lautaye.
