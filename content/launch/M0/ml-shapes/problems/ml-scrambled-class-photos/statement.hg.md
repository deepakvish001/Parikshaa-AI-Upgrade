**Bug dhoondho.** School ke paas class photos ka ek batch (dher) `photos` naam ke array mein hai, jiske 4 axes hain:

`(b, h, w, c)` = (photos, rows, columns, colours)

Photo ke ek dot ko **pixel** kehte hain. Har pixel mein `c` numbers saath saath hote hain, har colour ka ek, jaise red, green aur blue.

Naye photo program ko colour ka axis doosri jagah par chahiye: `(b, c, h, w)`. Yaani har photo ke liye use `c` **planes** chahiye. Plane `h` rows aur `w` columns ki table hai jisme sirf ek colour hota hai.

Starter mein `colours_first(photos)` function hai jo kisi ne jaldi mein likha tha. Wo koi error nahi deta, aur return hua shape sahi hai. Ek colour wali photos mein sab theek dikhta hai. Par colour photos mein red plane ke andar green aur blue numbers bhi hain, aur chehre pehchaane nahi jaate.

**`colours_first(photos)` ko theek karo.** Photo `p` ki row `i`, column `j` wale pixel ka colour `k` return hue array mein photo `p`, plane `k`, row `i`, column `j` par hona chahiye. `photos` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
