## Samasya

**Har query `(a, b, c)` ke liye `a^(b^c) mod 1000000007` print karo. Pehle power `b^c` nikalti hai, phir `a` ko us power tak uthaya jaata hai. Yahan `a ≤ 10^18`, `b, c ≤ 10^9`, aur `0^0 = 1`.**

```
Input:
4
2 3 2
2 10 10
1000000007 4 3
7 0 5

Output:
512
291251492
0
1
```

Kahani me `b^c` Kavya ke canvas par cells ki ginti hai aur `a` rangon ki ginti, to `a^(b^c)` designs ginta hai. Pehli query me `3^2 = 9` cells aur 2 rang hain: `2^9 = 512` designs. Doosri me `10^10` cells hain, itne ki exponent haath se likhna bhi mumkin nahi, phir bhi jawab 1000000007 se chhota 1 number hi hai. Teesri me rangon ki ginti modulo 1000000007 me 0 hai, aur chauthi me `0^5 = 0` cells hain: khaali canvas, jo 1 design hai.

## Samasya samjho

Turant code par mat koodo. Problem "bas fast power call karo" jaisa dikhta hai, par isme **2 powers ek ke upar ek** chhupi hain, aur har galti isi stacking se aati hai.

Chalo `a^(b^c)` ko dheere padhte hain. Ye ek **power tower** hai: pehle `E = b^c` nikalo, phir `a^E`. Ye `(a^b)^c` **nahi** hai. Wo `a^(b · c)` hota, aur `b · c` `b^c` se bahut chhota hai. `a = 2, b = 3, c = 2` ke liye:

- `a^(b^c) = 2^(3^2) = 2^9 = 512`. Yahi chahiye.
- `(a^b)^c = (2^3)^2 = 8^2 = 64 = 2^6`. Ye alag number hai.

To sawaal ye hai: **`a` ko aisi power `E` tak kaise uthayein jise hum likh bhi nahi sakte?** `b = 10^9` aur `c = 10^9` ke saath `E = b^c` me `9 · 10^9` decimal digits hain. Koi computer ise store nahi karta. Hume `E` banaye bina jawab dhoondhna hai.

