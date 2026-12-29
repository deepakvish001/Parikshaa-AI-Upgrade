Har meeting `(l, r)` ke liye shuru hone ka sabse chhota time batao.

- `n` spots `n - 1` raaston se jude hain, aur kisi bhi do spots ke beech theek ek raasta hai. Ek raasta 1 minute ka hai.
- `m` keepers hain. Keeper `i` spot `p[i]` par hai; ek spot par kai ho sakte hain.
- Meeting me keepers `l` se `r` bulaye jate hain. **Unme se theek ek ko chhutti milti hai** aur wo nahi aata.
- Baaki sab ek hi pal me ek meeting spot ki taraf chalte hain. Meeting aakhri ke pahunchne par shuru hoti hai.

Chhutti wala keeper aur spot dono tum chunte ho. Agar `l = r`, koi nahi chalta aur jawab 0 hai.

Function `meetingTimes(n, edges, posts, queries)` likho (Python aur C me: `meeting_times`). **Har meeting ka ek time, minutes me, return karo.**
