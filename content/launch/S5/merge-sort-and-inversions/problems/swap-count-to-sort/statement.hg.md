Vidya Niketan me sports day hai, aur house captain Harpreet march past ke liye apne house ko line me laga rahi hai. Students pehle se `t` lines me khade hain. Har line me wo sirf ek tarah ki chaal chal sakti hai: **ek-doosre ke bagal me khade do students ko swap karna**.

March me do drills hain, aur har line ke liye Harpreet dono ki keemat jaanna chahti hai:

- **sabse chhota aage**: aage se heights kabhi neeche nahi jaati;
- **sabse lamba aage**: aage se heights kabhi upar nahi jaati.

**Ek hi height ke** do students **kabhi swap nahi hote**: unka kram dono drills ke liye theek hai.

**Har line ke liye sabse chhota aage ke kam se kam padosi swaps, aur sabse lamba aage ke kam se kam padosi swaps print karo.**

Galat kram me khade do padosiyon ka swap theek ek out-of-order students ka jodha theek karta hai, aur kuch nahi. To sabse chhota aage ke liye kam se kam swaps aise jodon `i < j` ki ginti hai jahan `h[i] > h[j]`, yaani **inversion count**. Ek line me `10^5` tak students ho sakte hain, to saare jode jaanchna, ya swaps ek-ek karke kar ke dekhna, bahut dheema hai.

Ek recursive function `countInversions(a, tmp, lo, hi)` likho (Python aur C me: `count_inversions`) jo `a[lo..hi]` ko merge sort se sort kare aur uska inversion count lautaye, aur use **dono** drills ke liye use karo. Jawab `2^31 - 1` se bade ho sakte hain: 64-bit integers lo.
