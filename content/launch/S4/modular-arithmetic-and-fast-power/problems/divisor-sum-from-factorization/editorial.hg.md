## Samasya

**Ek number `N` sirf apne prime factorization se diya hai: `m` alag primes `p`, har ek ke saath ek exponent `e`, yaani `N = p1^e1 · p2^e2 · ... · pm^em`. Primes aur exponents `10^18` tak jaate hain. `N` ke divisors ki ginti aur `N` ke divisors ka jod print karo, dono modulo `M = 1000000007`.**

```
Input:
4
2 3
3 1
5 2
7 1

Output:
48
14880
```

Yahan `N = 2^3 · 3 · 5^2 · 7 = 4200`. Ek divisor 2 ki power `1, 2, 4, 8` me se chunta hai (4 choices), 3 ki power `1, 3` me se (2 choices), 5 ki power `1, 5, 25` me se (3 choices) aur 7 ki power `1, 7` me se (2 choices). Isse `4 · 2 · 3 · 2 = 48` divisors bante hain, aur unka jod `(1 + 2 + 4 + 8) · (1 + 3) · (1 + 5 + 25) · (1 + 7) = 15 · 4 · 31 · 8 = 14880` hai.

## Samasya samjho

Turant code par mat koodo. Is problem me 2 hisse hain jo ek jaise dikhte hain par alag dhyan maangte hain: ek **ginti** aur ek **jod**. Aur input ka har number jaisa hai waisa use karne ke liye bahut bada hai. To dheere chalte hain.

- **Input:** khud `N` nahi, balki uska factorization. `N` me `10^4` tak alag primes ho sakte hain, har ek `10^18` tak, har ek ka exponent `10^18` tak. `N` me khud brahmand ke atoms se zyada digits ho sakte hain. Hum use kabhi banate hi nahi.
- **`N` ka divisor:** aisa number `d` jiske liye `N mod d = 0`. Kyunki kisi number ka primes me factorization unique hai, `N` ka har divisor ek product `p1^j1 · p2^j2 · ... · pm^jm` hai jahan har prime ke liye `0 ≤ ji ≤ ei`, aur `j` ke alag choices alag divisors dete hain.
- **Ginti:** aise kitne choices hain, modulo `M`.
- **Jod:** un sab divisors ka jod, modulo `M`.

Pehle idea ek chhote number par dekhte hain, `N = 12 = 2^2 · 3`. Uske divisors ek grid me rakho: 2 ki har power ki ek row, 3 ki har power ka ek column.

| | `3^0 = 1` | `3^1 = 3` |
|---|---|---|
| `2^0 = 1` | 1 | 3 |
| `2^1 = 2` | 2 | 6 |
| `2^2 = 4` | 4 | 12 |

`3 · 2 = 6` cells hain, 12 ke 6 divisors. Aur grid ka jod rows ke jod guna columns ka jod hai: `(1 + 2 + 4) · (1 + 3) = 7 · 4 = 28`, jo `1 + 2 + 3 + 4 + 6 + 12` hai. Zyada primes ke saath grid me zyada dimensions aate hain, par niyam wahi rehta hai: **ginti `(e + 1)` ka product hai, aur jod `(1 + p + p^2 + ... + p^e)` ka product**, har prime ka ek factor.

> **Note:** Interview me code se pehle formula bol kar batao: "ginti `e + 1` ka product hai, jod geometric sums ka product". Phir sizes ke baare me poochho. Yahan sizes hi sab tay karte hain: `e + 1` multiplication me fit nahi hota, aur `10^18` terms wala geometric sum ek-ek term jod kar nahi nikal sakta.

Hal ka dhaancha, hal jaane se pehle:

```
read m -> for each (p, e): multiply cnt by (e + 1), multiply total by 1 + p + ... + p^e, all mod M -> print cnt and total
```

### Input ke sawaal

