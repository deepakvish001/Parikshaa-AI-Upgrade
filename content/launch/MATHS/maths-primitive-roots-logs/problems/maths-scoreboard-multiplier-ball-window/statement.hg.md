Cricket ground ke practice scoreboard ka display ajeeb hai. Pehli ball se pehle (ball number `0`) wo `1` dikhata hai. Har ball ke baad number `x`, `(a · x) mod m` ban jaata hai, yani `a · x` ko `m` se divide karne ka remainder. Yahan `a` aur `m` me **koi common factor nahi**.

Coach ball number `L` se `R` tak dekhta hai, dono shamil. **Is window ki wo balls gino jin par board `b` dikhata hai, aur pehli aisi ball batao.**

Koi na ho to ginti `0` hai aur pehli ball `-1`.

Function `ballWindow(a, b, m, L, R)` likho (Python aur C me: `ball_window`) jo ginti aur pehli ball lautaye.
