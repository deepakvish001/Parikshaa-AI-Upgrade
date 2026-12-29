Dependent jobs ko limited phone lines par schedule karo, sabse lambi chain pehle.

0 se numbered `n` jobs hain (search trains, find a hotel, book, pay). Job $i$ `mins[i]` minute leta hai. `needs` ki row `a, b` kehti hai ki job `b`, job `a` khatam hone se pehle shuru nahi ho sakta. `lines` phone lines hain, aur har chalta job khatam hone tak ek line rakhta hai.

Job ka **tail** us job se shuru hone wali sabse lambi job chain ka time hai, uska apna time samet:

$$\text{tail}(a) = \text{mins}(a) + \max_{b \text{ needs } a} \text{tail}(b)$$

Jab `a` kisi ko nahi chahiye to max 0 maana jaata hai.

Minute 0 se shuru karo aur har minute ye karo:

1. Is minute par khatam hone wale saare jobs khatam. Unki lines khaali, aur sirf unke liye ruke jobs ready.
2. Jab tak koi line khaali aur koi job ready ho, **sabse bade tail** wala ready job shuru karo. Barabar tails: chhota job number pehle.

**`plan_jobs(mins, needs, lines)` likho.** `(start, finish, chain)` return karo: har job ke start minute ka integer array, aakhri job khatam hone ka minute, aur saare jobs ka sabse bada tail.

Kabhi jobs gol me ek doosre ka wait karte hain. Tab kuch jobs kabhi shuru nahi ho sakte, lines kitni bhi hon. Us case me kuch shuru nahi hota; `(stuck, -1, -1)` return karo, jahan `stuck` me **saare** kabhi shuru na hone wale jobs ke numbers badhte order me hain.

Inputs ko mat badalna. Ek lambi chain me 20,000 jobs ho sakte hain.
