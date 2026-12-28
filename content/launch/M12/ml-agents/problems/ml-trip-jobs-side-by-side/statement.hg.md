Ek helper group trip plan karta hai. Wo kaam ko `n` jobs mein baantta hai, number 0 se: trains dhoondho, hotel dekho, book karo, pay karo. Job $i$ mein `mins[i]` minute lagte hain. Kuch jobs ko kisi doosri ka result chahiye: `needs` ki row `a, b` kehti hai ki job `b`, job `a` khatam hone se pehle shuru nahi ho sakti. Desk ke paas `lines` phone lines hain, aur chalti hui har job khatam hone tak ek line rokti hai.

Job ka **tail** us job se shuru hone wali sabse lambi chain ka samay hai, uska apna samay milaakar:

$$\text{tail}(a) = \text{mins}(a) + \max_{b \text{ needs } a} \text{tail}(b)$$

Jab kisi job ko `a` nahi chahiye, to sabse badi value 0 maani jaati hai.

Helper minute 0 se shuru karta hai aur har minute aise kaam karta hai:

1. Is minute par khatam hone wali sab jobs khatam hoti hain. Unki lines khaali hain, aur jo jobs sirf unhi ka intezaar kar rahi thin wo ready hain.
2. Jab tak koi line khaali hai aur koi job ready hai, wo **sabse bade tail** wali ready job shuru karta hai. Tail barabar ho to chhota job number pehle.

**`plan_jobs(mins, needs, lines)` likho.** `(start, finish, chain)` return karo: har job ke shuru hone ke minute ka integer array, aakhri job khatam hone ka minute, aur sab jobs mein sabse bada tail.

Kabhi plan hi toota hota hai: jobs gol ghoom kar ek doosre ka intezaar karti hain. Tab kuch jobs kabhi shuru nahi ho saktin, lines kitni bhi hon. Us haal mein kuch bhi shuru nahi hota; `(stuck, -1, -1)` return karo, jahan `stuck` mein un **sab** jobs ke number hain jo kabhi shuru nahi ho saktin, badhte kram mein.

Inputs ko mat badalna. Ek hi lambi chain mein 20,000 jobs ho sakti hain.
