## Samasya

**Side `v` wali square rangoli me `v · v` bindiyan hoti hain. Meher side `x` se shuru karti hai, aur har round me nayi side pichhle square ki bindiyon ki ginti hoti hai. `q` sawaalon `(x, k)` ke liye `k` rounds ke baad ki side, modulo `M = 1000000007`, print karo. `x` aur `k` dono `10^18` tak bade ho sakte hain.**

```
Input:
4
3 2
2 5
5 0
1000000007 3

Output:
81
294967268
5
0
```

Side 3 1 round ke baad `3 · 3 = 9` banti hai aur 2 rounds ke baad `9 · 9 = 81`. Side 2 5 rounds ke baad `2^32 = 4294967296` hai, aur uska remainder `4294967296 - 4 · 1000000007 = 294967268` hai. 0 rounds par side 5 nahi badalti. 1000000007 ki side modulo `M` 0 hai, aur 0 ko square karne par phir 0 milta hai.

## Samasya samjho

Turant code par mat koodo. Kahani ke peeche ek seedha formula chhupa hai, aur poori problem is baare me hai ki **us formula ke numbers kitne bade hote hain**. To pehle hisson ke naam rakhte hain.

- **Kisi round se pehle ki side:** `x`. Ye `M` se badi ho sakti hai, to abhi ye remainder nahi hai.
- **1 round:** nayi side purani side guna khud. Remainders me: `v → v · v mod M`.
- **`k` rounds:** ye `k` baar karte hain. `k` `10^18` tak hai, to ise sach me `k` baar nahi kar sakte.
- **Jawab:** `k` rounds ke baad ki side, 0 se 1000000006 tak ke remainder ki tarah.

Chalo `x = 3` ki side round-dar-round dekhte hain, aur har side ko 3 ki power ki tarah likhte hain:

| round | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| side | 3 | 9 | 81 | 6561 | 43046721 |
| 3 ki power | 3^1 | 3^2 | 3^4 | 3^8 | 3^16 |

Har round me power double hoti hai. `3^4` ko square karne par `3^4 · 3^4 = 3^8` milta hai, kyunki ek hi number ki powers guna hone par exponents judte hain: `4 + 4 = 8`. To **`k` rounds ke baad side `x^(2^k)` hai**. Asli sawaal ye hai: **`x^(2^k) mod M` nikaalo, jahan exponent `2^k` me `10^18` tak binary digits hain.**

Ye aakhri line hi problem ka dil hai. Fast power, jo hum pichhle stages se jaante hain, `a^b mod M` ko lagbhag `log2(b)` steps me nikaalta hai. Yahan `b = 2^k`, to `log2(b) = k`, aur `k` `10^18` ho sakta hai. Akela fast power utna hi dheema hai jitna `k` baar square karna. Hume 1 aur idea chahiye, aur wo exponent ke baare me hai, base ke baare me nahi.

> **Note:** Interview me jab koi process "ye step `k` baar dohraao" ho aur `k` bahut bada ho, to pehle `k` steps ke baad ki state ko formula me likho. Yahan wo `x^(2^k)` hai. Formula dikhte hi poochho ki uska kaunsa hissa bahut bada hai, base ya exponent. Jawab batata hai ki kaunsa tool lagana hai.

Hal ka dhaancha, hal jaane se pehle:

```
read q -> for each (x, k): reduce x mod M, shrink the exponent 2^k somehow, fast power -> print q lines
```

### Input ke sawaal

