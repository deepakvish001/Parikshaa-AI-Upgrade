Phones input order me `1` se `n` numbered hain. Phone `j` minute `a[j]` par aata hai, `d[j]` minute leta hai aur uski **urgency** `u[j]` hai (bada, zyada urgent). Repair wala hamesha intezaar wale us phone par kaam karta hai jo is order me **pehla** ho:

1. **zyada urgency**;
2. phir **pehle aaya**;
3. phir **chhota phone number**.

Naya phone table wale se pehle aata ho to wo turant **pause** karta hai, use bache minutes ke saath line me rakhta hai, aur naya shuru karta hai. Pause hua phone baad me wahin se chalta hai. Repair khatam hone ke theek minute par aaya phone pause nahi: wo repair pehle khatam maana jaata hai. Koi intezaar me na ho to wo khaali baithta hai; minute 0 par desk free hai.

Phone ka **waiting time** finish minute − aane ka minute − `d[j]` hai.

**Har din ke liye phone numbers khatam hone ke order me print karo, aur doosri line me kul waiting time aur pauses ki ginti.**

`t` din hain. Ek din ke liye `runDesk(a, d, u)` function likho (Python aur C me: `run_desk`). Times lagbhag `10^11` minute tak hain, isliye minute minute chalana bahut slow hai, aur har chunaav par poori line dhoondhna bhi. Kul waiting time `2147483647` paar kar sakta hai: 64-bit integers use karo.
