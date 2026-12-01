## Samasya

**2 · 10^5 tak ke `q` numbers `x` diye hain. Har ek ke liye 2 numbers print karo: `x` ke kitne divisors hain, aur un divisors ka jod.**

```
Input:
4
8 1 4 6

Output:
4 15
1 1
3 7
4 12
```

8 ke divisors 1, 2, 4 aur 8 hain: wo 4 hain, aur `1 + 2 + 4 + 8 = 15`. Number 1 ka sirf wo khud hai. 4 ke 1, 2 aur 4 hain, to 3 divisors jod 7 ke saath. 6 ke 1, 2, 3 aur 6 hain, to 4 divisors jod 12 ke saath.

## Samasya samjho

Turant code par mat koodo. 1 number ke divisors ginna S2 aur S3 me task tha. Yahan kahaani wahi hai, `x` lambai ka ribbon roll aur har us lambai ka 1 sample tukda jo use barabar kaate, par rolls 10^5 tak hain. To 2 numbers ko theek se samjho, phir kaam gino.

Task, tukde tukde me:

- `x` ka **divisor** 1 se `x` tak ka ek poora number `d` hai jiske liye `x % d == 0`. 1 aur khud `x` dono divisors hain.
- **Pehla number** divisors ki ginti hai. Ganit me ise `d(x)` ya `τ(x)` likhte hain. Hum apni table ko `cnt` kahenge.
- **Doosra number** unka jod hai, `σ(x)` likha jaata hai. Hamari table `sig` hai.
- **Perfect square ke liye root 1 divisor hai,** 2 nahi. 36 ke divisors 1, 2, 3, 4, 6, 9, 12, 18 aur 36 hain: 9, ek odd ginti, aur 6 ek baar aata hai. Is problem ka ye classic jaal hai.
- **Jawab input ke order me aate hain,** har roll ki 1 line.

Hal ka dhaancha, hal jaanne se pehle:

```
read q and the lengths -> fill cnt[] and sig[] for every k up to the largest x -> print cnt[x] and sig[x] for each x
```

> **Note:** Jab bahut saare numbers ke liye "divisors ke baare me kuch" poochha jaaye, to 2 dishaayein socho. Har number ke liye uske divisors dhoondho. Ya har mumkin divisor ke liye wo numbers dhoondho jinhe wo divide karta hai. Doosri disha aksar bahut sasti hoti hai, aur yahi is problem ka idea hai.

### Input ke baare me sawaal

- Kitne rolls? **1 se 10^5 tak.**
- Roll kitna lamba? **1 se 2 · 10^5 cm tak.** 1 allowed hai.
- Sorted? **Nahi,** aur lambaiyan repeat ho sakti hain.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Har `x` ka kam se kam khud `x` divisor hai, to ginti kam se kam 1 aur jod kam se kam `x`.
- Ginti kitni badi ho sakti hai? **Zyada se zyada 160,** jo 166320 aur 196560 dono ki hai.
- Jod kitna bada ho sakta hai? **Zyada se zyada 833280,** 196560 ke liye. Kya 64 bits chahiye? Humne check kiya: **nahi.** Yahan divisors ka jod hamesha number ke lagbhag 5 guna se kam hai, to wo `2^31 - 1 = 2147483647` se bahut neeche rehta hai. 32-bit `int` kaafi hai. Agar `x` 10^9 tak ja sakta, to jod `2^31 - 1` paar kar sakta, aur hume `long long` / `long` chahiye hota.

Limit 2 · 10^5 kyun hai, 10^6 kyun nahi? Neeche wala tez tareeka sabse badi value `M` ke liye lagbhag `M · ln M` kadam karta hai. C++ me 10^6 par bhi ye kuch nahi, par Python me wahi loop 10^6 par hamari machine par lagbhag 4 seconds leta hai. 2 · 10^5 par lagbhag 0.4 seconds, to har bhasha aaram se pass hoti hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `8 1 4 6` → `4 15`, `1 1`, `3 7`, `4 12`.

**Kyun ye example?** Isme 1 hai (akela divisor), ek square (4), 2 ki ek power (8) aur 2 alag primes wala number (6). Sab itne chhote hain ki har divisor likh sako, aur 8 itna chhota hai ki tez tareeka bhi kaagaz par chala sako.

