## Samasya

**`q` numbers diye hain, har ek 10^12 tak. Har ek ke liye uske divisors ki ginti aur uska prime factorization `p1^e1 p2^e2 ...` primes ke badhte kram me print karo.**

```
Input:
4
360
97
1
91

Output:
24 2^3 3^2 5^1
2 97^1
1
4 7^1 13^1
```

360 = 2^3 · 3^2 · 5, to iske (3 + 1) · (2 + 1) · (1 + 1) = 24 divisors hain. 97 prime hai: 2 divisors. 1 ka 1 divisor hai aur koi prime factor nahi. 91 = 7 · 13 ke 2 · 2 = 4 divisors hain.

## Samasya samjho

Turant code par mat koodo. Pehle saaf karte hain ki har line me kya hona chahiye, aur numbers 10^12 jitne bade kyun hain.

Har poora number `x ≥ 2` theek 1 tareeke se primes ke product ki tarah likha ja sakta hai, `x = p1^e1 · p2^e2 · ... · pk^ek` jahan `p1 < p2 < ... < pk`. Yahi uska **prime factorization** hai. `x` ka ek divisor har prime ke liye 0 se `e_i` tak ka ek exponent chunta hai. Har prime ke `e_i + 1` vikalp hain, aur vikalp ek doosre se azaad hain, to **divisors ki ginti** `(e1 + 1) · (e2 + 1) · ... · (ek + 1)` hai.

Wo details jo output tay karti hain:

- **Har exponent print hota hai,** 1 bhi: `5^1`, `5` nahi.
- **Primes badhte kram me aate hain.**
- **`x = 1` khaas hai.** Iska koi prime factor nahi aur 1 divisor hai, to iski line sirf `1` hai.
- **Ginti pehle aati hai,** phir factors, sab ek ek space se alag.

Hal ka dhaancha, hal jaanne se pehle:

```
sieve primes once -> for each x: divide out each prime, count exponents -> what is left -> print count and factors
```

> **Note:** Jab problem me kisi `X` tak ke numbers par kai queries hon, to poochho "kya main ek baar kuch taiyaar kar sakta hoon jo har query use kare?" Yahan wo sqrt(`X`) tak ke primes ki list hai. Ek baar ki keemat jo har query sasti kar de, yahi is poore chapter ka mukhya idea hai.

### Input ke baare me sawaal

- Kitne numbers? **1 se 200 tak.**
- Ek number kitna bada? **1 se 10^12 tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. `int` lagbhag 2.1 · 10^9 par ruk jaata hai.
- Kya `x` 1 ho sakta hai? **Haan,** aur wo `1` print karta hai.
- Kya `x` 10^12 ke paas ka prime ho sakta hai? **Haan.** Yahi sabse dheema case hai, kyunki use kuch divide nahi karta.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Har `x ≥ 1` ka factorization hota hai.
- Divisor count kitna bada? `x ≤ 10^12` ke liye **zyada se zyada 6720** (number 963761198400 wahan pahunchta hai), to uske liye `int` kaafi hai.
- Kya kai output sahi ho sakte hain? **Nahi.** Order aur `^e` format tay hain.

Chhote sawaal, par ye types, khaas case `x = 1` aur wo keemat tay karte hain jiske liye plan karna hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `360, 97, 1, 91` → `24 2^3 3^2 5^1`, `2 97^1`, `1`, `4 7^1 13^1`.

**Kyun ye example?** Isme kai chhote primes wala number (360), ek prime (97), khaas 1, aur ek number hai jiska doosra prime (13) sirf "jo bacha" ki tarah milta hai (91). Code ki har branch is par chalti hai.

**Example 2:** `999999999989, 999962000357, 1000000000000` → `2 999999999989^1`, `4 999979^1 999983^1`, `169 2^12 5^12`.

**Kyun ye example?** Ye mushkil wale hain. 999999999989 10^12 se thoda neeche ka prime hai, to ye jaanne se pehle 10^6 tak ka har sambhav divisor aazmaana padta hai. 999962000357 `999979 · 999983` hai, 10^6 se thoda neeche ke 2 primes, jo prime list ke bilkul ant ke paas hi milte hain. 10^12 me khud bada exponent hai.

**Example 3:** `963761198400, 549755813888, 999999000001` → `6720 2^6 3^4 5^2 7^1 11^1 13^1 17^1 19^1 23^1`, `40 2^39`, `2 999999000001^1`.

