**Frequency map** rakhta hai ki har value kitni baar aayi. Input par 1 pass use bana deta hai. C++ me `freq[x]++` likho, kyunki nayi key 0 se shuru hoti hai. Java me `freq.merge(x, 1, Integer::sum)` likho.

Us pass ke baad kai sawaalon ko map par sirf 1 walk chahiye, aur map me zyada se zyada n keys hain:

| sawaal | map se kya padhna hai |
|---|---|
| kitni alag values? | `freq.size()` |
| theek ek baar aayi values | ginti 1 wali keys |
| repeat hone wali values | ginti 2 ya zyada wali keys |
| sabse zyada aane wali value | sabse badi ginti wali key, tie niyam ke saath |
| majority, aadhe se zyada | top ginti c, agar 2·c > n |

Tum top value ko gintee wale pass ke **dauraan** bhi rakh sakte ho. x ki nayi ginti increment ke turant baad pata hai: C++ me `int c = ++freq[x];`, aur Java me `int c = freq.merge(x, 1, Integer::sum);`, kyunki `merge` nayi value lautata hai. Agar c sabse achhi ginti ko peeche chhod de, ya chhote x ke saath barabar ho, to x top ban jaata hai.

**Hal kiya udaharan 2.** Chennai ki ek college canteen har lunch par 12-digit card number log karti hai. Aise numbers array index banne ke liye bahut bade hain, to hum `reserve` ke saath `unordered_map<long long, int>` lete hain, aur Java me `HashMap<Long, Integer>`.

- Monday ko 7 lunches. Card 900000000017 4 baar aata hai. 2·4 = 8 > 7, to ye majority hai. 3 cards distinct hain, aur 1 card sirf ek baar aaya.
- Tuesday ko phir 7 lunches. 3 cards me se har ek 2 baar aata hai. Tie niyam sabse chhota number chunta hai, 100000000123. 2·2 = 4 7 se zyada nahi, to koi majority nahi.

Repeat hone wale cards ki list print se pehle sort hoti hai. Hash map apni keys kisi tay kram me nahi chalta, aur wo kram runs, compilers aur Java versions ke beech badal sakta hai. Jab jawab kram me chahiye, tab kabhi seedha `unordered_map` ya `HashMap` se print mat karo.

> **Note:** Majority ka matlab **aadhe se zyada** hai: 2·c > n. Theek aadha majority nahi hai. C++ me `2LL * c > n` ya Java me `2L * c > n` compare karo, taaki na kuch overflow ho aur na `n / 2` se kuch round ho.
