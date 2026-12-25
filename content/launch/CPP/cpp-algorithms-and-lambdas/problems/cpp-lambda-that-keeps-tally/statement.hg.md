School match mein har batter ko apna ek chhota **scorer** milta hai. Saare scorers ek hi team total mein jodte hain. Scorer jab banta hai, us waqt ka boundary bonus note karta hai aur hamesha wahi rakhta hai.

**`makeScorer(int& total, const int& bonus)` likho.** Ye ek lambda return karta hai jo `int runs` leta hai aur:

- `runs` ko `total` mein jodta hai (caller ka variable);
- agar `runs` `4` ya `6` hai to bonus bhi jodta hai, wo value jo `bonus` ki **scorer bante waqt** thi;
- batata hai ki **is scorer** ne ab tak kitni balls li hain, ye wali milakar.

Scorer ki copy apni ginti aur bonus saath le jaati hai, aur uske baad dono alag alag ginte hain. Function ke aas paas ka program likha hua hai. Usme teen scorers hain, slots `1` se `3` mein.
