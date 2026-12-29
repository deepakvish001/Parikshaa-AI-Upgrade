Release ke programs ko waves mein baanto, taaki har ek un programs ke baad install ho jinki use zaroorat hai.

Metro ka release kai programs ke naye versions laata hai. Pichhle mahine ticket screens pehle gayi, unhone purane fare server se "day pass" maange, aur har machine par error dikha.

**`plan_night(release, installed)` likho.**

- `release`: har program ke liye `{"version": "3.2.0", "needs": {"clock": "1.4.0"}}`. `needs` mein doosre programs hain, har ek ke saath wo **sabse purana version** jo chal jaayega.
- `installed`: har program ka aaj chal raha version. Jo program metro ke liye naya hai, wo isme nahi hai.

Version number dar number milaye jaate hain: `1.10.0`, `1.9.0` se naya hai. Har need ke liye isi kram mein dekho:

1. **Aaj installed** version kaafi naya hai: kisi ka intezaar nahi, chahe release usse bhi naya la raha ho.
2. Release jo version la raha hai wo kaafi naya hai: ye program us program se **baad wali wave** mein jaata hai.
3. Dono nahi: ye need missing hai.

**Inme se ek dict return karo:**

- `{"missing": [[program, needed program, version], …]}`: saari missing needs, sorted, agar ek bhi ho;
- warna `{"circle": [names]}`: agar programs gol ghere mein ek doosre ka intezaar karte hain aur koi kram ban hi nahi sakta. Sirf wo programs jo ghere **par** hain, sorted, wo nahi jo bas uske peechhe ruke hain;
- warna `{"waves": [[names], …]}`: har program us sabse pehli wave mein jisme wo ja sakta hai, wave ke andar naam sorted. Ek wave poori ek saath install hoti hai.
