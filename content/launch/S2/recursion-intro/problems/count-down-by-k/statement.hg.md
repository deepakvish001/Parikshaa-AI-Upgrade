Tumhe `t` cases milte hain, har ek me `n` aur `k`. Subah 6 baje tank me `n` litre hai aur har ghante `k` litre use hota hai. **Readings `n`, phir `n − k`, phir `n − 2k`, aise hi, jab tak reading `0` se upar ho, ek line par single spaces ke saath print karo.**

Ise ek recursive function `countDown(n, k)` se likho (Python aur C me: `count_down`):

- base case `n ≤ 0` hai: tanki khaali hai, to kuch nahi likha jaata;
- warna `n` likho, phir baaki ke liye `countDown(n − k, k)` bulao.

Tanki theek `0` par khatam ho sakti hai, ya aakhri ghataav `0` ke neeche kood sakta hai. Dono me `0` aur negative numbers kabhi nahi likhe jaate.
