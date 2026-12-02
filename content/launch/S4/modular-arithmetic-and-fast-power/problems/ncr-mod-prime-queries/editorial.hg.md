## Samasya

**`q` sawaalon ke jawab do. Har sawaal `0 ≤ r ≤ n ≤ 10^6` ke saath `n` aur `r` deta hai; `C(n, r) = n! / (r! · (n - r)!)` modulo `1000000007` print karo, yaani `n` stations me se `r` halts chunne ke tareeke.**

```
Input:
3
5 2
5 5
4 1

Output:
10
1
4
```

5 stations me se 2 halts `5! / (2! · 3!) = 120 / 12 = 10` tareekon se chune ja sakte hain: `{1,2}, {1,3}, {1,4}, {1,5}, {2,3}, {2,4}, {2,5}, {3,4}, {3,5}, {4,5}`. Saare 5 stations par rukna 1 plan hai. 4 stations me se 1 par rukna 4 plans hain.

## Samasya samjho

Turant code par mat koodo. Formula statement me hai, to kaam "formula dhoondho" nahi hai. Kaam hai **"formula ko 5 · 10^4 baar, 10^6 tak ke `n` ke liye, ek prime ke modulo, kabhi divide kiye bina nikaalo"**. Ye precomputation aur inverses ka sawaal hai.

Chalo formula dheere padhte hain. `C(n, r)` `n` me se `r` stations ke **sets** ginta hai. Agar chunne ka order maayne rakhta, to `n · (n − 1) · ... · (n − r + 1)` ordered choices hoti. `r` stations ka har set `r!` alag orders me aata hai, isliye hum `r!` se divide karte hain:

```
C(n, r) = n (n - 1) ... (n - r + 1) / r!  =  n! / (r! (n - r)!)
```

Right wala roop 3 factorials use karta hai, aur yahi roop bahut se sawaalon ko sasta banata hai: agar hume har factorial pata ho, aur kuch aisa jo "1 / factorial" ki tarah kaam kare, to har jawab 2 multiplications hai.

Ise Sample 1 par dekho. 5 me se 2 halts order me chunne par `5 · 4 = 20` choices milti hain: pehla halt, phir doosra. Par plan `{2, 4}` 2 baar aata hai, "2 phir 4" aur "4 phir 2" ki tarah, aur baaki har plan bhi. To `20 / 2 = 10` plans hain, aur jis `2` se divide kiya wo `2!` hai, 2 halts ke orders ki ginti. 5 me se 3 halts ke saath ye `5 · 4 · 3 / 3! = 60 / 6 = 10` hai, 2 halts jitna hi, kyunki 3 halts chunna 2 stations chhodne ke liye chunna hai.

Kuch facts jo hum use karenge:

- `C(n, 0) = C(n, n) = 1`. Kuch nahi chunna, ya sab chunna, 1 plan hai.
- `C(n, r) = C(n, n − r)`. Halts chunna wahi hai jo chhodne wale stations chunna.
- `C(n, 1) = n`.
- Numbers bahut bade hain. `C(1000000, 500000)` me lagbhag 300000 digits hain. `C(40, 20) = 137846528820` bhi 32-bit `int` ke liye bahut bada hai. Isliye hum jawab ko hamesha sirf modulo 1000000007 rakhte hain.

