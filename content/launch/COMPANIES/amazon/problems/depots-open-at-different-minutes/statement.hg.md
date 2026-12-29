Gino ki har depot kitne street blocks tak sabse pehle pahunchta hai, jab depots alag minute par shuru hote hain. Town `R` rows aur `C` columns ka grid hai: `.` street block hai aur `#` talaab. `k` me se depot `i` row `r[i]`, column `c[i]` wale block me hai, aur minute `t[i]` par shuru hota hai.

Minute `t[i]` se uska area apne block se badhta hai: har minute ek kadam upar, neeche, left ya right, talaab me kabhi nahi. Yaani wo block tak minute `t[i] + d` par pahunchta hai, jahan `d` sabse kam kadam hain.

**Har block us depot ka hai jo wahan sabse pehle pahunchta hai.** Kai ek hi minute par pahunchein to sabse chhota number jeetta hai. Jis block tak koi nahi pahunchta wo kisi ka nahi.

**Har depot ke liye batao ki uske kitne blocks hain.** Kisi ke paas kuch na ho, aisa ho sakta hai: uske shuru hone se pehle koi aur uske block tak pahunch sakta hai.

Function `serveCounts(grid, r, c, t)` likho (Python aur C me: `serve_counts`) jo `k` counts lautaye.
