Ek museum `n` coins ko ek lambi row me rakhta hai, places `1` se `n` par. Unke weights pata nahi. Time bachane ke liye ek weighing machine row ke do poore tukdon ko ek saath compare karti hai. Tum uske printout ki `q` lines padhte ho:

- `1 a b len d` ek report hai: `0` se `len - 1` tak **har** `i` ke liye, place `b + i` wala coin, place `a + i` wale coin se theek `d` mg bhaari hai. Dono tukde overlap kar sakte hain.
- `2 a b` ek sawaal hai: place `b` wala coin, place `a` wale coin se kitne mg bhaari hai?

Machine kharab ho sakti hai. Koi report **false** hai agar koi bhi weights use pehle ki saari reports ke saath nahi maan sakte. False report ke baad printout ki kisi cheez par bharosa nahi.

**Pehli false report se pehle aane wale har sawaal ka jawab do, sirf usse upar ki lines se. Phir pehli false report ka line number print karo, ya `0` agar koi nahi hai.** Lines 1 se numbered hain. Jawab ek number hai, ya `?` agar reports use fix nahi karti. Weights koi bhi real numbers ho sakte hain.

Function `blockReports(n, lines)` likho (Python aur C me: `block_reports`) jo output lines text ke roop me lautaye.
