Sharma ji ki atta chakki par `n` kaam book hain. Kaam `i` ko chakki minute `s` se minute `e` tak chahiye. Kaam overlap kar sakte hain aur kisi bhi order me diye gaye hain.

Chakki sabse pehle kaam se chalu hoti hai. Ek **run** minute `S` se shuru hota hai aur ab tak ka aakhri kaam minute `E` par khatam hota hai. `E` par rukne ke baad use `floor((E - S) / q)` minute thanda hona padta hai.

Jo kaam minute `E + floor((E - S) / q)` **par ya usse pehle** shuru hota hai, wo usi run me judta hai: chakki chalti rehti hai, aur `E` ban jaata hai `E` aur kaam ke end me se bada. Run lamba hua to cooling bhi lambi ho sakti hai. Baad me shuru hone wala kaam naya run shuru karta hai.

**Runs ki ginti aur chakki ke kul busy minute print karo**, jahan har run `E - S` aur uski cooling ginta hai.

Function `millBlocks(n, q, jobs)` likho (Python aur C me: `mill_blocks`).
