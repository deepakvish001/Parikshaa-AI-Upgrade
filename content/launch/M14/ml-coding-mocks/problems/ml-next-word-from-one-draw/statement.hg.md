Naya interview, aur ye ek phone keyboard ke baare mein hai jo khud likhta hai. Model ne apni chhoti dictionary ke har word ko ek score diya hai. Ab humein ek word chunna hai, aur jaanch aasaan rahe isliye lucky number `u` main khud dunga, tumhe random generator nahi chahiye.

Niyam, isi kram mein:

1. Sirf sabse bade score wale `k` words rakho. Agar katne ki jagah par scores barabar hon, to chhote word numbers rakho.
2. Rakhe hue scores $z_i$ ko temperature $T$ se chances mein badlo:

$$p_i = \frac{\exp(z_i / T)}{\sum_j \exp(z_j / T)}$$

Jod sirf rakhe hue words par chalta hai.
3. Rakhe hue words par **badhte word number** ke kram mein chalo aur unke chances jodte jao. Jis pehle word par running sum `u` se **zyada** ho jaaye, wahi jawab hai.

Agar `T` `0` hai, to ye sab chhodo: jawab sabse bade score wala word hai (kai hon to sabse chhota number), chance 1 ke saath.

**`next_word(scores, temperature, k, u)` likho.** `scores` 1-D float array hai. Word number aur uska chance $p_i$ return karo. Scores 2000 tak bade ho sakte hain, isliye $\exp$ ke saath savdhaan raho. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
