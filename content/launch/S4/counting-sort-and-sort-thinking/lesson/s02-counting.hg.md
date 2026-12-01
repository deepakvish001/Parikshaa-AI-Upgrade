**Saada version.** Marks 0 se MAXV tak ke whole numbers hain. Size MAXV + 1 ka ek array `cnt` banao, 0 se bhara hua. Har mark m padho aur `cnt[m]++` karo. Phir v = 0, 1, …, MAXV par chalo aur v ko theek `cnt[v]` baar print karo. Output sorted hai kyunki v sirf badhta hai.

- Time: n values par 1 pass, phir K = MAXV + 1 mumkin values par 1 pass: O(n + K).
- Memory: count array ke liye O(K).
- Koi comparison nahi, isliye comparison sorts wali n log n ki seema yahan laagu nahi hoti.

**Hal kiya udaharan 1, part A.** 10 me se 12 marks: `7 3 10 7 0 5 3 7 9 5 10 3`. Count array `1 0 0 3 0 2 0 3 0 1 2` hai: ek 0, teen 3, do 5, teen 7, ek 9 aur do 10. Har value ko utni baar likhne se `0 3 3 3 5 5 7 7 7 9 10 10` milta hai.

**Stable version.** Saada version counts se values dobara banata hai, isliye ye sirf tab chalta hai jab value hi poora item ho. **Records** ko chhoti key se sort karne ke liye, jaise students ko house se ya parcels ko zone se, tumhe pata hona chahiye ki output me har key ka block kahan se shuru hota hai:

1. Gino: `c[k]` = kitne records ki key k hai.
2. Prefix sums: `start[0] = 0` aur `start[k] = start[k - 1] + c[k - 1]`. Key k places `start[k]` se `start[k] + c[k] - 1` tak bharti hai.
3. Rakho: records par **baayen se daayen** chalo. Record i ko place `start[key[i]]` par rakho, phir `start[key[i]]` me 1 jodo.

Records baayen se daayen padhe jaate hain, aur har key ka block baayen se daayen bharta hai. Isliye ek hi key wale 2 records input order me nikalte hain. **Stable** ka yahi matlab hai, aur is chapter me aage radix sort ko iski zaroorat hai.

**Hal kiya udaharan 1, part B.** 8 students houses 0 se 3 me hain. Counts `3 1 3 1` hain, to starts `0 3 4 7` hain: house 0 places 0 se 2 bharta hai, house 1 place 3, house 2 places 4 se 6, aur house 3 place 7. Bilal, Esha aur Harsh house 0 me hain, aur wo usi order me nikalte hain, input ke order me.

| values | counting sort use karein? |
|---|---|
| 0 se 100, n = 10^6 | haan: lagbhag 10^6 + 101 steps |
| -500 se 500 | haan, shift ke baad: index `v + 500` lo |
| 10^9 tak | nahi: count array ko 10^9 + 1 cells chahiye, lagbhag 4 GB |
| 10^9 tak, par distinct kam | sort karo, ya pehle values compress karo |

> **Note:** L se R tak ki values ke liye size R - L + 1 wale array me index `v - L` lo, aur index j ko waapas value j + L banao. Shift ke bina negative value array ke bahar padhti hai.
