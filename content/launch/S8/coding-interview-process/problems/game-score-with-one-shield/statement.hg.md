Ek phone game khelte waqt live panel dikhata hai. Match `i` tumhare points ko `points[i]` se badalta hai, jo negative bhi ho sakta hai.

**Streak** matlab lagataar ek ya zyada matches jo abhi khele gaye match par khatam hote hain. Uski value unke points ka sum hai. Tumhare paas ek **shield** bhi hai: kisi streak ke andar use zyada se zyada ek match par laga sakte ho, aur tab wo match apne points ki jagah `-fee` gina jaata hai. Shield lagana zaroori nahi. Har streak alag se aanki jaati hai, isliye shield har baar alag match par baith sakti hai.

**Har match ke baad us match par khatam hone wali streak ki sabse badi value print karo.** Matches ek-ek karke aate hain, to output ke alawa thodi si, fixed memory hi use karne ki koshish karo.

Function `bestStreaks(points, fee)` likho (Python aur C me: `best_streaks`) jo har match ke liye ek value lautaye.
