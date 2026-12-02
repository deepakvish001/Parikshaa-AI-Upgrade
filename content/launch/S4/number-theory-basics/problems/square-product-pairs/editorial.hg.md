## Samasya

**`n` numbers `a[1..n]` diye hain, har ek `10^6` tak. Aise pairs `i < j` gino jinka product `a[i] · a[j]` perfect square ho.**

```
Input:
7
2 8 3 12 5 1 4

Output:
3
```

Jeetne wale pairs `2 · 8 = 16`, `3 · 12 = 36` aur `1 · 4 = 4` hain. Baaki har pair, jaise `2 · 3 = 6` ya `8 · 12 = 96`, perfect square nahi, to jawab 3 hai.

## Samasya samjho

Turant code par mat koodo. Pehle, perfect square aakhir hai kya? Ye ek whole number `r · r` hai: 1, 4, 9, 16, 25, 36, aur aise hi. Humein **positions** ke pairs `i < j` ginne hain, alag values ke pairs nahi: Sample 2, `6 6 6 6`, me 4 cards me se har 2 ka guna 36 hai, to 6 pairs hain, jabki value sirf 1 hai.

Input me `10^5` tak numbers hain, to `10^5 · (10^5 - 1) / 2` tak, lagbhag `5 · 10^9`, pairs hain. Har product `10^12` tak hai. To jo hal har pair ko dekhe, wo sawaal se bahar hai; humein har **number** ko ek baar dekhna hai aur phir bhi pata hona chahiye ki kaunse pairs chalte hain.

Chaabi hai numbers ko unke primes ke zariye dekhna. Har number ko exponents ke saath primes ke product ki tarah likho: `12 = 2^2 · 3`, `18 = 2 · 3^2`, `16 = 2^4`, `50 = 2 · 5^2`.

**Koi number theek tab perfect square hai jab usme har prime ka exponent even ho.** `36 = 2^2 · 3^2` square hai; `12 = 2^2 · 3^1` nahi, kyunki 3 ka exponent odd hai. Kyun? Agar `x = r · r`, to `r` ka har prime `x` me `r` se dugna baar aata hai, to uska exponent even hai. Aur agar har exponent even hai, to har ek ka aadha lekar `r` bana lo.

Jab hum 2 numbers guna karte hain, har prime ke exponents **judte** hain. To `x · y` theek tab perfect square hai jab har prime ke liye `x` ka exponent plus `y` ka exponent even ho, matlab **2 exponents ki parity same ho** (dono even ya dono odd).

> **Note:** Products ke parity wale problems lagbhag hamesha "kaunse primes ka exponent odd hai" par aa jaate hain. Even exponents phenke ja sakte hain, kyunki wo kabhi nahi badalte ki product square hai ya nahi. Neeche wale square-free part ka poora idea yahi hai.

Hal ka dhaancha, hal jaane se pehle:

```
sieve smallest prime factors up to 10^6 -> reduce each a[i] to its square-free part -> count equal parts -> print 1 number
```

### Input ke sawaal

- Kitne numbers? **1 se `10^5` tak.** 1 number ke saath koi pair nahi.
- Har number kitna bada? **1 se `10^6` tak.** 1 allowed hai, aur 1 perfect square hai.
- Kya numbers dohra sakte hain? **Haan,** aur barabar numbers hamesha pair banate hain, kyunki `x · x` square hai.
- Kya kram maayne rakhta hai? **Sirf ye kehne ke liye ki `i < j`**: positions ka har unordered pair ek baar gina jaata hai.

### Output ke sawaal

- Kitne numbers print karne hain? **Theek 1, ginti.**
- Kya ye 0 ho sakti hai? **Haan,** jaise `2 3 5 7` ke saath, ya `n = 1` ke saath.
- Ye kitni badi ho sakti hai? Agar saare `10^5` numbers barabar hain, to har pair ginta hai: `10^5 · 99999 / 2 = 4999950000`. **Ye `2,147,483,647` se aage hai, isliye ginti ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se hal karte hain.

