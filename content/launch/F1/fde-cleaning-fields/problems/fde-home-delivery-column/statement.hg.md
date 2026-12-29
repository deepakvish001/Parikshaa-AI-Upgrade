Yes/no wale column ke ek cell ko `True`, `False` ya `None` mein badlo.

Gyarah dawa dukaanein ek system mein aa rahi hain, aur har ek ne *home delivery* wala column apne tareeke se bhara. Galat andaaza laga to koi ghar par dawa ka intezaar karta reh jaayega.

**`wants_delivery(cell)` likho.** Bade letters aur dono siron ke spaces se fark nahi padta. Cell hamesha text nahi hota: wo number `1` ya `0`, asli `true` ya `false`, ya khaali `null` ho sakta hai (Python mein `None`).

**Return karo:**

- `True`, jab cell mein `yes`, `y`, `true`, `1`, `haan` ya `ha` ho;
- `False`, jab cell mein `no`, `n`, `false`, `0`, `nahi` ya `nahin` ho;
- `None`, baaki sab ke liye, khaali cell ke liye bhi.