- Kitne sawaal? **1 se 2 · 10^4 tak.**
- `x` kitna bada? **0 se 10^18 tak.** Ye 64-bit integer (C++ me `long long`, Java me `long`) me aata hai, `int` me nahi. Ye `M` se bada ho sakta hai, to multiply karne se pehle ise reduce karna zaroori hai.
- Kya `x` 0 ya `M` ka multiple ho sakta hai? **Haan.** Tab remainder 0 hai, aur hamesha 0 hi rehta hai.
- `k` kitna bada? **0 se 10^18 tak.** Ye bhi 64-bit. `k = 0` ka matlab koi round nahi.
- Kya sawaal dohra sakta hai? **Haan.** Har copy ki apni line hai.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Range kya hai? **0 se 1000000006 tak.** Modulo `M` remainder kabhi negative nahi hota aur kabhi `M` ke barabar nahi hota.
- Kya jawab 0 ho sakta hai? **Sirf tab jab `x` `M` ka multiple ho.** `M` prime hai, to jo numbers `M` ke multiple nahi hain unka product kabhi `M` ka multiple nahi hota. Nonzero remainder ko square karke kabhi 0 nahi milta.
- Kya koi multiplication overflow ho sakta hai? Code ki ek bhi line likhne se pehle ye sawaal tay karna hai. Hum hamesha sirf 2 aise numbers multiply karenge jo dono `M` se (ya `M - 1` se) chhote hain. Unka product `(10^9 + 7)^2` se chhota hai, jo lagbhag `1.000000014 · 10^18` hai. Signed 64-bit integer lagbhag `9.22 · 10^18` tak rakhta hai. **To har product fit hota hai, bas dono factors pehle se reduce hone chahiye.** Khatra raw `x` me hai: `x = 10^18` ke saath `x · x` `10^36` hai, 64 bits se bahut aage.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch sawaalon ke jawab haath se nikaalte hain.

**Example 1:** Sample 1, sawaal `(3, 2)`, `(2, 5)`, `(5, 0)`, `(1000000007, 3)` → `81`, `294967268`, `5`, `0`.

**Kyun ye example?** Isme ek sawaal itna chhota hai ki pencil se jaanch lo (`3 → 9 → 81`), ek sawaal jahan asli side `M` se aage jaati hai aur wrap hoti hai (`2^32`), ek sawaal bina kisi round ke, aur ek sawaal jahan `x` `M` ka multiple hai. Problem me yahi 4 tarah ke sawaal hain.

**Example 2:** `(7, 30)` aur `(7, 31)` → `928742408` aur `379701286`.

**Kyun ye example?** Yahan exponent `2^k` `M - 1` se bas thoda aage hai: `2^30 = 1073741824`, jabki `M - 1 = 1000000006`. Ye pehla `k` hai jahan exponent ko chhota karne ka tareeka maayne rakhta hai, aur yahin se 1 aam galat solution fail hona shuru hota hai. Hum ispar wapas aayenge.

**Example 3:** `(1000000000000000000, 1)` → `2401`.

**Kyun ye example?** `x` `10^18` hai, sabse badi allowed value. Ise seedha square karna kisi bhi 64-bit type ko overflow kar deta hai. Pehle reduce karo to `10^18 mod M = 49`, aur `49 · 49 = 2401`. (Ek mazedaar baat: `10^18 = (10^9 + 7)(10^9 - 7) + 49`.)

**Example 4:** `(1000000006, 60)` → `1`.

**Kyun ye example?** 1000000006 modulo `M` `-1` hai. Ek round `(-1) · (-1) = 1` deta hai, aur 1 har agle round me 1 rehta hai. Ek jaldi jaanch ki jo bhi formula milega wo square karne ke seedhe nateeje se mel khaata hai.

Chalo round 0 se shuru karke Example 1 ka sawaal `(2, 5)` haath se karte hain:

- Round 0: side `2 = 2^1`.
- Round 1: `2 · 2 = 4 = 2^2`.
- Round 2: `4 · 4 = 16 = 2^4`.
- Round 3: `16 · 16 = 256 = 2^8`.
- Round 4: `256 · 256 = 65536 = 2^16`.
- Round 5: `65536 · 65536 = 4294967296 = 2^32`. Ye `M` se zyada hai, to remainder lete hain: `4294967296 - 4 · 1000000007 = 294967268`.

Aur sawaal `(3, 2)`: `3 → 9 → 81`, jo `3^4` hai. Sawaal `(5, 0)`: koi round nahi, side `5 = 5^1` hai, aur `2^0 = 1` isse mel khaata hai. Sawaal `(1000000007, 3)`: side ka remainder shuru se 0 hai, `0 · 0 = 0`, to 0.

