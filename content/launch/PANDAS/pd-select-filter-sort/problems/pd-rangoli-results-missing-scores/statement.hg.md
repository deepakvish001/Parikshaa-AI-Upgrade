Ek colony festival mein rangoli contest karti hai. `entries` table mein columns hain `eid` (entry number), `score` (missing, agar judge ne abhi marks nahi diye) aur `minutes` (banane mein kitna time laga).

Notice board par entries is tarah lagti hain:
1. jinka score missing hai wo **sabse pehle**, taaki judge dekh le,
2. phir zyada `score` pehle,
3. score barabar ho (ya dono missing) to kam `minutes` pehle,
4. phir bhi barabar ho to chhota `eid` pehle.

**Function `board_order(entries)` likho.** Table ko isi order wali rows ke saath return karo. Missing scores ko badlo mat.

Program kai test cases padhta hai, har ek ke liye tumhara function ek baar call karta hai aur har row ke liye `eid:score` print karta hai.