**Example 1:** `2 8 3 12 5 1 4` → `3`.

**Kyun ye example?** Isme 3 tarah ke jeetne wale pairs hain: same "bache hue" prime wale 2 non-squares (`2` aur `8 = 2^3`), 2 non-squares jinme ek me extra square hai (`3` aur `12 = 2^2 · 3`), aur 2 squares (`1` aur `4`). Aur 5 kisi ke saath pair nahi banata.

**Example 2:** `6 6 6 6` → `6`.

**Kyun ye example?** Barabar numbers hamesha pair banate hain, aur ginti positions ki hai: 4 cards `4 · 3 / 2 = 6` pairs dete hain. Ye us test ka chhota roop hai jo 32-bit ginti ko todta hai.

**Example 3:** `16 1 9 18 2 50` → `6`.

**Kyun ye example?** `16 = 2^4` me ek prime ka exponent 4 hai, 2 se bada ek even number, to ise bilkul 1 ki tarah treat karna hai. `18`, `2` aur `50` sirf odd prime 2 share karte hain, jabki `18` me 3 bhi hai aur `50` me 5 bhi. Ye number ko chhota karne ke 2 alag galat tareeke pakadta hai.

**Example 4:** `12 18 6` → `0`.

**Kyun ye example?** Teeno, yaani 3 numbers, theek primes 2 aur 3 use karte hain, par alag exponents ke saath: `12 = 2^2 · 3`, `18 = 2 · 3^2`, `6 = 2 · 3`. `12 · 18 = 216 = 2^3 · 3^3` square nahi, `12 · 6 = 72` aur `18 · 6 = 108` bhi nahi. Same primes hona kaafi nahi; parities milni chahiye.

Chalo `i = 1` se shuru karte hain aur Example 1 haath se hal karte hain, har number ko uske primes se likh kar aur odd exponents ko nishaan lagaakar:

| card | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| a | 2 | 8 | 3 | 12 | 5 | 1 | 4 |
| primes | 2^1 | 2^3 | 3^1 | 2^2 · 3^1 | 5^1 | (koi nahi) | 2^2 |
| odd exponents | 2 | 2 | 3 | 3 | 5 | (koi nahi) | (koi nahi) |

Ab aakhri row dekho. 2 numbers ka guna theek tab square hai jab unke odd exponent wale primes ka set same ho. Cards 1 aur 2 dono ke paas `{2}` hai. Cards 3 aur 4 dono ke paas `{3}`. Cards 6 aur 7 dono ke paas kuch nahi. Card 5 `{5}` ke saath akela hai. To 3 pairs.

Observations:

- **Sirf odd exponent wale primes maayne rakhte hain.** Unhe guna karke 1 number banao, `x` ka **square-free part**. `12` ke liye ye 3 hai, `8` ke liye 2, `16` ke liye 1, `50` ke liye 2, `999983` (ek prime) ke liye khud wo number.
- **`x · y` theek tab square hai jab `x` aur `y` ka square-free part same ho.** Same part matlab odd primes ka same set, matlab har prime ki dono me same parity, matlab har jod even.
- **Ise dekhne ka ek aur tareeka:** kisi whole `s` ke liye `x = core(x) · s^2`, jahan `core(x)` square-free part hai. Tab `x · y = core(x) · core(y) · (s · t)^2`, aur ye theek tab square hai jab `core(x) · core(y)` square ho. 2 square-free numbers ka guna square tabhi hota hai jab wo barabar hon.
- **To problem ban jaata hai: square-free parts ki list me barabar values ke pairs gino.** `c` barabar parts ka group `c · (c - 1) / 2` pairs deta hai.

