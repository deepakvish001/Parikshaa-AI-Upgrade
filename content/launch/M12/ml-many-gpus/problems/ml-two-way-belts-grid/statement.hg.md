Sheds `a` rows aur `b` columns ki grid mein khade hain. Ek row ke `b` sheds row belts se jude hain, ek column ke `a` sheds column belts se. Har shed ke paas `V` crates ka load (gradient) hai, aur ant mein har shed ke paas saare loads ka sum hona chahiye. Row belts aur column belts alag hain aur ek saath chal sakti hain.

`p` sheds ka group, jisme har shed `z` crates se shuru karta hai, do kaam kar sakta hai. Uski belts ek second mein `v` crates le jaati hain aur har move shuru karne mein `h` seconds leti hain; ek crate jodne mein `add` seconds lagte hain.

- **Join**: `p − 1` moves, har ek mein `z / p` crates, aur aane wala har crate joda jaata hai. Ant mein har shed ke paas `z / p` jude hue crates hain. Time: $(p-1)\left(h + \frac{z}{p}\left(\frac{1}{v} + \text{add}\right)\right)$.
- **Hand out**: wapsi ka raasta, `z / p` crates ke `p − 1` moves, bina jode. Time: $(p-1)\left(h + \frac{z}{p} \cdot \frac{1}{v}\right)$.

Load do routes mein se ek le sakta hai. Har route mein teen phases hain:

| phase | route R (pehle rows) | route C (pehle columns) |
|---|---|---|
| 1 | har row mein join | har column mein join |
| 2 | har column mein join, phir hand out, `1/b` crates ke saath | har row mein join, phir hand out, `1/a` crates ke saath |
| 3 | har row mein hand out | har column mein hand out |

Load baanta jaata hai: crates ka share `x` route R leta hai aur share `1 − x` usi samay route C. Koi phase tabhi shuru hota hai jab **dono** routes pichhla phase khatam kar chuke hon, isliye phase utna lamba hai jitna dono mein se dheema. Phases 1 aur 3 mein `z` us route ka poora share hai. Jis route mein ek bhi crate nahi (R ke liye `x = 0`, C ke liye `x = 1`), wo kuch nahi karta aur koi time nahi leta, starts ka bhi nahi.

**`split_the_load(a, b, sizes, row_speed, col_speed, row_start, col_start, add)` likho.** `sizes` loads `V` ka 1-D float array hai; speeds dono tarah ki belts ke `v` hain aur starts unke `h`. Har load ke liye 0 se 1 tak ka wo share `x` return karo jisse teen phases ka total time sabse kam ho, aur wo time. Agar kai shares barabar tez hon (jin times ka farq $10^9$ mein ek hisse se kam hai wo barabar gine jaate hain), to **sabse chhota** `x` return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
