**Trial division, sahi tareeke se.** 1 number n ko factorize karne ke liye i = 2, 3, 4, ... try karo jab tak `i * i <= n`. Har baar jab i, n ko divide kare, use poora divide kar do aur gino kitni baar: wo ginti i ka exponent hai. Loop khatam hone par agar n abhi bhi 1 se zyada hai, to jo bacha hai wo **1 prime** hai, original n ke √ se bada.

```
for i = 2 while i * i <= n:
    if n % i == 0:
        e = 0
        while n % i == 0: n = n / i; e = e + 1
        record (i, e)
if n > 1: record (n, 1)
```

In 6 lines me 3 baatein chhupi hain.

- **Jab i divide karta hai, wo hamesha prime hota hai.** Jab tak i = 6 aata hai, har 2 aur har 3 divide hoke nikal chuka hota hai, to 6, n ko divide nahi kar sakta. Tum composite i bhi try karte ho, par wo kabhi match nahi karte, to koi prime test nahi chahiye.
- **Bound chhota hota jaata hai.** Test abhi wale n ko padhta hai, jo har division ke saath chhota hota hai. 360 ko 2 tries chahiye: 2^3 aur 3^2 nikalne ke baad n = 5, aur agle i = 4 ke liye 4 · 4 > 5. 10^12 = 2^12 · 5^12 ko 4 chahiye. Dheeme cases primes aur 2 bade primes ke products hain: 999999999989 prime hai aur 999998 tries leta hai, aur 999966000289 = 999983^2 ko 999982 tries lagte hain.
- **i aur i · i 64-bit hain.** 10^12 tak ke n ke saath i 10^6 tak pahunchta hai, aur `i * i` 10^12 tak, `int` se bahut aage. `long long i` ya `long i` likho. Kabhi `i <= sqrt(n)` mat likho: 10^18 ke paas ke n ke liye `double` square root 1 se galat ho sakta hai, aur tab tum ek factor miss karte ho ya 1 zyada test karte ho.

To 10^12 tak ka 1 number lagbhag 10^6 tries leta hai, aur 10^18 tak ka 1 number 10^9 leta, bahut dheema; uske liye Pollard's rho chahiye, baad ke stage ka tareeka.

**10^12 tak bahut saare numbers: sirf primes se divide karo.** q = 2000 numbers ke liye seedha trial division 2000 · 10^6 = 2 · 10^9 tries tak jaata hai. Composite i kabhi match nahi karte, to unhe chhod do: 10^6 tak ke primes ek baar sieve karo, aur sirf unhe try karo. Wo 78498 hain, to worst case 2000 · 78498 ≈ 1.6 · 10^8 saade steps reh jaata hai. Bache hue ka rule wahi hai: p · p ≤ n wale saare primes p ke baad agar n > 1 hai, to wo 1 prime hai.

**10^7 tak bahut saare numbers: SPF table use karo.** Section 2 ki tarah factorization zyada se zyada lagbhag 23 steps ki walk hai. Tool numbers ke size aur unki ginti dekhkar chuno, aadat se nahi.

**Factors se divisors tak.** n = p1^e1 · p2^e2 · ... · pk^ek likho. Ek divisor har prime ke liye p^0 se p^e tak ki ek power chunta hai. To:

- **d(n) = (e1 + 1)(e2 + 1)...(ek + 1).** 360 = 2^3 · 3^2 · 5 ke 4 · 3 · 2 = 24 divisors hain.
- **σ(n) = (1 + p1 + ... + p1^e1) · ... · (1 + pk + ... + pk^ek).** 360 ke liye: 15 · 13 · 6 = 1170.
- **φ(n) = n · (1 − 1/p1) · ... · (1 − 1/pk)**, ya bina fractions ke, `p^(e - 1) * (p - 1)` ka product. 360 ke liye: 4 · 6 · 4 = 96.

Yahi formulas hain jinse hal kiya udaharan 2 apne tables ko check karta hai, saari 10^6 values ke liye ek saath.

**Perfect squares aur exact square root.** n ke divisors ki ginti odd tabhi hoti hai jab n perfect square ho, kyunki sirf tab 1 divisor apne aap se pair banata hai. 10^18 tak ke n ke liye ise test karne ko C++ me `r = (long long) sqrtl(n)` ya Java me `(long) Math.sqrt(n)` lo, aur phir r ko theek karo: jab tak `r * r > n`, 1 ghatao; jab tak `(r + 1) * (r + 1) <= n`, 1 jodo. Fix ke baad r theek ⌊√n⌋ hai, aur n square hai jab `r * r == n`. 10^18 ke paas akeli `double` value kaafi nahi hai.

**Legendre ka formula: n! ke andar ke primes.** p, n! = 1 · 2 · ... · n ko kitni baar divide karta hai? p ka har multiple 1 factor deta hai: unme se ⌊n/p⌋. p^2 ka har multiple 1 aur deta hai: ⌊n/p^2⌋. Phir p^3, aur aage:

**n! me p ka exponent = ⌊n/p⌋ + ⌊n/p^2⌋ + ⌊n/p^3⌋ + ...**

100! aur p = 2 ke liye: 50 + 25 + 12 + 6 + 3 + 1 = 97. n! ke aakhir ke zeros jo tumne stage S2 me gine the, wo p = 5 ke liye yahi formula hai, kyunki 2s hamesha zyada hote hain. Ise **n ko divide karke** nikalo, p^k banakar nahi: `while (n > 0) { n /= p; e += n; }`. n = 10^18 aur 10^6 ke paas ke p ke liye p^k banana 3 steps ke baad overflow karta hai; divide karna kabhi nahi. Iski cost lagbhag log_p n steps hai, p = 2 aur n = 10^18 ke liye 60.

**Hal kiya udaharan 4** 6 numbers ko trial division se factorize karta hai aur print karta hai ki har ek ne kitne tries liye, phir 100! ke liye Legendre ke formula ko 1 se 100 tak har ek me p ginne se check karta hai, aur (10^18)! par khatam karta hai: 2 ka exponent 999999999999999976 hai, jo 10^18 − 24 hai, kyunki p = 2 ke liye formula hamesha n minus n ke 1 bits ki ginti deta hai.
