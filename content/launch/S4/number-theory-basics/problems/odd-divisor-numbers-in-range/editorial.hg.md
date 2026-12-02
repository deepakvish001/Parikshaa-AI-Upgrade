## Samasya

**`q` sawaal `l r` diye hain, `1 ≤ l ≤ r ≤ 10^18` ke saath. Har ek ke liye print karo ki `l` se `r` tak kitne numbers `x` ke divisors ki ginti odd hai (wo lockers jo ant me khule rehte hain).**

```
Input:
3
1 10
4 9
10 15

Output:
3
2
0
```

Locker `x` `x` ke har divisor ke liye ek baar toggle hota hai, to wo tab khula rehta hai jab wo ginti odd ho. 1 se 10 tak khule lockers 1, 4 aur 9 hain. 4 se 9 tak wo 4 aur 9 hain. 10 se 15 tak koi khula nahi.

## Samasya samjho

Turant code par mat koodo. Pehle dhoondhte hain ki kaunse lockers khule rehte hain, kyunki kahani ek bahut saral niyam chhupaati hai.

Har locker band shuru hota hai. Round `d` me `d` ka har multiple toggle hota hai. To locker `x` round 1 me toggle hota hai, `x` ke har doosre divisor `d` ke round `d` me, aur aakhri baar round `x` me. Even baar toggle ke baad wo phir band hai, odd baar ke baad khula. To **khula matlab "divisors ki odd ginti"**.

Wo details jo output tay karti hain:

- **Dono sire shaamil hain:** `l ≤ x ≤ r`.
- **Numbers 10^18 tak jaate hain.** Hum lockers ko ek ek karke nahi dekh sakte, aur unke square roots ko bhi ek ek karke kaafi tez nahi dekh sakte.
- **Jawab 0 ho sakta hai,** jab range me koi khula locker na ho.
- **Har sawaal alag hai.** 10^4 tak sawaal hain.

Hal ka dhaancha, hal jaanne se pehle:

```
find the rule for "odd number of divisors" -> count such x up to r -> subtract those below l -> print
```

> **Note:** "[l, r] me kisi gun wale x gino" lagbhag hamesha "r tak gino, minus l - 1 tak" hota hai. Jab tumhare paas formula `f(n)` ho = kitne `x ≤ n` me wo gun hai, to har range 1 ghataav hai. `- 1` par dhyaan do: wahi `l` ko khud range ke andar rakhta hai.

### Input ke baare me sawaal

- Kitne sawaal? **1 se 10^4 tak.**
- `l` aur `r` kitne bade? **1 se 10^18 tak.** Inhe 64-bit type chahiye; 10^18 sabse bade `long long` se neeche hai, jo lagbhag 9.22 · 10^18 hai.
- Kya `l = r` ho sakta hai? **Haan.** Tab jawab 1 ya 0 hai.
- Kya `l = 1` ho sakta hai? **Haan,** aur locker 1 (1 divisor) khula hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **10^9 tak,** range 1 se 10^18 ke liye.
- Kya wo 0 ho sakta hai? **Haan.**
- Kya kai output sahi ho sakte hain? **Nahi.** Har jawab ek ginti hai.

Chhote sawaal, par ye batate hain ki numbers chalne ke liye bahut bade hain, aur jawab chhota hai: ishaara ki ek formula intezaar kar raha hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `1 10`, `4 9`, `10 15` → `3`, `2`, `0`.

**Kyun ye example?** Ye itna chhota hai ki har divisor list ho jaaye. Doosre sawaal me dono siron par khula locker hai, aur teesre me koi nahi.

**Example 2:** `1 1000000000000`, `999999999999 1000000000000` → `1000000`, `1`.

**Kyun ye example?** Ye locker dar locker chalne ke liye bahut bada hai, par niyam pata ho to jawab bolna aasan hai: 10^12 tak 10^6 khule lockers. Doosra sawaal 2 numbers ki range check karta hai jahan sirf upar wala sira khula hai.

**Example 3:** `16 16`, `17 24`, `25 36` → `1`, `0`, `2`.

