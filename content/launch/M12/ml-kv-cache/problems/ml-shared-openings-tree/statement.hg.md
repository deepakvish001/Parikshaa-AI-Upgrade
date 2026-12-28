Kai chats ek jaise shabdon se shuru hoti hain, jaise wahi lambi instruction. Common shuruaat ki keys aur values sirf ek baar nikalni padti hain, agar server unhe rakhe. (Ye sab CPU par simulated hai.)

Har request token numbers ki ek list hai. Use shuru se `B` tokens ke **poore blocks** mein kaata jaata hai; ant mein bache tokens chhod diye jaate hain. Memory **blocks ka ek tree** hai. Block ki jagah us sab par tay hoti hai jo usse pehle hai: do alag shuruaat ke baad wahi `B` tokens do alag entries hain. Tree mein zyada se zyada `C` blocks aate hain aur shuru mein wo khaali hai.

Request number $r = 1, 2, 3, \ldots$ aise serve hoti hai:

1. **Match.** Root se neeche request ke blocks ke saath chalo, jab tak wo tree mein hain. Jitne blocks mile, wo request ka **hit count** hai.
2. **Insert.** Jo blocks nahi mile unhe ek ek karke kram se daalo, har ek apne se pehle wale ke neeche. Agar tree mein pehle se `C` blocks hain, to pehle ek block hatao: un saari **leaves** (jinke neeche kuch nahi) mein se jo **current request ke path par nahi hain**, wo jiska last use sabse purana hai. Agar aisi koi leaf nahi, to ruk jao: is request ke baaki blocks store nahi hote.

Block ka **last use** us sabse nayi request ka number hai jisne use paaya ya daala. Same last use wale blocks ek hi path par hote hain, isliye do leaves ka last use kabhi barabar nahi hota.

**`shared_hits(prompts, B, C)` likho.** `prompts` 1-D integer arrays ki list hai, har request ka ek; koi array `B` se chhota bhi ho sakta hai. Har request ke hit count ka array aur ant mein tree ke blocks ki ginti return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
