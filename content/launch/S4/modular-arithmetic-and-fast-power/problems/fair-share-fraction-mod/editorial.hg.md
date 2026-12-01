## Samasya

**`n` kisaanon ka paisa `a[1..n]` diya hai, `q` queries ke jawab do: kisaan `l` se `r` tak ke liye unka average `(a[l] + ... + a[r]) / (r - l + 1)` fraction `P/Q` ke modular roop me print karo, `P · Q^(-1) mod 1000000007`.**

```
Input:
4 4
3 4 5 7
1 3
1 2
2 4
4 4

Output:
4
500000007
333333341
7
```

Kisaan 1 se 3 pool me `3 + 4 + 5 = 12` rupaye daalte hain, aur `12 / 3 = 4`, ek poora number, jo waisa hi print hota hai. Kisaan 1 se 2 pool me 7 daalte hain, aur `7 / 2` poora nahi: ye `7 · 2^(-1) mod 1000000007 = 500000007` print hota hai. Kisaan 2 se 4 pool me 16 daalte hain, aur `16 / 3` `333333341` banta hai. Akela kisaan 4 apne 7 rakhta hai.

## Samasya samjho

Turant code par mat koodo. Ye problem 2 ideas jodta hai: **range sums** (puraana) aur **prime ke modulo likha fraction** (naya). Zyaadatar galtiyan wahan hoti hain jahan ye 2 milte hain, to pehle naya wala dekhte hain.

### `P · Q^(-1) mod 1000000007` ka matlab kya hai?

Aam numbers me `7 / 2` wo number `x` hai jiske liye `2 · x = 7`. Prime `M = 1000000007` ke modulo arithmetic me hum wahi sawaal poochhte hain: **0 se `M − 1` tak kaunse `x` ke liye `2 · x mod M = 7`?** Aisa theek 1 `x` hai, aur wahi `x` hum print karte hain.

Sample check karo: `2 · 500000007 = 1000000014`, aur `1000000014 mod 1000000007 = 7`. To `500000007` sach me is duniya me "7 ka aadha" hai. Ye 3.5 jaisa bilkul nahi dikhta, aur ye theek hai: ye fraction ka code hai, uska andaaza nahi.

Inverse `Q^(-1)` khaas case `P = 1` hai: wo number jiske liye `Q · Q^(-1) mod M = 1`. `Q = 2` ke liye ye `500000004` hai, kyunki `2 · 500000004 = 1000000008 = M + 1`. `Q = 3` ke liye ye `333333336` hai, kyunki `3 · 333333336 = 1000000008` bhi. Phir `P/Q` `P · Q^(-1) mod M` print hota hai.

Yahi idea ek chhote prime ke saath aasaani se dikhta hai. Modulo 7, 1 se 6 tak har number ka inverse hai:

| k | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| k^(-1) mod 7 | 1 | 4 | 5 | 2 | 3 | 6 |

Jaise `2 · 4 = 8`, aur `8 mod 7 = 1`. Ab modulo 7 me "3 ka aadha" `3 · 4 = 12` hai, aur `12 mod 7 = 5`. Check karo: `2 · 5 = 10`, aur `10 mod 7 = 3`. To modulo 7 me 5 `3/2` ka kaam karta hai, theek waise jaise modulo 1000000007 me `500000007` `7/2` ka kaam karta hai. Dekho ki table numbers ke jode banati hai (2 ke saath 4, 3 ke saath 5), aur 1 aur 6 apne hi inverse hain: `6 · 6 = 36 = 5 · 7 + 1`.

**Kya fark padta hai ki fraction ka kaunsa roop use karein?** Nahi. `7/2` aur `14/4` ek hi fraction hain, aur dono ek hi printed number dete hain: `4^(-1) = 250000002`, aur `14 · 250000002 mod M = 500000007`. Wajah chhoti hai: agar `Q · x ≡ P`, to `2Q · x ≡ 2P` bhi, aur `x` unique hai. To fraction ko lowest terms me laane ki kabhi zaroorat nahi. Hum hamesha seedhe `P = a[l] + ... + a[r]` aur `Q = r − l + 1` use kar sakte hain.

