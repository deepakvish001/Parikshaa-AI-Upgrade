Ek farm par do anaaj ke bins hain, ek gehun ka aur ek chawal ka. Din mein kai baar anaaj bin mein daala jaata hai ya nikala jaata hai.

**Function `void changeBin(int *bin, int kg)` likho.** `bin` mein ek bin ke weight ka address hai. Us weight mein `kg` jodo. Negative `kg` matlab anaaj nikala gaya. Bin mein `0` se kam kabhi nahi ho sakta: agar jitna hai usse zyada maanga jaaye, to wo `0` ho jaata hai.

Function ke aas paas ka program likha hua hai. Wo `changeBin(&wheat, kg)` ya `changeBin(&rice, kg)` call karta hai aur phir dono bins print karta hai.