**Kyun ye example?** 1 number ki range jo khuli hai, 2 khule lockers (16 aur 25) ke beech ka gap, aur ek range jiske dono sire khule hain. Har ek aisi jagah hai jahan off-by-one chhupta hai.

Chalo Example 1 par index 0 se shuru karte hain aur lockers 1 se 10 ke divisors ginte hain:

- 1: {1}, **1** divisor, khula.
- 2: {1, 2}, 2, band. 3: {1, 3}, 2, band.
- 4: {1, 2, 4}, **3**, khula.
- 5: 2, band. 6: {1, 2, 3, 6}, 4, band. 7: 2, band. 8: {1, 2, 4, 8}, 4, band.
- 9: {1, 3, 9}, **3**, khula.
- 10: {1, 2, 5, 10}, 4, band.

Khule wale 1, 4 aur 9 hain: squares 1^2, 2^2, 3^2. Ye sanyog nahi hai.

Chalo andaaze ko 2 bade lockers par test karte hain, 1 square aur 1 nahi. 36 ke liye divisors ko jodon me likho jinka product 36 ho: (1, 36), (2, 18), (3, 12), (4, 9), aur phir 6 akela, kyunki `6 · 6 = 36`. Ye 4 jode aur 1 akela hain, 9 divisors, odd: locker 36 khula hai. 48 ke liye: (1, 48), (2, 24), (3, 16), (4, 12), (6, 8). 5 jode, 10 divisors, even: locker 48 band hai. Jode square root par rukte hain, 48 ke liye lagbhag 6.93, aur akela tabhi aata hai jab square root poora number ho.

Observations:

- **Divisors jodon me aate hain.** Agar `d` `x` ko divide karta hai, to `x / d` bhi. 12 ke liye: (1, 12), (2, 6), (3, 4). Har joda ginti me 2 jodta hai.
- **Divisor apna khud ka saathi sirf tab hai jab `d = x / d`,** yaani `x = d^2`. 9 ke liye: (1, 9) aur phir 3 akela, kyunki `9 / 3 = 3`.
- **To `x` ke divisors ki ginti theek tab odd hai jab `x` perfect square ho.** Non-square me har divisor ka ek alag saathi hai, aur ginti even hai. Square me theek 1 divisor, uska square root, ka koi alag saathi nahi, aur ginti odd hai.
- **`n` tak ke squares `1^2, 2^2, ..., s^2` hain, jahan `s` sabse bada integer hai jiske liye `s^2 ≤ n`.** To wo `s = floor(sqrt(n))` hain. Ise hum `isqrt(n)` kehte hain, `isqrt(0) = 0` ke saath.

To `l r` ka jawab hai:

```
answer = isqrt(r) - isqrt(l - 1)
```

Example 1 check karo: `isqrt(10) - isqrt(0) = 3 - 0 = 3`. `isqrt(9) - isqrt(3) = 3 - 1 = 2`. `isqrt(15) - isqrt(9) = 3 - 3 = 0`. Saare 3 milte hain.

### Brute force

Seedha brute force kahani follow karta hai: `l` se `r` tak har `x` ke liye uske divisors gino (sqrt(`x`) tak jode) aur check karo ki ginti odd hai ya nahi. `r = 10^18` wale 1 sawaal me bhi 10^18 tak lockers hain, har ek ko 10^9 tak kadam chahiye. Ye kisi bhi samay me khatam nahi ho sakta jo hamare paas hai.

Ye jaan kar ki khule lockers squares hain, ek behtar brute force square roots par chalta hai:

```
c = 0
for s = 1, 2, 3, ... while s * s <= r:
    if s * s >= l: c = c + 1
print c
```

Ye exact aur saral hai, aur yahi hamara `brute.py` hai. Par `r = 10^18` ke liye ye `s` ko 10^9 tak chalata hai: **1 sawaal ke liye 10^9 kadam**, aur 10^4 tak sawaal hain, kul lagbhag 10^13 kadam. Java me ye 1 sawaal ke liye bhi kai seconds hai.

