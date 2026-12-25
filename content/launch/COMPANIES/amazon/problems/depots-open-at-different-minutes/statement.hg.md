Ek town `R` rows aur `C` columns ka grid hai. Cell me `.` street block hai aur `#` talaab. Ek delivery company ke `k` depot hain. Depot `i` row `r[i]`, column `c[i]` wale street block me hai, aur minute `t[i]` par kaam shuru karta hai.

Minute `t[i]` se depot `i` ka area uske apne block se badhta hai: har minute ek kadam upar, neeche, left ya right, talaab me kabhi nahi. Yaani wo kisi block tak minute `t[i] + d` par pahunchta hai, jahan `d` depot se us block tak ke sabse kam kadam hain.

**Har block us depot ka hota hai jo wahan sabse pehle pahunchta hai.** Agar kai depot ek hi minute par pahunchein, to sabse chhote number wala depot jeetta hai. Jis block tak koi depot nahi pahunch sakta, wo kisi ka nahi.

**Har depot ke liye batao ki uske kitne blocks hain.** Kisi depot ke paas kuch na ho, aisa ho sakta hai: uske shuru hone se pehle koi aur uske block tak pahunch sakta hai.

Function `serveCounts(grid, r, c, t)` likho (Python aur C me: `serve_counts`) jo `k` counts lautaye.
