Har sawaal ke liye wo pehla minute nikaalo jab do planes ek hi tower par hon.

`n` towers hain. Tower `i` plane ko hamesha tower `nxt[i]` ko deta hai (wo khud bhi ho sakta hai), aur ek hand-over me ek minute lagta hai.

Plane A minute `0` par tower `a` se shuru hota hai aur har minute aage diya jaata hai. Plane B minute `w` tak tower `b` par rukta hai, uske baad chalta hai: minute `t ≤ w` par wo `b` par hi hai, aur minute `w + 1` par `nxt[b]` par.

**Har sawaal `a b w` ke liye pehla minute lautao jab dono planes ek tower par hon**, ya `-1` agar aisa kabhi na ho.

Function `meetingMinutes(n, nxt, queries)` likho (Python aur C me: `meeting_minutes`) jo har sawaal ka ek jawab lautaye.
