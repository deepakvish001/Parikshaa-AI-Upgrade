Office anishchitata mein action chunta hai aur pehle tests khareed sakta hai. Teen testing rules mein sabse chhota expected bill nikaalo.

**`plan_costs(prior, cost, price, table)` likho.** `prior` length `S`: `prior[s]` state `s` ka chance. `cost` `(A, S)`: `cost[a, s]` state `s` mein action `a` ke rupees. `price` length `m`: test `q` ki keemat `price[q]`. `table` `m` arrays ki list hai, `q`-vi `(S, O_q)`: `table[q][s, o]` state `s` mein test `q` ke `o` padhne ka chance. Sab floats.

Har test zyada se zyada ek baar; state pata ho to alag tests ki readings independent. Bill = diye prices + action ki cost.

- `now`: koi test nahi.
- `listed`: pehle tests ki list likho (khaali bhi), sab ke paise do, sab padho, phir act karo.
- `stepwise`: kisi bhi pal ruk kar act karo, ya ek aur test khareedo, ab tak ki readings dekh kar chuna.

**`now, listed, stepwise` return karo**, sabse chhote expected bills. Koi test na ho (`m = 0`) aisa bhi, aur kuch chances 0. Inputs ko mat badalna.