> **Note:** Interview me shuru karne se pehle bolo ki tower ko kaise padh rahe ho. `a^(b^c)` brackets ke saath likho aur poochho "kya upar wali power pehle hoti hai?". Interviewers ko accha lagta hai jab tum operations ka order check karte ho, kyunki `(a^b)^c` sabse aam galat padhaai hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read q -> for each (a, b, c): reduce a, find a small stand-in for b^c, 1 fast power -> print q lines
```

### Input ke baare me sawaal

- Kitni queries? **1 se 2 · 10^4 tak.**
- `a` kitna bada? **10^18 tak.** Ye 64-bit integer me aata hai (`long long` lagbhag `9.22 · 10^18` tak rakhta hai), par ye modulus se bada hai, isliye ise **pehle reduce karna** hai: `a mod 1000000007`.
- Kya `a` 1000000007 ka multiple ho sakta hai? **Haan.** `a = 0`, `a = 1000000007` aur `a = 2000000014` sab modulo 1000000007 me 0 hain. Is case ko apna niyam chahiye, jaisa hum dekhenge.
- `b` aur `c` kitne bade? **0 se 10^9 tak.** Dono 0 ho sakte hain.
- `0^0` kya hai? **Statement ke hisaab se 1.** To `b = 0, c = 0` se `b^c = 1` milta hai, aur exponent 0 ke saath `a = 0` bhi 1 deta hai.

### Output ke baare me sawaal

- Kitni lines? **Har query ki 1.**
- Kaunsi range? **0 se 1000000006**, kyunki har jawab modulo 1000000007 liya jaata hai.
- Jawab 0 kab hai? Sirf jab `a` 1000000007 ka multiple ho aur `b^c ≥ 1`. Jo number kisi prime ka multiple nahi, uski koi power us prime ka multiple nahi hoti.
- Jawab pakka 1 kab hai? Jab `b^c = 0`, jo theek tab hota hai jab `b = 0` aur `c ≥ 1`. Tab koi bhi `a`, 0 bhi, `a^0 = 1` deta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch queries haath se dekhte hain.

**Example 1:** `2 3 2` → `512`.

**Kyun ye example?** Ye itna chhota hai ki pencil aur kaagaz se check ho jaaye: `3^2 = 9` aur `2^9 = 512`. Ye `(2^3)^2 = 64` se fark bhi turant dikhata hai. Jo bhi idea milega, use yahan 512 dena hoga.

**Example 2:** `7 0 5` → `1`, aur `5 0 0` → `5`.

**Kyun ye example?** Ye zero ke niyam pakka karta hai. `0^5 = 0`, to pehli query `7^0 = 1` hai. Par `0^0 = 1`, to doosri `5^1 = 5` hai. Jo solution "b = 0" ko `c` dekhe bina ek hi case maanta hai, wo inme se ek galat karega.

**Example 3:** `1000000007 4 3` → `0`, aur `1000000007 0 1` → `1`.

**Kyun ye example?** Base modulo 1000000007 me 0 hai. `4^3 = 64` cells ke saath 0 rang 0 designs dete hain. `0^1 = 0` cells ke saath 1 design hai, khaali wala. Neeche wala chalaak shortcut theek isi case me tootta hai, isliye ise alag sambhalna padega.

### Powers me chhupa pattern

Chalo ek chhote prime, 7, ke saath basics par lautte hain taaki sab dikhe. 3 ki powers modulo 7 lo, exponent 0 se shuru karke:

| k | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| 3^k mod 7 | 1 | 3 | 2 | 6 | 4 | 5 | 1 | 3 | 2 |

`k = 6` par value wapas 1 ho jaati hai, aur wahan se row dohraati hai: `3^7 = 3^1`, `3^8 = 3^2`. Cycle ki lambai 6 hai, jo `7 − 1` hai. Ye kismat nahi hai. **Fermat's little theorem** kehta hai: agar `p` prime hai aur `a` `p` ka multiple nahi hai, to

```
a^(p − 1) mod p = 1
```

To `a` ki powers har `p − 1` steps par dohraati hain (asli cycle chhoti ho sakti hai, `p − 1` ka ek divisor, par `p − 1` hamesha chalta hai). Hamara modulus 1000000007 prime hai, to har us `a` ke liye jo iska multiple nahi, `a^1000000006 mod 1000000007 = 1`.

Isse exponent chhota kyun hota hai? Bade exponent ko `E = k · (p − 1) + r` likho, jahan `r = E mod (p − 1)`. Tab

```
a^E = (a^(p − 1))^k · a^r ≡ 1^k · a^r = a^r   (mod p)
```

**To `a^E mod p = a^(E mod (p − 1)) mod p`.** Aur `E mod (p − 1) = b^c mod (p − 1)` aisi cheez hai jo hum nikaal *sakte* hain: ye modulus `p − 1 = 1000000006` ke saath ek aam fast power hai.

Ise 7 wali table par check karo: `3^(2^3) = 3^8`. Exponent `8 mod 6 = 2`, aur `3^2 mod 7 = 2`. Table kehti hai `3^8 mod 7 = 2`. Mel khaata hai. (Aur seedhe hisaab se, `3^8 = 6561 = 7 · 937 + 2`.)

**Pehle ek galat mod.** Is chapter me har number modulo 1000000007 reduce hota hai, to haath apne aap exponent ko bhi modulo 1000000007 reduce karna chahta hai. 7 wali table par iska matlab `8 mod 7 = 1`, aur `3^1 = 3`. **Par ye galat jawab deta hai!** Sahi value 2 hai. Exponent ka modulus cycle ki lambai hai, `p − 1`, `p` nahi. **Seekh: jo numbers multiply hote hain wo mod `p` reduce hote hain; jo numbers ginte hain ki kitni baar multiply karna hai (exponents) wo mod `p − 1` reduce hote hain, aur sirf tab jab Fermat laagu ho.**

**Ek doosra galat mod.** "Fermat har cheez par laagu hai, to hamesha `a^(b^c mod (p − 1))` use karo." `a = 1000000007, b = 0, c = 1` try karo. Tab `b^c = 0`, aur sahi jawab `a^0 = 1` hai. Shortcut bhi exponent 0 aur `1` deta hai, abhi tak theek. Ab socho aisa case jahan asli exponent `p − 1` ka positive multiple hai, to reduced exponent 0 hai par asli nahi. `a ≡ 0` ke liye sahi jawab `0^(positive) = 0` hai, par shortcut kehta hai `0^0 = 1`. **Par ye galat jawab deta hai!** Fermat ko `a` chahiye jo `p` se divisible na ho, aur wajah yahan dikhti hai: 0 ki powers kabhi wapas 1 nahi aati. **Seekh: jab `a mod p = 0`, exponent ko mat chhuo; seedhe faisla karo. Jawab 1 hai agar exponent 0 hai, warna 0.**

`b^c = 0` theek kab hai? Sirf jab `b = 0` aur `c ≥ 1`. Agar `c = 0` to `b^c = 1` (`0^0 = 1` bhi), aur agar `b ≥ 1` to `b^c ≥ 1`. To zero rule 1 line ka hai:

```
if a mod p == 0: answer = (b == 0 and c >= 1) ? 1 : 0
```

Hamari limits par doosre galat mod wala khatarnaak case ho hi nahi sakta: `1000000006 = 2 · 500000003`, dono factors prime, aur `b ≤ 10^9` itna chhota hai ki dono se divisible nahi ho sakta, to `b^c mod 1000000006` sirf `b = 0` par 0 hai. Par solution ko 1 modulus ke aise kismat wale fact par nahi tikna chahiye. Alag zero rule har prime ke liye sahi hai aur 1 line ka kharcha hai.

### Brute force

Seedha tareeka exponent ko dheere nikaalta hai: 1 se shuru karo aur `b` se `c` baar multiply karo, modulo 1000000006 rakhte hue. Phir `a` ke liye 1 fast power.

```
for each query (a, b, c):
    base = a mod 1000000007
    if base == 0: zero rule
    e = 1
    repeat c times: e = e * b mod 1000000006
    answer = power(base, e, 1000000007)
