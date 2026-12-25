Ek lambi road secure ho rahi hai. Din `d` par (din `1` se `m`) kilometre `p_d` par ek nayi checkpost khulti hai. Saari positions alag hain, aur checkpost hamesha khuli rehti hai.

Ek **beat request** me road ka stretch `[l, r]` aur reach `g` hota hai. Stretch kisi din **covered** hai jab uska har point, poore kilometres ke beech wale points bhi, kisi aisi khuli checkpost se `g` distance ke andar ho **jo khud `[l, r]` ke andar ho**. Stretch ke bahar wali checkposts madad nahi karti.

**Har request ke liye wo pehla din batao jiske ant me stretch covered ho, ya `-1`.** Requests independent hain.

Function `coverDays(p, requests)` likho (Python aur C me: `cover_days`) jo din lautaye.
