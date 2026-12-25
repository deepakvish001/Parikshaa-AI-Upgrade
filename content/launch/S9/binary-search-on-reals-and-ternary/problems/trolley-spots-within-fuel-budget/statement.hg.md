Godown ka ek lamba aisle ek number line hai. Ek charging point kisi position `x` par lagega, jo koi bhi real number ho sakti hai. Bay `i` position `pos[i]` par hai aur uske paas `reach[i]` length ki free cable hai. Agar charging point bay se isse door hai, to har extra metre ke `rate[i]` rupees lagte hain. Yaani bay `i` ka kharcha `rate[i] · max(0, |x − pos[i]| − reach[i])` hai.

Kisi position ka kharcha saari bays ka sum hai. Manager zyada se zyada `budget` rupees kharch kar sakta hai.

**Un saari positions ki total length batao jinka kharcha `budget` ya usse kam hai.** Agar koi position itni sasti nahi, to jawab `-1` hai. Agar sirf ek hi point sasta hai, to length `0` hai.

Function `goodStretch(pos, reach, rate, budget)` likho (Python aur C me: `good_stretch`) jo ye length lautaye.