```

Ye sahi hai: ye wahi Fermat reduction use karta hai, bas `b^c mod 1000000006` ko step by step banata hai. Par `c` `10^9` ho sakta hai, to 1 query `10^9` multiplications le sakti hai. `2 · 10^4` queries ke saath ye `2 · 10^13` steps hain. Hamari machine par `c = 10^9` wali akeli query hi C++ me lagbhag 5 seconds leti hai, jabki poore test ki limit 1 second hai.

(Aur bhi seedha brute force `b^c` ko exact big integer ki tarah banata hai aur `a` ko us tak uthata hai. Hamara checker chhote tests par yahi karta hai, par `c = 10^9` ke liye us number me arabon digits hain, to limits par ye bekaar hai.)

Barbaadi kahan hai? Exponent `b^c` khud ek power hai, aur powers hi wo cheez hain jo fast power `O(log c)` steps me nikaalta hai. Uske liye `c` steps ka loop chalana wahi galti hai jo `a^n` ko `n` multiplications se nikaalna.

### Optimal

2 fast powers, tower ke har level ke liye ek.

**Step 1: `a` reduce karo.** `base = a mod 1000000007`. Ab `0 ≤ base < 1000000007`.

**Step 2: zero rule.** Agar `base == 0`, to 1 print karo jab `b == 0` aur `c ≥ 1`, warna 0. Is query ka kaam khatam.

**Step 3: exponent chhota karo.** `e = power(b, c, 1000000006)`, `b` ki `c` power ka fast power, modulo `p − 1`.

**Step 4: jawab.** `power(base, e, 1000000007)`.

Fast power khud is chapter ka iterative loop hai. Ye exponent ke bits ko sabse neeche wale se dekhta hai: jab bit 1 ho, result ko current base se multiply karo; phir base ka square karo aur agle bit par jao.

```
power(x, n, m):
    result = 1 mod m
    x = x mod m
    while n > 0:
        if n is odd: result = result * x mod m
        x = x * x mod m
        n = n / 2
    return result
