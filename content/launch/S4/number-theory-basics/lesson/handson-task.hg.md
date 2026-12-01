Ek hostel me lockers 2 se 10^6 tak numbered hain. Warden locker x ka code uska **smallest prime factor** rakhta hai: locker 9 ko code 3 milta hai, locker 10 ko 2, aur 7 jaise prime locker ko uska apna number. Har query ek number n batati hai.

**Har query ke liye lockers 2 se n tak ke codes ka jod print karo.**

Input me pehli line par q hai, phir q lines jinme 1 number n hai. 1 ≤ q ≤ 10^5 aur 2 ≤ n ≤ 10^6. q lines print karo.

n = 10 ke liye lockers 2 se 10 ke codes 2, 3, 2, 5, 2, 7, 2, 3 aur 2 hain, to 28 print karo. n = 2 ke liye 2 print karo, aur n = 6 ke liye 14.

Is chapter ka tool use karo. SPF sieve se 10^6 tak har x ke liye `spf[x]` ek baar banao: har prime ko `p * p` se shuru karo, `spf[j] = p` sirf tab set karo jab wo abhi bhi 0 ho, aur har us x ko jahan koi nahi pahuncha `spf[x] = x` do. Phir `total[n] = total[n - 1] + spf[n]` ek baar banao, aur har query ka jawab ek look-up se do. n = 10^6 ke liye jod lagbhag 3.8 · 10^10 hai, 2^31 − 1 ke paar, to `total` ko `long long` me rakho. Starter input padhta hai; jo line 0 print karti hai use badlo.
