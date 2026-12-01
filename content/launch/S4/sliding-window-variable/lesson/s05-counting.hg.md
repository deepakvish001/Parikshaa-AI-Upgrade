Kuch sawaal "sabse lamba kaunsa?" ki jagah "kitne stretches?" poochhte hain. Window inhe bhi ginti hai.

Rule lo "zyada se zyada k AC coaches". Har `r` ke liye, shrink ke baad, `a[l .. r]` `r` par khatam hone wala sabse lamba achha stretch hai. `r` par khatam hone wala har chhota stretch iske andar hai, to wo bhi achha hai. Ye starts `l` se `r` tak hain: **`r - l + 1`** achhe stretches. Har `r` ke liye `r - l + 1` jodo, aur tumhe atMost(k) milta hai.

"Exactly k" monotone nahi hai. Ek achhi window badhne par bhi buri ho sakti hai (bahut zyada) aur sikudne par bhi (bahut kam). Isliye do baar gino:

**exactly(k) = atMost(k) - atMost(k - 1)**

Zyada se zyada k wale har stretch me ya to theek k hain, ya zyada se zyada k - 1. 2nd group ghataa do, aur 1st bachta hai.

Ek train me 9 coaches hain: `0 1 0 0 1 1 0 1 0`, jahan 1 AC coach hai aur 0 sleeper. Ek baraat ko saath-saath ke coaches ka ek block chahiye jisme theek k AC coaches hon. **Worked example 3** atMost(2) = 31 aur atMost(1) = 21 paata hai, to exactly 2 se 10 blocks milte hain. k = 1 ke liye ye 21 - 6 = 15 hai. Saare 45 blocks par brute force bhi yahi kehta hai.

k = 0 ke liye formula ko atMost(-1) chahiye. Kisi block me 0 se kam AC coaches nahi hote, to atMost(-1) = 0.

> **Note:** n = 10^5 ke liye lagbhag 5·10^9 stretches hain, jo 2^31 - 1 se aage hai. Ginti `long long` ya `long` me rakho.
