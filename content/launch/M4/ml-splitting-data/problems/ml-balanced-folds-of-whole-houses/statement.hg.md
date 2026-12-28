Surat ki ek bijli company ke paas bahut saare gharon ki bill rows hain. Kisi ghar ki do rows hain, kisi ki sainkdon. Har row batati hai ki wo bill late bhara gaya (`1`) ya time par (`0`). Rows ko `k` piles mein baantna hai taaki har pile ek baar test pile ban sake. Ek ghar ki saari rows **ek hi** pile mein rehni chahiye. Piles mein rows ki ginti bhi lagbhag barabar ho, aur saari late rows ek hi pile mein na mil jaayein.

Office ne baantne ka ye tareeka tay kiya hai, taaki sabko wahi piles milein:

1. Gharon ko line mein lagao. **Zyada rows** wala ghar pehle aata hai. Rows barabar ho to **zyada late rows** wala ghar pehle. Ye bhi barabar ho to **chhota house number** pehle.
2. Ghar isi kram mein lo. Har ghar apni saari rows ke saath us pile mein jaata hai jisme us samay **sabse kam rows** hain.
3. Agar kai piles mein sabse kam rows hain, to unme se **sabse kam late rows** wali lo. Ye bhi barabar ho to sabse chhota pile number lo.

Piles ke number 0 se `k - 1` tak hain aur shuru mein sab khaali hain.

**`deal_houses(house, late, k)` likho.** `house` aur `late` lambai `n` ke 1-D integer arrays hain. Teen 1-D integer arrays return karo: rows ke kram mein har row ki pile, har pile ki rows ki ginti, aur har pile ki late rows ki ginti. Inputs ko mat badalna. Ek case mein 50,000 ghar aur 2,000 piles ho sakti hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
