**"Main mod ek baar, aakhir me lunga."** Lalach hota hai: sab jodo ya guna karo, phir `total % MOD` print karo. Ye tabhi fail hota hai jab koi value 9.2 · 10^18 ke paar jaaye, aur counting problem me ye kuch hi steps me ho jaata hai. Overflow hui value "sahi jawab, bas bada" nahi hai. Usne apne upar ke bits kho diye, to uska remainder bhi galat hai. C++ me signed overflow undefined behaviour hai, to compiler aas-paas ka code bhi tod sakta hai. Java me ye bina kuch kahe wrap hota hai. Dono tarah aakhri `%` use theek nahi kar sakta.

Ek seedha case: `r = r * 2` aur aakhir me 1 mod se 2^100. 63 doublings ke baad r `long long` range se bahar ho chuka hai, aur aakhri 37 doublings kachre par kaam karti hain. Har step par `r = r * 2 % MOD` ke saath har r 2.1 · 10^9 se neeche rehta hai aur jawab sahi hai: 976371285.

**Iske peeche ka niyam.** 3 niyam kehte hain ki jaldi reduce karna hamesha allowed hai. Der se reduce karna tabhi allowed hai jab beech me kuch overflow na hua ho. To **har** us `+`, `-` aur `*` ke baad reduce karo jo value badha sakta hai. 2 chhoti chhooton safe hain: 1 mod se pehle M se neeche ki kuch values jodna (a + b + c 3.1 · 10^9 se neeche hai), aur mod se pehle `a * b + c`.

**Aur galat maanyataayein.**

- **"Difference ka mod mods ka difference hai."** Sirf `+ MOD` ke baad. (3 − 5) mod 7 5 hai, −2 nahi.
- **"Main mod ke baad divide kar sakta hoon."** n(n + 1)/2 mod M, (n(n + 1) mod M) / 2 nahi hai. n = 44700 ke liye n(n + 1) = 1998134700, jo mod M me 998134693 hai, ek odd number. Use aadha karna 499067346 deta hai, par asli jawab 999067350 hai. 2 ke inverse se guna karo, ya kisi bhi mod se pehle even factor ko aadha karo.
- **"a^(b^c) a^(b · c) hai."** Nahi. (a^b)^c = a^(b · c), par a^(b^c) ek tower hai: 2^(3^2) = 2^9 = 512, jabki (2^3)^2 = 64.
- **"Fermat kisi bhi modulus ke liye chalta hai."** Sirf prime M ke liye, aur sirf aise a ke liye jise M divide na kare.
- **"Exponent ko mod M se reduce karo."** Exponent mod M − 1 se reduce hota hai, kabhi mod M se nahi.
- **"Sabse bada remainder sabse bade jawab ka hai."** Remainders order kho dete hain. Asli values compare karo.
