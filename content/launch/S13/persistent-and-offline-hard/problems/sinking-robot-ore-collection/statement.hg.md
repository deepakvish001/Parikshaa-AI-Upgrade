**Sabse badi kamai batao: liye gaye samples ki keemat minus chalne ka kharcha.** Corridor me `n` samples hain. Sample `i` sirf second `t[i]` par, metre `x[i]` aur depth `d[i]` par milta hai, keemat `v[i]` rupaye. Robot ko theek us second theek wahin hona chahiye.

Robot:

- dono taraf chalta hai, zyada se zyada **1 metre per second**, ya ruka rehta hai; har metre ke `c` rupaye;
- kabhi bhi badi depth tak utar sakta hai, bina time aur paise, aur **kabhi** upar nahi aata.

Wo kisi bhi metre, depth aur second par muft shuru hota hai. Har sample lena zaroori nahi. Same `t`, `x`, `d` wale samples saath liye ja sakte hain.

`bestEarning(c, samples)` likho (Python aur C me: `best_earning`) jo ye number lautaye.
