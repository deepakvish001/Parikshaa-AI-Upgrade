`n` coins places `1` se `n` par hain, weights pata nahi. Tum `q` lines padhte ho:

- `1 a b len d` report hai: `0` se `len - 1` tak **har** `i` ke liye, place `b + i` wala coin, place `a + i` wale coin se theek `d` mg bhaari hai. Dono tukde overlap kar sakte hain.
- `2 a b` poochhta hai ki place `b` wala coin, place `a` wale se kitne mg bhaari hai.

Report **false** hai agar koi bhi weights use pehle ki saari reports ke saath nahi maan sakte.

**Pehli false report se pehle wale har sawaal ka jawab do, sirf usse upar ki lines se. Phir pehli false report ka line number print karo, ya `0` agar koi nahi.** Lines 1 se numbered hain. Jawab ek number hai, ya `?` agar reports use fix nahi karti. Weights koi bhi real numbers ho sakte hain.

Function `blockReports(n, lines)` likho (Python aur C me: `block_reports`) jo output lines text ke roop me lautaye.
