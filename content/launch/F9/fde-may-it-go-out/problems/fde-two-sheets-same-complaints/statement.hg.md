Do result sheets ko complaint dar complaint compare karo, aur dhoondho ki naye version ne kaunsi **sudhaari** aur kaunsi **bigaadi**.

Ek food delivery ka sorter har complaint ko kisi queue mein bhejta hai: `late`, `cold`, `missing` waghairah. Shabnam ki team ne wahi complaints purane aur naye version ko di. Purane ke 41 sahi hain, naye ke 43. Wo poochhti hai ki kya bas do behtar hui.

**`compare(truth, old, new)` likho.**

- `truth` ek dict hai, complaint ID se sahi queue tak.
- `old` aur `new` do sheets hain: `{"id": ..., "kind": ...}` ki lists, dono apne apne order mein.

Rules:

1. `kind` `null` (`None`) hai jab sorter ne koi queue nahi di. Ye **galat** jawab hai.
2. Sheet mein ek complaint do baar ho sakti hai. **Baad wali** line maani jaati hai.
3. Jo IDs `truth` mein nahi hain unhe chhod do.
4. Sirf wahi complaint compare ho sakti hai jo `truth` mein ho aur **dono** sheets mein ho.

**Ek dict return karo** jismein hain:

- `both_right` aur `both_wrong`: kitni;
- `mended`: wo IDs jahan old galat aur new sahi hai;
- `broken`: wo IDs jahan old sahi aur new galat hai;
- `left_out`: `truth` ki kitni complaints compare nahi ho paayi.

`mended` aur `broken` ko text ki tarah sort karo.
