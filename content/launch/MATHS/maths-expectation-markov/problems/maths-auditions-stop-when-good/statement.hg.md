**`q` costs ki list ke har cost `c` ke liye sabse bada expected (average) gain batao** jo kab rukna hai ke best rule se mil sakta hai.

- Har audition me dabbe se ek card random nikalta hai aur **wapas daal diya** jaata hai. `w[i]` cards par actor ki quality `v[i]` likhi hai.
- Har audition ka kharcha `c` points hai. Uske baad ya to isi actor ko le lo, jisse search khatam, ya ek aur audition karo. Bheja hua actor wapas nahi aata.
- Gain hai liye gaye actor ki quality minus `c` guna kul auditions.
- Kisi ko lena hi hai, to kam se kam ek audition hota hai. Agla card pehle se pata nahi hota.
- Har cost ek alag search hai. Gain negative bhi ho sakta hai.

Har jawab exact print karo, fraction `num / den` ke roop me, lowest terms me aur `den > 0`.

Function `bestGains(v, w, costs)` likho (Python aur C me: `best_gains`) jo har cost ke liye ek pair `(num, den)` lautaye.
