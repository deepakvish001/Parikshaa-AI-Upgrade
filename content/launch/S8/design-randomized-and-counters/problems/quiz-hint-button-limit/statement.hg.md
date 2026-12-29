Har player ko kisi bhi `window` seconds me zyada se zyada `k` hints do.

Har player ki limit alag hai.

- `tap(player, t)`: player second `t` par hint button dabata hai. Wo hints dekho jo is player ko **diye gaye** the aise second `s` par jahan `t - window < s ≤ t`. Agar wo `k` se kam hain, to hint do aur `1` lautao. Warna `0` lautao.

Jis tap ko `0` mila usme koi hint nahi diya gaya, to wo baad me nahi gina jaata. Calls ke times `t` kabhi ghatte nahi, aur ek hi second par kai taps ho sakte hain.

**Class `HintLimit` likho**, constructor `HintLimit(k, window)` aur method `tap` ke saath, itni tez ki bahut saare calls chal jaayein. C me naam `limit_new` aur `limit_tap` hain.
