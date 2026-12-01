Itarsi Junction ke platform 3 par ek noise monitor laga hai. Wo har public announcement ko do numbers ke saath log karta hai: pichhle announcement ke baad kitne seconds beete, aur ye wala kitna tez tha, decibels me. Monitor time 0 par chalu hua tha, to pehla gap wahin se ginta hai. Do announcements ek hi second me ho sakte hain (gap `0`), do alag speakers se.

To announcement `i` time `t[i] = g[1] + g[2] + ... + g[i]` par hota hai aur uski loudness `v[i]` hai.

Har announcement ke turant baad screen **pichhle `w` seconds ka sabse tez announcement** dikhati hai: saare announcements `j ≤ i` jinke liye `t[i] − t[j] ≤ w`, unme sabse bada `v[j]`. Announcement `i` khud hamesha ginta hai, aur theek `t[i] − w` par hua har announcement bhi.

**Har announcement ke liye screen par dikha number print karo.**

Function `loudestRecent(g, v, w)` likho (Python aur C me: `loudest_recent`) jo ye `n` numbers lautaye. Window **time** se tay hoti hai, announcements ki ginti se nahi: ek lambe shaant gap ke baad kai announcements ek saath window se bahar ho sakte hain. Jab `w` bada ho, window ke har announcement ko peeche mud kar dekhna bahut dheema hai.
