**Un saari positions ki total length batao jinka kharcha `budget` ya usse kam hai.** Agar koi position itni sasti nahi, to jawab `-1` hai. Agar sirf ek hi point sasta hai, to length `0` hai.

- Charging point number line par kisi position `x` par lagta hai, jo koi bhi real number ho sakti hai.
- Bay `i` position `pos[i]` par hai aur uske paas `reach[i]` length ki free cable hai. Usse aage har metre ke `rate[i]` rupees lagte hain. Yaani bay `i` ka kharcha `rate[i] · max(0, |x − pos[i]| − reach[i])` hai.
- Kisi position ka kharcha saari bays ka sum hai.

Function `goodStretch(pos, reach, rate, budget)` likho (Python aur C me: `good_stretch`) jo ye length lautaye.
