- **Mask = subset.** Bit i item i hai, 0 se. Masks 0 se 2^n − 1 saare subsets hain. Inpar `for (m = 0; m < (1 << n); m++)` se loop chalao.
- **Cost.** 2^20 ≈ 10^6. n ≤ 20 ke liye n · 2^n theek hai. Har mask par 1 step lagbhag n = 25 tak theek hai.
- **2^n me subset sums.** `low = m & -m`, i = uska index, `sum[m] = sum[m ^ low] + w[i]`. `sum[0] = 0` ke saath m = 1 se shuru karo.
- **Submasks.** `for (s = m; ; s = (s - 1) & m) { ...; if (s == 0) break; }`. `s > 0` wala loop khaali wala chhod deta hai. Saare masks ke saare submasks: 3^n, lagbhag n = 15 se 17 tak theek.
- **Prefix XOR.** `px[0] = 0`, stretch l se r `px[r] ^ px[l - 1]` hai. Ek stretch prefixes ka ek pair hai. XOR k wale stretches map aur `seen[0] = 1` se gino.
- **1 se n tak ka XOR.** n mod 4 = 0, 1, 2, 3 ke liye n, 1, n + 1, 0. Phir l se r `f(r) ^ f(l - 1)` hai.
- **Upar se greedy.** 2^b > 2^b − 1. Upar ke bit se neeche `ans | (1 << b)` try karo aur rakho jab kisi valid choice me wo ho.
- **Har bit alag.** Pairs: AND ones(ones − 1)/2, OR saare pairs minus zeros(zeros − 1)/2, XOR ones · zeros, guna 2^b. Stretches: 0s ya 1s ke runs gino, ya prefix bits. Totals 64-bit me.
- **Gray code.** `g = i ^ (i >> 1)`, har step 1 bit, wo bit `ctz(i)` par. Waapas: saare right shifts ka XOR.

**Revision card.** Neeche ka card poora chapter rakhta hai. Practice set se pehle peechha dhak do aur use yaad se bolo.

**Aage.** Practice problems har idea ko ek ya do baar use karte hain: masks decode karna, range XOR, 1 se n tak ka XOR, submasks list karna, queries ke saath subset sums, saare pairs aur saare stretches par jod, greedy AND, Gray code, aur stretches ke sabse chhote ya alag ORs. Uske baad number theory ki neev aati hai: divisibility, primes, GCD aur modular arithmetic.
