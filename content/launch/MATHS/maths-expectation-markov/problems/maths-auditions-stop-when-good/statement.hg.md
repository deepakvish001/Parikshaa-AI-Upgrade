Ek casting director ko ek actor chahiye. Ek dabbe me cards hain, har aane wale actor ke liye ek. `w[i]` cards par likha hai ki actor ki quality `v[i]` hai. Har audition me poore dabbe se ek card random nikala jaata hai aur fir **wapas daal diya** jaata hai, isliye har audition me chances same hote hain.

Har audition ka kharcha `c` points hai. Audition ke baad wo ya to abhi perform karne wale actor ko le leti hai, jisse search khatam, ya ek aur audition karti hai. Jis actor ko bhej diya wo kabhi wapas nahi aata. Uska gain hai liye gaye actor ki quality minus `c` guna kul auditions. Kisi ko lena hi hai, to kam se kam ek audition hota hai. Agla card use pehle se pata nahi hota.

**`q` costs ki list ke har cost `c` ke liye wo sabse bada expected (average) gain batao jo use mil sakta hai**, kab rukna hai uske best niyam se. Har cost ek alag search hai. Gain negative bhi ho sakta hai.

Har jawab exact print karo, fraction `num / den` ke roop me, lowest terms me aur `den > 0`.

Function `bestGains(v, w, costs)` likho (Python aur C me: `best_gains`) jo har cost ke liye ek pair `(num, den)` lautaye.
