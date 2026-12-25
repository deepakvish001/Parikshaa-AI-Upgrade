Ek bus stand par do gates hain. Buses kisi bhi order mein likhi jaati hain, har ek ke saath uske nikalne ka minute. Gate ka clerk hamesha **sabse chhote minute wali bus pehle bulata hai**.

**Class `EarliestBoard` likho**, ek gate ke liye ek board, in chaar functions ke saath:
- `void add(int t)` minute `t` par nikalne wali bus likhta hai. Do buses ka minute same ho sakta hai.
- `int call()` sabse chhote minute wali ek bus hataata hai aur wo minute return karta hai, ya `-1` agar koi bus wait nahi kar rahi.
- `int earliest()` bina kuch hataaye sabse chhota minute return karta hai, ya `-1` agar koi bus wait nahi kar rahi.
- `int waiting()` return karta hai ki kitni buses wait kar rahi hain.

Class ke aas paas ka program likha hua hai: wo do boards banata hai aur unhe alag alag rakhta hai.