**Kyun ye example?** Ye sabse bada divisor count 6720 dikhata hai, to count aaraam se `int` me fit hota hai. 2^39 9 se kaafi bada exponent dikhata hai (`39` print karo, 1 digit nahi). Aur 999999000001 10^12 ke paas ka ek aur prime hai.

Chalo Example 1 par index 0 se shuru karte hain, sqrt(`x`) tak ke primes use karke:

- `x = 360`: sqrt(360) lagbhag 18.97 hai, to candidate primes 2, 3, 5, 7, 11, 13 aur 17 hain. 2 3 baar divide karta hai (360 → 180 → 90 → 45), to `2^3` aur count `1 · 4 = 4` ban jaata hai. 3 do baar (45 → 15 → 5), to `3^2` aur `4 · 3 = 12`. 5 ek baar (5 → 1), to `5^1` aur `12 · 2 = 24`. 7, 11, 13 aur 17 divide nahi karte. Kuch nahi bacha. Line: `24 2^3 3^2 5^1`.
- `x = 97`: sqrt(97) lagbhag 9.85 hai, to candidates 2, 3, 5 aur 7 hain. Koi divide nahi karta. Jo bacha wo khud 97 hai, to `97^1` aur count 2.
- `x = 1`: koi candidate nahi, kuch nahi bacha. Line: `1`.
- `x = 91`: candidates 2, 3, 5, 7 (sqrt(91) lagbhag 9.54 hai). 7 ek baar divide karta hai, 13 bachta hai, to `7^1` aur count 2. Phir 13 bacha, to `13^1` aur count 4.

Observations:

- **Composite number ka ek prime factor uske square root tak hota hai.** Agar `x = a · b` aur `2 ≤ a ≤ b`, to `a · a ≤ a · b = x`, to `a ≤ sqrt(x)`. To hum sirf sqrt(`x`) ≤ 10^6 tak ke divisors aazmaate hain.
- **Sirf primes aazmaane ki zaroorat hai.** Agar koi composite `c` `x` ko divide karta hai, to uske prime factors bhi `x` ko divide karte hain, aur wo chhote hain, to wo pehle aazmaaye gaye aur divide karke nikaal diye gaye. Jab tak hum `c` tak pahunchte hain, wo divide nahi kar sakta.
- **Jo bacha wo 1 hai ya ek akela prime.** sqrt(`x`) tak ke har prime ko nikaalne ke baad, har bacha prime factor sqrt(`x`) se upar hai. Unme se 2 ka product `x` se zyada hoga, to zyada se zyada 1 hai, exponent 1 ke saath.
- **Count ek product hai.** Exponent `e` wala har prime use `e + 1` se multiply karta hai; bacha hua prime use 2 se multiply karta hai.

### Brute force

Seedha tareeka har integer se trial division hai:

```
for each x:
    count = 1
    for d = 2, 3, 4, ... while d * d <= x:
        e = 0
        while x % d == 0: x = x / d, e = e + 1
        if e > 0: print d^e, count = count * (e + 1)
    if x > 1: print x^1, count = count * 2
```

Observations ke hisaab se ye sahi hai: yahan jo bhi `d` divide karta hai wo prime hai, kyunki uske chhote prime factors pehle nikaal diye gaye. 1 number ke liye ye bilkul S1 ki problem `count-divisors-fast` aur S2 ki problem `largest-prime-factor` hai, jahan 1 ya 5 numbers diye jaate hain aur har ek par 10^6 tak kadam theek hain.

Dikkat numbers ki ginti hai. 10^12 ke paas ke prime ke liye loop `d` ko 10^6 tak chalata hai: **1 number ke liye 10^6 divisions**. Aise 200 numbers ke saath ye 64-bit numbers ke **2 · 10^8 divisions** hain. C++ me akele isme lagbhag 0.7 seconds lagte hain; Python me, lagbhag 10^7 seedhe kadam per second par, ye karib 20 seconds hai. Inme se zyadatar divisions 4, 6, 9, 10 jaise numbers par barbaad hote hain, jo us waqt kabhi divide nahi kar sakte.

> **Note:** Gino ki trial divisors me se kitne kaam ke hain. 10^6 tak sirf 78498 primes hain, lagbhag 13 me se 1 number. Sirf primes aazmaana 92% kaam hata deta hai, aur primes ki list ki keemat 1 sieve hai, jo har query share karti hai.

