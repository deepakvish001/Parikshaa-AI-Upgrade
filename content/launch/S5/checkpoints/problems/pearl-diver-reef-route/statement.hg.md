Ek gotakhor ek chhoti reef par ghoomti hai, jo `r` rows aur `c` columns ki grid hai. `#` wala cell nukila coral hai jisme wo nahi ja sakti. Baaki har cell me ek digit hai: wahan pade pearls ki ginti.

Gotakhor **upar baayein** wale cell se shuru karti hai aur use **neeche daayein** wale cell par khatam karna hai, jahan boat khadi hai. Ek move me wo side se judey cell (upar, neeche, left ya right) me tairti hai. Wo **zyada se zyada `t` moves** le sakti hai. Wo ek cell me do baar nahi jaati, aur boat wale cell par pahunchte hi dive khatam ho jaati hai.

Raaste ke har cell ke pearls wo utha leti hai, pehle aur aakhri cell ke bhi.

**Wo boat tak zyada se zyada kitne pearls la sakti hai, ye batao.** Agar `t` moves me boat tak nahi pahunch sakti, to jawab `-1` hai.

Function `mostPearls(reef, t)` likho (Python aur C me: `most_pearls`), jisme `reef` rows ki list hai, jo ye number lautaye.
