Dawa dukaanon ki ek chain ko patients ki ek hi list chahiye. Wahi aadmi ek register mein `MR. RAMESH KUMAR` hai, doosre mein `ramesh   kumar` aur teesre mein `Shri Ramesh Kumar`. Naam milane se pehle unka ek hi roop chahiye.

**`tidy_name(raw)` likho.** Ye in rules se, isi kram mein, naam return karta hai:

1. Dot ko space gino. Words spaces se alag hote hain, chahe kitne bhi spaces hon.
2. **Shuruaat ke** titles hatao, kai hon to saare: `mr`, `mrs`, `ms`, `miss`, `dr`, `smt`, `shri`. Bade letters se fark nahi padta. Title poora word hota hai: `Shrikant` ek naam hai.
3. Do ya teen letters ka word, jisme sab consonants hon (English ke `a`, `e`, `i`, `o`, `u`, `y` ke alawa letters), saath likhe hue initials hain. Har letter ko alag word banao: `RK` ka `R K` banta hai. Sirf `Md` alag hai, wo ek naam hai.
4. Har word ka pehla letter bada hota hai, aur `'` ya `-` ke theek baad wala letter bhi. Baaki saare letters chhote.
5. Words ke beech ek space rakho.

Yaani `dr.s.k.VERMA` ka `S K Verma` banta hai.