### Optimal

**Kadam 1: sqrt(max x) tak ke primes ek baar sieve karo.** `x ≤ 10^12` ke saath ye zyada se zyada 10^6 hai. Sieve of Eratosthenes har number ko "shayad prime" mark karta hai, phir har `i` jo abhi bhi marked hai uske liye `i · i, i · i + i, i · i + 2i, ...` ko kaat deta hai (`i · i` se chhote numbers jinme factor `i` hai, kisi chhote prime ne pehle hi kaat diye). Jo marked rehta hai wo prime hai. Ye lagbhag `N log log N` kadam leta hai, `N = 10^6` ke liye kuch million.

**Kadam 2: har x ke liye sirf wo sieved primes `p` aazmao jinke liye `p · p ≤ x`.** Har `p` jo divide karta hai, use poora divide karke nikaalo, exponent `e` gino, `p^e` print karo aur count ko `e + 1` se multiply karo.

**Kadam 3: bacha hua hissa.** Agar jo bacha wo 1 se upar hai, to wo 1 prime hai: use `^1` ke saath print karo aur count ko 2 se multiply karo.

Chalo Example 2 ka doosra number chalaate hain, `x = 999962000357`. sqrt(`x`) lagbhag 999981 hai, to hum 999979 tak ke primes aazmaate hain (agla prime, 999983, square root se upar hai). Primes 2, 3, 5, ... divide nahi karte, jab tak `p = 999979` nahi aata: `999962000357 / 999979 = 999983`, bilkul theek, aur 999979 999983 ko divide nahi karta. To hum `999979^1` print karte hain aur count 2 hai. Prime list khatam. Jo bacha, 999983, 1 se upar hai, to hum `999983^1` print karte hain aur count 4 hai. Line: `4 999979^1 999983^1`.

Ye number lagbhag 78497 trial divisions se mila. Brute force lagbhag 10^6 karta.

**Ye sahi kyun hai?** Sieve theek sqrt(max x) tak ke primes deta hai. Diye gaye `x` ke liye sqrt(`x`) tak ka har prime factor us list me hai, aur hum har ek ko badhte kram me poora divide karke nikaalte hain, to print hue exponents exact hain aur order sahi hai. Jo bacha uske saare prime factors sqrt(`x`) se upar hain, aur zyada se zyada 1, to wo exponent 1 wala 1 prime hai, aur pehle print hue har prime se bada hai. Count saare primes par `(e + 1)` multiply karta hai, jo divisor formula hai.

Ab lalchaane wale galat mod.

Pehla bacha hua hissa bhoolna hai. Primes par loop poora lagta hai, aur 360 par sahi line print karta hai. **Par ye galat jawab deta hai!** 97 par loop me kuch divide nahi karta, aur line `1` ban jaati hai, jaise 97 ka 1 divisor ho. 91 par ye `2 7^1` print karta hai aur 13 kho deta hai. Sabak: sqrt(`x`) tak trial division ke baad **hamesha check karo ki kya bacha**. Wahi 1 prime factor hai jo loop nahi dekh sakta.

Doosra bacha hua prime print karna par gina nahi. Code line me `13^1` jodta hai aur `count = count * 2` bhool jaata hai, to 97 `1 97^1` print karta hai. Factor list aur count saath saath, ek hi jagah update hone chahiye.

Teesra bahut chhota sieve hai. "10^5 tak ke primes kaafi honge" sahi lagta hai, aur zyadatar random numbers sahi nikalte hain. Par 999962000357 = 999979 · 999983 ke dono primes 10^5 se upar hain. Chhote sieve ke saath koi prime divide nahi karta, bacha hua poora number hai, aur wo prime ki tarah print hota hai: `2 999962000357^1`. Sieve ko sqrt(10^12) = 10^6 tak pahunchna chahiye, kyunki square root wala tark theek wahan tak use maangta hai.

Ek chhota speed-up bhi hai: tum tab ruk sakte ho jab `p · p` **bache hue** value ko paar kare, original `x` ko nahi. 2^39 ke liye prime 2 ke baad bacha hua value 1 ho jaata hai, aur loop turant ruk jaata hai. Dono versions same output dete hain. Hamare programs original `x` ke sqrt par rukte hain, kyunki tab bache hue hisse ka niyam sabse saral hai, aur worst case (ek bada prime) dono tareekon me utna hi lagta hai.

