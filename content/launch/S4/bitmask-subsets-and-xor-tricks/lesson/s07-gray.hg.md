Loop `m = 0, 1, 2, ...` har mask par jaata hai, par 1 step bahut se bits badal sakta hai. 7 = `0111` se 8 = `1000` tak saare 4 bits badalte hain. **Gray code** saare 2^n masks ka ek aisa order hai jahan har step theek 1 bit badalta hai. Standard wala ye hai:

`g(i) = i ^ (i >> 1)`

n = 3 ke liye ye `000`, `001`, `011`, `010`, `110`, `111`, `101`, `100` deta hai. Har step 1 bit palatta hai, aur aakhri mask bhi pehle se 1 bit door hai.

**Sirf 1 bit kyun?** i − 1 se i par jaane me i ka sabse neeche ka set bit aur uske neeche ka har bit palat jaata hai, maan lo bits 0 se t. 1 se right shift aur XOR bit t ko chhod kar sabko cancel kar deta hai. To step i theek bit t palatta hai, i ke sabse neeche ke set bit ka index. Ye C++ me `__builtin_ctz(i)` hai aur Java me `Integer.numberOfTrailingZeros(i)`. Bit 0 har 2nd step palatta hai, bit 1 har 4th step, aur aise hi.

**Waapas jaana.** g se i paane ke liye g ko uske saare right shifts ke saath XOR karo: `i = g ^ (g >> 1) ^ (g >> 2) ^ ...`. i ka bit k g ke upar se k tak ke bits ka XOR hai, upar se padha gaya ek prefix XOR.

**Kahan madad karta hai.** Subsets ko Gray order me chalo aur har step par 1 item aata ya jaata hai. To tum ek chalta hua sum, ya jalte lamps ki chalti ginti, rakh sakte ho aur use har step par O(1) me update kar sakte ho, bina 2^n values ke table ke. Ye switches aur dials wali paheliyon me bhi aata hai jahan ek baar me sirf 1 cheez badal sakti hai, aur un counters me jahan badlaav ke beech galat padhna kabhi 1 step se zyada galat nahi hona chahiye.

Gray program n = 3 ke 8 codes print karta hai aur har step jo bit palatta hai wo: 0, 1, 0, 2, 0, 1, 0. Phir ye 1 se 16 tak har n ke liye check karta hai ki har mask ek baar aata hai, har step 1 bit palatta hai, aur waapas jaane ka tareeka phir se i deta hai.
