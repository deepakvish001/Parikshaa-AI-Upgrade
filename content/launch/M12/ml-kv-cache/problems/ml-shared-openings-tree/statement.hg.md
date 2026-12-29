Prefix cache simulate karo: ek jaisi shuruaaton ke keys aur values **blocks ke tree** me rakhe aur dobara use hote hain.

Har request token numbers ki list hai. Use shuru se `B` tokens ke **poore blocks** me kaat te hain; ant ke bache tokens ignore. Block ki jagah us se pehle ke sab par nirbhar hai: do alag shuruaaton ke baad wahi `B` tokens do alag entries hain. Tree me zyada se zyada `C` blocks aate hain aur shuru me khaali hai.

Request number $r = 1, 2, 3, \ldots$ aise serve hoti hai:

1. **Match.** Root se request ke blocks ke saath neeche chalo jab tak wo tree me hon. Mile blocks ki ginti request ka **hit count** hai.
2. **Insert.** Missing blocks ek ek karke order me daalo, har ek pichhle ke neeche. Tree me pehle se `C` blocks hon to pehle ek hatao: un saari **leaves** (jinke neeche kuch nahi) me se jo **current request ke path par nahi**, sabse purane last use wali. Aisi leaf na ho to ruko: is request ke bache blocks store nahi hote.

Block ka **last use** us sabse haal ki request ka number hai jisne use paaya ya daala. Same last use wale saare blocks ek path par hote hain, isliye do leaves ka last use kabhi same nahi.

**`shared_hits(prompts, B, C)` likho.** `prompts` 1-D integer arrays ki list hai, har request ka ek; array `B` se chhota ho sakta hai. Har request ke hit count wala array aur ant me tree ke blocks ki ginti return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
