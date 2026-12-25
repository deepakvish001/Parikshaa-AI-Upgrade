Ek dukaandar apne cash drawer ka har badlaav rupaye aur paise mein likhti hai. Plus entry matlab paise daale, minus entry matlab nikale. Uski purani khaata book mein paise ki jagah nahi hai, isliye wo **har entry ka sirf rupaye wala hissa rakhti hai aur paise chhod deti hai**: `7.75` banta hai `7`, aur `-7.75` banta hai `-7`.

**`drop_paise(x)` likho.** `x` dtype `float64` ka 1-D NumPy array hai. Ek tuple `(whole, total)` return karo:

- `whole` dtype `int64` ka naya array hai jismein har entry ka rupaye wala hissa hai, usi order mein;
- `total` `whole` ke numbers ka sum hai, integer mein.

`x` ko mat badlo. Function ke aas paas ka program cases padhta hai, use call karta hai aur dono results print karta hai.
