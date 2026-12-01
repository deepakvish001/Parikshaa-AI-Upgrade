## Samasya

**`a[1..n]` tukdon wale `n` dibbe aur zyada se zyada `k` splits diye hain, jahan ek split ek dibbe ke tukde 2 naye non-empty dibbon me baant-ta hai. Sabse bade dibbe me tukdon ki sabse chhoti possible ginti dhoondho.**

```
Input:
3 3
45 70 30

Output:
30
```

Sabse bade dibbe ko 30 tukdon par rakhne ke liye: 45 wale dibbe ko 1 split chahiye (`30 + 15`), 70 wale ko 2 splits (`30 + 30 + 10`), aur 30 wale ko koi nahi. Ye theek 3 splits hain. 29 ke sabse bade dibbe ko `1 + 2 + 1 = 4` splits chahiye hote.

## Samasya samjho

Pehle samjho ki ek split karta kya hai. Wo 1 dibba leta hai aur 2 dibbe chhodta hai. To **har split theek 1 dibba jodta hai**, aur jo dibba kul `m` baar split hota hai, uske naye dibbon ke splits gin kar, wo `m + 1` dibbe ban jaata hai. Andar ke tukde kabhi nahi badalte; wo sirf baante jaate hain.

Ab ek lakshya fix karo: "kisi dibbe me `x` se zyada tukde nahi". `s` tukdon ke dibbe ko kam se kam `ceil(s / x)` dibbe banna padega, kyunki har dibba zyada se zyada `x` rakhta hai. Aur `ceil(s / x)` dibbe kaafi hain: ek baar me `x` tukde alag karte jao. To dibbe ko theek `ceil(s / x) - 1` splits chahiye, aur dibbe ek doosre par asar nahi daalte. Poori division ke saath `ceil(s / x) - 1` wahi hai jo `(s - 1) / x`.

Ye raha Sample 1 kuch lakshyon ke liye:

| x | 45 | 70 | 30 | splits needed | fits in k = 3? |
|---|---|---|---|---|---|
| 70 | 0 | 0 | 0 | 0 | yes |
| 35 | 1 | 1 | 0 | 2 | yes |
| 30 | 1 | 2 | 0 | 3 | yes |
| 29 | 1 | 2 | 1 | 4 | no |

30 wala dibba dilchasp hai. `x = 30` ke saath wo pehle se fit hai aur use 0 splits chahiye. `x = 29` ke saath use achaanak 1 chahiye. 3 se 4 ki wahi chhalaang theek wahan hai jahan jawab baitha hai.