**Example 2:** `200000 196560 199999` → `42 496062`, `160 833280`, `2 200000`.

**Kyun ye example?** Ye limit tak pahunchta hai. 196560 ka jod yahan allowed sabse bada hai, jo type ka size batata hai. 199999 prime hai: sirf 1 aur khud, to ginti 2 aur jod `199999 + 1 = 200000`. Aur `200000 = 2^6 · 5^5` ke `(6 + 1) · (5 + 1) = 42` divisors hain.

**Example 3:** `36 49 12 2` → `9 91`, `3 57`, `6 28`, `2 3`.

**Kyun ye example?** Do squares, 36 aur 49. Jo tareeka `d` ko `x / d` ke saath jodta hai aur bhool jaata hai ki `6 · 6 = 36` ek hi divisor do baar use karta hai, wo 36 ke liye `10 97` aur 49 ke liye `4 64` print karta hai.

Chalo index 0 se shuru karte hain aur 36 ko S3 ke tareeke se, jode bana kar, karte hain. Har divisor `d ≤ √36 = 6` ke saath ek saathi `36 / d` aata hai:

- `d = 1`: saathi 36. Ginti 2, jod 37.
- `d = 2`: saathi 18. Ginti 4, jod 57.
- `d = 3`: saathi 12. Ginti 6, jod 72.
- `d = 4`: saathi 9. Ginti 8, jod 85.
- `d = 5`: `36 % 5 = 1`. Divisor nahi.
- `d = 6`: saathi `36 / 6 = 6`, **wahi** number. Ek baar jodo: ginti 9, jod 91.

To 36 `9 91` deta hai. Jode banane me sirf `√x` kadam lagte hain, jo `d` ki saari `x` values aazmaane se bahut behtar hai.

Observations:

- **Jode banana har number par `√x` leta hai.** 2 · 10^5 ke paas ke `x` ke liye ye lagbhag 447 kadam hain.
- **Bahut numbers ke saath ye dohraaya kaam hai.** "3 36 ko divide karta hai" aur "3 39 ko divide karta hai" alag alag milte hain, 2 alag queries se, har ek ke apne loop me.
- **Har jodi (divisor, number) wahi hai jo hume ginni hai.** `cnt[k]` un jodiyon ki ginti hai jinme right me `k` hai; `sig[k]` left wale jodta hai.
- **Hum wo jodiyan divisor ki taraf se list kar sakte hain.** Jin numbers ko `d` divide karta hai wo theek `d, 2d, 3d, ...` hain. Koi test hi nahi: har multiple ek hit hai.

### Brute force

Seedha tareeka har query ko alag se, jode bana kar, sambhaalta hai:

```
for each x:
    c = 0, s = 0
    for d = 1 while d * d <= x:
        if x % d == 0:
            c = c + 1, s = s + d
            if d != x / d: c = c + 1, s = s + x / d
    print c, s
```

Ye sahi hai, squares bhi, `d != x / d` check ki wajah se. Par kitna slow? 10^5 tak queries gunaa lagbhag 447 kadam, yaani lagbhag **4.5 · 10^7 kadam**. C++ me ye pass hota hai. Python me nahi: hamara `wrong-sqrt-each.py` theek yahi program hai, aur 2 · 10^5 ke paas ki 9 · 10^4 lambaiyon par lagbhag 5 seconds leta hai, jabki limit 3 seconds hai. Sabse saada brute force, 1 se `x` tak har `d` aazmaana, bahut bura hai: `10^5 · 2 · 10^5 = 2 · 10^10` kadam tak. Wo hamara `brute.py` hai, sirf chhote tests par use hota hai.

> **Note:** "C++ me pass hota hai" paimaana nahi hai. Accha hal judge ki har bhasha me pass hona chahiye. Jab saada idea C++ me bhi kinaare par ho, to precompute wala idea dhoondho; wo aksar har bhasha ki ek saath madad karta hai.

### Optimal

Sawaal ulta karo. "Kaunse `d` `x` ko divide karte hain?" ke bajaay poochho **"`d` kin numbers ko divide karta hai?"** Jawab aasaan hai: `d, 2d, 3d, ...` `m` tak, jo input ki sabse badi lambai hai. To:

