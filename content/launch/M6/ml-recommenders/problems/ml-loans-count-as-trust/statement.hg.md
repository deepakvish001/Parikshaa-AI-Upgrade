Ek colony mein auzaaron ki shelf hai jisse koi bhi udhaar le sakta hai: drill, seedhi, spanner set. Koi stars nahi deta. Hume bas itna pata hai ki person $u$ ne tool $i$ **kitni baar** udhaar liya, ise $r_{ui}$ kehte hain. Udhaar kehta hai "ise ye pasand hai", aur zyada udhaar yahi baat zyada bharose se kehta hai. Udhaar na lena sirf ek halka "nahi" hai.

Isliye person aur tool ke har pair ko ek wish $y_{ui}$ milti hai, jo $r_{ui} > 0$ ho to 1 hai, warna 0, aur ek bharosa $c_{ui} = 1 + \alpha \cdot r_{ui}$. Person $u$ ke paas `f` numbers ki row $p_u$ hai, tool $i$ ke paas `f` numbers ki row $q_i$, aur guess $p_u \cdot q_i$ hai. Loss **saare** pairs par liya jaata hai, bina udhaar walon par bhi:

$$L = \sum_{u, i} c_{ui} \, (y_{ui} - p_u \cdot q_i)^2 + \lambda \left( \sum_u \|p_u\|^2 + \sum_i \|q_i\|^2 \right)$$

Ek **sweep** ke do hisse hain:

1. Saara $q$ fixed rakho aur har $p_u$ ko theek un values par rakho jinse $L$ sabse chhota ho.
2. In naye $p$ ko fixed rakho aur har $q_i$ ko theek un values par rakho jinse $L$ sabse chhota ho.

**`learn_from_loans(who, what, times, people, alpha, lam, Q, sweeps)` likho.** `who`, `what` aur `times` 1-D integer arrays hain: person `who[j]` ne tool `what[j]` theek `times[j]` baar udhaar liya, aur jo pair wahan nahi hai uska $r = 0$ hai. `Q` tools ki shuruaati table hai, shape `(tools, f)`; ise mat badalna. `P` return karo jiska shape `(people, f)` hai, aakhri `Q`, aur ek list jisme har sweep ke baad ka loss $L$ ho.

Ho sakta hai kisi ne kuch udhaar na liya ho, aur koi tool kabhi na gaya ho. Function ke aas paas ka program cases padhta hai aur result print karta hai.