> **Note:** "Sabse bade dibbe ko minimise karo" lesson ka pattern **"minimise the maximum"** hai. Sawaal "sabse chhota sabse bada dibba kya hai?" ko seedha pakadna mushkil hai, par "kya har dibba zyada se zyada `x` ho sakta hai?" ka har dibbe ke liye ek line me jawab hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and a[1..n] -> find the smallest x with splitsNeeded(x) <= k -> print x
```

### Input ke sawaal

- Kitne dibbe? **1 se 10^5 tak.**
- Dibbe me kitne tukde? **1 se 10^9 tak.**
- Kitne splits? **0 se 10^14 tak.** `int` se bada: `k` ko `long long` ya `long` me padho.
- Kya saare `k` splits use karne zaroori hain? **Nahi.** "Zyada se zyada `k`".
- Kya 1 tukde ka dibba split ho sakta hai? **Nahi,** dono naye dibbon me kam se kam 1 tukda chahiye.
- Kya dibbe sorted hain? **Nahi,** aur hume sorted nahi chahiye.
- Kya naya dibba phir split ho sakta hai? **Haan.** 9 ka dibba `3 + 6` ban sakta hai, aur phir 6 `3 + 3` ban sakta hai. Har split, purane ya naye dibbe ka, `k` me ek baar ginta hai.
- Kya splits ka order maayne rakhta hai? **Nahi.** Sirf ye ki har original dibba kitne dibbe banta hai, aur uske tukde kaise baante jaate hain, nateeja tay karta hai.

### Output ke sawaal

- Kya print hota hai? **1 number,** sabse bade dibbe ka size.
- Sabse bada jawab kya hai? **`max(a)`,** jab `k = 0`.
- Sabse chhota? **1,** dibba kabhi isse chhota nahi ho sakta. `k = 10^14` ke saath bhi jawab 1 par ruk jaata hai.
- Splits ki ginti kitni badi ho sakti hai? `x = 1` par `s` ke har dibbe ko `s - 1` splits chahiye: `10^5 · (10^9 - 1)` tak, lagbhag `10^14`. **Ginti 64-bit honi chahiye.**

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se dekhte hain.

**Example 1:** Sample 1, dibbe `45 70 30`, `k = 3` → `30`.

**Kyun ye example?** Jawab, 30, 30 wale dibbe ko theek divide karta hai. Jo ginti `x` ke `s` ko divide karne par ek se chookti hai wo theek jawab par galat hoti hai. Ye alag alag splits maangne wale dibbe bhi dikhata hai: 1, 2 aur 0.

**Example 2:** dibbe `5 12 7`, `k = 0` → `12`.

**Kyun ye example?** Koi split nahi. Jawab sabse bada dibba hai jaisa wo hai. Ye search range ka upar wala siraa hai, aur ye check karta hai ki `hi = max(a)` khud jawab ho sakta hai.

**Example 3:** `1000000000` ke 3 dibbe, `k = 2999999997` → `1`.

**Kyun ye example?** `k` har dibbe ko akele tukdon me badalne ke liye theek kaafi hai. Jawab range ka neeche wala siraa, 1, hai. Ye us search ko pakadta hai jo 0 se shuru hoti hai aur phir 0 se divide karti hai, aur `k` khud 32 bits me nahi aata.

**Example 4:** `9` ka 1 dibba, `k = 2` → `3`.

**Kyun ye example?** 2 splits 3 dibbe banate hain, aur `3 + 3 + 3` sabse accha hai. Ek natural greedy, "hamesha sabse bade dibbe ko aadha kaato", `5 + 4` deta hai, phir `3 + 2 + 4`, to uska sabse bada dibba 4 hai. Ye example dikhata hai ki hum splits greedy tareeke se plan kyun nahi karte.

Chalo Example 1 haath se karte hain, upar se neeche jaate hue.

- `x = 70`: koi dibba 70 se bada nahi, to 0 splits.
- `x = 45`: 70 wale dibbe ko `ceil(70 / 45) - 1 = 1` chahiye. Total 1.
- `x = 35`: 45 ko 1, 70 ko `ceil(70 / 35) - 1 = 1`, 30 ko 0. Total 2.
- `x = 34`: 45 ko 1, 70 ko `ceil(70 / 34) - 1 = 2`, 30 ko 0. Total 3.
- `x = 30`: `1 + 2 + 0 = 3`. Ab bhi fit.
- `x = 29`: `1 + 2 + 1 = 4`. Bahut zyada. To jawab 30 hai.

Neeche jaate hue ginti `0, 1, 2, 3, 3, 4` chali: `x` chhota hone par wo kabhi neeche nahi gayi. Aur jawab ginti ke `k` ke paar jaane se pehle wala aakhri `x` hai, ya doosri disha me, neeche se pehla `x` jo fit ho.

Observations:

- **Har dibba apni chhoti problem hai.** Lakshya `x` ke liye dibbe ko `(s - 1) / x` splits chahiye, baaki dibbe kuch bhi karein.
- **Bada lakshya kabhi zyada splits nahi maangta.** `x` badhne par `ceil(s / x)` kabhi nahi badhta.
- **To chalne wale lakshya upar ek block banate hain:** `A, A + 1, ..., max(a)` chalte hain, aur `A` se neeche sab nahi. Jawab `A` hai, pehla yes.
- **Ek lakshya check karna O(n) hai.** Lakshyon ki range `1..max(a)` hai, lagbhag `10^9` values, to binary search ko lagbhag 30 checks chahiye.

**Pehle ek galat raasta.** "Hamesha sabse bade dibbe ko 2 aadhon me split karo; ye `k` baar karo." Example 4 par 9 ka dibba `5 + 4` banta hai, phir 5 `3 + 2` banta hai, aur dibbe `3, 2, 4` hain. **Lekin ye galat jawab hai!** Sabse bada dibba 4 hai, aur `3 + 3 + 3` 3 deta hai. Aadha karna tab accha split hai jab dibbe ko theek 1 split mile, par tab nahi jab use 2 ya zyada milein: ek dibbe ke saare cuts saath me plan hone chahiye. **Seekh: lakshya `x` fix hote hi dibbe ko split karne ka best tareeka saaf hai (ek baar me `x` alag karo). To pehle lakshya fix karo, aur use binary search ko chunne do.**

Aadha karne ka jaal koi durlabh kona nahi. 70 ka 1 dibba aur `k = 2` lo. Aadha karna `35 + 35` deta hai, phir ek 35 `18 + 17` banta hai, aur sabse bada dibba ab bhi 35 hai. Lakshya 24 ke saath alag karna `24 + 24 + 22` deta hai: sabse bada dibba 24 hai, kahin behtar. Aadha karna doosra split aise dibbe par kharch karta hai jo pehle se doosre aadhe jitna bada tha, to wo split maximum ko bilkul neeche nahi laata. Lakshya-pehle wala nazariya ye galti kabhi nahi karta, kyunki wo har dibbe se bas itna poochhta hai ki use kitne hisse chahiye.

**Doosra galat raasta.** "`s` tukdon ke dibbe ko `s / x` splits chahiye." Example 1 par `x = 30` ke saath ye `45 / 30 + 70 / 30 + 30 / 30 = 1 + 2 + 1 = 4` deta hai, 3 se zyada, to 30 reject hota hai aur search 31 jawab deti hai. **Lekin ye galat jawab hai!** 30 wala dibba pehle se fit hai aur use 0 splits chahiye. Jab bhi `x` `s` ko divide karta hai, `s / x` 1 zyada ginta hai. **Seekh: pehle dibbe gino, phir splits. Dibba `ceil(s / x)` dibbe banta hai, aur splits 1 kam hain: `(s - 1) / x`.**

### Brute force

Seedha tareeka neeche se lakshya try karta hai: `x = 1, 2, 3, ...`, har ek ke splits ginta hai, aur pehle lakshya par rukta hai jo `k` me fit ho.

```
for x = 1, 2, 3, ...:
    need = (a[1] - 1) / x + ... + (a[n] - 1) / x
    if need <= k: print x and stop
