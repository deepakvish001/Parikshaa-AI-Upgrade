Kuch test questions models ke training data mein leak hue, har model ke liye alag. Check karo ranking ki kaunsi jagahein ab bhi tikti hain.

**Teen functions likho**, aakhri pehle do use karta hai:

- `clean_scores(right, leaked)`: `m` ke chaar arrays: reported, clean, low, high.
- `leads(right, leaked)`: do `(m, m)` arrays: model `i` ki `j` par lead ka low aur high sira (diagonal use nahi).
- `recheck_table(right, leaked)`: published order (indices 0 se, sabse upar pehle), aur usi order mein teen arrays: holding, reversed, open leads.

`right`, `leaked` 0 aur 1 ke `(m, n)`. Model ke liye leak na hua question **clean**; har model ka kam se kam ek.

**Ek model:** **reported** = saare $n$ ka right share; **clean** $p$ = uske $k$ clean ka right share; interval $z = 1.96$ se:

$$\frac{p + \frac{z^2}{2k}}{1 + \frac{z^2}{k}} \pm \frac{z}{1 + \frac{z^2}{k}} \cdot \sqrt{\frac{p \cdot (1 - p)}{k} + \frac{z^2}{4k^2}}$$

**Do models:** sirf $k$ questions jo **dono ke liye clean**; $b$ = sirf A sahi, $c$ = sirf B sahi. Chaaron outcomes mein aadha question jodo; $N = k + 2$ ke saath:

$$d = (b - c) / N, \qquad d \pm z \cdot \frac{\sqrt{b + c + 1 - \frac{(b - c)^2}{N}}}{N}$$

$k = 0$ par bhi chalta hai; -1 ya 1 se bahar ke sire waise hi. Poora interval 0 se upar: **holds**; poora neeche: **reversed**; warna **open**. Test mein koi sira 0 se `0.000001` ke andar nahi.

**Order:** reported score se, bada pehle, tie: chhota index upar. Har model ke liye usse **neeche** wale models par holding, reversed, open leads gino. Inputs ko mat badalna.