```

`1 mod m` se shuru karna sirf `m = 1` par maayne rakhta hai, jo yahan kabhi nahi hota, par isse function har modulus ke liye sahi rehta hai.

Chalo Example 1, `2 3 2`, ko pehle step se chalaate hain.

1. `base = 2 mod 1000000007 = 2`. Ye 0 nahi hai.
2. `e = power(3, 2, 1000000006)`: `result = 1, x = 3, n = 2`. 2 ka bit 0 bhi 0 hai, to sirf `x = 9, n = 1`. Bit 1 hai: `result = 9`, `x = 81`, `n = 0`. To `e = 9`.
3. `power(2, 9, 1000000007)`: `n = 9` binary me `1001` hai.
   - `n = 9`, odd: `result = 1 · 2 = 2`. Phir `x = 4`, `n = 4`.
   - `n = 4`, even: `x = 16`, `n = 2`.
   - `n = 2`, even: `x = 256`, `n = 1`.
   - `n = 1`, odd: `result = 2 · 256 = 512`. Phir `x = 65536`, `n = 0`.
4. Jawab 512 hai. Mel khaata hai.

Doosri query, `2 10 10`, wahi 2 loops chalaati hai. Exponent `10^10` modulo 1000000006 reduce hokar `10^10 − 9 · 1000000006 = 999999946` banta hai, aur `2^999999946 mod 1000000007 = 291251492`. Loops lagbhag 4 aur 30 rounds lete hain, `10^10` nahi.

Exponent wala loop poora dekhte hain, `power(10, 10, 1000000006)`. `n = 10` even hai, to sirf `x = 100, n = 5`. `n = 5` odd hai: `result = 100`, phir `x = 10000`, `n = 2`. `n = 2` even hai: `x = 100000000`, `n = 1`. `n = 1` odd hai: `result = 100 · 100000000 mod 1000000006`, jo `10^10 mod 1000000006 = 999999946` hai. Aakhri square, `x = 940000006`, nikalta hai par kabhi use nahi hota. Is run ka sabse bada product `100000000 · 100000000 = 10^16` hai, lagbhag `9.22 · 10^18` ki 64-bit limit se bahut neeche.

Teesri, `1000000007 4 3`: `base = 0`, aur `b = 4 ≠ 0`, to jawab 0 hai. Chauthi, `7 0 5`: `base = 7`, `e = power(0, 5, 1000000006) = 0`, aur `7^0 = 1`. Yahan exponent 0 safe hai, kyunki 7 prime ka multiple nahi, to `7^0 = 1 = 7^1000000006` aur Fermat laagu hai.

Sample 3 dikhata hai ki Step 1 pehle kyun aata hai. `a = 10^18`, aur `10^18 mod 1000000007 = 49`. Exponent `2^30 = 1073741824` 1000000006 se bada hai, to wo `73741818` ban jaata hai. Jawab `49^73741818 mod 1000000007 = 379701286` hai.

**Koi multiplication overflow kyun nahi kar sakta?** `power` me har multiplication `result * x` ya `x * x` hai, jahan dono numbers pehle se `m` se neeche reduce hain. `m = 1000000007` ya `m = 1000000006` ke saath dono `2^30` se chhote hain, to har product `2^60 ≈ 1.15 · 10^18` se chhota hai. Signed 64-bit integer `2^63 − 1 ≈ 9.22 · 10^18` tak rakhta hai, to kaafi jagah bachti hai. `m` se bada sirf `a` khud hai, `10^18` tak, aur use hum kabhi multiply nahi karte: pehle `a mod 1000000007` lete hain. Agar bhool jaate aur `a = 10^18` ka square karte, to asli product `10^36` 64 bits se bahut aage hota.

> **Note:** Har input ko uske pehle multiplication se pehle reduce karo. `power` ke shuru me `x = x mod m` ek sasti safety belt hai: caller bada base bhi de, to pehla square safe hai.

**C++.**

```cpp
const long long MOD = 1000000007;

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

