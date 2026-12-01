Ab har row left se right sorted hai, aur har column upar se neeche sorted hai. Ek value x dhoondho.

Har row par binary search ka kharcha O(n log m) hai. Ek saaf tareeka hai. **Top-right kone** par khade ho, aur wahan ke number ko `v` kaho:

- `v == x`: mil gaya.
- `v > x`: apne column me `v` ke neeche sab aur bhi bade hain. Column chhodo: `c--`.
- `v < x`: apni row me `v` ke left me sab aur bhi chhote hain. Row chhodo: `r++`.

**Ye safe kyun hai?** Grid ka wo hissa dekho jo abhi phenka nahi gaya: rows `r` se `n - 1`, columns `0` se `c`. Us hisse me kona `v` apni row me sabse bada aur apne column me sabse chhota hai. To ek compare poori row ya column saaf karta hai, aur x usme chhup nahi sakta. Chhodne ke liye sirf n + m rows aur columns hain, to kharcha O(n + m) hai.

Top-left kona kaam nahi karta: uske dono padosi bade hain, to "bahut chhota" ye nahi batata ki kis taraf jaana hai. Bottom-left kona chalta hai, chaalein palat kar.

Farhan ki Surat wali saree dukaan ka ek price chart hai: 4 fabrics (rows), 5 lengths (columns), dono taraf badhti keemat. **Worked example 3** 5 cells dekh kar 420 dhoondh leta hai. 7 cells ke baad batata hai ki 455 wahan nahi hai.

Yahi walk **gin** bhi sakta hai. Bottom-left se: agar price budget me fit ho, to wo aur uske upar ki har cell fit hai, to `r + 1` jodo aur right jao; warna upar jao. 400 ke budget ke liye ginti 10 hai.

> **Note:** Agar grid ek lambi list ki tarah sorted hai (har row pichhli row khatam hone ke baad shuru hoti hai), to ek index `k` par ek hi binary search karo, `r = k / m` aur `c = k % m` ke saath.
