Kota ke ek boys hostel ke mess me rotiyan tawe se batches me nikalti hain, aur har batch counter par ek line me tab tak rukta hai jab tak use serve na kiya jaaye. Sabse purana batch hamesha pehle serve hota hai. Mess manager Gupta ji rotiyon ko barabar size ki plates me pack karna chahte hain, isliye wo baar-baar poochhte hain: **sabse badi plate ka size kya hai jo abhi ruke har batch ko poora baant de?** Ye line ke saare batch sizes ka greatest common divisor (gcd) hai.

`q` commands hain, har line par ek:

- `+ x`: `x` rotiyon ka naya batch line ke peeche judta hai.
- `-`: sabse purana batch serve hokar jaata hai. Uska size print karo, ya `EMPTY` agar line khaali hai.
- `?`: line ke saare batch sizes ka gcd print karo, ya `0` agar line khaali hai.

**Commands ko kram se chalao aur har `-` aur `?` ka jawab print karo.**

Line lambi ho sakti hai aur Gupta ji aksar poochhte hain, isliye har `?` par poori line chalna bahut dheema hai. Line ko **do stacks se bani queue** ki tarah banao jo gcds bhi rakhe, aur teen functions likho:

- `pushBatch(x)` peeche ek batch jodta hai;
- `popBatch()` sabse purana batch hata kar uska size lautata hai, ya line khaali ho to `-1`;
- `lineGcd()` poori line ka gcd lautata hai, ya khaali ho to `0`.

Python aur C me naam `push_batch`, `pop_batch` aur `line_gcd` hain.
