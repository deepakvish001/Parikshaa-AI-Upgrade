`n` control towers hain. Tower `i` har plane ko hamesha tower `nxt[i]` ko saunpta hai (wo khud bhi ho sakta hai), aur ek hand-over me ek minute lagta hai.

Plane A minute `0` par tower `a` se chalta hai aur har minute aage saunpa jaata hai. Plane B minute `w` tak tower `b` par khada rehta hai, aur tabhi aage saunpa jaana shuru hota hai: minute `t ≤ w` par wo abhi bhi `b` par hai, aur minute `w + 1` par `nxt[b]` par.

**Har sawaal `a b w` ke liye wo pehla minute batao jab dono planes ek hi tower par hon.** Agar aisa kabhi na ho, to jawab `-1` hai.

Function `meetingMinutes(n, nxt, queries)` likho (Python aur C me: `meeting_minutes`) jo har sawaal ka ek jawab lautaye.
