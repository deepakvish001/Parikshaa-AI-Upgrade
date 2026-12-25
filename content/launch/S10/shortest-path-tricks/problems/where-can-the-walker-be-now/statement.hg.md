Ek sandesh le jaane wala village `1` se village `n` tak pahadi tracks se chitthi le jaata hai. Ek track do villages ko jodta hai, dono taraf chala ja sakta hai aur kuch metre ka hota hai. Do villages ek se zyada tracks se jude ho sakte hain.

Wo hamesha village 1 se village n tak **koi ek shortest route** pakadta hai, par kisi ko nahi pata kaunsa. Control room ko sirf ye pata hai ki wo kitne metre `x` chal chuka hai.

**`q` values `x` me se har ek ke liye gino ki theek `x` metre chalne ke baad wo kitni alag jagahon par ho sakta hai.** Jagah ka matlab hai ek village, ya kisi track ke strictly andar ka ek point. Village ek hi baar ginta hai, chahe us se kitne bhi routes guzrein. Do alag tracks ke points alag jagah hain. Agar kisi bhi shortest route par wo `x` metre chal hi nahi sakta, to count `0` hai.

Function `placesAfter(n, tracks, asked)` likho (Python aur C me: `places_after`) jo har value ka count usi order me lautaye.