> **Note:** Interview me jab problem kahe "jawab ko prime ke modulo `P · Q^(-1)` print karo", to poochho ki kya `Q` prime ka multiple ho sakta hai. Agar ho sakta hai, to inverse exist nahi karta. Yahan `Q = r − l + 1 ≤ 10^5`, 1000000007 se bahut neeche, to har `Q` ka inverse hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, q and a[1..n] -> prefix sums mod M in O(n) -> each (l, r): sum, inverse of the count, 1 product -> print q lines
```

### Input ke baare me sawaal

- Kitne kisaan aur queries? **Har ek 1 se 10^5 tak.**
- Paisa kitna bada? **0 se 10^9 tak.** Ye 0 ho sakta hai.
- Kya hamesha `l ≤ r`? **Haan,** aur dono 1 se `n` tak. Kisaan 1 se number hote hain.
- Raw jod kitna bada ho sakta hai? `10^5 · 10^9 = 10^14` tak. Ye `10^9` ke sirf 3 amounts ke baad `2^31 − 1 ≈ 2.1 · 10^9` paar kar leta hai, par 64 bits me aata hai.

### Output ke baare me sawaal

- Kitni lines? **Har query ki 1.**
- Kaunsi range? **0 se 1000000006.**
- Jawab 0 kab hai? Jab pool 0 rupaye ka ho, kyunki `0 · Q^(-1) = 0`. Jo pool 1000000007 ka positive multiple ho wo bhi 0 deta, par in limits par uske liye kam se kam 2 kisaan chahiye jinka total theek 1000000007 ya uska multiple ho, jo mumkin hai aur usi formula se sambhalta hai.
- Jawab seedha number kab hai? Jab `Q` `P` ko divide kare, `P/Q` ka code bas poora number `P/Q` hai (jaise `12/3` ke liye 4), jab tak wo 1000000007 se neeche ho.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch queries haath se hal karte hain.

**Example 1:** Sample 1, `a = 3 4 5 7`, queries `(1, 3)`, `(1, 2)`, `(2, 4)`, `(4, 4)` → `4`, `500000007`, `333333341`, `7`.

**Kyun ye example?** Isme poora hissa (`12/3`), ek aadha (`7/2`), ek tihaai jo poori nahi (`16/3`) aur 1 kisaan ka stretch hai, jahan count 1 hai aur 1 ka inverse 1 hai.

**Example 2:** Sample 2, `a = 1000000000 1000000000 1000000000`, queries `(1, 3)`, `(2, 3)`, `(1, 2)` → 3 baar `1000000000`.

**Kyun ye example?** Har hissa ek hi poora number hai, phir bhi modulo 1000000007 liye prefix sums uchhalte hain: `1000000000`, `999999993`, `999999986`. Ye neeche bhi jaate hain. Ye wo test hai jo dikhata hai ki kya hota hai jab mod ke baad baad wala prefix sum pehle wale se chhota ho.

**Example 3:** Sample 3, `a = 0 0 5`, queries `(1, 2)`, `(1, 3)`, `(3, 3)` → `0`, `666666673`, `5`.

**Kyun ye example?** 0 ka pool 0 print karna chahiye, aur `5/3` 3 ka inverse aise numerator ke saath check karta hai jo 3 ka multiple nahi.

### Seedha divide kyun fail hota hai

Pehla idea hai "jod modulo M nikaalo aur count se divide karo". `12/3` par ye kismat se chalta hai: `12 / 3 = 4`. `7/2` par integer division se `3` milta hai, ya float se `3.5`, aur dono me se koi code `500000007` nahi. Jab asli hissa poora ho tab bhi ye fail ho sakta hai. Example 2 me kisaan 2 se 3 ka pool `2000000000` hai, jiska remainder `999999993` hai. Use 2 se divide karo to `499999996.5` milta hai, `1000000000` nahi. **Division mod ke baad nahi bachta.** `(x mod M) / k` aur `(x / k) mod M` alag cheezein hain, kyunki mod ne `M` ka ek multiple phenk diya jise `k` shayad barabar divide na kare.

Multiplication mod ke baad bachta hai: `(x · y) mod M = ((x mod M) · (y mod M)) mod M`. To hum division ko inverse se multiplication me badal dete hain.

### Inverse dhoondhna: Fermat

`k = r − l + 1` ke liye `k^(-1)` kaise milega? **Fermat's little theorem:** prime `M` aur aise `k` ke liye jo `M` ka multiple nahi, `k^(M − 1) mod M = 1`. 1 factor alag karo: `k · k^(M − 2) = k^(M − 1) ≡ 1`. To

```
k^(-1) = k^(M − 2) mod M = k^1000000005 mod 1000000007
```

Ye 1 fast power hai, loop ke lagbhag 30 rounds. Ise `k = 2` par check karo: `2^1000000005 mod 1000000007 = 500000004`, aur `2 · 500000004 = 1000000008 ≡ 1`. Chalta hai.

Chhote prime 7 par yahi niyam kehta hai `3^(-1) = 3^5 mod 7`. Haath se: `3^5 = 243 = 7 · 34 + 5`, to inverse 5 hai, jo upar wali table bhi dikhati hai. Fast power wahan squares se pahunchta hai: `3^2 = 9 ≡ 2`, `3^4 = 2^2 = 4`, aur `3^5 = 3^4 · 3 = 12 ≡ 5`.

### Pehla galat mod

Prefix sums range sums ka jawab dete hain, to `pre[i] = (a[1] + ... + a[i]) mod M` likho aur pool ke liye `pre[r] − pre[l − 1]` use karo. Example 2, query `(2, 3)` par: `pre[3] − pre[1] = 999999986 − 1000000000 = −14`. C++ aur Java me `−14 % M` ab bhi `−14` hai, aur `−14 · 500000004 % M` `−7` hai. **Par ye galat jawab deta hai!** Program `-7` print karta hai. Asli pool `2000000000` hai, jo modulo M `999999993` hai, aur `−14 + 1000000007 = 999999993`. Difference "M ke ek multiple tak" sahi tha, bas galat range me. **Seekh: 2 remainders ghataane ke baad result ko `((x % M) + M) % M` (ya Java me `Math.floorMod`) se wapas `0..M − 1` me laao. Python ka `%` ye pehle se karta hai.**

### Doosra galat mod

"Raw sums 64 bits me aate hain, to mod chhodo aur seedhe prefix sums rakho." Ye hissa `long long` me theek hai. Par jo learner prefix array `int` me likhta hai, wo samples pass hote dekh kar ruk jaata hai. `10^9` wale 3 kisaanon ke saath jod `3 · 10^9` `2^31 − 1` paar karta hai aur negative number par wrap ho jaata hai. **Par ye galat jawab deta hai!** **Seekh: type chunne se pehle sabse badi value ko sabse badi ginti se guna karo. `10^9 · 10^5 = 10^14` ko 64 bits chahiye, ya har step par mod.**

### Brute force

Seedha tareeka har query ke liye pool dobara jodta hai:

```
for each query (l, r):
    s = 0
    for i = l .. r: s = (s + a[i]) mod M
    print s * power(r - l + 1, M - 2) mod M