- Kitne primes? **1 se 10^4 tak.** Sab alag hain.
- Prime kitna bada? **2 se 10^18 tak.** To `p` `M` se bada ho sakta hai, aur khud `M` bhi ho sakta hai (1000000007 prime hai), ya `44000000309 = 44 · 1000000007 + 1` jaisa prime, jo modulo `M` 1 hai.
- Exponent kitna bada? **1 se 10^18 tak.** Ye 64-bit integer me aata hai, aur `e + 1` bhi.
- Kya primes sorted hain? **Nahi.** Order maayne nahi rakhta: multiplication ko order se fark nahi padta.

### Output ke sawaal

- Kitni lines? **Theek 2:** pehle ginti, phir jod.
- Range kya hai? **Har line par 0 se 1000000006 tak.**
- Kya koi line 0 ho sakti hai? **Haan.** Asli ginti aur jod kam se kam 2 hain, par remainder phir bhi 0 ho sakta hai. Agar ek exponent `e = 1000000006` hai, to `e + 1 = M` aur ginti modulo `M` 0 hai.
- Kya koi multiplication overflow ho sakta hai? Pakka karna hai ki nahi ho sakta. Signed 64-bit integer lagbhag `9.22 · 10^18` tak rakhta hai. `M` se chhote do remainders ka product `(10^9 + 7)^2` se chhota hai, lagbhag `1.000000014 · 10^18`, jo safe hai. Par `p = 10^18` ke saath `p · p`, ya `e + 1 = 10^18 + 1` ke saath `cnt · (e + 1)`, 64 bits se bahut aage hai. **To har bada input multiply hone se pehle modulo `M` reduce hona chahiye.**

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch inputs haath se karte hain.

**Example 1:** Sample 1, `N = 2^3 · 3 · 5^2 · 7` → ginti `48`, jod `14880`.

**Kyun ye example?** Har number chhota hai, to har step pencil se jaanch sakte hain, aur `N = 4200` itna chhota hai ki formula par shak ho to uske divisors list kar sakte hain. Isme 4 primes aur alag exponents hain, to products badhte dikhte hain.

**Example 2:** Sample 2, `1000000007^2 · 44000000309^5` → ginti `18`, jod `6`.

**Kyun ye example?** Ye wo 2 primes hain jo laparwah formula ko tod dete hain. `1000000007` modulo `M` 0 hai, aur `44000000309` modulo `M` 1 hai. Dono asli primes hain, aur dono limits me allowed hain.

**Example 3:** `5^12` → ginti `13`, jod `305175781`.

**Kyun ye example?** Yahan `5^13 = 1220703125` `M` se bas aage hai, jabki asli jod `1 + 5 + ... + 5^12 = 305175781` abhi `M` se neeche hai. To hume exact jawab pata hai, aur hum dekh sakte hain ki division galat jagah karne par kya bigadta hai.

**Example 4:** `2^30` → ginti `31`, jod `147483633`.

**Kyun ye example?** Asli jod `2^31 - 1 = 2147483647` hai, sabse bada 32-bit `int`. Ek step aur aur `int` overflow ho jaata, yaad dilaata hai ki yahan "chhote" numbers ko bhi 64 bits chahiye.

Chalo pehle prime se shuru karke Example 1 haath se chalate hain. Hum `cnt` (ab tak ki ginti) aur `total` (ab tak ka jod) rakhte hain, dono 1 se shuru, kyunki khaali product 1 hota hai.

- Prime 2, exponent 3: `e + 1 = 4` choices, `cnt = 1 · 4 = 4`. Powers ka jod `1 + 2 + 4 + 8 = 15`, `total = 1 · 15 = 15`.
- Prime 3, exponent 1: `cnt = 4 · 2 = 8`. Jod `1 + 3 = 4`, `total = 15 · 4 = 60`.
- Prime 5, exponent 2: `cnt = 8 · 3 = 24`. Jod `1 + 5 + 25 = 31`, `total = 60 · 31 = 1860`.
- Prime 7, exponent 1: `cnt = 24 · 2 = 48`. Jod `1 + 7 = 8`, `total = 1860 · 8 = 14880`.

Observations:

