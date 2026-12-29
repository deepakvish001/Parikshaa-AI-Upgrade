Har picture ko ink table ke column space par project karo, aur projection matrix ka trace do.

`A` (`inks`) me har ink ek **column** hai: wo `m` dots me se har ek ko kitna badalti hai. Kisi bhi matra $c$ (negative bhi) se printer $A c$ banata hai. Picture $p$ ke liye wo us $s = A c$ ko chhapta hai jo uske **sabse paas** ho, yaani $\|p - s\|$ sabse chhota.

Sirf inks se bani ek `(m, m)` table $P$ hai jiske liye

$$s = P p$$

**`closest_pictures(inks, wanted)` likho.** `inks` shape `(m, k)` ka float array hai aur `wanted` shape `(count, m)` ka, har **row** ek picture.

**Do cheezein return karo:** sabse paas wali pictures, shape `(count, m)`, usi order me, aur $P$ ki diagonal ka jod, ek number.

Koi ink baaki se mix nahi ho sakti, par inks right angle par nahi hain. `m` 12000 ho sakta hai: tab akela $P$ 1 GB se zyada lega.

Aas paas ka program cases padhta hai aur results print karta hai.