**C++: ek baar sieve, phir sqrt(x) tak ke primes se divide.**

```cpp
vector<char> isP(lim + 1, 1);
isP[0] = isP[1] = 0;
for (long long i = 2; i * i <= lim; i++)
    if (isP[i])
        for (long long j = i * i; j <= lim; j += i) isP[j] = 0;
vector<long long> primes;
for (long long i = 2; i <= lim; i++) if (isP[i]) primes.push_back(i);
for (long long x : xs) {
    long long orig = x, d = 1;
    string parts;
    for (long long p : primes) {
        if (p * p > orig) break;
        if (x % p != 0) continue;
        int e = 0;
        while (x % p == 0) { x /= p; e++; }
        parts += " " + to_string(p) + "^" + to_string(e);
        d *= e + 1;
    }
    if (x > 1) { parts += " " + to_string(x) + "^1"; d *= 2; }
    cout << d << parts << "\n";
}
```

Yahan `lim` sabse bade `x` ka integer square root hai, zyada se zyada 10^6. `p` ek `long long` hai, to `p * p` (10^12 tak) overflow nahi hota. Sieve ka loop isi wajah se `i * i <= lim` 64 bits me use karta hai.

**Java: wahi `long` ke saath.**

```java
boolean[] composite = new boolean[lim + 1];
int[] primes = new int[lim + 1];
int cnt = 0;
for (int i = 2; i <= lim; i++) {
    if (composite[i]) continue;
    primes[cnt++] = i;
    for (long j = (long) i * i; j <= lim; j += i) composite[(int) j] = true;
}
for (long x : xs) {
    long orig = x, d = 1;
    StringBuilder parts = new StringBuilder();
    for (int k = 0; k < cnt; k++) {
        long p = primes[k];
        if (p * p > orig) break;
        if (x % p != 0) continue;
        int e = 0;
        while (x % p == 0) { x /= p; e++; }
        parts.append(' ').append(p).append('^').append(e);
        d *= e + 1;
    }
    if (x > 1) { parts.append(' ').append(x).append("^1"); d *= 2; }
    out.append(d).append(parts).append('\n');
}
```

`(long) i * i` zaroori hai: 10^6 ke paas ke `int i` ke saath `int` me `i * i` comparison se pehle hi overflow ho jaata hai. 10^6 entries ka `boolean[]` lagbhag 1 MB hai.

## Code likho

Agar 3 kadam saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya sieve sabse bade `x` ke integer square root tak pahunchta hai, aur kya `i * i` 64 bits me nikalta hai?
- Kya `x` 64-bit number ki tarah padha gaya?
- Kya har prime agle par jaane se pehle poora divide karke nikala gaya?
- Loop ke baad, kya 1 se upar ka bacha hua hissa `^1` ke saath print **aur** `× 2` se gina gaya?
- Kya `x = 1` sirf `1` print karta hai?

[[code-tabs]]

Saare 5 programs sabse bade number ke square root tak ek baar sieve karte hain, phir har query ke liye sqrt(`x`) tak ke sieved primes aazmaate hain. Python program candidate primes ko 1 list comprehension se filter karta hai (`[p for p in primes[:k] if x % p == 0]`), jo `break` wale haath se likhe loop se kaafi tez chalti hai; tab sabse bura test (10^12 ke paas ke 200 primes) apni limit se kaafi neeche rehta hai. Humne theek isi wajah se `q ≤ 200` rakha: 200 numbers guna 78498 primes lagbhag 1.6 · 10^7 divisions hain, jo seedha Python time me khatam kar sakta hai. JavaScript ke numbers 2^53 tak exact hain, to `x ≤ 10^12` aur `x % p` bina `BigInt` ke exact hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise har prime divide karke nikalta aur gina jaata hai.

[[visual:factor-dry-run]]

360 2^3, 3^2 aur 5^1 me tootta hai, jo 4 · 3 · 2 = 24 deta hai. 97 ka koi chhota factor nahi, to wo khud bacha hua hissa hai. 1 `1` print karta hai. 91 list se 7^1 deta hai aur bache hue hisse ki tarah 13^1.