> **Note:** Jo brute force jawabon par chalta hai wo utna hi dheema hai jitna jawab bada hai. Yahan jawab 10^9 ho sakta hai. Jab jawab itna bada ho par input numbers ka ek akela joda ho, to formula dhoondho, loop nahi.

### Optimal

Formula `isqrt(r) - isqrt(l - 1)` har sawaal par 2 square roots leta hai. Asli kaam sirf 10^18 tak ke `n` ke liye `isqrt(n)` **exact** nikaalna hai.

C++ ya Java me seedhi line `(long long) sqrt((double) n)` hai. Ye 10^18 ke paas galat hai, 2 wajahon se.

1. **`double` 2^53 se upar ka har integer nahi rakh sakta.** `double` me 53 bits ki precision hai, to lagbhag 9 · 10^15 se upar doubles ke beech ke gap 1 se bade hain. 10^18 ke paas wo 128 door hain: 10^18 2^59 aur 2^60 ke beech hai, aur wahan 53-bit number sirf 2^(59 - 52) = 2^7 = 128 ke kadmon me hil sakta hai. Number 999999999999999999 = 10^18 - 1 sabse paas ke double me badalta hai, jo theek 10^18 hai. Phir uska square root theek 10^9 hai. Par asli `isqrt(10^18 - 1)` 999999999 hai, kyunki `1000000000^2 = 10^18` bahut bada hai.
2. **Square root khud round hota hai.** `n = 999999998000000000` lo, jo `999999999^2 - 1` hai. Ye sanyog se exact double hai. Iska asli square root lagbhag 999999998.9999999995 hai, aur uska sabse paas ka double 999999999.0 hai. Truncate karne par 999999999 milta hai, par jawab 999999998 hai.

To floating-point root ek accha **andaaza** hai, yahan zyada se zyada 1 se galat, aur hum use exact integer arithmetic se theek karte hain:

```
s = (long long) sqrt((double) n)       // a guess
while (s * s > n) s--;                  // too big: step down
while ((s + 1) * (s + 1) <= n) s++;     // too small: step up
```

2 loops ke baad `s^2 ≤ n < (s + 1)^2`, jo theek `isqrt(n)` ki definition hai. Squares kabhi overflow nahi hote: `s` 10^9 ke paas rehta hai, to `(s + 1)^2` lagbhag 10^18 hai, 9.22 · 10^18 se neeche.

Chalo `n = 10^18 - 1` par corrections chalaate hain. Andaaza `s = 1000000000` hai. `s * s = 10^18 > n`, to `s` 999999999 par girta hai. Ab `s * s = 999999998000000001 ≤ n`. Doosra loop `(s + 1)^2 = 10^18 > n` check karta hai, aur rukta hai. `isqrt(10^18 - 1) = 999999999`, sahi.

Aur Example 3 par, `16 16`: `isqrt(16) = 4` aur `isqrt(15) = 3`, to jawab `4 - 3 = 1` hai. `17 24`: `isqrt(24) = 4` aur `isqrt(16) = 4`, to 0. `25 36`: `isqrt(36) = 6` aur `isqrt(24) = 4`, to 2.

**Ye sahi kyun hai?** Jodon wale tark se, khule lockers theek perfect squares hain. Zyada se zyada `r` wale squares `1^2, ..., isqrt(r)^2` hain, aur zyada se zyada `l - 1` wale, yaani `l` se neeche, `1^2, ..., isqrt(l - 1)^2`. Unka fark `[l, r]` me squares ki ginti hai. Theek kiya hua `isqrt` `s^2 ≤ n < (s + 1)^2` maanta hai, to range ke har `n` ke liye exact hai.

Ab lalchaane wale galat mod.

Pehla seedha `(long long) sqrt((double) r)` hai. Ye chhote numbers wale har test par pass hota hai, aur Examples 1 se 3 par bhi. **Par ye galat jawab deta hai!** `1 999999999999999999` ke liye ye 999999999 ki jagah 1000000000 print karta hai. Sabak: **integer sawaal ke liye floating-point result ek andaaza hai**. Ya to exact integer function use karo (Python ka `math.isqrt`) ya andaaze ko integer comparisons se theek karo.

