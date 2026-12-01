Boys hostel ke common room me `n` dost **antakshari** khelte hain, `1` se `n` tak numbered aur isi kram me ek circle me baithe (dost `n` ke baad phir dost `1` aata hai). Har round, koi jo bahar ho chuka hai ek chit padhta hai jis par ek number `k` likha hai.

Ginti us dost se shuru hoti hai jiski baari hai, jo "1" bolta hai; daayen wala agla dost "2" bolta hai, aur aise hi circle me aage. Jo dost `k` bolta hai wo circle **chhod deta** hai. Agla round nikle hue dost ke theek baad wale dost se shuru hota hai. Round 1 dost `1` se shuru hota hai. Chits `k_1, k_2, ..., k_n` hain, har round ki ek, to `n` rounds ke baad sab nikal chuke hote hain; aakhri nikalne wala dost winner hai.

**Dost jis kram me nikalte hain wo print karo.**

Chits ke numbers bahut bade ho sakte hain (`10^9` tak), par `r` doston ka circle har `r` steps me dohrata hai. Aur jo seat daayen `m` jagah aage hai wahi baayen `r - m` jagah peeche bhi hai. Chits aisi chuni gayi hain ki agar tum hamesha **chhota** raasta chalo, to saare rounds ka kul walk zyada se zyada `2 · 10^6` steps hai.

Ek function `leaveOrder(n, chits)` likho (Python aur C me: `leave_order`) jo kram lautaye. Circle ko ek **circular doubly linked list** me rakho (arrays me, dost `p` ke liye `nxt[p]` aur `prv[p]`), taaki tum dono taraf chal sako aur ek dost ko O(1) me hata sako.

> **Note:** Agar `k` bache doston ka multiple plus 1 hai (jaise `k = 1`), to ginti shuru karne wala dost nikalta hai. Agar `k` bache doston ka multiple hai, to uske theek pehle wala dost (uske baayen) nikalta hai.