```
for d = 1 to m:
    for k = d, 2d, 3d, ... while k <= m:
        cnt[k] = cnt[k] + 1
        sig[k] = sig[k] + d
```

Iske baad `cnt[k]` `k` ke divisors ki ginti hai, aur `sig[k]` unka jod, `m` tak ke **har** `k` ke liye ek saath. Har query 2 lookups hai.

Kya ye 2 nested loops nahi, to `m^2`? Nahi. `d` ka andar wala loop `m / d` baar chalta hai. To kul hai

```
m/1 + m/2 + m/3 + ... + m/m = m · (1 + 1/2 + 1/3 + ... + 1/m)
```

Bracket wala jod **harmonic sum** hai, aur ye `ln m` jaisa badhta hai: `m = 2 · 10^5` ke liye ye lagbhag 12.8 hai. To poori walk lagbhag `2 · 10^5 · 12.8 ≈ 2.6 · 10^6` kadam hai. Ye **O(M log M)** hai, aur ye sieve wala hi "multiples par chalo" pattern hai, par har `d` ke liye, sirf primes ke liye nahi.

Chalo Example 1 ko `m = 8` ke saath chalaate hain. Tables 0 se shuru hoti hain.

- `d = 1`: multiples 1, 2, ..., 8. Har `k` ko `cnt += 1`, `sig += 1` milta hai.
- `d = 2`: multiples 2, 4, 6, 8. Unhe `cnt += 1`, `sig += 2` milta hai.
- `d = 3`: multiples 3, 6.
- `d = 4`: multiples 4, 8.
- `d = 5`, 6, 7, 8: sirf khud.

Aakhir me tables:

```
k:      1  2  3  4  5  6   7   8
cnt[k]: 1  2  2  3  2  4   2   4
sig[k]: 1  3  4  7  6  12  8  15
```

`k = 6` check karo: wahan `d = 1, 2, 3, 6` pahunche, to `cnt[6] = 4` aur `sig[6] = 1 + 2 + 3 + 6 = 12`. Aur `k = 4`, ek square: `d = 1, 2, 4` pahunche, har ek **ek baar**. Walk har jodi (divisor, number) par theek ek baar jaati hai, to square root wala masla yahan hota hi nahi. Queries 8, 1, 4, 6 `4 15`, `1 1`, `3 7` aur `4 12` padhti hain.

**Ye sahi kyun hai?** Jodi `(d, k)` jahan `d` `k` ko divide karta hai aur `k ≤ m`, ka matlab hai kisi `j ≥ 1` ke liye `k = d · j`. Us `d` ka andar wala loop theek numbers `d · 1, d · 2, ...` `m` tak dekhta hai, to `k` ko theek ek baar dekhta hai. To har `k` ka har divisor `cnt[k]` aur `sig[k]` me theek ek baar judta hai.

Ab lubhaane wale galat raaste.

Pehla prime sieve se aata hai. Wahan hum khud `p` ko kabhi nahi kaatte, to walk `2p` (ya `p · p`) se shuru hoti hai. Wo aadat copy karna aur ye walk `2d` se shuru karna aasaan hai. **Isse galat jawab milta hai!** Yahan `d` khud `d` ka divisor **hai**: har number khud ko divide karta hai. `2d` se shuru karne ka matlab hai kisi `k` ko kabhi divisor `k` nahi milta, to har ginti 1 kam aur har jod `k` kam. Example 1 pehli line par dikhata hai: 8 `3 7` print karta. Hamara `wrong-skip-self.py` ye galti karta hai. Seekh: ek problem ka pattern apne chhote niyam saath laata hai; har niyam ko naye matlab ke saamne check karo.

Doosra galat raasta ek chalaak speed-up hai jo aadha sahi kiya gaya. Kyunki divisors jodon me aate hain, hum sirf `d ≤ √m` par chal sakte hain, aur har multiple `k = d · j` jahan `j ≥ d` ke liye **dono** `d` aur `j` jod sakte hain:

```cpp
for (long long d = 1; d * d <= m; d++)
    for (long long k = d * d; k <= m; k += d) {
        cnt[k] += 2;
        sig[k] += d + k / d;
    }
```

