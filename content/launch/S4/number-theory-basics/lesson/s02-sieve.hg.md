**Idea.** 2 se N tak har number likho. Sabse chhota, 2, prime hai. 2 ke har multiple ko kaat do. Agla number jo kata nahi hai, 3, prime hi hoga, kyunki koi chhota prime use divide nahi karta. Uske multiples kaat do. Aise hi chalte raho. Jab khatam ho, to jo numbers bache hain wo theek primes hain. Ye hai **sieve of Eratosthenes**.

```
composite[0..N] = all false
for p = 2 while p * p <= N:
    if composite[p]: skip               (only primes cross off)
    for j = p * p, p * p + p, ... while j <= N:
        composite[j] = true
the primes are the x >= 2 with composite[x] false
```

**2 details ise tez banaati hain, aur dono p · p ke baare me hain.**

- **Andar ka loop p · p se shuru hota hai, 2p se nahi.** p = 7 lo. Iske multiples 14, 21, 28, 35 aur 42 hain 7 guna 2, 3, 4, 5 aur 6, to har ek ka ek prime factor 7 se chhota hai, aur us chhote prime ne use pehle hi kaat diya. 7 ka pehla multiple jise kisi ne abhi tak nahi kaata, wo 7 · 7 = 49 hai.
- **Bahar ka loop p · p > N hote hi ruk jaata hai.** Ek composite x ≤ N ke 2 factors hote hain, aur chhota wala zyada se zyada √x hai. To uska ek prime factor ≤ √N hai, aur ek prime ≤ √N use pehle hi kaat chuka hai. √N se upar ke primes ke paas karne ko kuch nahi bacha.

`p * p` ko 64-bit me likho, C++ me `long long` aur Java me `long`. N = 10^7 ke liye values chhoti rehti hain, par 2^31 ke paas wale N ke saath yahi loop p = 46341 par `int` overflow karta hai, aur tab rukne ka test bekaar ho jaata hai.

**Cost: lagbhag N log log N.** Prime p lagbhag N / p numbers kaatta hai, to total N · (1/2 + 1/3 + 1/5 + 1/7 + ...) hai, sirf primes par ek jod. Ye jod ln ln N ki tarah badhta hai, jo bahut chhota hai: N = 10^7 ke liye lagbhag 2.8. Hal kiya udaharan 1 ise ginta hai: 10^7 tak ka sieve 22850051 baar kaatta hai, har number par 2.28. 2p se shuru hone wala loop 29465738 baar kaatta. Dono tarah ye N ka kuch guna hai, C++ ya Java me ek second ka chhota hissa.

**Memory.** Har number ke liye 1 flag chahiye. C++ me `vector<char>` har number ke 1 byte leta hai, to 10^7 numbers 10 MB lete hain. `vector<bool>` ek byte me 8 flags bhar deta hai, 1.25 MB, aur har access par thoda dheema hai par cache ke liye behtar; dono theek hain. Java me `boolean[]` har number ka 1 byte leta hai. 10^7 entries ka `int` array 40 MB leta hai, to aise 3 arrays rakhne se pehle socho.

**n tak ke primes, bahut saare n ke liye.** Flags taiyaar hone ke baad `cnt[x]` banao, yaani ≤ x primes ki ginti, 1 pass me: `cnt[x] = cnt[x - 1] + (x is prime)`. Phir "≤ n kitne primes hain" `cnt[n]` hai, aur "[l, r] me kitne primes hain" `cnt[r] - cnt[l - 1]` hai, prefix sums chapter wala pattern. 1 prime nahi hai: ginti x = 2 se shuru karo.

**Smallest-prime-factor sieve.** Flag se zyada store karo. `spf[x]` wo sabse chhota prime ho jo x ko divide karta hai. Yahi loop ise bharta hai: jab prime p, j tak pahunche aur `spf[j]` abhi bhi 0 ho, to `spf[j] = p` set karo. Kyunki primes badhte order me aate hain, j tak pahunchne wala pehla prime hi sabse chhota hai. Har x jahan koi prime nahi pahuncha, khud prime hai, to `spf[x] = x` set karo.

Ab **factorization ek walk hai**: x = 24 ka `spf` 2 hai, to divide karo: 12. `spf[12]` = 2: 6. `spf[6]` = 2: 3. `spf[3]` = 3: 1. To 24 = 2^3 · 3. Har step x ko kam se kam 2 se divide karta hai, to 10^6 tak ke number ko zyada se zyada 19 steps chahiye, kyunki 2^20 > 10^6. 10^5 queries ke saath ye 2 · 10^6 steps se kam hai, jabki har query par trial division 10^8 tak le sakta hai. Keemat memory hai: `spf` ek `int` array hai, 10^6 ke liye 4 MB aur 10^7 ke liye 40 MB.

**Hal kiya udaharan 1** 10^7 tak sieve karta hai, 10, 100, ..., 10^7 tak ke primes ki ginti print karta hai (4, 25, 168, 1229, 9592, 78498 aur 664579) aur prefix counts se 10^6 aur 2 · 10^6 ke beech ke primes, aur 2 starting points ki tulna karta hai.

**Multiples walk: har x ki ek value.** Sieve ka ek judwa idea hai jise primes ki zaroorat nahi. Har x ke liye "x ko kya divide karta hai?" poochhne ki jagah ulta poochho: "d kis x ko divide karta hai?". Jawab hai d, 2d, 3d, aur aage. To:

```
for d = 1 to N:
    for j = d, 2d, 3d, ... while j <= N:
        cnt[j] += 1          (d is a divisor of j)
        sum[j] += d
```

Iske baad `cnt[x]` d(x) hai, yaani x ke divisors ki ginti, aur `sum[x]` σ(x) hai, unka jod, ek saath **har** x ≤ N ke liye. Kaam N/1 + N/2 + ... + N/N hai, lagbhag N ln N: N = 10^6 ke liye 13970034 steps. Ye harmonic sum tumne stage S3 me dekha tha. Har x ko alag se √x tak check karne me lagbhag 6.7 · 10^8 lagte.

Yahi walk **sirf primes** par Euler ka φ(x) deta hai, yaani 1 se x tak ke wo numbers jo x ke saath koi factor share nahi karte. `phi[x] = x` se shuru karo. Har prime p, aur p ke har multiple j ke liye, `phi[j] -= phi[j] / p` karo: j tak ke numbers me se p me 1 hissa p ke multiples hain, aur wo hata diye jaate hain. Primes ka order maayne nahi rakhta, aur division hamesha poora hota hai. Ye walk N/2 + N/3 + N/5 + ... hai, lagbhag N ln ln N, N = 10^6 ke liye 2853708 steps.

> **Note:** σ(x), x se bada hai. x ≤ 10^6 ke liye sabse bada σ kuch million hai, to `int` chal jaata, par σ ke jod, ek range par d ke jod, ya 10^7 aur usse aage ke x ke liye σ tezi se badhte hain. Jod ke liye `long long` ya `long` lo, aur tumhe kabhi check nahi karna padega.

**Hal kiya udaharan 2** 10^6 tak har x ke liye `spf`, d, σ aur φ banata hai, unhe 8 numbers ke liye print karta hai, sabse zyada divisors wala x dhoondhta hai (720720, 240 ke saath), aur 10^6 me se har value ko section 4 ke uske factorization wale formulas se check karta hai. Jo disagreements ki ginti wo print karta hai, wo 0 hai.
