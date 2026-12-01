Harish Nagpur me ek kirana dukaan chalata hai. Aaj wholesaler ka bill theek `k` rupaye ka hai. Uski daraaz me `n` cash packets ek line me rakhe hain, aur packet `i` me `a_i` rupaye hain. Wo **poore packets** se pay karta hai: har packet ya to poora diya jaata hai ya rakh liya jaata hai. Diye gaye packets ka jod **theek** `k` hona chahiye.

Harish ki ek pakki aadat hai. Wo pehle packet 1 dekhta hai aur **use dene ki koshish karta hai**. Sirf tab, jab packet 1 ke saath bill poora karne ka koi tareeka kaam na kare, wo uske bina dobara koshish karta hai. Phir packet 2 ke saath yahi karta hai, phir packet 3, aur aise hi aakhri packet tak. Wo **pehle** kaam karne waale tareeke par ruk jaata hai.

Doosre shabdon me, theek `k` pay karne ke saare tareekon me se: packet 1 lo agar koi tareeka use use karta hai; un me se packet 2 lo agar koi tareeka ab bhi le sakta hai; aur aise hi aage.

Tumhe `t` bills milte hain. **Har bill ke liye Harish ke pehle tareeke ke packets ke 1-based indices badhte kram me, spaces ke saath print karo. Agar koi bhi packets ka set theek `k` nahi banata, to `-1` print karo.**

Ise ek recursive function `findFirst(a, i, sum, k, cur)` se likho (Python aur C me: `find_first`) jo `true` ya `false` lautata hai:

- base case `i = n` hai: har packet ka faisla ho chuka, to lautao ki `sum == k` hai ya nahi;
- warna `cur` me `i + 1` jodo aur pehle "packet `i` do" try karo. Agar wo call `true` lautaye, to turant `true` lautao aur `cur` ko waisa hi rehne do;
- agar wo `false` lautaye, to `cur` se `i + 1` wapas hatao aur "packet `i` rakho" ka jawab lautao.

Jab pehli call `true` lautaye, `cur` me jawab hota hai.