Isme kam kadam hain, aur `d < j` wali har jodi ke liye ye sahi hai. Par jab `k = d · d`, to dono aadhe ek hi number hain, aur wo do baar judta hai. 36 ko divisor 6 do baar milta hai: `9 91` ki jagah `10 97`. Hamara `wrong-square-twice.cpp` yahi karta hai; Example 3 ise pakadta hai. Fix hai `if (k == d * d) { cnt[k] += 1; sig[k] += d; } else { ... }`. Ye har number wale jode ka hi square jaal hai, ab ek sieve ke andar.

> **Note:** Har baar jab jodi `(d, x / d)` use karo, poochho "agar dono barabar hon to?" Ye theek perfect squares par hota hai, aur squares tests me hamesha hote hain.

**C++: saare `d` par walk, phir har query par 2 lookups.**

```cpp
vector<int> cnt(m + 1, 0), sig(m + 1, 0);
for (int d = 1; d <= m; d++) {
    int top = m / d;
    for (int k = d; k <= top * d; k += d) {
        cnt[k]++;
        sig[k] += d;
    }
}
// for one roll x:
out += to_string(cnt[x]) + " " + to_string(sig[x]) + "\n";
```

`top = m / d` `m` tak `d` ke multiples ki ginti hai, aur `top * d` aakhri multiple, zyada se zyada `m`. `k <= m` likhna bhi utna hi chalta hai; hum `top` rakhte hain kyunki wo us ginti ko naam deta hai jo humne abhi harmonic sum me use ki.

**Java: wahi `int[]` ke saath.**

```java
int[] cnt = new int[m + 1];
int[] sig = new int[m + 1];
for (int d = 1; d <= m; d++) {
    int top = m / d;
    for (int k = d; k <= top * d; k += d) {
        cnt[k]++;
        sig[k] += d;
    }
}
// for one roll x:
out.append(cnt[x]).append(' ').append(sig[x]).append('\n');
```

Yahan `sig` ke liye `int` safe hai, jaisa humne check kiya: zyada se zyada 833280. Java ka `int[]` 0 se shuru hota hai, to koi fill nahi chahiye.

## Code likho

Agar walk saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya walk `k = d` se shuru hoti hai, `2d` se nahi?
- Kya wo **sabse badi** lambai `m` tak jaati hai?
- Kya `sig[k] += d` divisor `d` jodta hai, multiple `k` nahi?
- Kya `sig` ka type kaafi bada hai (yahan `int`, zyada se zyada 833280)?
- Kya hum pehle ginti, phir jod, 1 space ke saath print karte hain?
- Kya `x = 1` `1 1` print karta hai?

[[code-tabs]]

Saare 5 programs `m` jaanne ke liye pehle har lambai padhte hain, 1 se `m` tak har `d` par walk chalaate hain, aur har roll ke liye `cnt[x]` aur `sig[x]` print karte hain. Python ka andar wala loop `range(d, top * d + 1, d)` par saada loop hai: kul lagbhag 2.6 · 10^6 kadam, lagbhag 0.4 seconds. C aur JavaScript wahi walk `k <= m` ke saath use karte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain har `d` apne multiples tak kaise pahunchta hai.

[[visual:divisor-walk-dry-run]]

`d = 1` saare 8 numbers tak pahunchta hai, `d = 2` 4 tak, `d = 3` aur `d = 4` 2 2 tak, aur `d = 5` se `d = 8` sirf khud tak: `8 + 4 + 2 + 2 + 1 + 1 + 1 + 1 = 20` kadam, `8 · (1 + 1/2 + ... + 1/8) ≈ 21.7` ke paas. Phir har roll 2 lookups.

**Time complexity:** O(M log M + q), jahan `M` sabse badi lambai hai. Walk harmonic sum hai, lagbhag `M · ln M` kadam; har query O(1). `M = 2 · 10^5` ke liye ye lagbhag 2.6 · 10^6 kadam hain, jabki har query par jode banana lagbhag 4.5 · 10^7.

**Space complexity:** `cnt` aur `sig` ke liye O(M), 2 · 10^5 `int` values ke 2 arrays, 2 MB se kam.