Observations:

- **`k` rounds ke baad side `x^(2^k)` hai.** Har round exponent ko double karta hai. Chhota sa proof: agar `r` rounds ke baad side `x^(2^r)` hai, to agli side `x^(2^r) · x^(2^r) = x^(2^r + 2^r) = x^(2^(r + 1))` hai.
- **Har step par reduce kar sakte hain.** Product ka remainder sirf factors ke remainders par nirbhar karta hai. To `k` rounds ke baad ki side ka remainder sirf `x mod M` par nirbhar karta hai.
- **`M` ka multiple 0 hi rehta hai.** Agar `x mod M = 0`, to har `k` ke liye jawab 0 hai.
- **Mushkil exponent hai, base nahi.** Base `M` se chhota number hai. Exponent `2^k` me `k + 1` binary digits hain, lagbhag `10^18` digits tak.

**Pehle ek galat raasta.** Bade exponents ke liye hum ek trick jaante hain: unhe reduce karo. Jise "sab kuch mod `M` lo" yaad hai, wo fast power se `e = 2^k mod M` nikaalta hai aur phir `b^e mod M` print karta hai. Example 2, `(7, 30)`, par isse `e = 1073741824 - 1000000007 = 73741817` milta hai, aur jawab `7^73741817 mod M`. **Par ye galat jawab deta hai!** Sahi exponent `73741818` hai, to print hui value theek asli jawab ko 7 se divide karne jitni hai (modulo `M`). Exponents ka niyam "mod `M`" nahi hai. Wo **Fermat ke chhote theorem** se aata hai: prime `M` aur kisi bhi `b` ke liye jo `M` ka multiple nahi hai, `b^(M - 1) mod M = 1`. To `b` ki powers har `M - 1` steps par dohraati hain: `b^(e + (M - 1)) = b^e · b^(M - 1) = b^e`. **Seekh: base modulo `M` me rehta hai, par exponent modulo `M - 1` me.** Har ek ko uske apne level par reduce karo.

**Doosra galat raasta.** Koi aur `2^k` ko shift se nikaalta hai, `(1LL << k) % (M - 1)`, aur ye har chhote test par chalta hai. **Par `k ≥ 63` par ye galat jawab deta hai!** `1LL << 63` pehle hi sabse bade `long long` se aage hai, aur C++ me 64 ya usse zyada ka shift undefined behaviour hai. x86 par hardware shift count ke sirf aakhri 6 bits leta hai, to `1LL << 64` `1LL << 0 = 1` jaisa bartaav karta hai. **Seekh: bade `k` ke liye `2^k` bhi baaki powers jaisi ek power hai; `2^k mod (M - 1)` fast power se nikaalo, kabhi raw number ki tarah nahi.**

### Brute force

Seedha tareeka kahani ke saath chalta hai: side ko `k` baar square karo, har baar remainder lekar.

```
for each question (x, k):
    v = x mod M
    repeat k times:
        v = v * v mod M
    print v
```

Ye saaf taur par sahi hai: ye khud khel hi hai. Har product ke dono factors `M` se chhote hain, to wo 64 bits me aata hai.

Kitna dheema hai? `k = 10^18` wale 1 sawaal ko `10^18` multiplications chahiye. Lagbhag `10^9` simple steps per second par ye lagbhag 30 saal hai, 1 sawaal ke liye, aur aise `2 · 10^4` sawaal ho sakte hain. Hamare sabse bade tests me har line par `k` `10^18` ke paas hai, to C++ version unme se ek bhi poora nahi karta. Chhote `k` wale tests ke liye ye achha checker hai, aur hum ise waise hi use karte hain.

Kya fast power brute force ko bacha sakta hai? Fast power `x^B` ko lagbhag `log2(B)` steps me nikaalta hai. `B = 2^k` ke saath ye phir `k` steps hai, utna hi jitna `k` baar square karna. Asal me `k` baar square karna exponent `2^k` par fast power **hi hai**. Hume exponent ko hi chhota karna hoga.