**Time complexity:** O(S log log S + q · π(S)), jahan `S` = sqrt(max x) ≤ 10^6 aur π(S) = 78498 `S` tak ke primes ki ginti hai. Sieve kuch million kadam hai, aur queries zyada se zyada 200 · 78498, lagbhag 1.6 · 10^7 divisions, jabki brute force ke 2 · 10^8.

**Space complexity:** sieve aur prime list ke liye O(S), lagbhag 1 MB.

Dilchasp observations:

- **Square root wali seema ke 2 kaam hain:** wo trial divisors ko seemit karti hai, aur saabit karti hai ki bacha hua hissa ek akela prime hai.
- **10^6 tak primes lagbhag 13 me se 1 number hain.** Sirf unhe aazmaana 12 guna bachat hai jo sirf kai queries par faayda deti hai, kyunki sieve khud lagbhag 1 brute-force query jitna mehenga hai.
- **Divisor count ko sirf exponents chahiye,** primes nahi: `(e1 + 1) · (e2 + 1) · ...`.
- **Sabse bure inputs primes aur 10^6 ke paas ke 2 primes ke products hain,** kyunki list ke bilkul ant tak kuch divide nahi karta.
- **1 ka apna line format chahiye,** kyunki uske koi factors nahi.

Humne kaise test kiya:

- Har chhota test us brute force se check hua jo har integer se divide karta hai.
- 10^12 ke paas ke 200 primes har program ke liye sabse dheema case hain.
- 2 primes ke products, chhota wala 3 · 10^5 aur 10^6 ke beech, us sieve ko pakadte hain jo 10^5 par rukta hai.
- Ek chhota number guna 10^6 se upar ka prime ek bada bacha hua hissa chhodta hai, jo gayab bache hue hisse aur na gine gaye bache hue hisse ko pakadta hai.
- 999983^2 = 999966000289 jaise prime squares check karte hain ki bade prime ka exponent 2 ho sakta hai aur wo list me milta hai, bache hue hisse ki tarah nahi.
- 1, 2, 2^31 - 1, 2^31, 2^32 aur 10^12 kinaare aur 64-bit type dhakte hain.

Aam galtiyan:

- Bacha hua prime bhoolna, ya uske liye count ko 2 se multiply karna bhoolna.
- 10^6 se chhota sieve.
- `i * i` ya `p * p` 32 bits me.
- `5^1` ki jagah `5` print karna, ya primes ulte kram me.
- `x = 1` ke liye trailing space, ya `0`, print karna.
- Har prime ki jagah har integer aazmaana: sahi, par 12 guna dheema.

Is chapter ke related problems: `spf-factor-lines` (10^6 tak ke numbers smallest-prime-factor sieve se O(log x) me factorize), `divisor-count-and-sum` (10^6 tak har `x` ke d(x) aur σ(x) ek saath) aur `segmented-prime-count` (10^6 tak ke wahi primes 10^12 ke paas ke numbers ki ek khidki sieve karne ke liye).

Interview follow-ups:

- **Agar `x` 10^18 tak jaaye?** Tab sqrt(`x`) 10^9 hai aur trial division bahut dheema hai. Tumhe tez primality test (Miller–Rabin) aur Pollard's rho jaisa factoring method chahiye, aage ka topic.
- **Agar 10^5 numbers hon, har ek 10^6 tak?** Tab 10^6 tak smallest-prime-factor sieve banao aur har number ko O(log x) kadmon me factorize karo, jaise `spf-factor-lines` me.
- **Divisors ka sum bhi kaise nikaaloge?** Har prime power `1 + p + p^2 + ... + p^e` deti hai, aur divisors ka sum unka product hai, bilkul count ki tarah.
- **Kya saare divisors list kar sakte ho?** Haan: har prime ke exponents ko har tareeke se jodo, `x ≤ 10^12` ke liye zyada se zyada 6720 divisors.

**Revision card:** sqrt(max x) ≤ 10^6 tak primes ek baar sieve karo; har `x` ke liye `p · p ≤ x` wale sieved `p` se divide karo, `e` gino, `d *= e + 1`; 1 se upar ka bacha hua hissa 1 prime hai: `^1`, `d *= 2`; `x = 1` `1` print karta hai.

**Jab ek hi tarah ka sawaal kai baar aaye, primes ek baar taiyaar karo, square root tak sirf unhe aazmao, aur wo 1 bada prime kabhi mat bhoolo jo bach sakta hai.**