- **Ginti aur jod dono primes par products hain.** Har prime apne aap me sambhalta hai, aur primes ka order maayne nahi rakhta.
- **Ginti ko sirf `e + 1` modulo `M` chahiye.** Har prime par 1 reduction aur 1 multiplication.
- **Jod ko `1 + p + ... + p^e` modulo `M` chahiye.** Ye `10^18 + 1` tak terms wali geometric series hai. Terms ek-ek karke jodna sawaal se bahar hai.
- **Geometric series ka closed form hai:** `p ≠ 1` ke liye `1 + p + ... + p^e = (p^(e + 1) - 1) / (p - 1)`. Jaancho: `(2^4 - 1) / 1 = 15`, `(5^3 - 1) / 4 = 124 / 4 = 31`. Power `p^(e + 1)` fast power ka kaam hai. Division nayi mushkil hai.

**Pehle ek galat raasta.** "Sab kuch mod `M` lo, phir divide karo." Example 3 par iska matlab `5^13 mod M = 220703118`, minus 1 `220703117` hai, 4 se divide karke `55175779` (integer division ke saath, aur 220703117 4 ka multiple bhi nahi hai). **Par ye galat jawab deta hai!** Asli jod `305175781` hai. Remainders `+`, `-` aur `·` me bache rehte hain, par `/` me nahi: number `220703117` `5^13 - 1` minus `M` ka koi multiple hai, aur `M` ka wo multiple 4 se divide nahi hota. **Seekh: prime ke modulo me kabhi divide mat karo. Uski jagah inverse se multiply karo.**

Prime `M` ke modulo me `a` ka **inverse** 1 se `M - 1` tak ka wo number `a^(-1)` hai jiske liye `a · a^(-1) mod M = 1`. Ye theek tab hota hai jab `a` `M` ka multiple na ho. Fermat ka chhota theorem ise turant deta hai: `a^(M - 1) mod M = 1`, to `a · a^(M - 2) mod M = 1`, aur **`a^(-1) = a^(M - 2) mod M`**, ek fast power. Jaise 4 ka inverse `4^(M - 2) mod M = 250000002` hai, aur sach me `4 · 250000002 = 1000000008 = M + 1`. Ab `124 · 250000002 mod M = 31`, `5^2` ka sahi jod. Example 3 par `220703117 · 250000002 mod M = 305175781`, asli jawab.

**Doosra galat raasta.** Inverse haath me aate hi koi har prime ke liye `b = p mod M` ke saath `term = (b^(e + 1) - 1) · (b - 1)^(M - 2)` likhta hai. Example 2 par, `p = 44000000309` ke liye `b = 1`, to `b - 1 = 0`. 0 ka koi inverse nahi, aur `0^(M - 2)` bas 0 hai. Term 0 ho jaata hai, aur phir poora jod 0. **Par ye galat jawab deta hai!** Closed form `(p^(e + 1) - 1) / (p - 1)` asli `p` ke liye sach hai, jahan `p - 1 = 44000000308` 0 nahi hai. Sirf uska remainder 0 hai. Khud series par wapas jao: har term `p^j` modulo `M` `1^j = 1` hai, aur `e + 1` terms hain. **Seekh: jab denominator modulo `M` 0 ho, definition par wapas jao. Yahan term `(e + 1) mod M` hai.**

### Brute force

Seedha tareeka series ko term-dar-term jodta hai:

```
cnt = 1, total = 1
for each prime (p, e):
    cnt = cnt * ((e + 1) mod M) mod M
    s = 0, power = 1
    repeat e + 1 times:
        s = (s + power) mod M
        power = power * (p mod M) mod M
    total = total * s mod M
print cnt, total
```

Ye saaf taur par sahi hai: ye `p` ki theek `e + 1` powers jodta hai, har step par reduce karke. Dono khaas primes ko ye khud sambhal leta hai: `b = 0` ke liye powers `1, 0, 0, ...` hain aur `b = 1` ke liye sab 1.

Kitna dheema hai? `e = 10^18` wale prime ko `10^18` additions chahiye. Lagbhag `10^9` simple steps per second par ye lagbhag 30 saal hai, 1 prime ke liye, aur `10^4` tak primes hain. Hamare sabse bade tests me exponents `10^18` ke paas hain, to C++ version pehla prime bhi poora nahi karta. Chhote exponents ke liye ye achha checker hai, aur hum ise waise hi use karte hain.

