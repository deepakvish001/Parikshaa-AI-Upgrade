**S2 se recap.** Tumne recursion se fast power likha tha: a^b = (a^(b/2))^2, aur b odd ho to 1 aur a se guna. Har call b ko aadha karti hai, to lagbhag log2 b calls lagti hain. Wo version sahi hai, aur hal kiya udaharan 2 use check ki tarah rakhta hai. Zyaadatar contest code uski jagah loop use karta hai: koi recursion nahi, aur invariant se ek chhota proof.

**Idea: b ke bits.** b ko binary me likho. 45 = base 2 me 101101 = 32 + 8 + 4 + 1, to a^45 = a^32 · a^8 · a^4 · a^1. Powers a, a^2, a^4, a^8, a^16 aur a^32 squaring se aati hain, har ek 1 squaring. To b ke bits ko sabse neeche wale se padho. `base` = a^(2^i) rakho, har step par use square karo, aur jab bit i 1 ho to use `result` me guna karo.

```
powMod(a, b, m):
    base = a % m, result = 1 % m
    while b > 0:
        if b is odd: result = result * base % m
        base = base * base % m
        b = b / 2            (drop the lowest bit)
    return result
```

**Invariant.** Har loop ki shuruaat me result · base^b ≡ a^b (mod m), result, base aur b ki current values ke saath. Shuru me ye 1 · a^b padhta hai. Agar b odd hai, b = 2k + 1, to result · base^(2k + 1) = (result · base) · (base^2)^k: naya result hai result · base, naya base hai base^2, aur naya b hai k. Agar b even hai, b = 2k, to base^(2k) = (base^2)^k: sirf base aur b badalte hain. Dono tarah product wahi rehta hai. Loop b = 0 par khatam hota hai, jahan base^0 = 1, to result hi a^b hai. Yahi poora proof hai, aur interview me yahi bolna hai.

**Cost.** Har loop me b 1 bit khota hai, to loop har bit ke liye ek baar chalta hai: b = 10^18 ke liye 60 baar, kyunki 2^59 < 10^18 < 2^60. Har loop 1 squaring karta hai, plus har 1 wale bit ke liye 1 aur multiplication. 10^18 me 24 bits 1 hain, to kul 60 + 24 = 84 multiplications. Hal kiya udaharan 2 theek 84 ginta hai. Seedha loop `r = r * a % m`, b baar, 10^18 maangta.

**3 details.**

- `result = 1 % m`, 1 nahi. Jab m = 1 ho to har jawab 0 hai, to a^0 mod 1 ko 0 print karna chahiye. Hal kiya udaharan 2 `2^0 mod 1 = 0` print karta hai.
- Pehle `base = a % m`. a 10^18 ho sakta hai, aur `a * a` overflow karega.
- Har `*` se pehle dono factors m se neeche hain, to har product m^2 se neeche hai. Ye lagbhag 3 · 10^9 tak ke m ke liye `long long` me fit hota hai. 10^9+7 ke liye ye zyada se zyada lagbhag 1.0 · 10^18 hai.

**Hal kiya udaharan 2** 3^45 mod M = 644897553 print karta hai, 3^(10^18) mod M uske 84 multiplications ke saath, aur loop ko 1000 pseudo-random pairs par S2 wale recursion se check karta hai: saare 1000 par dono milte hain.

**10^18 tak ke moduli: mulmod.** Agar m 10^18 ke paas hai, to m se neeche ki 2 values ka guna lagbhag 10^36 hota hai, aur `a * b % m` `unsigned long long` me bhi overflow karta hai. 2 ilaaj hain.

- **C++: `__int128`.** `(long long) ((__int128) a * b % m)` product 128 bits me karta hai, jahan 10^36 aaram se fit hota hai. 1 line aur tez. `__int128` GCC aur Clang ka extension hai. Har bade judge me hai, par MSVC me nahi.
- **Java, ya kahin bhi: double-and-add.** Multiplication ke liye wahi karo jo binary exponentiation powers ke liye karta hai. b ke bits padho, doubling se a, 2a, 4a, ... mod m rakho, aur unhe result me jodo. Har value 2m se neeche rehti hai, lagbhag 2 · 10^18, to seedha `long` safe hai. Har product par lagbhag 60 additions lagte hain, to ek power lagbhag 60 · 60 steps leti hai. Ye dheema hai, par hazaaron queries ke liye theek. Java me `Math.multiplyHigh(a, b)` bhi hai, product ke upar ke 64 bits, par usse remainder nikaalne me dhyaan lagta hai; doubling loop sahi likhna aasaan hai.

Hal kiya udaharan 2 prime P = 10^18 + 9 ke saath khatam hota hai: C++ `__int128` ke saath, Java double-and-add ke saath, aur output same. Wo 2^(P − 1) mod P = 1 check karta hai (Fermat ki theorem, division wale section me) aur (P − 1) · (P − 1) mod P = 1, kyunki P − 1 ≡ −1.

**Yahi loop matrices par bhi chalta hai.** Loop ko sirf ek associative product aur ek aisi value chahiye jo 1 ka kaam kare. Square matrices ke liye wo value identity matrix hai. w(n) = w(n − 1) + 2w(n − 2) + 3w(n − 3) jaisi linear recurrence 1 matrix product se 1 step aage badhti hai:

```
[w(k+1)]   [1 2 3] [w(k)  ]
[w(k)  ] = [1 0 0] [w(k-1)]
[w(k-1)]   [0 1 0] [w(k-2)]
```

To w(n) start [w(2), w(1), w(0)] par T^(n − 2) lagaane se aata hai, aur T^(n − 2) 3 × 3 matrix par binary exponentiation hai: har matrix product me 27 multiplications, aur n = 10^18 ke liye lagbhag 100 products. Hal kiya udaharan 4 theek yahi karta hai. Fibonacci 2 × 2 wala case hai.