```

Ye sahi hai: `x` badhne par ginti sirf ghatti hai, to fit hone wala pehla lakshya sabse chhota hai. Ye hamesha rukta hai, kyunki `x = max(a)` par ginti 0 hai.

Ye kitna dheema hai? Ye `A` lakshya try karta hai, jahan `A` jawab hai, aur har ek `n` divisions leta hai. `10^6` tukdon ke `10^5` dibbe aur `k = 0` ke saath jawab `10^6` hai, to loop `10^6 · 10^5 = 10^11` divisions karta hai: 1 second ki limit ke saamne lagbhag 100 seconds. Upar se ginna bhi utna hi dheema hai jab jawab chhota ho.

Barbaadi kahan hai? Har try hume 1 lakshya ke baare me batata hai. Par yes/no jawab ek block banate hain, to beech ka ek check bache hue saare lakshyon ke aadhe ke baare me bata deta hai.

### Optimal

Sawaal ko ek decision me badlo.

**Decision sawaal:** "Kya zyada se zyada `k` splits se har dibba zyada se zyada `x` tukdon par khatam ho sakta hai?"

```
splitsNeeded(x) = (a[1] - 1) / x + ... + (a[n] - 1) / x      (whole division)
ok(x) = splitsNeeded(x) <= k
```

**Check monotone kyun hai.** Ek chalne wala lakshya `x` lo aur ek bada lakshya `y > x`. Jo dibba zyada se zyada `x` hai wo zyada se zyada `y` bhi hai, to jo splits lakshya `x` tak pahunchate hain wahi lakshya `y` tak bhi pahunchate hain. Numbers me: har dibbe ke liye `(s - 1) / y ≤ (s - 1) / x`. To `splitsNeeded(y) ≤ splitsNeeded(x) ≤ k`. **Agar `x` chalta hai, to har bada lakshya chalta hai**, aur agar `x` fail hota hai, to har chhota lakshya fail hota hai:

```
x:      1    2   ...  A-1   A    A+1  ...  max(a)
ok(x):  no   no  ...  no    yes  yes  ...  yes
```

Hume **pehla yes** chahiye: hamare template ka "first true" roop.

**lo aur hi chunna.** `lo = 1`: dibbe me hamesha kam se kam 1 tukda hota hai, to 1 se neeche koi lakshya nahi chal sakta, aur `x = 0` ka matlab 0 se divide karna hoga. `hi = max(a)`: is lakshya ke saath koi dibba bahut bada nahi aur 0 splits chahiye, to `hi` pakka chalta hai. Aur `hi` jawab ho sakta hai, jab `k = 0` (Example 2), to wo range me hona chahiye. Hum `ans = hi` se shuru karte hain, kyunki wo chalta hai ye pata hai.

**Check me cap.** `x = 1` par ginti lagbhag `10^14` ho sakti hai. Ye 64 bits me aati hai par 32 me nahi. Hum `long long` ya `long` me ginte hain, aur ginti `k` ke paar jaate hi ruk jaate hain: uske baad jawab waise bhi "no" hai. Cap ke saath ginti kabhi `k + 10^9` se upar nahi jaati.

**C++.**

```cpp
long long splitsNeededUpTo(const vector<long long>& a, long long x, long long k) {
    long long need = 0;
    for (long long s : a) {
        need += (s - 1) / x;           // ceil(s / x) - 1 splits for this box
        if (need > k) return need;     // already too many: stop
    }
    return need;
}

