Numbers ko `b` bits mein store kar sakte hain agar ruler ka sirf sabse paas wala nishaan rakha jaaye. Do ruler aam hain.

**Beech wala (centred) ruler** mein 0 beech mein hota hai aur dono taraf barabar nishaan hote hain. $top = 2^{b-1} - 1$ ke saath:

$$scale = \frac{\max |x|}{top}$$

$$back = scale \cdot \text{round}(x / scale)$$

**Khiska hua (shifted) ruler** $lo$ se $hi$ tak chalta hai, jahan $lo$ 0 aur sabse chhoti value mein se chhota hai, aur $hi$ 0 aur sabse badi value mein se bada hai. Isme poore $2^b$ nishaan hain, aur 0 whole number wale nishaan $zero$ par baithta hai:

$$scale = \frac{hi - lo}{2^b - 1}$$

$$zero = \text{round}(-lo / scale)$$

$$code = \text{round}(x / scale) + zero$$

Code ko 0 se $2^b - 1$ tak clip kiya jaata hai, aur $back = (code - zero) \cdot scale$.

Ruler ka error saari values par $(x - back)^2$ ka **mean** hai.

**`two_rulers(x, b)` likho.** `x` 1-D float array hai. Centred ruler ka error, shifted ruler ka error aur ek word return karo: `centred` agar uska error doosre error plus `1e-12` se zyada nahi hai, warna `shifted`. Yaani tie par `centred` jeetta hai, jisse hisaab karna aasaan hai. Agar saari values 0 hain, to dono errors 0 hain.

`round` theek aadhe ko even number par bhejta hai, jaise `np.round` karta hai. Tests mein $-lo / scale$ kabhi theek aadha nahi hota. `x` ko mat badalna.
