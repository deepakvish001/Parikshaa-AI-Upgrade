Nafisa Patna mein ek kirana chain ka godown sambhalti hai. Stock register teen log likhte hain: ek kilogram mein, ek gram mein, ek 40 kg wale maund mein. Kuch lines mein sirf number hai, unit nahi.

Tumhe do tables milti hain. `factor[u]` batata hai ki `u` tarah ka ek unit kitne kilogram ka hai. `usual[i]` item `i` ke ek bore ka aam weight hai, kilogram mein.

Register ki entry `j` mein ek number `weight[j]`, ek unit `unit[j]` aur ek item `item[j]` hai:

- Agar `unit[j]` 0 ya zyada hai, to weight `weight[j] * factor[unit[j]]` kilogram hai.
- Agar `unit[j]` `-1` hai, to unit likha nahi gaya. Number ko **har** unit mein padho aur wo unit lo jiska weight item ke aam weight ke sabse paas ho, **ratio ke hisaab se**. Kilogram mein weight $k$ aur aam weight $s$ ke liye,

$$\text{far} = \max(\frac{k}{s}, \frac{s}{k})$$

isliye 25 kg aur 100 kg, 50 kg se barabar door hain: dono ka $\text{far} = 2$ hai. Sabse chhote $\text{far}$ wala unit jeetta hai. Kai units **tie** mein hain jab unka $\text{far}$ sabse chhote ke $1 + 10^{-9}$ guna tak ho; tab sabse chhota unit number lo.

**`weights_in_kg(weight, unit, item, factor, usual)` likho.** `weight`, `factor` aur `usual` 1-D float arrays hain, `unit` aur `item` 1-D `int64` arrays. Do arrays return karo, har entry ke liye ek jagah: kilogram mein weights, aur jo unit laga. Inputs ko mat badalna.
