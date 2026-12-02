Basics tum pehle hi mil chuke ho. Stage S2 me tumne `i * i <= n` tak divisors try karke check kiya ki 1 number prime hai ya nahi, Euclid ke rule `gcd(a, b) = gcd(b, a % b)` se gcd nikala, lcm ko `a / gcd(a, b) * b` likha taaki overflow na ho, aur divisors ko pairs (i, n / i) me list kiya. Stage S3 me tumne dekha ki multiples par loop, n/1 + n/2 + ... + n/n steps, sirf O(n log n) leta hai. Ye sab yaad rakho. Ye chapter wahin se shuru hota hai jahan wo ruka tha.

S2 ke tools **1 number** par kaam karte hain. Contest problems shayad hi kabhi 1 number dete hain. Wo dete hain **bahut saare numbers, ek poori range, ya 1 bahut bada number**:

- "q ≤ 10^5 queries, har x ≤ 10^6: x ko factorize karo." Trial division har query par 1000 tak tries leta hai, to kul 10^8. Ek baar bana table har query ka jawab lagbhag 20 steps me deta hai.
- "1 se 10^6 tak har x ke liye uske divisors ki ginti nikalo." Har x ko √x tak check karna lagbhag 6.7 · 10^8 steps hai. Har d ke multiples par chalna 1.4 · 10^7 hai.
- "n ≤ 10^18." Ab √n bhi 10^9 hai, bahut dheema. Sirf ek formula ya gcd kaam karta hai.

To yahan asli skill hai **constraints padhna** aur tool chunna. Poore chapter ka map ye hai:

| input kaisa dikhta hai | tool | cost |
|---|---|---|
| 10^12 tak 1 number | √n tak trial division | lagbhag 10^6 tries |
| 10^6 ya 10^7 tak bahut saare numbers | ek baar bana sieve, phir look-up | lagbhag n log log n, phir har query O(1) ya O(log x) |
| 10^12 tak bahut saare numbers | sirf ≤ 10^6 ke sieved primes se trial division | har number par 78498 tries |
| 10^6 tak **har** x ki ek value | har d ke multiples par chalo | lagbhag N ln N |
| numbers ki list aur unka common divisor | list par gcd fold, prefix aur suffix gcd | O(n + values ka log) |
| 10^18 tak n ke saath n! | Legendre ka formula | lagbhag log_p n divisions |

Chapter ke 3 hisse hain. **Sieve** 10^7 tak ke saare primes ek second ke chhote hisse me dhoondhta hai, aur uska bhai, smallest-prime-factor sieve, 10^7 tak ke kisi bhi number ko O(log x) me factorize karta hai. **gcd aur lcm ke gun** poori lists ke sawaalon ko kuch gcd calls me badal dete hain, aur lcm ko overflow se bachaate hain. **Factorization** me sahi tareeke se trial division hai, wo formulas jo factorization ko divisors ki ginti, jod aur φ me badalte hain, aur n! ke andar ke primes ke liye Legendre ka formula.

Kya yahan nahi hai: "modulo 10^9 + 7" wale jawab aur fast power agle chapter me aate hain, modular arithmetic aur fast power. Möbius inversion, divisors par inclusion aur exclusion aur Miller–Rabin baad ke stages me aate hain.