### Optimal

Har prime `(p, e)` ke liye, `b = p mod M` ke saath:

- **Ginti ka factor:** `(e + 1) mod M`.
- **Jod ka factor:**
  - agar `b = 1`: `(e + 1) mod M`, kyunki `e + 1` terms me se har ek 1 hai;
  - warna: `(b^(e + 1) - 1) · inverse(b - 1)`, jahan `inverse(a) = a^(M - 2) mod M`, aur `b^(e + 1) - 1` aur `b - 1` dono pehle non-negative banaye gaye.

Factors ko `cnt` aur `total` me multiply karo, har multiplication ke baad remainder lekar.

`b = 0` ka kya, yaani prime `p = M`? Asli series `1 + M + M^2 + ...` hai, jo modulo `M` 1 hai. Formula deta hai `(0 - 1) · inverse(0 - 1) = (M - 1) · inverse(M - 1)`. `M - 1` `-1` hai, apna khud ka inverse, to ye `(-1) · (-1) = 1` hai. Sahi, **bas `b - 1` ko `(b - 1 + M) % M` likhna hai**. C++ aur Java me `(0 - 1) % M` `-1` hai, `M - 1` nahi: `%` operator sign rakhta hai. `-1` par fast power `-1` ya `1` lautata hai, aur term negative aa sakta hai, jo kabhi valid remainder nahi.

Chalo Example 2 chalate hain. Prime `1000000007`, exponent 2: `cnt = 3`; `b = 0`, top `= (0 - 1 + M) % M = M - 1`, `M - 1` ka inverse `M - 1` hai, term `= (M - 1)(M - 1) mod M = 1`, `total = 1`. Prime `44000000309`, exponent 5: `cnt = 3 · 6 = 18`; `b = 1`, term `= 6`, `total = 6`. Output `18` aur `6`.

Aur Example 3, `5^12`: `cnt = 13`; `b = 5`, `5^13 mod M = 220703118`, top `= 220703117`, 4 ka inverse `= 250000002`, term `= 220703117 · 250000002 mod M = 305175781`. Output `13` aur `305175781`, asli values.

**Jab koi line 0 print kare.** Asli number ki tarah koi jawab kabhi 0 nahi, par remainder ki tarah dono 0 ho sakte hain, aur tests ise jaanchte hain. `2^1000000006` lo. Ginti `1000000007 = M` hai, to line 1 0 hai. Ab `2^1000000005` lo. Ginti `M - 1` hai, sabse bada remainder. Jod `(2^(M - 1) - 1) / (2 - 1)` hai, aur Fermat se `2^(M - 1) mod M = 1`, to jod modulo `M` 0 hai. Jo solution "kam se kam 1" print kare ya 0 ko "koi jawab nahi" maane, wo yahan fail hota hai. 0 bhi baaki remainders jaisa ek remainder hai.

**`a^(M - 2)` inverse kyun hai, 1 aur tareeke se.** Ek nonzero remainder `a` lo aur use har remainder `1, 2, ..., M - 1` se multiply karo. Nateeje sab alag hain (agar `a · x` aur `a · y` ka remainder same hota, to `M` `a · (x - y)` ko divide karta, jo prime `M` aur `0 < |x - y| < M` ke liye namumkin hai), to ye wahi `M - 1` numbers hain naye order me. Sabko multiply karne par `a^(M - 1) · (M - 1)! ≡ (M - 1)!` milta hai, aur `(M - 1)!` cancel ho sakta hai, kyunki ye un numbers ka product hai jo `M` se divide nahi hote. Yahi Fermat ka chhota theorem hai: `a^(M - 1) ≡ 1`. 1 factor alag karo, `a · a^(M - 2) ≡ 1`, aur `a^(M - 2)` inverse hai. Yahi argument batata hai ki 0 ka inverse **kyun nahi** hai: har `x` ke liye `0 · x` 0 hai.

