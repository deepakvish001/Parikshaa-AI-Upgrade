Post office stamp ke daamon ki history rakhta hai. Din `d` ke liye likha daam us din se agle entry wale din tak chalta hai. Entries **kisi bhi order** mein likhi jaati hain.

**Class `PriceBook` likho** in methods ke saath. `set(day, price)` daam likhta hai; usi din ki doosri entry pehli ko **replace** karti hai. `drop(day)` theek us din ki entry hata kar `True` return karta hai, ya koi na ho to `False`. `price_on(day)` us din chalne wala daam deta hai, ya `-1` agar din har entry se pehle hai. `changes(first, last)` batata hai ki kitni entries ka din `first` se `last` tak hai, dono shaamil. `copy()` same entries wali nayi `PriceBook` deta hai; baad mein kisi ek book par kiya kaam **doosri ko nahi badalna** chahiye.

Class ke aas paas ka program likha hua hai. Wo teen books rakhta hai, 0 se 2 tak, sab shuru mein khali.
