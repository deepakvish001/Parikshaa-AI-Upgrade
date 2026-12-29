Nikaalo ki har pixel zyada se zyada kitna badle ki linear image classifier doosri class pasand karne lage.

**`flip_radius(W, b, x, y)` likho.** `W` `(k, d)` int64, `b` length `k`, `x` length `d`: pixels $x_i$ 0 se 255. Class $j$ ka score

$$s_j(x) = \sum_i W_{ji} x_i + b_j$$

aur `y` abhi di gayi class hai (sabse bada score; koi aur barabar ho sakta hai). Nayi photo $x'$ mein har pixel **0 se 255** ke andar rehta hai, aur badlaav ka size

$$r = \max_i |x'_i - x_i|$$

Class $j \ne y$, $x'$ se **pahunchi** jaati hai jab $s_j(x') \ge s_y(x')$; barabar hona kaafi hai.

**Teen cheezein return karo:**

- `radii`, length `k` ka float array: har $j \ne y$ ke liye sabse chhota `r` jo use pahunchaye, ya `-1` agar koi allowed photo na ho; jagah `y` par `0`;
- `best`: **kisi bhi** doosri class tak pahunchne wala sabse chhota `r`, ya `-1`;
- `whole`: wahi jab har pixel **whole number** levels se badle, ya `-1`.

Pehle do mein pixels fractions se badal sakte hain. Inputs ko mat badalna.