> **Note:** Exponent `e + 1` zyada se zyada `10^18 + 1` hai, jo signed 64-bit integer me aata hai, to fast power ise seedha use kar sakta hai: lagbhag 60 squarings. `b ≠ 0` par ise modulo `M - 1` bhi reduce kar sakte ho (Fermat), par kabhi modulo `M` nahi. Aur ginti ka factor `e + 1` modulo `M` reduce **hota hai**: wo multiply hone wala number hai, exponent nahi.

**C++.**

```cpp
long long power_mod(long long base, long long exp) {
    long long result = 1;
    base %= MOD;
    while (exp > 0) {
        if (exp & 1) result = result * base % MOD;
        base = base * base % MOD;
        exp >>= 1;
    }
    return result;
}

// for each prime (p, e):
cnt = cnt * ((e + 1) % MOD) % MOD;
long long b = p % MOD;
long long term;
if (b == 1) {
    term = (e + 1) % MOD;
} else {
    long long top = (power_mod(b, e + 1) - 1 + MOD) % MOD;
    long long inv = power_mod((b - 1 + MOD) % MOD, MOD - 2);
    term = top * inv % MOD;
}
total = total * term % MOD;
```

`p` aur `e` `long long` me padhe jaate hain. Har multiplication ke dono factors `M` se chhote hain: `cnt` aur `(e + 1) % MOD`, `power_mod` ke andar `result` aur `base`, `top` aur `inv`, `total` aur `term`. To har product lagbhag `1.000000014 · 10^18` se chhota hai aur fit hota hai. `top` me `+ MOD` bhi zaroori hai: `power_mod(b, e + 1)` 0 ho sakta hai (jab `b = 0`), aur `0 - 1` ko `M - 1` banna chahiye, `-1` nahi.

**Java.**

```java
static long powerMod(long base, long exp) {
    long result = 1;
    base %= MOD;
    while (exp > 0) {
        if ((exp & 1) == 1) result = result * base % MOD;
        base = base * base % MOD;
        exp >>= 1;
    }
    return result;
}

// for each prime (p, e):
cnt = cnt * ((e + 1) % MOD) % MOD;
long b = p % MOD;
long term;
if (b == 1) {
    term = (e + 1) % MOD;
} else {
    long top = (powerMod(b, e + 1) - 1 + MOD) % MOD;
    long inv = powerMod((b - 1 + MOD) % MOD, MOD - 2);
    term = top * inv % MOD;
}
total = total * term % MOD;
```

Java ka `long` 64-bit hai, aur wahi seema lagti hai. Java ka `%` bhi left side ka sign rakhta hai, to dono jagah `+ MOD` chahiye. (`Math.floorMod(b - 1, MOD)` bhi chalega.) Java me overflow crash nahi karta; wo chupchaap wrap hota hai. Isiliye `(e + 1) % MOD` multiplication se pehle aata hai, baad me nahi.

**Ye sahi kyun hai?** Ginti: divisor har prime ke liye `0..e` me se ek `j` ka choice hai, alag-alag, to `(e1 + 1) · ... · (em + 1)` divisors hain, aur remainders factor-dar-factor liye ja sakte hain. Jod: product `(1 + p1 + ... + p1^e1) · ... · (1 + pm + ... + pm^em)` kholne par har product `p1^j1 · ... · pm^jm` theek ek baar aata hai, yaani har divisor theek ek baar. Har factor ek geometric series hai. `b ≠ 1` ke liye `(b - 1) · (1 + b + ... + b^e) = b^(e + 1) - 1` modulo `M` sach hai, aur `b - 1` modulo `M` 0 nahi, to uska inverse hai, aur dono taraf use multiply karne se series milti hai. `b = 1` ke liye har term 1 hai.

**Complexity ke dabbe.** Brute force O(e1 + ... + em) hai, `10^22` steps tak. Behtar kya ho sakta hai? Jod ke liye har prime par O(1) mumkin nahi, kyunki `b^(e + 1)` ko power chahiye, par O(log e) mumkin hai: `b^(e + 1)` ke liye 1 fast power (lagbhag 60 steps) aur inverse ke liye 1 (lagbhag 30 steps). Kul O(m · (log e + log M)), lagbhag `10^4 · 90 ≈ 10^6` multiplications. `2m` numbers to waise bhi padhne hain, to constant tak isse behtar nahi ho sakta.

