Ek dukaan mein do counter hain, `A` aur `B`, aur har ek seedhe columns wala apna bill chhapta hai.

**Class `Bill` likho.** `add(item, qty, paise)` `qty` piece, har ek `paise` paise ka, record karta hai aur row lautata hai. `total()` is bill ki total line lautata hai.

Row ke chaar hisse hain, har ek ke baad `|`:

- is bill ka row number, 1 se, `3` chauda, aage zeros ke saath;
- item, `8` chauda, baayein, `8` letters ke baad kata hua;
- `qty`, `4` chauda, daayein;
- amount rupees mein `2` decimals ke saath, `9` chauda, daayein.

Total line mein `TOTAL`, phir rupees mein sum `2` decimals ke saath `21` chauda daayein, phir `|`. Jo number width se lamba ho wo poora chhapta hai.

Baaki program likha hua hai. Wo har row chhapta hai, phir `A` aur `B` ke totals, aur har space ko `.` dikhata hai. Har computer par decimal mark point hona chahiye, isliye `Locale.ROOT` do.
