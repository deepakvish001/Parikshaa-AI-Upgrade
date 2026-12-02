- **Tool input dekhkar chuno.** 10^12 tak 1 number: √n tak trial division. 10^6 ya 10^7 tak bahut saare numbers: ek baar sieve, phir look-ups. 10^12 tak bahut saare numbers: 10^6 tak ke 78498 primes se trial division. N tak har x ki ek value: multiples walk. 10^18 tak n: ek formula ya gcd.
- **Sieve.** Sirf primes, `p * p` se, `p * p > N` par stop, 64-bit products. Lagbhag N ln ln N, 10^7 par har number par 2.28 baar kaatna. `vector<char>` ya `vector<bool>`, `boolean[]`. Prefix counts `cnt[r] - cnt[l - 1]`. 1 prime nahi hai.
- **SPF sieve.** `spf[j] = p` sirf tab set karo jab wo abhi bhi 0 ho; bache hue `spf[x] = x` lete hain. `spf[x]` se divide karke factorize karo: zyada se zyada lagbhag log2 x steps. 10^7 par 40 MB `int`.
- **Multiples walk.** `for d: for j = d, 2d, ...`: saare x ke liye d(x) aur σ(x), N ln N me. φ: primes par `phi[j] -= phi[j] / p`, N ln ln N.
- **gcd.** gcd(a, b) = gcd(a, b − a), to list ka gcd a1 aur differences ka gcd hai; sab me x jodne se differences nahi badalte. gcd(0, x) = x. Prefix aur suffix gcd: l se r ke bahar `gcd(pre[l - 1], suf[r + 1])` hai.
- **lcm.** `a / g * b`. Agar ye cap C ke paar ja sakta hai, to pehle `a / g > C / b` test karo, ya `__int128` ya `Math.multiplyHigh` use karo.
- **Trial division.** 64-bit i ke saath `for (i = 2; i * i <= n; i++)`, har factor ko poora divide karo, bound chhota hota hai, bacha hua n > 1 1 prime hai.
- **Formulas.** n = p1^e1 · ... · pk^ek: d = (e1 + 1)...(ek + 1), σ = (1 + p + ... + p^e) ka product, φ = p^(e − 1)(p − 1) ka product. Odd d(n) matlab perfect square; `sqrtl` ko ±1 se fix karo.
- **Legendre.** n! me p ka exponent = ⌊n/p⌋ + ⌊n/p^2⌋ + ...; `n /= p; e += n` se nikalo taaki kuch overflow na ho.

**Revision card.** Neeche ka card poora chapter rakhta hai. Back dhak do aur practice set se pehle use yaad se bolo.

**Aage.** Practice problems har tool ko ek ya do baar use karte hain: bahut saare n ke liye prime counts, `spf` se factorization, bahut saari queries ke liye d aur σ, 1 element ke bina gcd, cap ke saath lcm, 10^12 tak ke numbers ka factorization, reduced fractions, 10^18 tak perfect squares, differences ka gcd, prime gaps, segmented sieve, ek pair ka sabse bada gcd, 10^12 tak d ka jod, kisi bhi m ke liye Legendre, square products aur alag prime factors ki ginti. Uske baad aata hai modular arithmetic aur fast power: "modulo 10^9 + 7" wale jawab, aur log b steps me a^b.
