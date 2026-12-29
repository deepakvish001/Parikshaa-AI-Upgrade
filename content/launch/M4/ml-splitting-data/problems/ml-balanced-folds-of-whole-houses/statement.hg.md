Bill rows ko `k` piles mein aise baanto ki ek ghar ki saari rows **ek hi** pile mein rahein aur piles lagbhag barabar size ki hon. Der se bhare bill ka `late` `1` hai, time par wale ka `0`.

1. Gharon ko line mein lagao. **Zyada rows** wala ghar pehle. Rows barabar hon to **zyada late rows** wala pehle. Wo bhi barabar ho to **chhota house number** pehle.
2. Gharon ko isi kram mein lo. Har ghar apni saari rows ke saath us pile mein jaata hai jisme us waqt **sabse kam rows** hain.
3. Kai piles mein sabse kam rows hon to **sabse kam late rows** wali lo. Wo bhi barabar ho to sabse chhota pile number.

Piles 0 se `k - 1` tak hain aur shuru mein sab khaali.

**`deal_houses(house, late, k)` likho.** `house` aur `late` `n` lambai ke 1-D integer arrays hain. **Teen 1-D integer arrays return karo:** har row ki pile (rows ke kram mein), har pile ki rows ki ginti, aur har pile ki late rows ki ginti. Inputs mat badalna. Ek case mein 50,000 ghar aur 2,000 piles ho sakti hain.
