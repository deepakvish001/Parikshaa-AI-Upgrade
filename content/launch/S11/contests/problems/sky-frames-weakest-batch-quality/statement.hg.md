Ek survey camera ne sky ke ek hisse ke `n` frames ek ke baad ek liye. Frame `i` me `a_i` units light aayi.

Astronomer frames ko **theek `k` batches** me kaatta hai. Har batch aas paas ke frames ka ek block hai, har frame kisi ek batch me hota hai, aur koi batch khaali nahi hota. Cosmic ray aksar ek frame kharab kar deti hai, isliye har batch se **ek sabse bright frame phenk diya jaata hai**. Agar kai frames ki value sabse badi ho, to bhi sirf ek phenka jaata hai. Batch ki **quality** bache hue frames ki kul light hai.

**Cuts aise chuno ki `k` batches me sabse chhoti quality jitni ho sake utni badi ho, aur wo quality batao.**

Function `bestWorstQuality(k, a)` likho (Python aur C me: `best_worst_quality`) jo use lautaye.
