Fasal mele mein `n` stalls hain, number `0` se `n-1`. Kisi stall ko pehle ek doosre stall, uske **parent**, ke lagne ki zarurat ho sakti hai; tab uski value parent ki value par tiki hai. Parent `-1` wale stall ko kuch nahi chahiye. Kaam `p` workers ki chhoti team karti hai: ek fixed thread pool.

**Class `Fair` mein method `static long[] setUp(ExecutorService pool, int[] parent, Stall stall) throws Exception` likho.** `stall.set(i, before)` stall `i` lagata hai aur uski value return karta hai; `before` uske parent ki value hai, ya parent na ho to `0`.

- Har stall ke liye `stall.set` theek ek baar call karo, **pool thread par**, aur parent ki call return hone ke baad hi.
- Ready stalls ek doosre ka wait na karein: agar do stalls ka parent nahi hai, to dono calls saath saath hon.
- Values ka array tabhi return karo jab saare stall lag chuke hon.
- Pool mein sirf `p` threads hain, isliye wo kabhi wait karne wale tasks se bhar na jaaye.

Interface `Stall` aur method ke aas paas ka program likha hua hai. Koi niyam toote to wo values ki jagah ek message print karta hai.
