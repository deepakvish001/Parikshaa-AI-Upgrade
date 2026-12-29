Contest entries ko kai keys wale order me sort karo.

`entries` me columns `eid` (entry number), `score` (missing, agar judge ne abhi marks nahi diye) aur `minutes` (banane me kitna time laga) hain.

Order:
1. jinka score missing hai wo **sabse pehle**,
2. phir zyada `score` pehle,
3. score barabar ho (ya dono missing) to kam `minutes` pehle,
4. phir bhi barabar ho to chhota `eid` pehle.

**Function `board_order(entries)` likho.** Isi order wali rows ke saath **table return karo**. Missing scores ko mat badlo.

Program kai test cases padhta hai, har ek ke liye tumhara function ek baar call karta hai aur har row ke liye `eid:score` print karta hai.
