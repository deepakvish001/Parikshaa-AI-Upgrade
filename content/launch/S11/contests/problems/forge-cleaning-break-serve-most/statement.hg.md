Ek dukaan minute `0` se minute `T` tak khuli rehti hai. Use ek baar theek `d` minute ke liye band karna hai, kisi poore minute `t` se minute `t + d` tak, jahan `0 ≤ t` aur `t + d ≤ T`.

`n` customers hain. Customer `i` minute `l[i]` se minute `r[i]` tak gali me reh sakta hai, aur use `p[i]` minute ka kaam chahiye. Wo **serve** hota hai agar uske gali wale samay ke andar `p[i]` minute **lagataar** aise hon jab dukaan khuli ho. Ek saath kitne bhi customers ka kaam ho sakta hai.

**`t` aise chuno ki sabse zyada customers serve hon.** Wo ginti aur `t` print karo. Agar `t` ki kai values barabar customers serve karti hain, to sabse chhoti lo.

Function `bestBreak(n, T, d, l, r, p)` likho (Python aur C me: `best_break`) jo serve hue customers ki ginti aur `t` lautaye.