**Pehle ek galat mod.** "Square-free part" sunne me "square factors hatao" jaisa lagta hai, to koi likhta hai: 2 se upar har `d` ke liye, agar `d · d` `x` ko divide kare, to use divide karke hata do. Ye loop `d · d` ko **ek baar** hatata hai. `16` ke liye wo dekhta hai ki 4 16 ko divide karta hai aur use 4 bana deta hai. Phir `d = 3`, aur `9 > 4`, to ruk jaata hai. Result 4 hai, 1 nahi. **Par ye galat jawab deta hai!** Example 3 me `16` ka part 4 hoga aur wo `1` aur `9` ke saath pair nahi banayega, to ginti 6 se 4 par gir jaati hai. **Seekh: har prime ko jodon me tab tak hatao jab tak uska exponent 0 ya 1 na ho. Exponent gino, phir uski parity dekho; bas ek baar divide mat karo.**

**Doosra galat mod.** Kisi ko yaad hai "sirf primes maayne rakhte hain" aur wo `x` ka har prime ek baar rakhta hai, uska **radical**: `12 → 2 · 3 = 6`, `18 → 6`, `8 → 2`, `4 → 2`. Example 4 me `12` aur `18` dono 6 ban jaate hain aur pair gine jaayenge, par `216` square nahi. Example 1 me radical kismat se sahi ginti, 3, bhi de deta hai: wo `3 · 12` aur `1 · 4` chhod deta hai, aur galti se `2 · 4 = 8` aur `8 · 4 = 32` gin leta hai. Do galtiyan ek doosre ko kaat deti hain. **Seekh: humein exponent ki parity chahiye, sirf ye nahi ki prime hai ya nahi. Pass hone wala sample 2 aisi galtiyan chhupa sakta hai jo ek doosre ko kaat dein.**

### Brute force

Seedha tareeka har pair test karta hai:

```
pairs = 0
for i = 1 .. n:
    for j = i + 1 .. n:
        p = a[i] * a[j]          (up to 10^12, so 64-bit)
        r = isqrt(p)
        if r * r == p: pairs++
print pairs
```

Ye saaf taur par sahi hai: ye definition ko seedha check karta hai, exact integer square root ke saath (fix-up wala floating `sqrt`, jaise is chapter ke doosre problems me).

Ye kitna slow hai? `n = 10^5` lagbhag `5 · 10^9` pairs deta hai, aur har ek ko ek guna aur ek square root chahiye. Hamari machine par C++ version aise test par lagbhag 33 second leta hai, 1 second ki limit ke muqaable. Lagbhag 2000 tak ke `n` ke liye ye achha checker hai.

Barbaadi kahan hai? Test "kya `a[i] · a[j]` square hai?" har number ki sirf 1 chhoti baat par tika hai, uska square-free part. Brute force har pair ke liye sawaal shuru se dobara nikaalta hai, us baat ko har number ke liye ek baar nikaalne ke bajaay.

### Optimal

Hal ke 3 steps hain.

**Step 1: `10^6` tak smallest-prime-factor sieve.** `spf[x]` wo sabse chhota prime hai jo `x` ko divide karta hai. Ise sieve of Eratosthenes ki tarah banao: 2 se upar har `i` ke liye, agar `spf[i]` abhi bhi 0 hai, to `i` prime hai; uske multiples `i, 2i, 3i, ...` par chalo aur jahan `spf[j]` abhi 0 hai wahan `spf[j] = i` set karo. Kyunki hum primes badhte kram me dekhte hain, `j` tak pahunchne wala pehla prime uska sabse chhota hai. Walk ka kharcha lagbhag `M · (1/2 + 1/3 + 1/5 + ...)` hai, `M = 10^6` ke liye kareeb `3 · 10^6` steps.

**Step 2: har number ka square-free part, `O(log x)` me.** Baar baar `p = spf[y]` lo, jab tak divide ho `y` ko `p` se divide karo aur exponent `e` gino. Agar `e` odd hai, to `core` ko `p` se guna karo. `y = 1` par ruk jao. Har division `y` ko kam se kam aadha karta hai, to `x ≤ 10^6` ke liye zyada se zyada lagbhag 20 divisions.

