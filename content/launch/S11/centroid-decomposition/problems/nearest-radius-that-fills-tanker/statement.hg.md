`n` kheton ke kuen `n - 1` pipes se jude hain, isliye kisi bhi do kuon ke beech theek ek raasta hai. Do kuon ki **distance** us raaste ki pipes ki ginti hai. Kuan `i` `a[i]` litre paani de sakta hai.

Ek paani ka tanker kuen `s` par aata hai aur use `need` litre chahiye. Reach `r` ke saath wo `s` se **zyada se zyada `r`** door ke **har kuen** ka saara paani kheench sakta hai, `s` ka bhi.

**`q` visits me se har ek ke liye sabse chhoti reach `r` batao jisse kam se kam `need` litre milein.** Saare kuen milkar bhi kam dein to jawab `-1` hai. Visit se paani khatam nahi hota: har visit ka jawab unhi bhare hue kuon par hai.

Function `smallest_reach(n, a, u, v, s, need)` (C++, Java aur JavaScript me: `smallestReach`) likho. `a[i]` kuen `i` ka paani hai (index 0 use nahi hota), pipe `j` `u[j]` aur `v[j]` ko jodti hai, aur visit `k` kuen `s[k]` par hai jise `need[k]` litre chahiye. Har visit ka ek jawab lautao. C me unhe `out` me likho.
