Matches ke wo pairs gino jinme **pehle** wale match ka score **baad** wale se theek `k` zyada ho.

- `n`: matches ki ginti.
- `score[i]`: match `i` me team ka score, khele jaane ke kram me.

**Drop pair** matlab aisa pair `i < j` jisme `score[i] - score[j] = k` ho. Dono matches ka aas paas hona zaroori nahi.

**Drop pairs ki ginti print karo.**

Function `countDrops(n, k, score)` likho (Python aur C me: `count_drops`) jo ye ginti lautaye.