```

Ye sahi hai: `s` modulo M pool hai, aur count ke inverse se guna karne par hisse ka code milta hai. Par har query saare `n` kisaanon par chal sakti hai. `n = 10^5` aur `q = 10^5` ke saath ye `10^10` steps tak hai. Hamare sabse bade tests me (10^5 kisaan aur 5 · 10^4 stretches jo lagbhag poora register dhakte hain) ye har ek par mod ke saath lagbhag `4 · 10^9` jod hain, aur C++ version 1 second ki limit ke saamne 10 seconds se zyada leta hai.

Barbaadi kahan hai? Har query wahi amounts dobara jodti hai. Prefix sum ye kaam ek baar karta hai.

### Optimal

**Step 1: modulo M prefix sums.** `pre[0] = 0` aur `pre[i] = (pre[i − 1] + a[i]) mod M`. Dono hisse lagbhag `10^9` se neeche hain, to jod `2 · 10^9 + 7` se neeche hai, 64 bits ke bahut andar.

**Step 2: stretch ka pool.** `diff = ((pre[r] − pre[l − 1]) mod M + M) mod M`. Ye `(a[l] + ... + a[r]) mod M` hai, hamesha `0..M − 1` me.

**Step 3: hissa.** `ans = diff · power(r − l + 1, M − 2) mod M`.

Chalo Sample 1 ko index 0 se chalaate hain:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a[i] | - | 3 | 4 | 5 | 7 |
| pre[i] | 0 | 3 | 7 | 12 | 19 |

- `(1, 3)`: `diff = 12 − 0 = 12`, count 3, `3^(-1) = 333333336`. `12 · 333333336 = 4000000032`, aur `4000000032 − 4 · 1000000007 = 4`. Hissa 4 hai.
- `(1, 2)`: `diff = 7 − 0 = 7`, count 2, `2^(-1) = 500000004`. `7 · 500000004 = 3500000028`, aur `3500000028 − 3 · 1000000007 = 500000007`.
- `(2, 4)`: `diff = 19 − 3 = 16`, count 3. `16 · 333333336 = 5333333376`, aur `5333333376 − 5 · 1000000007 = 333333341`.
- `(4, 4)`: `diff = 19 − 12 = 7`, count 1, `1^(-1) = 1`. Hissa 7 hai.

Saare 4 sample se mel khaate hain. Ab fix ke saath Example 2: `pre = 0, 1000000000, 999999993, 999999986`. Query `(2, 3)`: `999999986 − 1000000000 = −14`, plus `1000000007` deta hai `999999993`. Phir `999999993 · 500000004 mod M = 1000000000`. Sahi.

**Ek check jo kisi bhi printed hisse par kar sakte ho.** Use wapas count se guna karo, modulo M. Tumhe modulo M pool milna chahiye. `(1, 2)` ke liye: `2 · 500000007 = 1000000014`, aur `1000000014 mod M = 7`, pool. `(2, 4)` ke liye: `3 · 333333341 = 1000000023`, aur `1000000023 mod M = 16`, pool. Agar koi jawab is check me fail ho, to ya pool galat hai ya inverse. Inhi ajeeb numbers ko us insaan ko aise samjhaate hain jisne modular fractions nahi dekhe: "ye wo number hai jo 3 se guna karne par 16 wapas deta hai".

**Koi multiplication overflow kyun nahi kar sakta?** Product sirf 2 tarah ke hain. Fast power me `result · base` aur `base · base`, dono `M < 2^30` se neeche, to har product `2^60 ≈ 1.15 · 10^18` se neeche. Step 3 me `diff · inverse`, phir se `M` se neeche ke 2 numbers, to `2^60` se neeche. Signed 64-bit integer lagbhag `9.22 · 10^18` tak rakhta hai. Jod to aur bhi chhote hain: `pre[i − 1] + a[i] < 2 · 10^9 + 7`, aur `pre[r] − pre[l − 1]` `−M` aur `M` ke beech hai.

**C++.**

```cpp
const long long MOD = 1000000007;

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

