School annual day ke liye Fatima ma'am ke paas `n` acts hain, `1` se `n` tak numbered. Shuru me wo `1, 2, ..., n` ke order me chalte hain. Rehearsals ke dauraan wo running order badalti rehti hain, par hamesha ek hi tareeke se: wo abhi ke order me paas-paas wale acts ka ek **block** chunti hain, act `a` se act `b` tak, aur poore block ko, andar ke usi order me, **act `c` ke theek baad** le jaati hain. Agar `c = 0` hai, to block show ke **sabse aage** jaata hai.

Tumhe aise `m` moves milte hain. Har ek me abhi ke order me `a` `b` se pehle aata hai (ya `a = b`, ek act ka block), aur `c` block ke andar nahi hai.

**Aakhri running order print karo.**

Ek function `moveBlock(a, b, c)` likho (Python aur C me: `move_block`) jo ek move **O(1)** me kare. Order ko acts ki ek **doubly linked list** me rakho (act `k` ke liye arrays `prv[k]` aur `nxt[k]` achhe se chalte hain), dono siron par sentinels ke saath.

> **Note:** Move sirf un chaar jagahon ke arrows badalta hai jahan block nikala aur wapas rakha jaata hai. Block ke andar ke acts apne arrows rakhte hain, block kitna bhi lamba ho.
