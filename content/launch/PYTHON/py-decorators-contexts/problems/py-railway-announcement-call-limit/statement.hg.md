Argument wala aisa decorator likho jo function ko tay baar hi chalne de.

**`limit(k)` likho.** Ye ek decorator return karta hai. Us se decorate hua function pehli `k` calls par chalta hai; baad ki har call function **chalaye bina** `None` return karti hai. Chalne wali call ko wahi arguments milte hain aur function ki value return hoti hai.

**Har decorated function ki apni ginti hoti hai**, chahe ek hi decorator object do functions par laga ho.

Program teen announcement functions decorate karta hai:

- `quota = limit(a)` platform aur gate dono announcements par lagta hai,
- `limit(b)` late train wale announcement par lagta hai.

Wo `None` ke liye `silent` print karta hai, aur ant me batata hai ki teeno sach me kitni baar chale.
