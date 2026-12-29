Stock register ke har weight ko kilograms mein badlo, aur jahan unit nahi likhi wahan andaaza lagao (use hone wali units: kilograms, grams aur 40 kg wale maund).

Tumhe do tables milti hain. `factor[u]` batata hai ki `u` kism ki ek unit kitne kilograms hai. `usual[i]` item `i` ke ek bore ka aam weight hai, kilograms mein.

Register ki entry `j` mein ek number `weight[j]`, ek unit `unit[j]` aur ek item `item[j]` hai:

- `unit[j]` 0 ya zyada ho to weight `weight[j] * factor[unit[j]]` kilograms hai.
- `unit[j]` `-1` ho to unit likhi nahi gayi. Number ko **har** unit mein padho aur wo unit lo jiska weight item ke aam weight ke sabse paas ho, **ratio ke hisaab se**. Kilograms mein weight $k$ aur aam weight $s$ ke liye,

$$\text{far} = \max(\frac{k}{s}, \frac{s}{k})$$

yaani 25 kg aur 100 kg, 50 kg se barabar door hain: dono ka $\text{far} = 2$. Sabse chhote $\text{far}$ wali unit jeetti hai. Kai units tab **tie** hain jab unka $\text{far}$ sabse chhote ka zyada se zyada $1 + 10^{-9}$ guna ho; tab sabse chhota unit number lo.

**`weights_in_kg(weight, unit, item, factor, usual)` likho.** `weight`, `factor` aur `usual` 1-D float arrays hain, `unit` aur `item` 1-D `int64` arrays. **Do arrays return karo**, har entry ki ek jagah: kilograms mein weights, aur jo unit use hui. Inputs mat badalna.
