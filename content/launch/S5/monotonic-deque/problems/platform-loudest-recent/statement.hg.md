Ek monitor, jo time 0 par chalu hua, `n` announcements log karta hai. Announcement `i` pichhle wale ke `g[i]` seconds baad aata hai (pehla time 0 ke baad) aur uski loudness `v[i]` hai. Yaani wo time `t[i] = g[1] + g[2] + ... + g[i]` par hota hai. Gap `0` bhi ho sakta hai.

Har announcement ke turant baad screen **pichhle `w` seconds ka sabse tez announcement** dikhati hai: `j ≤ i` aur `t[i] − t[j] ≤ w` wale saare `v[j]` me sabse bada. Announcement `i` khud ginta hai, aur theek `t[i] − w` par hua wala bhi.

**Har announcement ke liye screen ka number print karo.**

`loudestRecent(g, v, w)` function likho (Python aur C me: `loudest_recent`) jo ye `n` numbers lautaaye. Window **time** se tay hoti hai, announcements ki ginti se nahi: lambe gap ke baad ek saath kai nikal sakte hain. `w` bada ho to window ke har announcement ko peechhe dekhna bahut slow hai.
