Reptile house ke ek recorder ne poori raat ko chhote English letters ki ek string `s` me likha, har second ka ek letter.

**Pattern** ek non-empty string hai jo `s` me contiguous hisse ke roop me **kam se kam do baar** aati hai (dono jagahein overlap ho sakti hain). Pattern **rhythm `k` rakhta hai** agar uski **kisi bhi do** appearances ke starting positions ke beech ki doori `k` se divide hoti hai.

**Har diye gaye `k` ke liye wo alag-alag patterns gino jo rhythm `k` rakhte hain.** Do patterns alag hain agar unki strings alag hain; pattern kitni baar aata hai isse ginti nahi badalti.

Function `rhythmCounts(s, ks)` likho (Python aur C me: `rhythm_counts`) jo har `k` ke liye ek count lautaye.
