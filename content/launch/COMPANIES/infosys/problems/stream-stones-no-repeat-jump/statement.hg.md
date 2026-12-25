Ek porter ko pattharon par kood kar naala paar karna hai. Wo paas wale kinare, position `0`, se shuru karta hai. Patthar position `1` se `n` par hain, aur door wala kinara position `n + 1` par hai.

Position `p` se wo `p + 1`, `p + 2` ya `p + 3` par kood sakta hai. Uska bojh jhoolta hai, isliye **lagataar do jumps ki lambai kabhi ek jaisi nahi** honi chahiye. Pehla jump teeno me se kisi bhi lambai ka ho sakta hai.

Patthar `i` par pair rakhne me santulan ke liye `t[i]` second lagte hain. Jis patthar ka `t[i] = -1` hai wo paani me dooba hai, us par kabhi pair nahi rakh sakta. Kinaron par time nahi lagta. Koi jump door wale kinare se aage nahi ja sakta.

**Door wale kinare tak pahunchne ka sabse kam kul santulan time batao, ya `-1` agar wahan pahunch hi nahi sakta.**

Function `cheapestCrossing(n, t)` likho (Python aur C me: `cheapest_crossing`) jo ye value lautaye.
