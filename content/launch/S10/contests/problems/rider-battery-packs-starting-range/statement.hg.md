Har order ke liye wo sabse chhoti starting range nikaalo jisse rider target tak pahunch sake.

- `n` zones `m` two-way roads se jude hain. Road `j` `u` aur `v` ko jodti hai aur `len` kilometre lambi hai.
- Road par kitni bhi baar ja sakte ho agar bike ki **range** kam se kam `len` hai.
- Zone `i` me ek battery pack hai. Rider pehli baar zone `i` me ho (starting zone bhi), to range hamesha ke liye `b[i]` badh jaati hai.
- Rider kisi bhi road par, kisi bhi kram me ghoom sakta hai.

`q` orders me har ek me rider nayi bike ke saath zone `s` se shuru karke zone `t` pahunchna chahta hai. **Kaam karne wali sabse chhoti starting range (whole number, kam se kam 0) batao**, ya `-1` agar koi range kaafi nahi. Orders ek doosre par asar nahi karte.

Function `minRanges(n, b, roads, queries)` likho (Python aur C me: `min_ranges`) jo har order ka ek number lautaye.