### Optimal

Maan lo `b = x mod M`. Hume `b^(2^k) mod M` chahiye.

**Case 1: `b = 0`.** Jawab 0 hai. (`0` ki koi bhi positive power 0 hai, aur `2^k ≥ 1`.)

**Case 2: `b ≠ 0`.** `M` prime hai aur `b` `M` ka multiple nahi hai, to Fermat ka chhota theorem deta hai `b^(M - 1) ≡ 1 (mod M)`. `2^k = t · (M - 1) + e` likho, jahan `e = 2^k mod (M - 1)`. Tab

```
b^(2^k) = (b^(M - 1))^t · b^e ≡ 1^t · b^e = b^e   (mod M)
```

To jawab `b^e mod M` hai, aur `e` `M - 1 = 1000000006` se chhota hai. `e` aur jawab dono saadharan fast power se aate hain:

- `e = 2^k mod (M - 1)`: base 2, exponent `k` (`10^18` tak, lagbhag 60 binary digits) aur modulus `M - 1` ke saath fast power.
- `answer = b^e mod M`: base `b`, exponent `e` (lagbhag 30 binary digits) aur modulus `M` ke saath fast power.

Kul lagbhag 90 squarings, `10^18` ki jagah.

Chalo Example 2, `(7, 30)`, chalate hain. `b = 7`. `2^30 = 1073741824`, aur `1073741824 - 1000000006 = 73741818`, to `e = 73741818`. Jawab `7^73741818 mod M = 928742408` hai. `(7, 31)` ke liye `e = 2 · 73741818 = 147483636` (abhi bhi `M - 1` se chhota), aur `7^147483636 mod M = 379701286`. Aur 2 jawab aapas me mel khaate hain: doosra pehle ka square hona chahiye, aur `928742408^2 mod M` sach me `379701286` hai.

Example 1 phir se, formula ke saath: `(3, 2)` me `e = 4`, `3^4 = 81`. `(2, 5)` me `e = 32`, `2^32 mod M = 294967268`. `(5, 0)` me `e = 2^0 = 1`, `5^1 = 5`. `(1000000007, 3)` me `b = 0`, jawab 0. Haath wale hisaab jaisa hi.

**Fast power, ek baar trace karke.** Chalo dekhte hain loop sawaal `(2, 5)` ke liye `2^32 mod M` kaise nikaalta hai. Exponent 32 binary me `100000` hai: 6 binary digits, sirf sabse upar wala 1 hai.

| step | `exp` ka aakhri bit | step ke baad `result` | square ke baad `base` | shift ke baad `exp` |
|---|---|---|---|---|
| 1 | 0 | 1 | 4 | 16 |
| 2 | 0 | 1 | 16 | 8 |
| 3 | 0 | 1 | 256 | 4 |
| 4 | 0 | 1 | 65536 | 2 |
| 5 | 0 | 1 | 294967268 | 1 |
| 6 | 1 | 294967268 | (zaroorat nahi) | 0 |

`base` column dekho: 4, 16, 256, 65536, 294967268. Ye theek khel ki sides hain rounds 1 se 5 ke baad. Exponent `2^k` ke liye fast power base ko `k` baar square karne ke alawa kuch nahi karta. Isiliye fast power brute force ko nahi bacha sakta, aur isiliye exponent ko pehle chhota karna zaroori hai. Chhota karne ke baad `e` `10^9` se chhota number hai, zyada se zyada 30 binary digits ka, aur loop me zyada se zyada 30 steps hain.

**Kya `b = 0` ko sach me alag case chahiye?** Yahan, kismat se, nahi. `M - 1 = 1000000006 = 2 · 500000003`, aur 500000003 ek prime hai. `2^k` kabhi `2 · 500000003` ka multiple nahi ho sakta, to `e` kabhi 0 nahi hota, aur `0^e = 0` apne aap sahi aata hai. Par ye sirf is ek modulus aur is ek base 2 ki baat hai. `a^(b^c)` jaise tower me reduce hua exponent 0 ho sakta hai, aur tab `0^0` 1 print karega jabki asli jawab 0 hai. Fermat sirf un `b` ki baat karta hai jo `M` ke multiple nahi hain. **To `b = 0` wala check rakho: wo theek batata hai ki theorem kahan lagta hai.**

