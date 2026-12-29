Har diye gaye `k` ke liye string `s` ke wo alag patterns gino jo rhythm `k` rakhte hain.

- `s` lowercase letters ki string hai.
- **Pattern** ek non-empty string hai jo `s` me contiguous hisse ke roop me **kam se kam do baar** aati hai (jagahein overlap ho sakti hain).
- Wo **rhythm `k` rakhta hai** agar uski **kisi bhi do** appearances ke starting positions ki doori `k` se divide hoti hai.
- Patterns alag hain agar strings alag hain; kitni baar aata hai isse ginti nahi badalti.

Function `rhythmCounts(s, ks)` likho (Python aur C me: `rhythm_counts`). **Har `k` ka ek count return karo.**