**Sieve kyun, har number ke liye trial division kyun nahi?** Trial division `√x` tak har `d` try karke `x` ke primes dhoondhta hai, to `x ≤ 10^6` ke liye 1000 tak tries. `10^5` numbers ke liye ye `10^8` tak tries hain, zyaadatar fail hone wale. Sieve ek baar lagbhag `3 · 10^6` steps ka daam deta hai, aur uske baad har number ka kharcha sirf utne divisions jitne uske prime factors, zyada se zyada lagbhag 20. Jab factorize karne ke liye bahut numbers hon aur values ki range chhoti ho, to sieve saaf jeetta hai; ye wahi sauda hai jo is chapter ke doosre sieve problems me hai. Sirf kuch numbers ke saath, ya `10^7` se bahut aage ki values ke saath, trial division behtar hoga.

**Step 3: barabar parts gino.** `x` ka square-free part zyada se zyada `x` hai, to wo `10^6 + 1` size ke array `cnt` me aata hai. Numbers par kram se chalo. Har ek ke liye, same part wale pehle ke cards ki ginti, `cnt[core]`, theek un naye pairs ki ginti hai jo is card par khatam hote hain. Use `pairs` me jodo, phir `cnt[core]` badhao. Ye har group ke `c · (c - 1) / 2` jaisa hi total deta hai, kyunki `c` cards ka group `0 + 1 + ... + (c - 1)` jodta hai.

Chalo Example 1 par chalte hain:

| card | a | core | pehle cnt[core] | baad me pairs |
|---|---|---|---|---|
| 1 | 2 | 2 | 0 | 0 |
| 2 | 8 | 2 | 1 | 1 |
| 3 | 3 | 3 | 0 | 1 |
| 4 | 12 | 3 | 1 | 2 |
| 5 | 5 | 5 | 0 | 2 |
| 6 | 1 | 1 | 0 | 2 |
| 7 | 4 | 1 | 1 | 3 |

`12` ke liye: `spf[12] = 2`, aur 2 12 ko do baar divide karta hai (`12 → 6 → 3`), to `e = 2`, even, chhodo. Phir `spf[3] = 3`, `e = 1`, odd, `core = 3`. `8` ke liye: `spf[8] = 2`, `e = 3`, odd, `core = 2`. `4` ke liye: `e = 2`, even, `core = 1`. `1` ke liye: loop chalta hi nahi, `core = 1`.

Example 4, `12 18 6`, dikhata hai ki parts parity kaise rakhte hain: `12 = 2^2 · 3` 3 deta hai, `18 = 2 · 3^2` 2 deta hai, aur `6 = 2 · 3` 6 deta hai. 3 alag parts, to koi pair nahi, aur ginti 0 rehti hai. Radical in 3 ko 6 bana deta aur 3 pairs ginta.

Aur Example 3, `16 1 9 18 2 50`: parts `1, 1, 1, 2, 2, 2` hain (`16 = 2^4` ka exponent even hai; `18 = 2 · 3^2` sirf 2 rakhta hai; `50 = 2 · 5^2` sirf 2 rakhta hai). Chalti ginti `0, 1, 2, 0, 1, 2` jodti hai, jo 6 hai.

**C++.**

```cpp
vector<int> spf(mx + 1, 0);
for (int i = 2; i <= mx; i++) {
    if (spf[i]) continue;
    for (long long j = i; j <= mx; j += i)
        if (!spf[j]) spf[j] = i;
}
vector<int> cnt(mx + 1, 0);
long long pairs = 0;
for (int i = 0; i < n; i++) {
    int core = 1, y = a[i];
    while (y > 1) {
        int p = spf[y], e = 0;
        while (y % p == 0) { y /= p; e++; }
        if (e % 2 == 1) core *= p;
    }
    pairs += cnt[core];
    cnt[core]++;
}
```

`mx` input ki sabse badi value hai, to sieve utna hi bada hai jitna chahiye. `j` sirf aadat ke liye `long long` hai; yahan `j ≤ 10^6 + i` `int` me bhi aata hai. `pairs` `long long` hona hi chahiye.

