Harpreet square plots me paudhe lagati hai. Uske paas `D` barabar square plots hain, har ek me `y` lines me `y` paudhe. Wo sabko **ek** bade square me lagana chahti hai jisme `x` lines me `x` paudhe hon, aur bade square me theek `s` paudhe zyada ya kam lagein: `x · x - D · y · y = s`. Yahan `s = 1` matlab ek paudha kam pad raha hai, to wo ek khareedti hai, aur `s = -1` matlab ek paudha bach jaata hai.

**Har case me `x² - D·y² = s` ka k-th sabse chhota solution dhoondho jisme `x > 0` aur `y > 0` poore numbers hon.** Solutions `x` ke hisaab se kram me hain. Numbers bahut bade ho sakte hain, isliye `x` aur `y` ko `1000000007` ke modulo (bhag ke baad remainder) print karo. Agar koi solution hi nahi hai, to `-1` print karo. Agar ek bhi hai, to anant solutions hote hain.

Function `farmPlots(D, s, k)` likho (Python aur C me: `farm_plots`) jo `x` aur `y` modulo `1000000007` lautaye, ya dono ke liye `-1`.