// after reading a[1..n]:
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) pre[i] = (pre[i - 1] + a[i]) % MOD;
// for each query (l, r):
long long length = r - l + 1;
long long diff = ((pre[r] - pre[l - 1]) % MOD + MOD) % MOD;
long long ans = diff * power_mod(length, MOD - 2) % MOD;
```

`MOD` integer literal `1000000007` hai, `1e9 + 7` nahi, jo ek `double` hota. Brackets ke andar `+ MOD` pehle galat mod ka poora fix hai.

**Java.**

```java
static final long MOD = 1000000007L;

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

// after reading a[1..n]:
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) pre[i] = (pre[i - 1] + a[i]) % MOD;
// for each query (l, r):
long length = r - l + 1;
long diff = Math.floorMod(pre[r] - pre[l - 1], MOD);
long ans = diff * powerMod(length, MOD - 2) % MOD;
```

`Math.floorMod(x, m)` hamesha `0..m − 1` me value lautata hai, negative `x` par bhi, to ye `+ MOD` wala fix 1 call me karta hai. Arrays `long` hain, aur `length` bhi: agar `length` `int` hota to `powerMod` ke andar waise bhi `long` ban jaata, par har modular value `long` me rakhne se koi product galti se 32 bits me nahi hota.

**Ye sahi kyun hai?** `pre[r] − pre[l − 1] ≡ a[l] + ... + a[r] (mod M)`, kyunki pehle `l − 1` amounts cancel ho jaate hain, aur mod difference ko sirf `M` ke multiple jitna badalta hai; aakhri `+ M` aur `% M` `0..M − 1` me 1 representative chunte hain. Inverse Fermat se sahi hai, kyunki count 1 se `10^5` ke beech hai aur isliye prime ka multiple nahi. Aur `diff · count^(-1)` wo unique `x` hai jiske liye `count · x ≡ pool`, jo printed fraction ki theek definition hai.

### Better: saare inverses ek saath

Fermat har query me lagbhag 30 rounds leta hai. `1..n` ke saare inverses `O(n)` me nikaalne ka bhi tareeka hai, ek recurrence se:

```
inv[1] = 1
inv[i] = (M - (M / i) * inv[M % i] % M) % M     for i = 2 .. n
```

Ye kyun chalta hai? Integer division ke saath `M = (M / i) · i + (M % i)` likho. Modulo M left side 0 hai, to `(M / i) · i ≡ −(M % i)`. Dono taraf `inv[i] · inv[M % i]` se guna karo: `(M / i) · inv[M % i] ≡ −inv[i]`, to `inv[i] ≡ −(M / i) · inv[M % i]`. Aur `M % i < i`, to `i` tak pahunchne par `inv[M % i]` pehle se pata hai. Product `(M / i) · inv[M % i]` `M · M < 2^60` se neeche hai, ab bhi safe.

`n = q = 10^5` ke liye dono tareeke tez hain: Fermat lagbhag `3 · 10^6` loop rounds karta hai, table `10^5` steps. Hamare references Fermat use karte hain, kyunki ye is chapter ka idea hai aur extra array nahi maangta; table wo tool hai jo `10^7` queries par yaad rakhna hai.

**Complexity ke dabbe.** Brute force `O(n · q)` hai. Prefix sums har pool ko `O(1)` banate hain, aur inverse Fermat se `O(log M)` ya `O(n)` table ke baad `O(1)` leta hai. To `O(n + q log M)` ya `O(n + q)`. `n + 2q` numbers to padhne hi hain, to isse behtar nahi ho sakta.

## Code likho

Agar 2 ideas saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `pre` ka size `n + 1` hai, `pre[0] = 0` ke saath?
- Kya har `pre[i]` modulo 1000000007 liya gaya, 64-bit type me?
- Kya difference `pre[r] − pre[l − 1]` wapas `0..M − 1` me laaya gaya?
- Kya count `r − l + 1` hai, `r − l` nahi?
- Kya inverse `power(count, M − 2)` hai, exponent `M − 2` ke saath, `M − 1` nahi?
- Kya hissa ek product hai, kabhi `/` nahi?
- Kya input tez padha gaya aur output 1 string me bana?

**Ise brute force se milaao.** Exact fractions (Python ka `Fraction`) wala brute force hissa lowest terms me nikaalta hai aur phir `P · Q^(-1) mod M` print karta hai. Chhote random inputs par ise tez solution se milaana 2 cheezein ek saath check karta hai: prefix logic, aur ye daawa ki fraction ka roop maayne nahi rakhta. Ye negative difference tab tak nahi pakdega jab tak values badi na hon, kyunki chhoti values M ke paar wrap nahi hoti. Isliye random tests me `10^9` ke paas amounts hone chahiye, aur isliye hidden tests me aise bahut hain.

**Negative difference kaisa dikhta hai.** `10^9` ke 3 amounts ke saath, `+ MOD` ke bina C++ solution kisaan 2 se 3 ke liye `-7` print karta hai. Negative number chhoote fix ka pakka nishaan hai, par ek chhoti galti chhup bhi sakti hai: agar difference negative ho aur product baad me phir reduce ho jaaye, to output galat positive number bhi ho sakta hai.

[[code-tabs]]

C++, Java aur C versions ek hi program hain: fast power ka 1 helper, prefix sums ka 1 loop, aur queries ka 1 loop. C version har amount ko seedhe prefix sum me padhta hai aur amounts store nahi karta. Python version built-in `pow(length, MOD - 2, MOD)` use karta hai, Python ke andar wahi fast power, aur uska `%` kabhi negative nahi hota, isliye use `+ MOD` nahi chahiye. JavaScript numbers sirf `2^53` tak exact hain, to `10^9` ke paas ke 2 numbers ka product digits kho deta; uska `mulMod` ek factor ko 15 bits ke 2 hisson me todta hai, taaki har partial product `2^45` se neeche rahe.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum prefix sums badhte dekhte hain, aur phir har query ko 1 difference aur 1 inverse ko printed hisse me badalte.

[[visual:dairy-share-dry-run]]

Prefix sums 3, 7, 12, 19 bante hain, aur 4 queries 4, 500000007, 333333341 aur 7 print karti hain.

**Time complexity:** prefix sums ke liye O(n) aur Fermat inverse ke liye har query me O(log M), to kul O(n + q log M), limits par lagbhag `10^5 + 3 · 10^6` simple steps, jabki brute force `10^10` tak leta hai.

**Space complexity:** prefix sums ke liye O(n).

Dilchasp observations:

- **Prime ke modulo fraction ek code hai, value nahi.** `500000007` ka matlab "wo number jo double karne par 7 deta hai". Ye exact hai, floating point ke 3.5 ki tarah nahi, isliye judges yahi maangte hain.
- **Fraction ka roop maayne nahi rakhta.** `7/2`, `14/4` aur `3500/1000` sab `500000007` print karte hain, to hume kabhi gcd nahi chahiye.
- **Mod ke baad subtraction ko fix chahiye; addition aur multiplication ko nahi.** `0..M − 1` ke numbers ke jod aur products non-negative rehte hain. Sirf difference 0 se neeche ja sakta hai.
- **Ek baar do, kai baar use karo.** Prefix sums ek baar bante hain aur har query ki seva karte hain; inverse table, agar banao, divisions ke liye wahi trick hai. Dono per-query loop ko ek lookup me badal dete hain.
- **Time complexity ko zyada farak nahi padta ki kaunsa inverse use karein.** Fermat har query me aur linear table dono aasaani se fit hote hain; table sirf tab jeetti hai jab queries laakhon me hon.
- **Yahan prefix sums me mod optional hai, `+ M` fix nahi.** `long long` me raw prefix sums bhi chalte, ant me 1 mod ke saath. Par jaise hi amounts `10^18` tak pahunch sakein, raw sums overflow karte hain aur har step par mod zaroori ho jaata hai, isliye ye acchi aadat hai.

Humne kaise test kiya:

- Exact fractions wale brute force ne har chhota test check kiya.
- 1 kisaan ke stretches check karte hain ki 1 ka inverse 1 hai.
- `1/2`, `1/3`, `7/6` jaise hisse chhote counts ka inverse check karte hain.
- `10^9` ke bahut se amounts prefix sums ko M ke paar wrap karke neeche le jaate hain, jo chhoota `+ M` pakadta hai; unke jod `2^31 − 1` paar karte hain, jo `int` sums pakadta hai.
- Har amount 0 jawab 0 check karta hai.
- `5 · 10^4` lambe stretches ke saath `10^5` kisaan per-query jod pakadte hain.

Kuch cases doosri nazar maangte hain:

- Edge test `1000000000 7 1000000000` stretch `(2, 3)` ke saath: `pre[1] = 1000000000` aur `pre[3] = 999999993`, to mod ke baad `pre[3] < pre[1]`, jabki sirf 2 kisaan shaamil hain. Chhoota `+ M` yahan chhote stretch ke saath fail hota hai, sirf lambe ke saath nahi.
- `1 1 1 1 1 2` ka stretch `(1, 6)` hissa `7/6` deta hai, aur 6 sabse chhota count hai jiska inverse haath se saaf nahi dikhta. Ye aisa inverse pakadta hai jo sirf 2 aur 3 ke liye bana ho, ya aisi table jo jaldi ruk jaaye.
- 1 kisaan ka stretch count 1 deta hai, aur `power(1, M − 2) = 1`. Ye sabse chhoti range par loop aur `l − 1` index check karta hai.

Aam galtiyan:

- Count ke inverse se guna karne ki jagah integer division ya float se divide karna.
- `pre[r] − pre[l − 1]` ke baad `+ M` bhoolna.
- Sums `int` me rakhna.
- Inverse ke exponent me `M − 1` lena, jo har `k` ke liye `k^(M − 1) = 1` deta hai.
- `r − l + 1` ki jagah count `r − l` lena.

Is chapter ke related problems: `stretch-product-queries-mod` (range products, jahan inverse jod ko divide karne ki jagah ek prefix hataata hai), `sum-of-squares-mod` (6 se division wala formula, inverse se), `geometric-sum-mod` (`r − 1` se division) aur `ncr-mod-prime-queries` (factorials ke liye ek saath bahut se inverses).

Interview follow-ups:

- **Agar modulus prime na hota, jaise `10^9`?** Fermat laagu nahi hota, aur jo count `10^9` ke saath factor share kare (jaise 2 ya 5) uska inverse hota hi nahi. Tab modulus ke coprime counts ke liye extended Euclid algorithm chahiye, jo ek baad ka stage sikhata hai, aur baaki ke liye alag output rule.
- **Agar queries ke beech amounts badal sakein?** Prefix sums puraane ho jaate hain. Fenwick tree pools ko modulo M O(log n) updates aur queries ke saath rakhta hai, aur inverse wala hissa wahi rehta hai.
- **Agar sawaal squares ka average ho?** `a[i]^2 mod M` ka doosra prefix sum banao; har `a[i]^2` `10^18` se neeche hai, to `2^60` se neeche rehne ke liye pehle `a[i] mod M` lo aur phir square karo.
- **Agar `10^7` queries hon?** Tab `O(n)` inverse table use karo, aur maths se zyada tez input maayne rakhta hai.
- **Average ko `double` me kyun na nikaalein?** `double` lagbhag 15 se 16 significant digits rakhta hai, to `7/3` `2.3333333333333335` store hota hai, jo exact nahi, aur koi cheez use wapas exact code `P · Q^(-1) mod M` me nahi badalti. Judges modular roop isiliye maangte hain kyunki wo exact hai aur uska 1 sahi jawab hai.
- **Hisse ko lowest terms me asli fraction ki tarah kaise print karoge?** Raw 64-bit sums rakho, `P` aur `Q` ko unke gcd se divide karo, aur `P/Q` print karo. Modular roop theek un problems me bade numerators se bachne ke liye hai jahan sums fit nahi hote.

**Revision card:** `pre[i] = (pre[i − 1] + a[i]) mod M`; pool = `((pre[r] − pre[l − 1]) mod M + M) mod M`; hissa = pool · `(r − l + 1)^(M − 2)` mod M; M se neeche ke 2 numbers ka har product `2^60` se neeche; kabhi divide mat karo, `+ M` kabhi mat bhoolo.

**Modular arithmetic me division ek inverse se multiplication hai, aur subtraction tab tak poora nahi jab tak result wapas `0..M − 1` me na ho.**
