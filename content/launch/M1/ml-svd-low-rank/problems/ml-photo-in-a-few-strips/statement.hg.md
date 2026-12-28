Ek photo studio dheemi line par grey photos bhejta hai. Photo `m` rows aur `n` columns ke pixels ki table hai, har pixel 0 se 255 tak. Bhejne ke do tareeke hain.

- **Plain:** har pixel bheja jaata hai, `pix` bytes ka ek. Photo bilkul waisi hi pahunchti hai.
- **Strips:** ek strip mein ek strength, rows ke liye `m` numbers ki list aur columns ke liye `n` numbers ki list hoti hai. Akele wo picture $\text{strength} \cdot row_i \cdot col_j$ banati hai; kai strips jod di jaati hain. Strip ke saare $1 + m + n$ numbers bheje jaate hain, `num` bytes ka ek.

$k$ strips ke saath studio hamesha wahi $k$ strips chunta hai jinka sum $P$ photo $A$ ke sabse kareeb ho. Jo bachta hai wo **error per pixel** hai

$$E = \sqrt{\frac{1}{m \, n} \sum_{i, j} (A_{ij} - P_{ij})^2}$$

$P$ ko round nahi karte. $k = 0$ par wo poora zero hai.

`B` bytes ki limit wale har customer ke liye studio ye karta hai. Plain photo `B` bytes mein aa jaaye to plain bhejta hai. Nahi to jitni strips aa sakein utni bhejta hai, par $\min(m, n)$ se zyada kabhi nahi, kyunki tab picture pehle hi exact hai.

**`strip_report(photo, pix, num, budgets)` likho.** `photo` ek `(m, n)` float array hai aur `budgets` `q` limits ka 1-D integer array. Length `q` ke teen arrays return karo: strips ki ginti, ya plain photo ke liye `-1`; bheje gaye bytes; aur error per pixel, plain photo ke liye 0.