**Java.**

```java
int[] spf = new int[mx + 1];
for (int i = 2; i <= mx; i++) {
    if (spf[i] != 0) continue;
    for (long j = i; j <= mx; j += i)
        if (spf[(int) j] == 0) spf[(int) j] = i;
}
int[] cnt = new int[mx + 1];
long pairs = 0;
for (int i = 0; i < n; i++) {
    int core = 1, y = a[i];
    while (y > 1) {
        int p = spf[y], e = 0;
        while (y % p == 0) { y /= p; e++; }
        if (e % 2 == 1) core *= p;
    }
    pairs += cnt[core];
    cnt[core]++;
}
```

`10^6 + 1` size ke 2 `int` arrays lagbhag 8 MB lete hain, 256 MB ke bahut andar. `pairs` ke liye Java `int` bina kisi error ke wrap ho jaayega, isliye `long` zaroori hai.

**Ye sahi kyun hai?** Unique factorization se har `x` `core(x) · s^2` hai jisme `core(x)` square-free hai, aur `core(x)` odd exponent wale primes ka product hai. `x · y` square hai iff har prime ka total exponent even hai iff har prime ki `x` aur `y` me same parity hai iff `core(x) = core(y)`. Counting step har card ke liye same core wale pehle ke cards ki ginti jodta hai, to barabar cores wala har pair `i < j` theek ek baar gina jaata hai, card `j` par.

**Complexity boxes.** Saare pairs `O(n^2)` hai. Kya sorting madad karegi? Hum cores sort karke barabar values ki runs `O(n log n)` me gin sakte hain; ye bhi chalta hai, par array wali ginti simple aur linear hai. Sieve ek baar `O(M log log M)` hai, har factorization `O(log M)`, aur ginti har card par `O(1)`: kul lagbhag `3 · 10^6 + 2 · 10^6` simple steps.

## Code likho

Agar square-free part saaf hai, to code chhota hai. Pehle sanity checks:

- Kya sieve input ki sabse badi value tak jaata hai?
- Kya factorization har prime ka poora exponent ginta hai aur use sirf odd hone par rakhta hai?
- Kya `1` sambhala gaya? Uska core 1 hai, aur loop ko `spf[1]` ko nahi chhoona chahiye.
- Kya `cnt[core]` badhaane se **pehle** joda gaya, taaki card khud se pair na bane?
- Kya `pairs` 64-bit hai?
- Kya input tezi se padha gaya? `10^5` numbers ki 1 line 800 KB tak hai.

**Int overflow kaisa dikhta hai.** `10^5` barabar cards ke saath jawab 4999950000 hai. Java `int` ek baar wrap hota hai aur program `4999950000 - 2^32 = 704982704` print karta hai, ek bilkul aam dikhne wala galat number. Hamare hidden tests me `10^5` barabar cards hain, aur `10^5` perfect squares bhi, jo aapas me pair banate hain.

**Ginne ka doosra tareeka.** Chalti ginti ke bajaay tum saare parts ek list me jama karke use sort kar sakte ho, aur barabar values ki runs par chal sakte ho. Length `c` ki run `c · (c - 1) / 2` pairs deti hai. Example 3 ke liye sorted parts `1 1 1 2 2 2` hain: length 3 ki 2 runs, to `3 + 3 = 6`. Sort ke liye ye `O(n log n)` leta hai, aur ise `10^6` size ka array nahi chahiye, jo tab kaam aata hai jab parts bade ho sakte hain (jaise `10^12` tak ki values ke saath, jahan array ki jagah hash map ya sort aata hai). Yahan dono tareeke tez hain; chalti ginti chhoti hai aur dry run ko follow karna aasaan banati hai. Jo bhi chuno, `c · (c - 1) / 2` 64 bits me nikaalo: `c` `10^5` ho sakta hai, aur `c · (c - 1)` lagbhag `10^10` hai.

