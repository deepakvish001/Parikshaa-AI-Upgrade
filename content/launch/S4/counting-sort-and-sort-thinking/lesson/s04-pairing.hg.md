Kai problems kehte hain ki 2m items ko m pairs me baanto aur sabse buri jodi ko jitna ho sake achha banao. Pehle sort karo. Tab sabse achhi pairing aksar 2 me se 1 shakal ki hoti hai.

| lakshya | sort ke baad niyam | `58 61 66 74 83 90` ke pairs |
|---|---|---|
| jodi ke andar sabse bada **antar** jitna ho sake chhota | padosi: (a0, a1), (a2, a3), … | (58,61) (66,74) (83,90): sabse bada gap 8 |
| jodi ka sabse bada **total** jitna ho sake chhota | bahar se andar: sabse chhota sabse bade ke saath, (a0, a[n-1]), (a1, a[n-2]), … | (58,90) (61,83) (66,74): sabse bada total 148 |

**Gap ke liye padosi kyun chalte hain.** Ek best pairing lo jisme sabse chhota item a0, a1 ke saath nahi hai. Maano a0 x ke saath hai, aur a1 y ke saath. Partners badal kar (a0, a1) aur (x, y) banao. Gap a1 - a0 zyada se zyada x - a0 hai, kyunki x ≥ a1. x aur y ke beech ka gap x - a0 aur y - a1 me se bade wale se zyada nahi hai, kyunki x aur y dono kam se kam a1 hain. To sabse bura gap nahi badhta. Baaki ke liye bhi yahi karo, aur tum padosi pairing tak pahunch jaate ho bina use kabhi bura kiye. Greedy niyam ko saabit karne ka ye tareeka, "2 chunaav badlo aur dikhao ki ye kabhi bura nahi hota", **exchange argument** kehlata hai. Greedy chapter me tum ise phir use karoge.

**Total ke liye bahar se andar kyun chalta hai.** Ek best pairing lo jisme sabse bada item L, p ke saath hai, aur sabse chhota a0, q ke saath. Partners badal kar (L, a0) aur (p, q) banao. L + a0 ≤ L + p, kyunki a0 sabse chhota hai. p + q ≤ p + L, kyunki L sabse bada hai. To sabse bura total nahi badhta, aur baaki ke liye bhi yahi kadam chalta hai.

**Hal kiya udaharan 3.** Lucknow ke ek akhade ke 6 pehelwanon ka wazan `61 74 58 90 66 83` kg hai. Sort karne par ye `58 61 66 74 83 90` hai. Padosi niyam practice partners deta hai jinka sabse bada gap 8 kg hai. Bahar se andar wala niyam har rickshaw par 2 pehelwan bithata hai, sabse bada total 148 kg. Phir ek brute force 6 logon ko jodne ke saare 15 tareeke aazmaata hai aur wahi 2 best values paata hai. Har niyam doosre lakshya par bura hai: padosi sabse bada total 173 dete hain, aur bahar se andar sabse bada gap 32 deta hai.

> **Note:** 2m logon ko 1 · 3 · 5 · … · (2m - 1) tareekon se joda ja sakta hai. 6 logon ke liye ye 15 hai, par 20 logon ke liye 654729075. Brute force sirf chhote inputs par jaanch hai; sorted niyam O(n log n) hai.