Doosra `isqrt(r) - isqrt(l)` hai. Ye natural lagta hai, "`r` tak ke squares minus `l` tak ke squares", aur `10 15` par 0 deta hai, sahi. Par `4 9` par ye `3 - 2 = 1` deta hai: square 4, khud `l` par, ghata diya gaya. "`l` tak" ki ginti me `l` shaamil hai, aur hume sirf `l` se **neeche** ke squares hatane hain. Isliye `l - 1`.

Teesra har sawaal ke liye roots par chalna hai, upar wala brute force. Examples par ye turant hai. `r = 10^18` ke saath ye 1 sawaal ke liye 10^9 multiplications karta hai aur limit se bahut aage chalta hai.

Floating point se poori tarah bachne ka ek tareeka bhi hai: `[0, 10^9]` me sabse bada `s` jiske liye `s * s ≤ n` binary search karo. Ye har root ke liye lagbhag 30 kadam leta hai, sab exact. Interview me ye accha jawab hai; andaaza-aur-sudhaar wala version chhota hai. Agar binary search likho, to upar wala sira 10^9 + 1 par rakho (ya `mid <= n / mid` se compare karo), taaki jab search abhi jawab se door ho tab `mid * mid` kabhi 2^63 paar na kare.

**C++: andaaze aur sudhaar se exact isqrt.**

```cpp
long long isqrtExact(long long x) {
    long long s = (long long)sqrtl((long double)x);
    while (s > 0 && s * s > x) s--;
    while ((s + 1) * (s + 1) <= x) s++;
    return s;
}
// for each question:
long long ans = isqrtExact(r) - isqrtExact(l - 1);
```

`sqrtl` `long double` me kaam karta hai, jisme zyadatar Linux judges par 64 bits ki precision hai aur yahan pehle se exact hai, par har compiler par nahi. 2 loops dono haalat me result exact banate hain. C++ me hum function ka naam `sqrt` ya `isqrt` nahi rakhte, taaki standard naamon se door rahein.

**Java: wahi `Math.sqrt` aur `long` ke saath.**

```java
static long isqrtExact(long x) {
    long s = (long) Math.sqrt((double) x);
    while (s > 0 && s * s > x) s--;
    while ((s + 1) * (s + 1) <= x) s++;
    return s;
}
// for each question:
long ans = isqrtExact(r) - isqrtExact(l - 1);
```

Java ka `double` theek 53-bit type hai, to yahan correction loops 10^18 ke paas sach me chalte hain. `isqrtExact(0)` 0 lautata hai, jo `l = 1` ko chahiye.

## Code likho

Agar formula aur exact root saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `l` aur `r` 64-bit integers ki tarah padhe gaye?
- Kya jawab `isqrt(r) - isqrt(l - 1)` hai, `- 1` ke saath?
- Kya `isqrt` floating-point andaaze ko dono dishaon me theek karta hai?
- Kya `isqrt(0)` 0 deta hai, `l = 1` ke liye?
- Kya jawab jama karke ek saath print hote hain?

[[code-tabs]]

Saare 5 programs har sawaal par 2 exact integer square roots nikaalte hain. Python ka `math.isqrt` kisi bhi size ke liye exact hai, to use sudhaar nahi chahiye. C++, Java aur C floating-point andaaza lete hain aur use integer squares se theek karte hain. JavaScript ke numbers sirf 2^53 tak exact hain, to JavaScript program `l` aur `r` ko `BigInt` ki tarah padhta hai, andaaza `Number` se leta hai, aur use `BigInt` squares se theek karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise 2 roots har range ko ek ginti me badalte hain.

[[visual:squares-count-dry-run]]

`1 10` ke liye roots 3 aur 0 hain, to 3. `4 9` ke liye 3 aur 1, to 2. `10 15` ke liye 3 aur 3, to 0.