> **Note:** Interview me factorial tables likhne se pehle poochho "sabse bada `n` kya hai, aur kya modulus prime hai aur `n` se bada?". Yahan `n ≤ 10^6` hai aur modulus lagbhag `10^9` ka prime hai, to `10^6` tak ka har factorial uska multiple nahi aur uska inverse hai. Agar `n` modulus tak pahunch sakta, to `n!` uske modulo 0 hota, aur alag tool (Lucas's theorem, ek baad ke stage me) chahiye hota.

Hal ka dhaancha, hal jaanne se pehle:

```
read all questions -> N = largest n -> fact[0..N], invfact[0..N] in O(N) -> each (n, r): 2 products -> print q lines
```

### Input ke baare me sawaal

- Kitne sawaal? **1 se 5 · 10^4 tak.**
- `n` kitna bada? **0 se 10^6 tak.** Ye 0 ho sakta hai.
- Kya hamesha `r ≤ n`? **Haan,** aur `r ≥ 0`. To `C(n, r)` "bahut zyada halts" jaisi kisi wajah se kabhi 0 nahi hota.
- Kya sawaal dohra sakte hain? **Haan.** Har copy ko apni line milti hai.

### Output ke baare me sawaal

- Kitni lines? **Har sawaal ki 1.**
- Kaunsi range? **0 se 1000000006.**
- Kya jawab 0 ho sakta hai? **Nahi, yahan nahi.** `C(n, r)` `n` tak ke numbers ka product hai jo doosron se divide hota hai; kyunki 1000000007 `n` se bada prime hai, ye unme se kisi ko divide nahi karta, to ginti kabhi iska multiple nahi hoti.
- Ye 1 kab hai? Jab `r = 0` ya `r = n`, jisme `n = 0` bhi shaamil hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch sawaal haath se hal karte hain.

**Example 1:** `5 2` → `10`, `5 5` → `1`, `4 1` → `4`.

**Kyun ye example?** Ye itna chhota hai ki har plan haath se likha ja sake, aur isme dono tarah ke aasaan jawab hain: `r = n` 1 deta hai aur `r = 1` `n` deta hai. Jo bhi formula use karein, use ye dobara dene chahiye.

**Example 2:** `12 6` → `924`, aur `13 6` → `1716`.

**Kyun ye example?** `12! = 479001600` 1000000007 se neeche hai, par `13! = 6227020800` uske upar. To `n = 12` ke liye modulo 1000000007 factorials asli factorials hain, aur `n = 13` ke liye nahi. Theek yahi wo line hai jahan "chhote tests par chalne wale" shortcuts fail hone lagte hain.

**Example 3:** `1000000 500000` → `996692777`.

**Kyun ye example?** Ye sabse bada aur sabse mehenga sawaal hai: aakhri row ka beech. Yahi dheeme ideas ko bahut dheema banata hai.

Chalo shuru se shuru karte hain aur formula se row 5 haath se banate hain. Index 0 se factorials hain `0! = 1, 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120`. Tab

- `C(5, 0) = 120 / (1 · 120) = 1`
- `C(5, 1) = 120 / (1 · 24) = 5`
- `C(5, 2) = 120 / (2 · 6) = 10`
- `C(5, 3) = 120 / (6 · 2) = 10`
- `C(5, 4) = 5`, `C(5, 5) = 1`

Row `1 5 10 10 5 1` Pascal's triangle ki 6th row hai, jaisa hona chahiye, aur ye symmetric hai, jaisa `C(n, r) = C(n, n − r)` kehta hai.

Kisi bhi row par ek aur jaldi wala check: uske numbers ka jod `2^n` hai, kyunki har station ya to halt hai ya nahi, jo sab sizes milakar `2^n` plans deta hai. Row 5 deti hai `1 + 5 + 10 + 10 + 5 + 1 = 32 = 2^5`. Aise checks jaanne layak hain, kyunki galat table aksar sample todne se pehle inhe todti hai.

### Pehla galat mod: remainders divide karna

Formula me division hai, to haath likhta hai: `fact[i] = i! mod M` nikaalo, phir `fact[n] / (fact[r] · fact[n − r] mod M)` print karo. Example 1 par ye chalta hai: `120 / 12 = 10`. `12 6` par bhi chalta hai, kyunki abhi kuch wrap nahi hua: `479001600 / (720 · 720) = 924`.

Ab `13 6`. `13! mod 1000000007 = 6227020800 − 6 · 1000000007 = 227020758`, aur `6! · 7! = 720 · 5040 = 3628800`. Integer division deta hai `227020758 / 3628800 = 62`. **Par ye galat jawab deta hai!** Sahi ginti 1716 hai. Remainder `227020758` `13!` nahi hai; mod ne jo 1000000007 ki 6 copies hata di, wo bhi us cheez ka hissa thi jise `3628800` ko divide karna tha. **Seekh: mod aur division ki jagah badli nahi ja sakti. Modular arithmetic me inverse se multiply karke divide karo.**

`x` ka inverse wo number `x^(-1)` hai jiske liye `x · x^(-1) mod M = 1`. Prime `M` aur `M` ka multiple na ho aise `x` ke liye **Fermat's little theorem** `x^(M − 1) ≡ 1` deta hai, to `x^(-1) = x^(M − 2) mod M`, 1 fast power. To

```
C(n, r) mod M = fact[n] · (fact[r])^(-1) · (fact[n - r])^(-1) mod M
```

### Doosra galat mod: 3 numbers, 1 mod

Inverses haath me hon to line `fact[n] * invfact[r] * invfact[n - r] % MOD` natural lagti hai. 3 me se har number `M ≈ 10^9` se neeche hai. Pehla product `10^18` se neeche hai, jo ab bhi 64 bits me aata hai. Doosra use `10^9` ke paas ke ek aur number se guna karta hai: lagbhag `10^27`. **Par ye galat jawab deta hai!** 64-bit integer sirf lagbhag `9.22 · 10^18` tak rakhta hai; Java me product chupchaap wrap ho jaata hai, C++ me ye undefined behaviour hai. **Seekh: har ek multiplication ke baad mod lo. `M` se neeche ke 2 numbers ka product `2^60` se neeche hai; 3 numbers fit nahi hote.**

### Brute force

Seedha tareeka har jawab ko formula ke pehle roop se alag banata hai:

```
for each question (n, r):
    r = min(r, n - r)
    num = 1, den = 1
    for i = 0 .. r - 1:
        num = num * (n - i) mod M
        den = den * (i + 1) mod M
    print num * power(den, M - 2) mod M
```

Ye sahi hai: `num` `n (n − 1) ... (n − r + 1)` hai aur `den` `r!`, dono modulo `M`, aur 1 Fermat inverse division ko product me badal deta hai. `min(r, n − r)` wali trick bade `r` ke liye kaam aadha kar deti hai. Par row ka beech ab bhi `5 · 10^5` terms hai. `n = 10^6, r = n / 2` ke paas `5 · 10^4` sawaalon ke saath ye lagbhag `2.5 · 10^10` loop rounds hain, har ek me 2 multiplications. Hamare sabse bade tests par C++ version 1 second ki limit ke saamne 4 seconds se zyada leta hai.

Ek aur seedha idea Pascal's triangle hai: `C(n, r) = C(n − 1, r − 1) + C(n − 1, r)`, sirf jod, koi inverse nahi. Lagbhag `n ≤ 5000` ke liye ye sahi tool hai. `n = 10^6` ke liye triangle me lagbhag `5 · 10^11` cells hain, time ya memory dono ke liye bahut zyada.

Brute force me barbaadi kahan hai? Har sawaal factorial jaise wahi products dobara banata hai jo usse pehle ke sawaal bana chuke. Saare sawaal unhi 2 lists se lete hain, `i!` aur `1 / i!`, 10^6 tak ke `i` ke liye. Wo lists ek baar banao.

### Optimal

**Step 1: pehle saare sawaal padho** aur `N` ko sabse bada `n` maano. Tables ko sirf `N` tak jaana hai. (Hamesha `10^6` use karna bhi theek hai.)

**Step 2: factorials.** `fact[0] = 1` aur `fact[i] = fact[i − 1] · i mod M`.

**Step 3: inverse factorials, sirf 1 fast power se.** Hum har `i` ke liye Fermat call kar sakte the, lagbhag `10^6 · 30 = 3 · 10^7` steps. Ek saaf tareeka hai. Kyunki `(i − 1)! = i! / i`, hume milta hai

```
1 / (i - 1)!  =  i / i!    so    invfact[i - 1] = invfact[i] · i mod M
```

To ek baar `invfact[N] = fact[N]^(M − 2) mod M` nikaalo, phir **neeche** chalo: `invfact[N − 1], invfact[N − 2], ..., invfact[0]`, har ek 1 multiplication se. Neeche `invfact[0]` 1 aata hai, jo muft ka self-check hai: `0! = 1`, aur uska inverse 1 hai.

**Step 4: har sawaal.** `C(n, r) = fact[n] · invfact[r] mod M · invfact[n − r] mod M`, har product ke baad mod ke saath.

Chalo Sample 1 ko index 0 se chalaate hain. Sabse bada `n` `N = 5` hai.

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| fact[i] | 1 | 1 | 2 | 6 | 24 | 120 |
| invfact[i] | 1 | 1 | 500000004 | 166666668 | 41666667 | 808333339 |

- `invfact[5] = 120^(1000000005) mod 1000000007 = 808333339`. Check: `120 · 808333339 = 97000000680`, aur `97000000680 − 96 · 1000000007 = 97000000680 − 96000000672 = 1000000008`, jo modulo `M` `1` hai, to ye sahi hai.
- Neeche chalte hue: `invfact[4] = 808333339 · 5 mod M = 41666667`, `invfact[3] = 41666667 · 4 = 166666668`, `invfact[2] = 166666668 · 3 mod M = 500000004`, `invfact[1] = 500000004 · 2 mod M = 1`, `invfact[0] = 1 · 1 = 1`.
- `C(5, 2) = 120 · invfact[2] · invfact[3]`. Pehle `120 · 500000004 mod M = 60` (yaani "120 / 2"). Phir `60 · 166666668 mod M = 10` (yaani "60 / 6"). Jawab 10 hai.
- `C(5, 5) = 120 · invfact[5] · invfact[0] = 1`, upar wale check se.
- `C(4, 1) = 24 · invfact[1] · invfact[3] = 24 · 166666668 mod M = 4`.

Saare 3 mel khaate hain. Beech wali row ke numbers random lagte hain, par har ek bhes badle "1 upon factorial" hai: `500000004` `1/2` hai, `166666668` `1/6` hai, `41666667` `1/24` hai.

Ab wo sawaal jisne division toda tha, `13 6`, sahi tareeke se. `fact[13] = 227020758` (`13!` ka remainder), `invfact[6] = 301388891` (`720` ka inverse) aur `invfact[7] = 900198419` (`5040` ka inverse). Pehle `227020758 · 301388891 mod M = 8648640`, jo `13! / 6! = 13 · 12 · 11 · 10 · 9 · 8 · 7` hai: inverse ne `6!` ko bilkul hata diya, jabki `227020758` khud 720 se divisible nahi. Phir `8648640 · 900198419 mod M = 1716`. Yahi sahi ginti hai. Inverse remainder par kaam karta hai kyunki use remainder ka divisible hona kabhi nahi chahiye; use sirf `720 · 301388891 ≡ 1` chahiye.

**Inverses paane ke 3 tareeke.** Unhe limits par loop rounds ki ginti se milaana madad karta hai:

| way | inverses | rounds |
|---|---|---|
| Fermat per question, for `fact[r]` and `fact[n − r]` | `2q` fast powers | about `5 · 10^4 · 2 · 30 = 3 · 10^6` |
| Fermat for every factorial | `N` fast powers | about `10^6 · 30 = 3 · 10^7` |
| 1 Fermat, then the walk down | 1 fast power | about `10^6 + 30` |

Yahan C++ me saare 3 kaafi tez hain. Yaad rakhne wala neeche ki walk hai: iski keemat `fact` banane jitni hi hai, ye `q` ke saath nahi badhti, aur jab sawaal laakhon me hon to binomials taiyaar karne ka yahi standard tareeka hai.

**Pehle saare sawaal padhein, ya nahi?** Hamare references har sawaal padhte hain, sabse bade `n` ko `N` lete hain, aur tables sirf wahan tak banate hain. Hamesha `10^6` tak banana bhi utna hi sahi hai aur lagbhag `2 · 10^6` steps leta hai, C++ me kuch nahi aur Python me lagbhag aadha second. Pehle padhna chhoti bachat hai jo sabse zyada Python me maayne rakhti hai, aur ye "offline" processing ki aadat hai: jab saare sawaal pehle se pata hon, to theek utna taiyaar karo jitna unhe chahiye.

**Koi multiplication overflow kyun nahi kar sakta?** `fact[i − 1] · i`: `fact[i − 1] < M < 2^30` aur `i ≤ 10^6 < 2^20`, to product `2^50` se neeche hai. `invfact[i] · i`: wahi. Fast power ke andar `M` se neeche ke 2 numbers: `2^60` se neeche. Har jawab 2 products hai, har ek `M` se neeche ke 2 numbers ka, beech me reduce: har baar `2^60` se neeche. Signed 64-bit integer lagbhag `9.22 · 10^18 ≈ 2^63` tak rakhta hai, to har step safe hai.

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

// after reading all questions, N = the largest n:
vector<long long> fact(N + 1, 1), invfact(N + 1, 1);
for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;
invfact[N] = power_mod(fact[N], MOD - 2);
for (int i = N; i >= 1; i--) invfact[i - 1] = invfact[i] * i % MOD;
// for each question (n, r):
long long ans = fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;
```

Tables `long long` hain, to `fact[i - 1] * i` 64-bit product hai jabki `i` ek `int` hai: C++ pehle `i` ko `long long` me badalta hai. `vector<int>` tables ke saath yahi line `int` product hoti aur overflow karti. `MOD` integer literal `1000000007` hai, `1e9 + 7` nahi.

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

// after reading all questions, N = the largest n:
long[] fact = new long[N + 1], invfact = new long[N + 1];
fact[0] = 1;
for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;
invfact[N] = powerMod(fact[N], MOD - 2);
for (int i = N; i >= 1; i--) invfact[i - 1] = invfact[i] * i % MOD;
// for each question (n, r):
long ans = fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;
```

`new long[N + 1]` zeros se shuru hota hai, to `fact[0] = 1` haath se set karna padta hai; `invfact[0]` neeche ki walk set karti hai. Java me `*` aur `%` ki precedence barabar hai aur ye left se right chalte hain, to `a * b % MOD * c % MOD` ka matlab `((a * b) % MOD) * c % MOD` hai, jo theek wahi "har product ke baad mod" hai jo chahiye.

**Ye sahi kyun hai?** Induction se `fact[i] ≡ i!`. `invfact[N]` Fermat se `N!` ka inverse hai, jo laagu hota hai kyunki `N ≤ 10^6 < M` aur isliye `N!` me factor `M` nahi. Agar `invfact[i] ≡ (i!)^(-1)`, to `invfact[i] · i ≡ i / i! = ((i − 1)!)^(-1)`, to neeche ki walk invariant ko 0 tak banaaye rakhti hai. Aakhir me `fact[n] · invfact[r] · invfact[n − r] ≡ n! / (r! (n − r)!) = C(n, r)`, aur beech ke mods remainder nahi badalte.

**Complexity ke dabbe.** Brute force har sawaal me `O(r)` hai. Isse behtar kya? 2 tables banana ek baar `O(N)` leta hai, plus akele inverse ke liye `O(log M)`, aur phir har sawaal `O(1)` leta hai. Ye `O(N + log M + q)` hai, lagbhag `2 · 10^6 + 30 + 5 · 10^4` steps. Sawaal ko kam se kam padhe bina uska jawab nahi de sakte, aur tables hi `O(1)` mumkin banati hain, to `n` ki is range ke liye isse behtar nahi ho sakta.

## Code likho

Agar 2 tables saaf hain, to code chhota hai. Pehle sanity checks:

- Kya tables banane se pehle saare sawaal padhe gaye, taaki `N` pata ho (ya tables seedhe `10^6` tak bani)?
- Kya `fact[0] = 1` hai, aur dono tables 64-bit hain?
- Kya theek 1 fast power hai, `invfact[N]` ke liye, exponent `M − 2` ke saath?
- Kya neeche ki walk `N` se 1 tak jaati hai aur `invfact[i] · i` se `invfact[i − 1]` bharti hai?
- Kya har jawab 2 products hai, har ek ke baad mod ke saath?
- Kya index `n − r` hai, `r − n` nahi?
- Kya output 1 string me bana?

**Ise brute force se milaao.** `n ≤ 2000` ke liye per-question product Python me kaafi tez hai, aur Python ka `math.comb` aur bhi chhote `n` ke liye exact ginti deta hai. Ek loop jo random `(n, r)` par tez tables ko inme se kisi se milaaye, galat walk-down index ya chhoota `fact[0]` turant pakad leta hai. Dhyaan rakho ki random tests `n ≥ 13` tak pahunchein, warna remainders ka division har test se bach jaata hai; hamare hidden tests me isi ke liye `12 6` aur `13 6` saath-saath hain.

**Triple product kaisa dikhta hai.** Java me `fact[n] * invfact[r] * invfact[n - r] % MOD` `C(5, 2)` par bhi fail hota hai: `120 · 500000004 · 166666668` lagbhag `10^19` hai, pehle hi `9.22 · 10^18` ke paar, to result wrap ho jaata hai aur printed number galat hota hai. Fix beech me 1 extra `% MOD` hai.

**Memory.** `10^6 + 1` 64-bit numbers ki 2 tables 16 MB hain, 256 MB ke bahut andar. Pehle saare sawaal padhne me `5 · 10^4` numbers ke 2 aur arrays lagte hain.

[[code-tabs]]

C++, Java aur C versions ek hi program hain: saare sawaal padho, `fact` banao, 1 Fermat inverse, `invfact` ke liye neeche chalo, phir har sawaal me 2 products. Python version akele inverse ke liye built-in `pow(fact[N], MOD - 2, MOD)` use karta hai; uske integers kabhi overflow nahi hote, par har product ke baad mod unhe chhota aur tez rakhta hai. JavaScript numbers sirf `2^53` tak exact hain, to uska `mulMod` ek factor ko 15 bits ke 2 hisson me todta hai, taaki har partial product `2^45` se neeche rahe; tables `Float64Array`s hain jo `2^30` se neeche ki values rakhti hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum factorial table badhte dekhte hain, upar akela Fermat inverse, aur har sawaal ka jawab 2 tables se.

[[visual:halt-plans-dry-run]]

Factorials 1, 2, 6, 24, 120 bante hain, 120 ka inverse 808333339 hai, aur 3 sawaal 10, 1 aur 4 print karte hain.

**Time complexity:** dono tables banane ke liye O(N), 1 fast power ke liye O(log M), aur har sawaal ke liye O(1), to kul O(N + log M + q), limits par lagbhag `2 · 10^6` simple steps, jabki per-question product `2.5 · 10^10` tak leta hai.

**Space complexity:** 2 tables ke liye O(N), plus sawaal rakhne ke liye O(q).

Dilchasp observations:

- **Poori table ke liye 1 inverse kaafi hai.** Neeche ki walk 1 fast power ko `10^6` inverses me badal deti hai, kyunki har `1 / (i − 1)!` `1 / i!` guna `i` hai.
- **Inverse factorials seedhe inverses bhi dete hain.** `1 / i = (i − 1)! / i! = fact[i − 1] · invfact[i]`. To 2 tables har `i ≤ N` ke liye "`i` se divide karo" ka jawab `O(1)` me deti hain.
- **`invfact[0] = 1` muft ka check hai.** Agar neeche ki walk kahin aur khatam ho, to koi step galat hai.
- **Chhote tests division ke baare me jhooth bolte hain.** `n = 12` tak har factorial modulus se neeche hai, to remainders divide karna sahi jawab deta hai. `n ≥ 13` wala test sabse kam imaandaar test hai.
- **Jab sawaal apne ingredients share karein, precompute karo.** Yahan har jawab unhi 2 lists se banta hai. Ye dekhna ki sawaal ingredients share karte hain, `q` alag kaamon ko size `N` ke 1 kaam plus `q` lookups me badal deta hai.
- **Modulus `n` se bada hona chahiye.** Isiliye problem har factorial ke inverse ka vaada kar sakta hai. Chhote prime ke liye uske aage ke factorials 0 hain, aur poora tareeka badal jaata hai.

Humne kaise test kiya:

- Per-question brute force ne `n = 2000` tak har chhota test check kiya.
- `n = 0`, `r = 0` aur `r = n` jawab 1 check karte hain; `r = 1` jawab `n` check karta hai.
- `13 6` ke saath `12 6` remainders ka division pakadta hai.
- Har non-trivial sawaal 1 mod se pehle 3 numbers ka guna pakadta hai.
- `10^6` ke paas `n` table ka size check karta hai aur `int` tables pakadta hai.
- Row `10^6` ke beech ke paas `5 · 10^4` sawaal per-question product pakadte hain.

Kuch cases doosri nazar maangte hain:

- `C(n, 0)` `invfact[0]` aur `invfact[n]` use karta hai. Agar neeche ki walk 1 par ruk jaaye aur `invfact[0]` set na kare (Java me 0, C me kachra), to har `r = 0` aur `r = n` sawaal 0 print karta hai.
- Sabse bade `n` ke barabar `n` wala `C(N, r)` bilkul aakhri cells use karta hai, `fact[N]` aur `invfact[N]`. `N + 1` ki jagah size `N` ki table yahan end ke paar padhti hai.
- Jab baaki saare sawaal chhote hon tab `n = 0` wale sawaal ko bhi `fact[0]` aur `invfact[0]` chahiye; `N = 0` ke saath neeche ki walk kuch nahi karti, to `invfact[0]` shuru se sahi hona chahiye, `fact[0]^(M − 2) = 1` ki tarah.

Tables ka ek sasta self-test: har `i` ke liye `fact[i] · invfact[i] mod M` 1 hona chahiye. Debugging ke waqt table par ye check ek baar chalaana galat walk, chhoota `fact[0]` ya overflow 1 line ke code me pakad leta hai, sample fail hone se bahut pehle.

Aam galtiyan:

- `fact[n]` ko `fact[r] · fact[n − r]` se `/` ke saath divide karna.
- Mod lene se pehle 3 numbers guna karna.
- `int` tables, ya 32 bits me nikla `fact[i - 1] * i`.
- Inverse table ko `invfact[i + 1] = invfact[i] · (i + 1)` se upar chalaana, jo wahan guna karta hai jahan divide karna tha; sirf neeche ki walk product ko muft me division me badalti hai.
- `n` 10^6 ho sakta ho tab tables 10^5 tak banana.
- Har jawab shuru se banana, jo bahut dheema hai.

Is chapter ke related problems: `fair-share-fraction-mod` (average ke liye har query me 1 Fermat inverse), `stretch-product-queries-mod` (inverse prefixes ke saath prefix products, wahi "1 fast power, phir walk" trick) aur `sum-of-squares-mod` (6 se fixed division, inverse se).

Interview follow-ups:

- **Agar `n` `10^18` tak ho sakta ho par modulus chhota prime `p` ho?** Tab `n!` modulo `p` 0 hai aur tables `n` tak nahi pahunch sakti. Lucas's theorem `n` aur `r` ko base-`p` digits me todta hai aur chhote binomials guna karta hai; ye ek baad ke stage ka hai.
- **Agar sirf 1 sawaal poochha jaaye?** Tab tables zarurat se zyada hain: `min(r, n − r)` terms aur 1 inverse wala per-question product `O(min(r, n − r) + log M)` hai, jo theek hai.
- **Permutations, `P(n, r) = n! / (n − r)!`, ka kya?** Wahi tables: `fact[n] · invfact[n − r]`, 1 product.
- **Grid me `(0, 0)` se `(a, b)` tak right ya up chalte hue paths kaise ginoge?** Wo `C(a + b, a)` hai, `a + b` tak bani unhi tables ke saath.
- **Agar modulus prime nahi, jaise `10^9`?** Tab factorials modulus ke saath factors share karte hain, inverses shayad exist na karein, aur tumhe ya to Pascal's triangle (chhote `n` ke liye) ya prime-power tricks chahiye; wo alag problem hai.
- **Catalan numbers kya hain, aur kya tables unhe de sakti hain?** `Cat(n) = C(2n, n) / (n + 1)` ginta hai, jaise, `n` arrivals aur `n` departures ki sequence ko kabhi 0 se neeche na jaane dene ke tareeke. `2n` tak bani tables ke saath ye `fact[2n] · invfact[n] · invfact[n + 1]` hai, kyunki `n! · (n + 1) = (n + 1)!`.

**Revision card:** `fact[i] = fact[i − 1] · i`; `invfact[N] = fact[N]^(M − 2)`; neeche chalte hue `invfact[i − 1] = invfact[i] · i`; `C(n, r) = fact[n] · invfact[r] % M · invfact[n − r] % M`; kul 1 fast power; `M` se neeche ke 2 numbers ka har product `2^60` se neeche.

**Jab bahut se jawab factorials se divide karein, to factorials ek baar banao, sirf sabse bade ko invert karo, aur neeche ki walk ko har doosra inverse 1 multiplication me dene do.**
