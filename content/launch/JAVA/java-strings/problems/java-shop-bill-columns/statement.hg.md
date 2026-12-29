**Class `Bill` likho** jo dukaan ka bill format kare. `add(item, qty, paise)` `qty` piece, har ek `paise` paise ka, record karke row lautata hai. `total()` is bill ki total line lautata hai.

Row ke chaar hisse, har ek ke baad `|`:

- is bill ka row number, 1 se, `3` chauda, aage zeros;
- item, `8` chauda, baayein, `8` letters ke baad kata;
- `qty`, `4` chauda, daayein;
- amount rupees mein, `2` decimals, `9` chauda, daayein.

Total line: `TOTAL`, phir rupees mein sum `2` decimals ke saath `21` chauda daayein, phir `|`. Width se lamba number poora chhapta hai.

Diya hua program counters `A` aur `B` ki har row, phir dono totals chhapta hai, space ko `.` dikhakar. Decimal mark hamesha point rahe, isliye `Locale.ROOT` do.