// for each query (a, b, c):
long long base = a % MOD;
long long ans;
if (base == 0) {
    ans = (b == 0 && c > 0) ? 1 : 0;
} else {
    long long e = power_mod(b, c, MOD - 1);
    ans = power_mod(base, e, MOD);
}
```

`MOD` integer literal `1000000007` hai, `1e9 + 7` nahi. `1e9 + 7` ek `double` hai, aur use `%` me milaana compile nahi hota, jabki cast doosre constants ke liye rounding ka khatra chhupa deta hai. Helper ka naam `power_mod` hai, `pow` nahi, taaki `<cmath>` ke `pow` se takraaye nahi.

**Java.**

```java
static final long MOD = 1000000007L;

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

// for each query (a, b, c):
long base = a % MOD;
long ans;
if (base == 0) {
    ans = (b == 0 && c > 0) ? 1 : 0;
} else {
    long e = powerMod(b, c, MOD - 1);
    ans = powerMod(base, e, MOD);
}
```

Saare inputs non-negative hain, to `%` `0..m − 1` me value deta hai aur yahan `+ m` wale fix ki zaroorat nahi. Java me `long` ka overflow crash nahi karta: wo wrap ho jaata hai aur chupchaap galat number deta hai, isliye `a` ka reduction wo line hai jo bhoolni nahi chahiye.

**Ye sahi kyun hai?** `base ≠ 0` ke liye Fermat `base^(p − 1) ≡ 1` deta hai, to har `E ≥ 0` ke liye `base^E ≡ base^(E mod (p − 1))`, us case samet jahan `E mod (p − 1) = 0`, jahan dono taraf 1 hai. Fast power `E mod (p − 1) = b^c mod (p − 1)` ko bilkul sahi nikaalta hai, kyunki har multiplication ke baad reduce karne se remainder nahi badalta. `base = 0` ke liye jawab `0^E` hai, jo `E = 0` par 1 aur `E ≥ 1` par 0 hai, aur `E = 0` theek tab hai jab `b = 0` aur `c ≥ 1`. Har case cover hai.

**Complexity ke dabbe.** Brute force har query me `O(c)` hai. Isse behtar kya? `O(log c)` ek fast power ki keemat hai, aur hume 2 chahiye: exponent ke liye lagbhag 30 rounds aur jawab ke liye lagbhag 30. Ye har query me `O(log c + log p)` hai aur sabse bade test ke liye lagbhag `60 · 2 · 10^4 = 1.2 · 10^6` loop rounds. `3q` numbers padhna to padega hi, to isse behtar nahi ho sakta.

## Code likho

Agar 2 levels saaf hain, to code chhota hai. Pehle sanity checks:

- Kya tower `a^(b^c)` padha gaya, `(a^b)^c` nahi?
- Kya `a` kisi bhi multiplication se pehle modulo 1000000007 reduce hua?
- Kya exponent modulo `1000000006`, yaani `MOD - 1`, reduce hua, `MOD` nahi?
- Kya case `a mod 1000000007 = 0` Fermat se pehle sambhala gaya, jahan `b = 0, c ≥ 1` 1 deta hai?
- Kya `power` exponent 0 par 1 lautata hai, taaki `c = 0` `b^0 = 1` de?
- Kya saare variables 64-bit hain, aur har product 2 reduced numbers ka hai?
- Kya input tez padha gaya aur output 1 string me bana?

**Ise brute force se milaao.** Chhote `b` aur `c` ke liye Python `b ** c` ko exact bana sakta hai aur `pow(a, b ** c, 1000000007)` call kar sakta hai. Ek loop jo `b, c ≤ 10` wali random queries banaye aur 2 programs milaaye, ulta tower ya galat exponent modulus pehli kuch koshishon me pakad leta hai. Wo bina reduce kiye `a` ka overflow nahi pakdega, kyunki chhote tests me `a` chhota hota hai. Uske liye jaan-boojh kar `10^18` ke paas `a` wala test chahiye, isliye hidden tests me aise bahut hain.

**Overflow kaisa dikhta hai.** `a = 10^18` ke saath, reduction ke bina Java line `base * base % m` 64 bits me `10^36` nikaalti hai. Result `−9.22 · 10^18` aur `9.22 · 10^18` ke beech kisi number par wrap ho jaata hai, phir `% m` galat remainder banata hai, aksar negative. Kuch crash nahi hota. Jawab bas galat hota hai.

[[code-tabs]]

C++, Java aur C versions ek hi program hain: fast power ka 1 helper aur queries par 1 loop. Python version built-in `pow(x, n, m)` use karta hai, jo Python ke andar C me likha wahi fast power hai; reference ke liye ye allowed hai, par interview me loop likho. JavaScript khaas hai: uske numbers 64-bit floats hain, sirf `2^53` tak exact, to `10^9` ke paas ke 2 numbers ka product digits kho deta hai. Uska `mulMod` ek factor ko 15 bits ke 2 hisson me todta hai, taaki har partial product `2^45` se neeche rahe. Wo `a` ko `BigInt` ki tarah bhi padhta hai, kyunki `10^18` `2^53` se upar hai, aur aam number me badalne se pehle use reduce karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum har query ka base, reduced exponent aur jawab dekhte hain.

[[visual:power-tower-dry-run]]

4 queries 512, 291251492, 0 aur 1 deti hain. Doosri query kabhi `10^10` nahi banati; wo hamesha 1000000007 se chhote numbers hi rakhti hai.

**Time complexity:** har query me O(log c + log p), lagbhag 60 loop rounds, to kul O(q · (log c + log p)). `q = 2 · 10^4` ke liye ye lagbhag `1.2 · 10^6` rounds hain, jabki brute force `2 · 10^13` steps tak leta hai.

**Space complexity:** har query me O(1), plus output string.

Dilchasp observations:

- **2 kaamon ke liye 2 moduli.** Values modulo `p` reduce hoti hain. Exponents modulo `p − 1` reduce hote hain. Time complexity chhoti rehti hai kyunki dono reductions har number ko chhota rakhte hain.
- **Fermat ki ek shart hai.** Use `a` chahiye jo `p` se divisible na ho. `p` ke multiple ki powers 0, 0, 0, ... hain, aur wo kabhi wapas 1 nahi aata, isliye use apna niyam chahiye.
- **Non-zero base ke liye exponent 0 safe hai.** `a^0 = 1 = a^(p − 1)`, to reduced exponent 0 sahi hai jab `a mod p ≠ 0`. Ye sirf `a ≡ 0` ke liye galat hai.
- **Towers sabse tez badhte hain.** `2^(3^4) = 2^81` me pehle hi 25 digits hain. Reduction ke bina `b = 10, c = 3` bhi `a = 2` ke liye `2^1000` deta hai, 302 digits ka number.
- **Padhne ka order maayne rakhta hai.** Maths me `a^b^c` ka matlab `a^(b^c)` hai, par kai calculators aur languages `^` ko left se right chalaate hain. Python me `2 ** 3 ** 2 = 2 ** 9 = 512`, jo maths se mel khaata hai.

Humne kaise test kiya:

- Exact `b ** c` wale brute force ne har chhota test check kiya.
- `a = 0`, `a = 1000000007` aur `a = 2000000014` wali queries zero rule check karti hain, `b = 0` aur `c = 0` aur `c ≥ 1` ke saare combinations ke saath.
- `a ≡ −1` aur odd `b` wali queries har jawab `1000000006` banati hain, sabse bada output.
- `a = 2` aur `a = 5` ke saath exponent `500000003 = (p − 1) / 2` jawab 1 aur 1000000006 deta hai.
- `10^18` ke paas `a` wali random queries bina reduce kiye base ko pakadti hain.
- `10^9` ke paas `c` wali queries `b^c` ko `c` multiplications se nikaalna pakadti hain.

Kuch queries doosri nazar maangti hain, kyunki ye galti se sahi ho jaati hain aur code "sudhaarte" waqt aasaani se toot jaati hain:

- `a = 1` ya `a = 1000000008`: base 1 hai, to har jawab 1 hai, exponent kuch bhi ho. Galat exponent modulus bhi yahan 1 print karta hai, to ye queries akele kuch saabit nahi karti; ye sirf crash pakadti hain.
- `b = 1`: har `c` ke liye exponent 1 hai, to jawab `a mod 1000000007` hai. `c` steps wala dheema loop yahan sabse bura hai, 1 se `10^9` multiplications.
- `c = 0`: har `b` ke liye exponent `b^0 = 1` hai, `b = 0` bhi, to jawab phir se `a mod 1000000007` hai. Jo solution "agar `b == 0` to exponent 0" se shuru hota hai, wo yahan fail hota hai.
- `b = 0, c ≥ 1`: exponent 0 hai aur har `a` ke liye jawab 1 hai, 1000000007 ka multiple bhi.

Aam galtiyan:

- Tower ko `(a^b)^c` padhna aur `power(power(a, b), c)` nikaalna.
- Exponent ko 1000000006 ki jagah modulo 1000000007 reduce karna.
- `a ≡ 0` par Fermat lagana, ya `a ≡ 0` par 0 print karna jab `b^c = 0` ho.
- `a` ko reduce karne se pehle square karna, jo 64 bits overflow karta hai.
- `b^c mod 1000000006` ko `c` steps ke loop se nikaalna.
- `MOD` ko `1e9 + 7` likhna, ek floating-point number.

Is chapter ke related problems: `repeated-squaring-steps` (tower `x^(2^k)`, exponent ke usi reduction ke saath), `power-with-digit-exponent` (digits ki lambi string me diya exponent), `geometric-sum-mod` (powers ka jod ek inverse ke saath) aur `last-digits-of-power` (modulo `10^k` power, jahan modulus prime nahi).

Interview follow-ups:

- **Agar modulus prime nahi, jaise `10^9`?** Fermat laagu nahi hota. Aam tool `φ(m)` ke saath Euler's theorem hai, plus extra dhyaan jab `a` aur `m` ka koi factor common ho; ek baad ka stage ise cover karta hai.
- **3 levels ka tower, `a^(b^(c^d))`?** Upar se reduce karo: `c^d` modulo `φ(p − 1)`, phir `b` ki wo power modulo `p − 1`, phir `a` ki wo power modulo `p`. Har level ko sahi modulus aur common factors wale bases ke saath wahi dhyaan chahiye.
- **Agar `b` `10^18` tak ho sakta?** Tab pehle `b mod 1000000006`, bilkul `a` ki tarah. Aur ab `b` `c ≥ 1` ke saath `1000000006` ka multiple ho sakta hai, to reduced exponent 0 ho sakta hai jabki `b^c` nahi; `a ≢ 0` ke liye ye phir bhi theek hai, `a ≡ 0` ke liye zero rule ko asli `b` use karna hoga, reduced nahi.
- **Agar ek hi `a` ke saath `10^6` queries hon?** Kuch fancy precompute nahi: har query ke 60 rounds pehle se tez hain. Agar `a` fixed ho aur exponents random, to `a^(2^i)` ki table har query ki squaring bacha deti hai.
- **Kya tum saabit kar sakte ho ki cycle ki lambai `p − 1` ko divide karti hai?** `a` ki powers ek cycle banati hain jiski lambai `d` sabse chhota `d ≥ 1` hai jiske liye `a^d = 1`. Kyunki `a^(p − 1) = 1`, `d` ko `p − 1` divide karna hi hoga, warna `p − 1` ko `d` se divide karne ka remainder aisi ek chhoti power dega.

**Revision card:** `a` ko mod `p` reduce karo; agar 0 hai, to jawab 1 jab `b = 0, c ≥ 1`, warna 0; nahi to fast power se `e = b^c mod (p − 1)` aur fast power se jawab `a^e mod p`; har product `2^60` se neeche.

**Jab exponent likhne layak bhi na ho, to use powers ki cycle ki lambai, `p − 1`, se chhota karo, aur pehle check karo ki base `p` ka multiple nahi hai.**
