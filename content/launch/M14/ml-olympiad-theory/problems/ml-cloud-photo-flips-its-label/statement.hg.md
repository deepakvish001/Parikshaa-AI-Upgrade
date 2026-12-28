Ek weather office linear classifier se photo ke baadal ka naam batata hai. Photo mein `d` pixels $x_i$ hain, har ek 0 se 255 tak ka grey level. Class $j$ ka score hai

$$s_j(x) = \sum_i W_{ji} x_i + b_j$$

aur photo ko abhi class `y` mili hai, jiska score sabse bada hai (koi aur class uske barabar ho sakti hai).

Koi photo ko badal kar $x'$ bana sakta hai. Har naya pixel phir se **0 se 255 tak** hona chahiye, aur badlaav ka size ek akele pixel ka sabse bada badlaav hai:

$$r = \max_i |x'_i - x_i|$$

Class $j \ne y$ tak $x'$ **pahunchta** hai jab $s_j(x') \ge s_y(x')$; barabar hona kaafi hai.

**`flip_radius(W, b, x, y)` likho.** `W` `(k, d)` int64 array hai, `b` ki length `k` aur `x` ki length `d` hai. Teen cheezein return karo:

- `radii`: length `k` ka float array; har class $j \ne y$ ke liye sabse chhota `r` jo us tak pahunche, ya `-1` jab koi allowed photo us tak na pahunche. Jagah `y` par `0` rakho.
- `best`: sabse chhota `r` jo **kisi bhi** doosri class tak pahunche, ya `-1`.
- `whole`: wahi sabse chhoti value jab har pixel **poore number** ke grey levels se hi badle, ya `-1`.

Pehle do mein pixels fraction se bhi badal sakte hain. Inputs ko mat badalna.