// in main: "first true", the smallest x with splitsNeededUpTo(x) <= k
long long lo = 1, hi = *max_element(a.begin(), a.end());
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (splitsNeededUpTo(a, mid, k) <= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

**Java.**

```java
static long splitsNeededUpTo(long[] a, long x, long k) {
    long need = 0;
    for (long s : a) {
        need += (s - 1) / x;           // ceil(s / x) - 1 splits for this box
        if (need > k) return need;     // already too many: stop
    }
    return need;
}

// in main: "first true", the smallest x with splitsNeededUpTo(x) <= k
long lo = 1, hi = biggest;
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (splitsNeededUpTo(a, mid, k) <= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

Ye module ka template hai: closed range, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, aur "first true" ke liye `ans = mid; hi = mid - 1`. Kyunki `lo` 1 se shuru hota hai aur sirf badhta hai, `mid` kabhi 0 nahi hota, to check ka division hamesha surakshit hai.

Chalo Example 1 chalate hain, `a = 45 70 30`, `k = 3`, to `lo = 1` aur `hi = 70`:

| lo | hi | mid | splits needed | fits? | then |
|---|---|---|---|---|---|
| 1 | 70 | 35 | 1 + 1 + 0 = 2 | yes | ans = 35, hi = 34 |
| 1 | 34 | 17 | 2 + 4 + 1 = 7 | no | lo = 18 |
| 18 | 34 | 26 | 1 + 2 + 1 = 4 | no | lo = 27 |
| 27 | 34 | 30 | 1 + 2 + 0 = 3 | yes | ans = 30, hi = 29 |
| 27 | 29 | 28 | 1 + 2 + 1 = 4 | no | lo = 29 |
| 29 | 29 | 29 | 1 + 2 + 1 = 4 | no | lo = 30 |

Ab `lo = 30 > hi = 29`, aur loop `ans = 30` ke saath rukta hai. **6 checks.** `mid = 17` par cap check ko jaldi khatam karta hai: 70 wale dibbe ke baad ginti `2 + 4 = 6` hai, pehle se 3 se upar, to 30 wale dibbe ko dekha hi nahi jaata.

Example 3, `10^9` ke 3 dibbe aur `k = 2999999997`: `hi = 10^9`. Har probe yes kehta hai, kyunki `x = 1` ko bhi sirf `3 · 999999999 = 2999999997` splits chahiye, jo theek `k` hai. To `hi` neeche chalta hai: `mid = 500000000`, phir `250000000`, aur aise hi, lagbhag 30 steps, jab tak `lo = hi = 1`, `mid = 1`, yes, `ans = 1`, `hi = 0`, aur loop khatam. Jo search `lo = 0` se shuru hoti wo `lo = 0, hi = 1` tak pahunchti, `mid = 0 + (1 - 0) / 2 = 0` nikaalti, aur 0 se divide karti.

**Ginti sach me pahunchi kyun ja sakti hai.** Check ek lower limit se zyada ka vaada karta hai. Lakshya `x` ke liye har dibbe ko `x` tukde alag karke split karo: `x = 30` ke saath 70 ka dibba `30` aur `40` banta hai, phir `40` `30` aur `10` banta hai. Ye theek `ceil(70 / 30) - 1 = 2` splits use karta hai, aur har naya dibba non-empty aur zyada se zyada `x` hai. To jab check yes kehta hai, utne splits wala ek asli plan maujood hai, aur jab no kehta hai, koi plan maujood nahi, kyunki har dibbe ko kam se kam `ceil(s / x)` dibbe chahiye. Check dono dishaon me exact hai.

**Ginti dikhti kaisi hai.** `splitsNeeded(x)` ko `x` ke saamne draw karo. 70 ke ek dibbe ke liye ye `x = 1` par 69 hai, phir 34, 23, 17, 13, ... aur `x = 70` par 0 tak pahunchti hai. Ye ek seedhi hai jo sirf neeche utarti hai, bade `x` ke liye chaude steps aur chhote `x` ke liye patle. Saare dibbon ka jod bhi ek seedhi hai jo sirf neeche utarti hai. Jawab pehle step ka left end hai jo oonchai `k` ya usse neeche hai. Binary search ise kisi step ki jagah jaane bina dhoondh leti hai.

**Jawab sahi kyun hai?** Template ek vaada nibhata hai: `ans` chalta hai, `hi` se upar ka har jaana hua lakshya chalta hai, aur `lo` se neeche ka har lakshya fail hota hai. Shuru me `ans = hi = max(a)` chalta hai. `mid` par yes `ans = mid` deta hai aur `hi` ko uske neeche le jaata hai. `mid` par no ka matlab hai ki `mid` tak ka har lakshya fail hota hai (monotone!), to `lo = mid + 1` surakshit hai. Jab `lo > hi`, `ans` pehla chalne wala lakshya hai.

**Complexity, chapter ke tareeke se.** **log(range) × check.** Range `1..max(a)` hai, zyada se zyada `10^9` lakshya, to har ek O(n) ke lagbhag 30 checks: lagbhag `3 · 10^6` divisions.

> **Note:** Kuch code "first true" ko half-open likhta hai, `while (lo < hi)`, yes ke baad `hi = mid`, aur `lo` lautata hai. Apne aap me ye theek hai, par is module me hum ek hi roop use karte hain, `ans` ke saath closed range, taaki "first true" aur "last true" versions sirf ek line me alag hon.

## Code likho

Code se pehle sanity checks:

- Kya har dibbe ki ginti `(s - 1) / x` hai, `s / x` nahi?
- Kya check `need <= k` hai? Theek `k` splits use karna allowed hai.
- Kya `lo = 1` hai, taaki `mid` kabhi 0 na ho?
- Kya `hi = max(a)` hai aur `ans` `hi` se shuru hota hai?
- Kya `k` aur ginti 64-bit hain, aur kya ginti `k` ke paar jaate hi rukti hai?
- Kya input fast padha ja raha hai? `10^5` numbers ho sakte hain.

**JavaScript aur Python ke baare me.** Gintiyan `k + 10^9` se neeche rehti hain, yaani lagbhag `10^14 + 10^9` se neeche, `2^53` se kahin kam: division ke liye `Math.floor` ke saath plain JavaScript numbers exact hain. Python ke integers kabhi overflow nahi hote, to Python reference `sum((s - 1) // x for s in a)` se poora jod karta hai.

**Brute force se test karo.** 30 tak tukdon ke 1 se 6 dibbe aur random `k` wala stress test `s / x` ginti ko turant pakadta hai, kyunki bahut se random lakshya kisi dibbe ko divide karte hain. Aisa stress test `lo = 0` ko bhi pakadta hai: koi bhi input jahan `k` kul tukdon minus `n` jitna ya zyada ho, jawab 1 banata hai, aur program crash hota hai. Chhote inputs kabhi `int` ginti nahi pakadte; uske liye bada test chahiye.

**Overflow dikhta kaisa hai.** Ek hidden test me `5 · 10^8` se `10^9` tukdon ke 70000 dibbe aur `k = 17501677990028` hain. Jawab 3 hai. Jo Java version splits `int` me ginta hai wo 1 print karta hai: `x = 1` ke paas asli ginti lagbhag `5 · 10^13` hai, `int` use wrap karke chhota ya negative bana deta hai, aur check un lakshyon ke liye "fit" kehta hai jo fit nahi hote.

**Crash dikhta kaisa hai.** Example 3 par `lo = 0` wala version "floating point exception" (SIGFPE) ke saath rukta hai, wo signal jo Linux integer ko 0 se divide karne par bhejta hai. C++ me wo division undefined behaviour hai, to judge ki report badal sakti hai; Java me wahi galti `ArithmeticException` phenkti hai. Dono tarah program kabhi print nahi karta.

**Kisi bhi jawab par do jaldi checks.** Test harness har input par 2 baatein assert kar sakta hai. Pehli, `splitsNeeded(ans) ≤ k`, aur ya to `ans = 1` ya `splitsNeeded(ans - 1) > k`: jawab fit hota hai aur ek kam nahi. Doosri, `ans ≥ ceil((a[1] + ... + a[n]) / (n + k))`: zyada se zyada `k` splits ke baad zyada se zyada `n + k` dibbe hain, to kisi dibbe me kam se kam total divided by `n + k` hai. Sample 1 ke liye wo limit `ceil(145 / 6) = 25` hai, aur jawab 30 usse upar hai, jaisa hona chahiye. Aise checks hal ko sahi prove nahi karte, par random inputs par bahut se galat hal pakad lete hain, bade inputs par bhi jahan koi brute force nahi chal sakta.

[[code-tabs]]

Saare 5 versions same steps follow karte hain: dibbe padho, sabse bada dhoondho, "first true" ke saath `1..max(a)` search karo, aur har dibbe ke `(s - 1) / x` ek 64-bit ginti se gino jo `k` ke paar jaate hi ruk jaaye.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur dekhte hain ki lakshyon ki range 30 par kaise band hoti hai.

[[visual:petha-box-dry-run]]

6 checks 35, 17, 26, 30, 28 aur 29 try karte hain. Lakshya 35 aur 30 3 splits me fit hote hain; 17, 26, 28 aur 29 nahi. Fit hone wala pehla lakshya 30 hai.

**Time complexity:** O(n · log(max a)). Har ek O(n) ke lagbhag `log2(10^9) ≈ 30` checks, `n = 10^5` ke liye lagbhag `3 · 10^6` steps.

**Space complexity:** dibbon ke liye O(n).

Dilchasp observations:

- **Minimise the maximum = first true.** "Sabse bada dibba jitna ho sake chhota" ban jaata hai "kya har dibba zyada se zyada `x` ho sakta hai?", aur yes jawab se shuru hokar upar jaate hain.
- **Lakshya fix karne se plan saaf ho jaata hai.** `x` pata ho to har dibba `x` ke tukdon me alag hota hai. `x` ke bina 1 dibba bhi mushkil hai, jaisa aadha karne wala greedy dikhata hai.
- **Pehle dibbe gino, phir splits.** `ceil(s / x)` dibbon ko `ceil(s / x) - 1` splits chahiye, jo `(s - 1) / x` hai. Ye ek formula sabse aam off-by-one se bachaata hai.
- **Dibbe aapas me asar nahi daalte.** Zaroori splits dibbon par ek seedha jod hain.
- **`lo = 1` sirf sahi nahi, surakshit bhi hai.** Ye division ko 0 se door rakhta hai.
- **Search kabhi plan nahi banati.** Wo sirf ginti hai. Plan, ek baar me `x` tukde alag karna, proof me maujood hai aur agar koi maange to baad me print ho sakta hai.
- **Muft me ek lower limit.** Ant me zyada se zyada `n + k` dibbe hone se, jawab kam se kam kul tukde divided by `n + k` hai, upar round karke. Kisi bhi output par pehla accha sanity check.

Humne kaise test kiya:

- Brute force ne, 1 se upar har lakshya try karte hue, har chhota test check kiya.
- `k = 0` check karta hai ki jawab sabse bada dibba hai.
- Kul tukdon minus `n` ke barabar `k`, aur usse bahut upar, jawab 1 check karte hain, aur `lo = 0` ko pakadte hain.
- Dibbe ko theek divide karne wale lakshya, Sample 1 jaise, `s / x` ko pakadte hain.
- 2 splits ke saath 9 ka 1 dibba aadha karne ka jaal dikhata hai; 1 tukde ke dibbe check karte hain ki wo kabhi split nahi hote.
- `1.75 · 10^13` ke paas `k` ke saath `10^9` tak tukdon ke 70000 dibbe `int` ginti ko pakadte hain.
- `10^6` tak ke jawab wale 10^5 dibbe har lakshya try karne ko pakadte hain.

Aam galtiyan:

- `(s - 1) / x` ki jagah `s / x` splits ginna.
- Search 0 se shuru karna, ya `mid` aise nikaalna ki wo 0 tak pahunch sake.
- Splits `int` me ginna, ya `k` ko `int` me padhna.
- Sabse bade dibbe ko greedy se aadha karna.
- "First true" sawaal ke liye "last true" wala update likhna.

Is chapter ki related problems: `ration-packet-size` (wahi ceiling ginti, alag kahaani aur limit ke saath), `chapter-split-for-k-readers` (sabse bada block minimise karna, par blocks lagaatar hone chahiye, to check ek greedy walk hai) aur `new-poles-shortest-gap` (gaps me poles jodna gaps ko split karna hai, aur har gap ki ginti wahi `(g - 1) / x` hai).

Interview follow-ups:

- **Agar ek split ek baar me 3 dibbe bana sake?** Aisa har split 2 dibbe jodta hai, to jis dibbe ko `c` dibbe banna hai use `ceil((c - 1) / 2)` splits chahiye. Search nayi ginti ke saath wahi hai.
- **Agar har dibbe ki split ki apni keemat ho?** Tab budget paison me hai, aur check `sum of cost[i] · (a[i] - 1) / x ≤ budget` hai. Abhi bhi monotone, abhi bhi binary search.
- **Agar hume aakhri dibbe bhi print karne hon?** `x` dhoondho, phir har dibbe se ek baar me `x` tukde alag karo. Ye `O(n + total boxes)` hai.
- **Kya heap bina binary search ke ye kar sakta hai?** Haan: har dibbe ko hisson ki ek ginti `p[i]` do, 1 se shuru, aur `k` baar us dibbe ko ek hissa aur do jiska `ceil(a[i] / p[i])` sabse bada hai. Ye sahi hai par O(k log n), aur `k` `10^14` ho sakta hai.
- **Agar splits dibbe ko sirf 2 barabar aadhon me kaat sakein (sizes me zyada se zyada 1 ka farq)?** Tab har dibbe ka plan fix hai aur pahunchne layak sizes ab har `x` nahi. Poochho, kyunki ye problem badal deta hai.

**Revision card:** decision `(a[1] - 1) / x + ... + (a[n] - 1) / x <= k`; monotone kyunki bada lakshya kabhi zyada splits nahi maangta; `1..max(a)` par "first true", shuru me `ans = max(a)` ke saath; kabhi `lo = 0` nahi; `k` par cap wali 64-bit ginti; O(n) ke lagbhag 30 checks.

**Jab kisi choice ko step dar step plan karna mushkil ho, to pehle lakshya fix karo: agar fixed lakshya best plan ko saaf kar deta hai aur dheela lakshya kabhi mushkil nahi hota, to lakshya par binary search karo.**