> **Note:** Fermat ke chhote theorem ko 2 cheezein chahiye: `M` prime, aur `b` `M` ka multiple na ho. Yahan dono sach hain (`b = 0` check ke baad). Jo modulus prime nahi hai uske liye exponent ka niyam badal jaata hai (Euler ka theorem, aur zyada dhyan jab `b` aur modulus ka koi common factor ho). Wo baad ke stage ki baat hai.

**C++.**

```cpp
long long power_mod(long long base, long long exp, long long m) {
    long long result = 1 % m;
    base %= m;
    while (exp > 0) {
        if (exp & 1) result = result * base % m;
        base = base * base % m;
        exp >>= 1;
    }
    return result;
}

// for each question (x, k):
long long b = x % MOD;
long long e = power_mod(2, k, MOD - 1);
long long ans = (b == 0) ? 0 : power_mod(b, e, MOD);
```

`x` aur `k` `long long` me padhe jaate hain, kyunki dono `10^18` tak jaate hain. `power_mod` ke andar `result` aur `base` hamesha `m ≤ 1000000007` se chhote hain, to `result * base` aur `base * base` lagbhag `1.000000014 · 10^18` se chhote hain: koi overflow nahi. Pehli line `base %= m` isse tab bhi sach rakhti hai jab koi bada base de. Naam `power_mod` hai, `pow` nahi, taaki `<cmath>` ke `pow` se na takraaye.

**Java.**

```java
static long powerMod(long base, long exp, long m) {
    long result = 1 % m;
    base %= m;
    while (exp > 0) {
        if ((exp & 1) == 1) result = result * base % m;
        base = base * base % m;
        exp >>= 1;
    }
    return result;
}

// for each question (x, k):
long b = x % MOD;
long e = powerMod(2, k, MOD - 1);
long ans = (b == 0) ? 0 : powerMod(b, e, MOD);
```

Java ka `long` 64-bit hai, aur wahi seema lagti hai: dono factors `M` se chhote, to har product lagbhag `1.000000014 · 10^18` se chhota. Yahan `x` aur `k` kabhi negative nahi, to `%` 0 se `m - 1` tak ki value deta hai. Java me overflow crash nahi karta; wo chupchaap wrap ho jaata hai. Isiliye reduction `base %= m` pehle multiply se **pehle** aata hai.

**Ye sahi kyun hai?** Do baatein. Pehli, `k` rounds ke baad side `x^(2^k)` hai, aur uska remainder `b = x mod M` ke saath `b^(2^k) mod M` ke barabar hai, kyunki multiply karne se pehle remainders le sakte hain. Doosri, `b ≠ 0` ke liye Fermat hume exponent `2^k` ki jagah koi bhi aisa number rakhne deta hai jiska modulo `M - 1` remainder wahi ho, aur `e = 2^k mod (M - 1)` aisa hi number hai. `b = 0` ke liye jawab 0 hai. Fast power khud wahi purana loop hai: wo har step par `result · base^exp` ko chahi gayi power ke barabar rakhta hai, jabki `exp` har step par 1 binary digit khota hai.

**Complexity ke dabbe.** Brute force har sawaal par O(k) hai, jo bekaar hai. Behtar kya ho sakta hai? Exponent ka O(log) wahi hai jo fast power deta hai, par exponent `2^k` hai, to ye phir O(k) hai. Jo step madad karta hai wo hai exponent ko pehle chhota karna: `e` nikaalna O(log k) leta hai, lagbhag 60 steps, aur phir `b^e` O(log M), lagbhag 30 steps. To har sawaal O(log k + log M), kul O(q · log k). `2q` numbers padhne se behtar to waise bhi nahi ho sakta.