**Ek aur tareeka, bina inverse ke.** Series `S(e) = 1 + b + ... + b^e` ko aadhe-aadhe me bhi toda ja sakta hai. Odd `e` ke liye `S(e) = (1 + b^((e + 1) / 2)) · S((e - 1) / 2)`, aur even `e` ke liye `S(e) = 1 + b · S(e - 1)`. Isse sirf `+` aur `·` ke saath O(log e) steps milte hain, ye kisi bhi modulus (prime ho ya nahi) ke liye chalta hai, aur `b = 1` ke liye koi khaas case nahi chahiye. Ye jaanne layak tool hai. Yahan inverse chhota hai, aur wahi is chapter ki seekh hai.

## Code likho

Agar 2 khaas primes saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `p` aur `e` 64-bit variables me padhe gaye?
- Kya `p` kisi bhi multiplication se pehle `b = p mod M` me reduce hua?
- Kya `e + 1` `cnt` me multiply hone se pehle modulo `M` reduce hua?
- Kya inverse use karne se pehle `b = 1` case sambhala gaya?
- Kya `b - 1` aur `b^(e + 1) - 1` `+ MOD` se non-negative bane?
- Kya inverse `a^(M - 2)` fast power se nikla, aur fast power ka naam `pow` ke alawa kuch hai?
- Kya `cnt` aur `total` 1 se shuru hote hain, 0 se nahi?
- Kya `MOD` integer `1000000007` hai, `1e9 + 7` nahi?

**Input size ke baare me.** Sabse bade tests me `10^4` lines hain, har ek me 19 digits tak ke 2 numbers, lagbhag 390 KB. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (`StringTokenizer` ke saath `BufferedReader`). Output bas 2 lines hai.

**Brute force se jaancho.** Ek chhota script jo 30 tak ke exponents wale random factorizations banata hai, aur kabhi-kabhi primes `1000000007` aur `44000000309` daalta hai, fast solution aur brute force chalata hai, aur compare karta hai. Wo chhoota `b = 1` case aur negative `b - 1` turant pakad leta hai, jaise hi in me se 1 prime aata hai. Bina reduction ke `cnt · (e + 1)` pakadne ke liye bade exponents chahiye, jo brute force nahi chala sakta, isliye hidden tests me aise kuch tests jaane hue jawabon ke saath hain.

[[code-tabs]]

