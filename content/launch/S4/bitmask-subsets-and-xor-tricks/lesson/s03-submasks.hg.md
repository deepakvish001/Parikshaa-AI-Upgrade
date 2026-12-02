m ka **submask** ek aisa mask s hai jisme sirf wahi bits hain jo m me hain: `(s & m) == s`. Sets ki tarah, s subset m ka ek subset hai. Mask 13 = `1101` me 3 set bits hain, to iske 2^3 = 8 submasks hain. 3 me se har item ya to andar hai ya bahar.

Tum saare 2^n masks par loop chala kar `(s & m) == s` wale rakh sakte ho. Jab m me kam bits hon to ye time barbaad karta hai. Standard loop sirf submasks par jaata hai, sabse bade se neeche:

`for (int s = m; ; s = (s - 1) & m) { use(s); if (s == 0) break; }`

**`(s - 1) & m` agla chhota submask kyun deta hai?** 1 ghataane se s ka sabse neeche ka set bit 0 ban jaata hai aur uske neeche ka har bit 1. Phir m ke saath AND wo bits phenk deta hai jo m me nahi hain. m ke bits ko ek chhote counter ke akele digits samjho. `s - 1` us chhote counter ko 1 se neeche ginta hai, aur AND kachra hata deta hai. m = 13 ke liye loop 13, 12, 9, 8, 5, 4, 1 aur 0 deta hai. Binary me: `1101`, `1100`, `1001`, `1000`, `0101`, `0100`, `0001`, `0000`. Ye m ke 3 bits par 7, 6, 5, 4, 3, 2, 1, 0 ulti ginti hai.

**Khaali submask par dhyan do.** Loop `for (s = m; s > 0; s = (s - 1) & m)` chhota hai par 0 se pehle ruk jaata hai, to 8 me se sirf 7 par jaata hai. Kabhi kabhi yahi chahiye, jaise jab tumhe non-empty groups chahiye. Jab 0 bhi chahiye, `break` wala roop use karo. Condition `s >= 0` mat likho: 0 ke baad `(0 - 1) & m` phir se m hai, aur loop kabhi khatam nahi hota.

**Supermasks.** n bits ke andar jo masks m ko rakhte hain unka apna loop hai: `for (s = m; s < (1 << n); s = (s + 1) | m)`. n = 4 ke saath m = 5 = `0101` ke liye ye 5, 7, 13 aur 15 deta hai.

**Saare masks ke saare submasks ki cost 3^n hai.** Ek aam pattern hai: har mask m ke liye, m ke har submask s ke liye, kuch karo. Kitne (m, s) pairs hain? 1 item dekho. Wo ya to s me hai (aur isliye m me), ya m me hai par s me nahi, ya m me nahi hai. n items me se har ek ke 3 choices, to kul 3^n pairs. Ye 2^n · 2^n = 4^n nahi hai, kyunki s, m se bandha hai.

| n | 3^n | kya tez hai? |
|---|---|---|
| 12 | 531441 | haan |
| 15 | 14348907 | haan |
| 18 | 387420489 | sirf bahut chhoti loop body ke saath |
| 20 | 3486784401 | nahi |

To "saare masks ke saare submasks" lagbhag n = 15 se 17 tak theek hai. n = 20 ke liye ye bahut dheema hai. Us case ko SOS DP chahiye, baad ke stage se.

Hal kiya udaharan 2 13 ke submasks list karta hai, dikhata hai ki `s > 0` wala loop unme se 7 par jaata hai, 4 bits me 5 ke supermasks list karta hai, aur k = 3, 6, 9 aur 12 bits ke liye double loop ke steps ginta hai. Gintiyan 27, 729, 19683 aur 531441 hain, har baar theek 3^k.