**Ise dekhne ka ek aur tareeka.** `ord` likho us sabse chhote `d ≥ 1` ke liye jiske liye `b^d ≡ 1`. `b` ki powers `ord` lambai ke ek gol chakkar me ghoomti hain, aur Fermat kehta hai `ord` `M - 1` ko divide karta hai. Exponent ko modulo `M - 1` reduce karna use chakkar ki lambai ke ek multiple se reduce karna hai, jo hamesha safe hai. Hume `ord` khud nahi chahiye, sirf aisa number jise wo divide kare, aur `M - 1` har nonzero `b` ke liye ek saath wahi number hai.

## Code likho

Agar 2 reductions saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `x` aur `k` 64-bit variables me padhe gaye?
- Kya `x` kisi bhi multiplication se **pehle** modulo `M` reduce hua?
- Kya exponent modulo `M - 1` reduce hua, `M` nahi?
- Kya `2^k mod (M - 1)` fast power se nikla, kabhi shift se nahi?
- Kya Fermat use karne se pehle `b = 0` case sambhala gaya?
- Kya har product ke dono factors modulus se chhote hain, taaki wo lagbhag `10^18` se neeche rahe?
- Kya `MOD` integer `1000000007` ki tarah likha hai, `1e9 + 7` ki tarah nahi? (`1e9 + 7` C++ aur Java me `double` hai; integer expression me ye floating point le aata hai.)
- Kya `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me `2 · 10^4` lines hain, har ek me 19 digits ke 2 numbers, lagbhag 800 KB. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath `BufferedReader`), aur dono poora output print karne se pehle 1 string me banate hain.

**Brute force se jaancho.** Ek chhota script jo `10^18` tak ke `x` aur 60 tak ke `k` wale random sawaal banata hai, fast solution aur brute force dono chalata hai, aur outputs compare karta hai, dono galat raaste turant pakad leta hai: koi bhi `k ≥ 30` modulo `M` liye exponent ko pakadta hai, aur koi bhi `k ≥ 63` shift ko. Ye `x` ka chhoota hua reduction bhi pakadta hai, kyunki `10^18` tak ke random `x` pehle multiply par hi overflow hote hain.

[[code-tabs]]

C++, Java aur C versions ek hi program hain: `q` padho, phir har sawaal ke liye `x` reduce karo, 1 fast power se `e` nikaalo aur doosre se jawab. Python version Python ka built-in `pow(b, e, m)` use karta hai, jo C me likha wahi fast power hai; Python ke integers kabhi overflow nahi hote, par exponent chhota rakhne ke liye 2 reductions phir bhi zaroori hain. JavaScript numbers ko 64-bit floats me rakhta hai, jo sirf `2^53` tak exact hain, lagbhag `9 · 10^15`. `x` aur `k` `10^18` tak jaate hain, aur 2 remainders ka product bhi `10^18` tak, to JavaScript version poore hisaab ke liye `BigInt` use karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Har sawaal ke liye hum dekhte hain ki `x` `b` me reduce hota hai, exponent `2^k` `e` me reduce hota hai, aur jawab `b^e`.

[[visual:squaring-rounds-dry-run]]

4 sawaal `e = 4, 32, 1, 8` aur jawab 81, 294967268, 5 aur 0 dete hain. Aakhri sawaal me `e` 8 hai, par `b = 0`, to jawab 0 hai.

**Time complexity:** `e` nikaalne me O(log k) aur `b^e` nikaalne me O(log M), to har sawaal O(log k + log M) aur kul O(q · (log k + log M)): sabse bade test me lagbhag `2 · 10^4 · 90 ≈ 2 · 10^6` multiplications, jabki brute force ko har sawaal par `10^18` tak.

**Space complexity:** har sawaal O(1), aur output string.

Dilchasp observations:

- **Ek step ko `k` baar dohraana ek closed formula ho sakta hai.** Yahan `k` squarings 1 power hain, `x^(2^k)`. Steps ka code likhne se pehle `k` steps ke baad ki state likho.
- **Number aur uska exponent alag levels par rehte hain.** Base modulo `M` reduce hota hai, exponent modulo `M - 1`. Levels milaana power towers ka sabse aam bug hai.
- **Fast power hamesha fast nahi.** Wo exponent ke digits ke size me fast hai. `10^18` digits wala exponent use brute force jitna dheema bana deta hai.
- **0 khaas hai.** Fermat `M` ke multiples ke baare me kuch nahi kehta, to reduce hua exponent kabhi `b = 0` ka jawab tay nahi kare.
- **10^18 mod M = 49.** Bada input pehle reduce karo to chhota, safe number ban jaata hai.

Humne kaise test kiya:

- Brute force, `k` baar square karke, 1000 tak ke `k` wale har test ko jaanchta hai.
- `x = 2` ke saath `k = 29, 30, 31` modulo `M` liye exponent ko pakadte hain.
- `k = 62, 63, 64` `1LL << k` ko pakadte hain.
- `x = 3 · 10^9` aur `10^18` ke paas ke `x` `x` ka chhoota reduction pakadte hain.
- `M` ke multiples (`1000000007`, `2000000014`, `0`) jawab 0 jaanchte hain; `M - 1` aur `M + 1` values `-1` aur `1` jaanchte hain.
- `k = 0` jaanchta hai ki bina round ke `x mod M` bachta hai.
- `10^18` ke paas ke `k` wale `2 · 10^4` sawaal `k` baar square karne ko pakadte hain: C++ brute force unme se 1 bhi poora nahi karta.

Aam galtiyan:

- Exponent ko `M - 1` ki jagah modulo `M` reduce karna.
- `2^k` ko `1LL << k` ya `double` ki tarah banana.
- `x` ko reduce karne se pehle multiply karna, jisse `x · x` overflow hota hai.
- `k = 0` bhoolna: `2^0 = 1`, to jawab `x mod M` hai, 1 nahi.
- `MOD` ko `1e9 + 7` likhna.
- `k` baar square karna.

Is chapter ki related problems: `power-tower-mod-prime` (`a^(b^c)` ke liye wahi exponent reduction, jahan reduce hua exponent 0 ho sakta hai), `fibonacci-at-huge-n` (ek aur bade-`n` wali problem, matrix power se hal) aur `geometric-sum-mod` (bade `n` ke saath powers ka jod).

Interview follow-ups:

- **Agar har round side ko square ki jagah cube kare?** Tab `k` rounds ke baad side `x^(3^k)` hai, aur wahi tareeka `e = 3^k mod (M - 1)` ke saath chalta hai.
- **Agar modulus prime na ho, jaise `10^9`?** Tab Fermat nahi lagta. Jab `b` aur `m` ka koi common factor na ho, Euler ka theorem `M - 1` ki jagah `φ(m)` rakhta hai, aur general case me zyada dhyan chahiye. Wo baad ke stage ki baat hai.
- **Agar har round `v → v · v + 1` ho?** Tab `x^(2^k)` jaisa koi closed formula nahi, aur chhota karne ko koi exponent nahi. `10^18` tak ke `k` ke saath tum values me ek cycle dhoondhoge.
- **Agar bahut se sawaalon ka `x` ek hi ho?** Har sawaal phir bhi sirf O(log k) leta hai. Kuch share karne ki zaroorat nahi.
- **Agar `M - 1` ko kisi bade product ke modulus ki tarah use karna pade?** Yahan exponent wale fast power ke factors `M - 1` se chhote hain, to wahi 64-bit seema lagti hai. `10^18` ke paas ke modulus ke liye 128-bit multiply chahiye hoga.

**Revision card:** `k` rounds ke baad side = `x^(2^k)`; `b = x mod M`; `b = 0` se 0; warna fast power se `e = 2^k mod (M - 1)`, fast power se jawab `b^e mod M`; har sawaal O(log k); har product ke dono factors `M` se chhote, to 64 bits kaafi hain.

**Jab exponent khud fast power ke liye bahut bada ho, use Fermat se chhota karo: modulo `M - 1`, modulo `M` nahi, aur sirf aise base ke liye jo `M` ka multiple nahi hai.**
