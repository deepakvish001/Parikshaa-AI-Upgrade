**`drop_paise(x)` likho.** `x` dtype `float64` ka 1-D NumPy array hai. Ek tuple `(whole, total)` return karo:

- `whole` dtype `int64` ka naya array hai jisme har entry ka rupaye wala hissa hai, usi order me: paise chhod diye jaate hain, to `7.75` banta hai `7`, aur `-7.75` banta hai `-7`;
- `total` `whole` ke numbers ka sum hai, integer me.

`x` ko mat badlo. Function ke aas paas ka program cases padhta hai, use call karta hai aur dono results print karta hai.
