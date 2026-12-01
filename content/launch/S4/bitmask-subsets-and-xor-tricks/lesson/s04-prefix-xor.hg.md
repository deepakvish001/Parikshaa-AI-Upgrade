Prefix sums wale chapter ne prefix XOR use kiya tha: `px[i] = a[1] ^ a[2] ^ ... ^ a[i]`, `px[0] = 0` ke saath. Kyunki XOR khud ko undo karta hai, ek stretch ka XOR `px[r] ^ px[l - 1]` hai. l se pehle ka XOR dono me aata hai aur cancel ho jaata hai. Ye section 2 cheezein jodta hai: 1 se n tak ke XOR ka formula, aur stretches ko dekhne ka ek tareeka jo bahut se stretch problems ko pair problems bana deta hai.

**1 se n tak ka XOR.** f(n) = 1 ^ 2 ^ ... ^ n likho, f(0) = 0 ke saath. Values period 4 wale pattern par chalti hain:

| n mod 4 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| f(n) | n | 1 | n + 1 | 0 |

Kyun? 2 padosi 2k aur 2k + 1 dekho. Wo sirf bit 0 par alag hain, to unka XOR 1 hai. Numbers 0 se 3 aise 2 pairs hain, to `0 ^ 1 ^ 2 ^ 3` = 1 ^ 1 = 0. Yahi baat 4 ke multiple se shuru hone wale har 4 ke block par lagti hai. To agar n mod 4 = 3 hai, to 0 se n tak ke numbers poore blocks hain aur f(n) = 0. Baaki har case aakhri poore block ke kuch steps aage hai. n mod 4 = 0 ke liye ye bas n hai. 1 ke liye ye n ^ (n − 1) = 1 hai. 2 ke liye ye 1 ^ n = n + 1 hai, kyunki n even hai aur bit 0 par 0 hai.

Phir run l, l + 1, ..., r ka XOR `f(r) ^ f(l - 1)` hai, wahi prefix idea, table ki jagah f ke saath. Ye 10^18 tak ke r ke liye O(1) me chalta hai, bas `long long` ya `long` use karo.

**Ek stretch prefixes ka ek pair hai.** n values ke liye n + 1 prefixes hain, px[0] se px[n]. l se r tak ka stretch prefix indices ke pair (l − 1, r) se match karta hai, aur uska XOR `px[l - 1] ^ px[r]` hai. To:

- **"XOR 0 wala stretch"** 2 barabar prefix values hain.
- **"XOR k wale stretches ki ginti"** un prefix pairs ki ginti hai jinme `px[i] ^ px[j] = k`. r ko baayen se daayen chalao, har prefix value ka map rakho ki wo kitni baar dikhi, aur px[r] store karne se pehle `seen[px[r] ^ k]` jodo. Khaali prefix ke liye `seen[0] = 1` se shuru karo. Ye prefix sums with hashmap chapter ka map method hai, `-` ki jagah `^` ke saath.
- **"XOR 0 wala sabse lamba stretch"** ginti ki jagah har prefix value ka pehla index rakhta hai. r par khatam hone wala sabse lamba stretch sabse pehle wale barabar prefix ke theek baad shuru hota hai.

Pair wala nazariya ye bhi batata hai ki kitne stretches hain: n(n + 1) / 2, n + 1 prefixes ke pairs ki ginti. n = 2 · 10^5 ke liye ye lagbhag 2 · 10^10 hai, to saare stretches par loop sawaal se bahar hai, aur map ya har bit ki ginti hi raasta hai.

Hal kiya udaharan 3 n = 0 se 11 ke liye f(n) print karta hai aur use ek loop se check karta hai. Ye f(10^18) = 10^18 bhi deta hai, kyunki 10^18 4 ka multiple hai. Phir ye 9 ticket codes leta hai, `5 3 6 2 7 1 4 2 6`, aur XOR 0 wala sabse lamba stretch dhoondhta hai. Prefix values 0, 5, 6, 0, 2, 5, 4, 0, 2 aur 4 hain. Value 0 pehli baar index 0 par dikhti hai aur phir index 7 par, to positions 1 se 7 XOR 0 wala length 7 ka stretch banati hain. Saare stretches par O(n^2) loop bhi yahi kehta hai.

C++ me `map` safe hai. `unordered_map` average me tez hai, par hackers aise inputs bana sakte hain jo use bahut dheema kar dein. Java me kuch 10^5 entries ke liye `HashMap<Integer, Integer>` theek hai.