C++, Java aur C versions ek hi program hain: `m` padho, phir har prime ke liye `cnt` ko `(e + 1) % MOD` se aur `total` ko jod ke factor se update karo. Python version built-in `pow(b, e + 1, MOD)` aur `pow(a, MOD - 2, MOD)` use karta hai, C me likha wahi fast power. Python ka `%` hamesha non-negative nateeja deta hai, to wahan `(b - 1) % MOD` pehle se safe hai, par `b = 1` case phir bhi chahiye. JavaScript numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`, to JavaScript version `p` aur `e` ko `BigInt` me padhta hai aur poora hisaab `BigInt` se karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Har prime ke liye hum dekhte hain ki ginti `e + 1` guna badhti hai, aur jod us prime ki geometric series guna.

[[visual:divisor-products-dry-run]]

Ginti 4, 8, 24, 48 badhti hai aur jod 15, 60, 1860, 14880, bilkul haath wale hisaab jaisa.

**Time complexity:** har prime par `b^(e + 1)` ke liye O(log e) aur inverse ke liye O(log M), to kul O(m · (log e + log M)): `10^4` primes ke liye lagbhag `10^6` multiplications, jabki brute force ko `10^22` additions tak.

**Space complexity:** O(1): 2 running products aur har prime ke kuch numbers.

Dilchasp observations:

- **Divisor problems product problems ban jaati hain.** Factorization mil jaaye to ginti aur jod har prime ke 1 factor me toot jaate hain.
- **Prime ke modulo me division inverse se multiplication hai.** `a^(M - 2)` har us `a` ka inverse hai jo `M` ka multiple nahi.
- **Formula asli numbers ke liye theek ho kar bhi unke remainders ke liye fail ho sakta hai.** Prime `p` ke liye `(p^(e + 1) - 1) / (p - 1)` hamesha theek hai, par modulo `M` denominator 0 hai jab `p mod M = 1`.
- **Ek hi number exponent bhi ho sakta hai aur factor bhi.** `e + 1` ginti ka factor hai (ise modulo `M` reduce karo) aur `b` ka exponent (ise waise hi rakho, ya modulo `M - 1` reduce karo).
- **C++ aur Java me `%` sign rakhta hai.** `-1 % M` `-1` hai. Jab bhi left side negative ho sakti ho, remainder lene se pehle `M` jodo.

Humne kaise test kiya:

- Brute force, powers ek-ek jodkar, 1000 tak ke exponents wale har test ko jaanchta hai.
- Prime `1000000007` (`b = 0`) negative `b - 1` ko pakadta hai.
- `44000000309` aur `96000000673` jaise primes (`b = 1`) 0 se divide karna pakadte hain.
- `10^18` se neeche ke 3 sabse bade primes jaanchte hain ki `p` pehle reduce hua.
- `2^30`, jod `2^31 - 1` ke saath, 64-bit hisaab jaanchta hai.
- `10^18` ke exponents, aur `e = 1000000006` (ginti 0) aur `e = 1000000005` (`p = 2` ke liye jod 0, Fermat se), reductions aur remainder 0 jaanchte hain.
- `10^18` ke paas ke exponents wale `10^4` primes series ko term-dar-term jodna pakadte hain.

Aam galtiyan:

- Remainders lene ke baad `p - 1` se divide karna.
- `p mod M = 1` wala case bhoolna.
- Bina `+ M` ke `(b - 1) % M`, jisse `-1` ka inverse nikalta hai.
- `e + 1` reduce karne se pehle `cnt * (e + 1)`.
- `p` ko reduce karne se pehle multiply karna.
- `cnt` ya `total` ko 0 se shuru karna.

Is chapter ki related problems: `geometric-sum-mod` (wahi series `1 + r + ... + r^n` wahi 2 khaas cases ke saath), `ncr-mod-prime-queries` (factorials ke liye phir se inverses) aur `fair-share-fraction-mod` (fraction `P / Q` jo `P · Q^(-1)` ki tarah print hota hai).

Interview follow-ups:

- **Agar `N` `10^12` tak ka seedha number diya ho?** `sqrt(N) = 10^6` tak trial division se factorize karo, phir wahi formulas.
- **Agar modulus prime na ho, jaise `10^9`?** Tab kisi `p - 1` ka inverse nahi hota chahe wo 0 na ho. `S(e)` ka aadha karne wala formula use karo, jise sirf `+` aur `·` chahiye.
- **Agar saare divisors ka product chahiye?** Divisors `d` aur `N / d` ki jodiyon me aate hain, to product `N` ki power (ginti / 2) hai. Wo ginti ab exponent hai, to wo modulo `M - 1` me rehti hai, modulo `M` me nahi, aur ginti odd ho to use aadha karne me dhyan chahiye.
- **Agar sirf wo divisors chahiye jo perfect squares hain?** Tab har prime `0..e` me se ek even `j` chunta hai: `floor(e / 2) + 1` choices, aur jod `p^2` me ek geometric series hai.
- **Agar bahut se sawaal primes ke alag subsets ke baare me poochhein?** Har prime ke factors rakho, aur inverses ke saath prefix products use karo, jaise `stretch-product-queries-mod` me.

**Revision card:** ginti = `(e + 1) mod M` ka product; jod = `b = p mod M` ke saath `(b^(e + 1) - 1) · (b - 1)^(M - 2)` ka product; `b = 1` se `(e + 1) mod M`; `b - 1` ko non-negative rakho; multiply karne se pehle `p` aur `e + 1` reduce karo; O(m · log e).

**Prime ke modulo me kabhi divide mat karo: inverse `a^(M - 2)` se multiply karo, aur jab `a` modulo `M` 0 ho, wapas jao ki formula gin kya raha tha.**
