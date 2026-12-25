Ek basketball team ne `n` matches khele. `score[i]` match `i` ka score hai, khele jaane ke kram me. Coach ko **drop pairs** ki ginti chahiye: matches ka aisa pair jisme **pehle** wale match ka score **baad** wale se theek `k` zyada ho. Yaani `i < j` wale wo pairs gino jinme `score[i] - score[j] = k` ho. Dono matches ka aas paas hona zaroori nahi.

**Drop pairs ki ginti print karo.**

Function `countDrops(n, k, score)` likho (Python aur C me: `count_drops`) jo ye ginti lautaye.
