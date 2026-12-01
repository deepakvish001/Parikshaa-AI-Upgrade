Ab sawaal badalta hai: **total k wala sabse lamba stretch kaunsa hai?** Hum ab bhi `pre - k` dhoondhte hain. Par ab map prefix ka **index** rakhta hai, ginti nahi.

Agar prefix `pre - k` index j par aaya tha, to stretch j+1..r ka total k hai, aur uski length `r - j` hai. Use lamba banane ke liye j jitna ho sake chhota chahiye. To map har prefix ka **pehla** index rakhta hai, aur use kabhi overwrite nahi karta.

```text
first = {0: -1}        # the empty prefix ends just before index 0
pre = 0, best = 0
for r = 0 .. n-1:
    pre += a[r]
    if pre - k in first:
        best = max(best, r - first[pre - k])
    if pre not in first:
        first[pre] = r          # keep the FIRST index only
```

Agar tum har baar `first[pre] = r` likho, to map **aakhri** index rakhta hai. Wo r par khatam hone wala sabse chhota stretch deta hai, sabse lamba nahi. "Sabse chhota" ke liye ye sahi tareeka hai, par "sabse lamba" ke liye bug.

**Hal kiya udaharan 2.** Dehradun ka ek hostel mess students se raat ke khaane ko 1 se 5 tak rating dilwata hai. 12 dinon ki ratings `2 5 3 4 5 4 3 5 4 1 5 4` hain. **Dinon ka wo sabse lamba stretch kaunsa hai jiski average rating theek 4 hai?**

L dinon par 4 ka average matlab 4·L ka total. Har din me se 4 ghatao: `-2 1 -1 0 1 0 -1 1 0 -3 1 0`. Ab sawaal hai "total 0 wala sabse lamba stretch", aur k = 0 ka matlab hai hum `pre` ko hi dhoondhte hain.

Prefixes `-2 -1 -2 -2 -1 -1 -2 -1 -1 -4 -3 -3` hain. Prefix -1 pehli baar din 2 par aata hai aur aakhri baar din 9 par. To din 3 se 9 ka total 0 hai: unki ratings `3 4 5 4 3 5 4` milkar 28 hain, jo 4·7 hai. Jawab 7 din hai.

Program overwrite wala version bhi chalata hai. Wo din 3 se 5 batata hai, length 3: usne har prefix ka sabse naya index rakha aur jaldi wali shuruaat kho di. Saare 78 stretches par brute force 7 se sehmat hai.

> **Note:** "Sabse lamba" ke liye `r - first[pre - k]` wali jaanch `pre` store karne se pehle chalti hai. k = 0 ke saath pehle store karne par 0 length ka stretch milta jo wahin khatam hota hai jahan shuru.