Dilchasp observations:

- **"`x` ke divisors" ko "`d` ke multiples" me badalna har test hata deta hai.** Koi `%` chahiye hi nahi: har multiple ek hit hai.
- **Harmonic sum 2 nested loops ko sasta banata hai.** `m/1 + m/2 + ... ≈ m ln m`, `m^2` nahi.
- **Walk har jodi ek baar ginti hai, to squares safe hain.** Sirf jode wala speed-up square jaal wapas laata hai.
- **Wahi walk doosre "divisors par jod" functions nikaalti hai.** Jo jodte ho wo badlo: `sig[k] += d * d` divisors ke squares ka jod deta hai.
- **Type check hal ka hissa hai.** Yahan 833280 `int` me aata hai; 10^9 tak ke `x` ke saath nahi aata.

Humne kaise test kiya:

- Brute force, 1 se `x` tak har `d` aazmaana, ne har chhota test check kiya.
- Har test `2d` se shuru hone wali walk pakadta hai, kyunki har number khud ko kho deta hai.
- Squares se bhare tests (4, 9, ..., 447^2 = 199809) wo pair walk pakadte hain jo root do baar ginti hai.
- 2 · 10^5 ke paas sabse zyada divisors wale numbers, aur limit ke paas ki lambaiyon wale tests Python me har query par jode banana bahut slow karte hain.
- 196560 sabse bada jod check karta hai, aur 1 sabse chhoti line, `1 1`.

Aam galtiyan:

- Walk `2d` ya `d · d` se shuru karna, sieve ki aadat.
- Pair walk me square ka root do baar ginna.
- `sig[k]` me `d` ki jagah `k` jodna.
- Tables sabse badi ke bajaay pehli ya aakhri query tak banana.
- Python me har query par jode banana, jo sahi hai par bahut slow.
- Limits badhne par bahut chhota type use karna (10^9 ke paas ke numbers ke jod ke liye `int`).

Is chapter ke related problems: `prime-count-queries` (sieve, jo sirf primes ke multiples par chalti hai), `spf-factor-lines` (factorizations, jinse ginti aur jod bhi nikalte hain), `reduced-fractions-up-to-n` (har number ka Euler totient nikaalne ke liye wahi walk), aur `divisor-count-sum-to-n` (10^12 tak saare `i` ke `d(i)` ka total, jahan table bhi bahut badi hai).

Interview follow-ups:

- **Kya ginti aur jod factorization se nikaal sakte ho?** Haan. Agar `x = p1^e1 · p2^e2 · ...`, to ginti `(e1 + 1) · (e2 + 1) · ...` hai aur jod primes par `1 + p + p^2 + ... + p^e` ka gunaa. SPF table ke saath ye har query par O(log x) hai.
- **Agar `x` 10^7 tak jaaye?** C++ me walk lagbhag 1.6 · 10^8 kadam hai, abhi bhi ek second se kam; SPF wala raasta aur tez hai. Python me SPF wala raasta lo.
- **Agar kuch numbers ke liye `x` 10^12 tak jaaye?** Table nahi: har number ke liye `√x = 10^6` tak divisors ke jode banao, ya 10^6 tak ke primes se factorize karo.
- **`n` tak kis number ke sabse zyada divisors hain?** Walk se `cnt` bharo, phir maximum lo. Aise "highly composite" numbers me bahut chhote primes hote hain.
- **`n` tak saare perfect numbers kaise dhoondhoge?** `sig` bharo, aur wo `k` rakho jinke liye `sig[k] == 2 · k`, jaise 6 aur 28.

**Revision card:** `d = 1..m` ke liye, `k = d, 2d, ... ≤ m` ke liye: `cnt[k] += 1`, `sig[k] += d`; `d` se shuru; kaam `m/1 + m/2 + ... ≈ m ln m`; jawab `cnt[x] sig[x]`; jod zyada se zyada 833280, `int` theek hai; O(M log M + q).

**Jab bahut saare numbers poochhein "mujhe kaun divide karta hai?", to ulta har divisor ko apne multiples tak chalne do: harmonic sum ise sasta rakhta hai, aur har jodi theek ek baar ginti hai.**
