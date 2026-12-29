Har match ke baad wahan khatam hone wali best streak batao, jisme ek match ko ek fixed penalty se badal sakte ho.

Match `i` points ko `points[i]` se badalta hai, jo negative bhi ho sakta hai. **Streak** matlab lagataar ek ya zyada matches jo abhi khele match par khatam hote hain. Uski value unke points ka sum hai.

Tumhare paas ek **shield** hai: streak ke andar zyada se zyada ek match par laga sakte ho, aur tab wo match apne points ki jagah `-fee` gina jaata hai. Lagana zaroori nahi. Har streak alag se aanki jaati hai, isliye shield har baar alag match par ho sakti hai.

**Har match ke baad us match par khatam hone wali streak ki sabse badi value return karo.** Matches ek-ek karke aate hain, to output ke alawa thodi si, fixed memory hi use karne ki koshish karo.

Function `bestStreaks(points, fee)` likho (Python aur C me: `best_streaks`) jo har match ke liye ek value lautaye.
