Mohalle ki gyarah dawa dukaanein ek hi system mein aa rahi hain. Har dukaan apne patients ki list apni sheet mein rakhti thi, aur *home delivery* wala column har dukaan ne apne tareeke se bhara. Ek bhi cell ka galat andaaza laga, to koi ghar par dawa ka intezaar karta reh jaayega.

**`wants_delivery(cell)` likho.** Ise ek cell milta hai aur ye return karta hai:

- `True`, jab cell mein `yes`, `y`, `true`, `1`, `haan` ya `ha` ho;
- `False`, jab cell mein `no`, `n`, `false`, `0`, `nahi` ya `nahin` ho;
- `None`, baaki sab ke liye, khaali cell ke liye bhi. Inke baare mein dukaan se poocha jaayega.

Bade ya chhote letters se fark nahi padta, aur dono siron ke spaces se bhi nahi. Cell hamesha text nahi hota: kuch sheets mein numbers `1` aur `0` hain, kuch mein asli `true` aur `false`, aur khaali cell `null` ho sakta hai (Python mein `None`).