**Time complexity:** O(q). Har sawaal ko 2 square roots aur zyada se zyada kuch correction kadam chahiye. 10^4 sawaalon ke liye ye kuch das hazaar operations hain, jabki roots par chalne me 10^13 tak.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Divisors `d` aur `x / d` ke jode banate hain.** Sirf square ka ek akela divisor hai, uska root, to sirf squares ki divisor ginti odd hai.
- **Range me ginna `f(r) - f(l - 1)` hai,** prefix sums wala hi idea, yahan `f` ke liye formula ke saath.
- **`double` sirf 2^53 tak exact hai.** Usse upar input aur root dono 1 se galat ho sakte hain.
- **Andaaza lo, phir integers se theek karo,** ye pattern square roots, cube roots aur kai doosre floor functions ke liye kaam karta hai.
- **Jawab zyada se zyada 10^9 hai,** jabki range 10^18 tak hai. Khule lockers kam hain: pehle 10^6 lockers me se sirf 1000 khule hain, aur corridor badhne ke saath ye hissa girta rehta hai.

Humne kaise test kiya:

- Har chhota test roots par chalne wale brute force se check hua.
- `10^18 - 1`, `999999999^2 - 1` aur 10^18 ke paas ki doosri `k^2 - 1` values seedhe `double` square root ko pakadti hain.
- Jin ranges ka `l` perfect square hai wo `isqrt(l - 1)` ki jagah `isqrt(l)` ko pakadti hain.
- `l = 1`, `l = r`, bina square wali ranges, aur poori range 1 se 10^18 kinaare dhakti hain.
- 10^18 ke paas `r` wale 10^4 sawaal roots par chalne ko bahut dheema bana dete hain.
- 2^31 aur 2^32 ke aas paas ke squares, jaise 46340^2 aur 65536^2, check karte hain ki har value 64-bit hai.

Aam galtiyan:

- Bina sudhaar ke `(long long) sqrt((double) n)`.
- `isqrt(r) - isqrt(l - 1)` ki jagah `isqrt(r) - isqrt(l)`.
- `l` aur `r` ko `int` me, ya JavaScript `Number` me padhna.
- Har sawaal ke liye `s` ko `sqrt(r)` tak chalana.
- Andaaze ko sirf 1 disha me theek karna.

Is chapter ke related problems: `divisor-count-and-sum` (10^6 tak har `x` ki poori divisor ginti, jahan theek squares odd wale hain), `largest-common-step` (10^18 tak ki values wali ek aur problem jahan 64-bit ka dhyaan zaroori hai) aur `lcm-of-list-or-big` (bina overflow ke product ko 10^18 se check karna).

Interview follow-ups:

- **`[l, r]` me kitne `x` ke divisors ki ginti even hai?** `(r - l + 1)` minus ye jawab.
- **`[l, r]` me kitne `x` ke divisors ka sum odd hai?** Divisors ka sum theek squares aur squares ke dugne ke liye odd hai, to ye `isqrt(r) - isqrt(l - 1)` plus `r / 2` aur `(l - 1) / 2` ke liye wahi ginti hai.
- **Agar har locker khula shuru ho?** Tab squares ant me band rehte hain aur baaki har locker khula, to jawab `(r - l + 1) - (isqrt(r) - isqrt(l - 1))` hai. Har locker ka niyam nahi badalta, sirf ye ki hum kya ginte hain.
- **`[l, r]` me kitne perfect cubes hain?** Wahi dhaancha, exact integer cube root ke saath, usi tarah theek kiya hua.
- **Agar `r` 2^63 - 1 tak ho sake?** Tab `(s + 1) * (s + 1)` 2^63 paar kar sakta hai; uski jagah `s + 1 <= x / (s + 1)` se compare karo.

**Revision card:** divisors ki odd ginti = perfect square; jawab = `isqrt(r) - isqrt(l - 1)`; `isqrt` = floating-point andaaza, phir `while (s * s > x) s--` aur `while ((s + 1) * (s + 1) <= x) s++`; O(q).

**Divisors ke jode banao aur problem squares ginne ki ban jaati hai; `r` tak ginti minus `l - 1` tak, aur 10^18 ke paas ke integer ke saath `double` par kabhi bharosa mat karo.**
