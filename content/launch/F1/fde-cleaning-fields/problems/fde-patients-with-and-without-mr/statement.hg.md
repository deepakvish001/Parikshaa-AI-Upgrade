Register mein likhe patient ke naam ko ek hi common form mein lao.

Dawa dukaanon ki ek chain ko patients ki ek hi list chahiye. Wahi aadmi teen registers mein `MR. RAMESH KUMAR`, `ramesh   kumar` aur `Shri Ramesh Kumar` hai.

**`tidy_name(raw)` likho.** Ye rules isi kram mein lagao:

1. Dot ko space gino. Words spaces se alag hote hain, chahe kitne bhi hon.
2. **Shuruaat ke** saare titles hatao: `mr`, `mrs`, `ms`, `miss`, `dr`, `smt`, `shri`, bade ya chhote letters mein. Title poora word hota hai: `Shrikant` ek naam hai.
3. Do ya teen letters ka word, jisme sab consonants hon (English ke `a`, `e`, `i`, `o`, `u`, `y` ke alawa letters), initials hai. Har letter ko alag word banao: `RK` ka `R K` banta hai. Sirf `Md`, bade ya chhote letters mein, ek naam hai aur ek hi word rehta hai.
4. Har word ka pehla letter bada hota hai, aur `'` ya `-` ke theek baad wala bhi. Baaki saare chhote.
5. Words ke beech ek space rakho.

**Naam return karo:** `dr.s.k.VERMA` ka `S K Verma` banta hai.
