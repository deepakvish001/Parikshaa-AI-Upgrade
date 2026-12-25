Ek pahadi zile ki doodh wali van gaon `1` se gaon `n` jaati hai. Sadkein dono taraf chalti hain. Kuch sadkein purane **lakdi ke pul** hain, baaki patthar ki sadkein hain.

Panchayat har lakdi ke pul par ek hi fees `x` (poora number, `0` ya zyada) lagayegi. Tab driver ke liye kisi route ka kharcha uski sadkon ki lambai ka jod, aur har paar kiye lakdi ke pul ke liye `x` hota hai. Driver hamesha sabse sasta route leta hai. Agar kai routes barabar saste hon, to **wo unme se koi bhi le sakta hai**.

**Sabse chhoti fees `x` nikalo jisse, wo koi bhi sabse sasta route le, zyada se zyada `K` lakdi ke pul hi paar kare.** Agar koi fees ye nahi kar sakti, ya gaon n tak pahuncha hi nahi ja sakta, to jawab `-1` hai.

Function `smallestFee(n, roads, limit)` likho (Python aur C me: `smallest_fee`) jo ye fees lautaye. Har road `u, v, len, wood` hai, jahan lakdi ke pul ke liye `wood` `1` hai aur patthar ki sadak ke liye `0`.