**Brute force se milaao.** 2000 tak ke `n` ke liye saare pairs wala check Python me `math.isqrt` ke saath tez hai. Ise tez hal se chhoti values (1 se 50, taaki bahut pairs hon) wale random inputs par, `16, 81, 64` jaisi 4th aur 6th powers wali values par, aur `12, 18, 24` jaisi same primes par alag exponents wali values par milaana upar ki dono galtiyan ek saath pakad leta hai. Sirf `10^6` tak ki random values kaafi nahi: unme se zyaadatar ka koi partner hi nahi, aur code kuch bhi kare, jawab 0 ke paas hota hai.

**Python ki speed ke baare me.** `10^6` tak har prime ke har multiple par chalne wala Python loop akela lagbhag ek second leta hai. Python reference uski jagah ek trick use karta hai. Wo `√M = 1000` tak ke primes dhoondhta hai aur unhe **sabse bade se neeche ki taraf** dekhta hai, `p · p` se aage `p` ke har multiple par `p` ko 1 slice assignment se likhta hai, `spf[p * p::p] = [p] * ...`, jo C me chalta hai. Har number ka sabse chhota prime aakhir me likha jaata hai, to wahi bachta hai. Jis number ka 1000 tak koi prime factor nahi, us par kabhi likha nahi jaata, aur wo `spf[x] = x` rakhta hai: wo prime hai. Poori table second ke ek hisse me ban jaati hai.

[[code-tabs]]

C++ aur Java code milte hain: numbers aur unka maximum padho, smallest-prime-factor sieve banao, phir har card ke liye uska square-free part nikaalo, us part wale pehle ke cards ki ginti jodo, aur is card ko gino. C version `calloc` arrays ke saath wahi hai. JavaScript me ginti `5 · 10^9` se neeche rehti hai, `2^53` se bahut kam, to plain number exact hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Har card ke liye hum uska square-free part, kitne pehle ke cards use share karte hain, aur pairs ki chalti ginti dekhte hain.

[[visual:square-pairs-dry-run]]

Parts `2, 2, 3, 3, 5, 1, 1` hain. Cards 2, 4 aur 7 me se har ek ko same part wala 1 pehle ka card milta hai, to ginti `0, 1, 1, 2, 2, 2, 3` chalti hai.

**Time complexity:** sieve ke liye `O(M log log M)` jahan `M` sabse badi value hai, plus har card ke square-free part ke liye `O(log M)` aur ginti ke liye `O(1)`: kul `O(M log log M + n log M)`, kuch million steps. Brute force ko lagbhag `5 · 10^9` chahiye.

**Space complexity:** sieve aur count array ke liye `O(M)`, `M = 10^6` ke liye lagbhag 8 MB.

Dilchasp observations:

- **Product ka sawaal barabari ka sawaal ban gaya.** Jab har number apne square-free part me badal jaaye, to "product square hai" matlab "parts barabar hain", aur barabar values ginna aasaan hai.
- **Sirf modulo 2 exponents maayne rakhte hain.** Har number ko odd primes ka ek set samjho; 2 numbers guna karna tab 2 sets ka XOR lene jaisa hai, aur square khaali set hai.
- **Smallest-prime-factor sieve `O(log x)` me factorize karta hai.** `10^5` numbers ke saath ye har ek ke liye `√x` tak trial division se bahut tez hai.
- **Chalte chalte ginna doosre pass se bachata hai.** `cnt[core]` ko badhaane se pehle jodna har pair ko ek baar ginta hai, uske baad wale card par.
- **Chhote sample par 2 bugs ek doosre ko kaat sakte hain.** Radical Sample 1 galat wajahon se sahi kar deta hai; achhe tests aise inputs use karte hain jo galtiyon ko alag kar dein.

Humne kaise test kiya:

