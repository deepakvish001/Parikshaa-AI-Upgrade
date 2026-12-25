Ek railway station par teen announcement functions hain: platform, gate aur late train. Station master tay karta hai ki har ek kitni baar sach mein bolega.

**`limit(k)` likho.** Ye ek decorator lautata hai. Us se decorate hua function pehli `k` calls par chalta hai; baad ki har call function **chalaye bina** `None` lautati hai. Chalne wali call ko wahi arguments milte hain aur function ki value lautti hai.

**Har decorated function ki apni ginti hoti hai**, chahe ek hi decorator object do functions par laga ho.

`limit` ke aas paas ka program likha hua hai:

- `quota = limit(a)` platform aur gate dono announcements par lagta hai,
- `limit(b)` late train wale announcement par lagta hai.

Wo `None` ke liye `silent` print karta hai, aur ant mein batata hai ki teeno sach mein kitni baar chale.