- Brute force ne, har pair `isqrt` se test karke, 2000 tak ke `n` wala har test check kiya.
- `16, 81, 64, 256, 1296` aur 2 se upar ki doosri even powers `p^2` ko sirf ek baar hataana pakadti hain.
- `12, 18, 24, 54, 72` aur same primes par alag exponents wale doosre numbers radical pakadte hain.
- `n = 1` aur bina pair wali lists 0 deti hain; 6 squares 15 dete hain, har pair.
- `10^5` barabar cards 4999950000 pairs dete hain aur 32-bit ginti todte hain.
- Kul `10^5` cards saare pairs wale loop ko apni limit se lagbhag 30 guna aage le jaate hain.
- `10^6` ke paas ke primes check karte hain ki 1000 se neeche kuch na rakhne wala bada prime khud ko apna part rakhe.

Aam galtiyan:

- Poora exponent dekhne ke bajaay `p · p` ko ek baar hatana.
- Sirf odd primes ki jagah har prime ek baar rakhna (radical).
- Pairs ko 32-bit `int` me ginna.
- `cnt[core]` ko badhaane ke baad jodna, jo har card ko khud se pair kar deta hai.
- Pairwise check me product ka bina fix-up wala floating `sqrt` use karna.
- Sirf `√M` tak sieve karna aur bhool jaana ki number ka 1 prime factor usse upar ho sakta hai.

Is chapter ke related problems: `spf-factor-lines` (wahi smallest-prime-factor sieve, har factorization print karte hue), `max-gcd-pair` (`10^6` tak ki values par ek aur pair wala sawaal, pairs ki jagah multiples par chal kar hal) aur `exactly-k-prime-factors` (ek sieve jo har number ke alag primes ginta hai).

Interview follow-ups:

- **Agar 2 numbers ka product perfect cube hona chahiye to?** 2 ki jagah modulo 3 exponents dekho. Har `x` ko uske signature (har prime apne exponent mod 3 ke saath) aur us partner signature me badlo jo use chahiye (har exponent `e` ki jagah `(3 - e) mod 3`). Phir har card ke liye un pehle ke cards ko gino jinka signature uske partner ke barabar ho. Barabari chali gayi, par signatures ka hash map phir bhi kaam kar deta hai.
- **Agar sawaal array ki har range `[l, r]` ke liye ho to?** Tab tumhe range ke andar barabar pairs ki ginti chahiye, jo aage ke stage me Mo's algorithm jaisi offline techniques tak le jaati hai.
- **Agar values `10^12` tak jaayein to?** Itna bada sieve impossible hai. `10^4` tak ke primes se trial division chhote primes hata deta hai; jo bachta hai wo 1, ek prime, ek prime ka square ya 2 bade primes ka product hai, aur sirf square wale case me dhyaan chahiye.
- **Agar ginti nahi, 1 jeetne wala pair print karna ho to?** Har core ke liye pehla dekha index rakho; jab pehli baar koi core dohraaye, rakha hua index aur abhi wala print karo.

- **Agar card khud se bhi pair bana sake (`i ≤ j`) to?** Har `x · x` square hai, to har card theek 1 aur pair jodta hai: `pairs + n` print karo. Ye achha check hai ki tumne samjha ki chalti ginti `cnt[core]` ko badhaane se pehle kyun jodti hai.
- **Agar numbers 0 bhi ho sakte hon to?** Har `y` ke liye `0 · y = 0 = 0 · 0` perfect square hai, to 0 har doosre card ke saath pair banata hai. Zeros `z` ko alag gino: wo doosre cards ke saath `z · (n - z)` pairs aur aapas me `z · (z - 1) / 2` jodte hain, aur baaki pehle ki tarah gine jaate hain.

**Revision card:** core(x) = odd exponent wale primes ka product; `x · y` square hai iff `core(x) = core(y)`; `10^6` tak smallest-prime-factor sieve, har value `O(log x)`; `pairs += cnt[core]`, phir `cnt[core]++`; 64-bit ginti.

**Jab sawaal 2 numbers ke product ka ho, to har number ko us hisse me chhota karo jo jawab badal sakta hai; tab pair wala sawaal aksar barabar values ki seedhi ginti ban jaata hai.**
