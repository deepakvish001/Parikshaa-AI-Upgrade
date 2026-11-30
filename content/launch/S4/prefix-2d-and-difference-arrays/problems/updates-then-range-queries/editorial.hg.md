## Samasya

**`n` shelves hain jin par `a[1..n]` packets hain. Pehle `m` vans aati hain, har van shelf `l` se `r` tak har shelf par `x` packets jodti hai. Phir `q` sawaal aate hain, har sawaal shelf `l` se `r` tak ke kul packets poochhta hai. Har total print karo.**

```
Input:
5 2 2
4 0 7 2 5
1 3 2
2 5 3
2 4
1 5

Output:
22
36
```

Pehli van shelf 1 se 3 par 2 jodti hai, doosri shelf 2 se 5 par 3. Shelves `6, 5, 12, 5, 8` par khatam hote hain. Shelf 2 se 4 me `5 + 12 + 5 = 22` hain, aur saare 5 shelves me `6 + 5 + 12 + 5 + 8 = 36`.

## Samasya samjho

Turant code par mat koodo. Ye problem lesson ke 2 ideas ko jodta hai, aur lagbhag har galti inme se sirf 1 use karne se aati hai. To pehle hisson ke naam rakhte hain.

- **Subah ka stock:** `a[i]`, kisi bhi van ke aane se pehle shelf `i` ke packets.
- **Vans, har ek ek range update:** "shelf `l` se `r` tak har shelf par `x` jodo". 1 van `n` shelves tak chhoo sakti hai.
- **Sawaal, har ek ek range sum:** "shelf `l` se `r` tak kitne packets?", **saari vans ke baad** ke stock ke baare me.
- **Kram fix hai:** har van har sawaal se pehle aati hai. 2 sawaalon ke beech koi van nahi aati. Statement ka ye sabse zaroori vaakya hai, aur poora hal isi par tika hai.

Ye raha Sample 1, shelf-ba-shelf:

| shelf | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| a (subah) | 4 | 0 | 7 | 2 | 5 |
| van 1: 1..3 par +2 | +2 | +2 | +2 | | |
| van 2: 2..5 par +3 | | +3 | +3 | +3 | +3 |
| final stock | 6 | 5 | 12 | 5 | 8 |

Sawaal "shelf 2 se 4" aakhri row ko shelf 2 se shelf 4 tak jodta hai: `5 + 12 + 5 = 22`. Ye subah wali row **nahi** jodta (`0 + 7 + 2 = 9`), kyunki auditor vans ke baad aata hai.

> **Note:** Interview me, updates aur sawaalon wale problem me pehli baat ye poochho: "kya ye mix ho sakte hain?". Agar saare updates pehle aate hain, to 2 prefix tricks kaafi hain. Agar koi update 2 sawaalon ke beech aa sakta hai, to alag tool chahiye (Fenwick tree ya segment tree). Wahi kaam, 1 niyam badla, aur problem alag ho gaya.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, m, q and a[1..n] -> record m vans -> build something in O(n) -> answer each (l, r) in O(1) -> print q lines
```

### Input ke baare me sawaal

- Kitne shelves? **1 se 2 · 10^5 tak.**
- Kitni vans? **1 se 2 · 10^5 tak.** Har van kam se kam 1 shelf dhakti hai.
- Kitne sawaal? **1 se 2 · 10^5 tak.**
- Subah ka stock kitna bada? **Har shelf par 0 se 10^9 packets.** Shelf khaali bhi shuru ho sakta hai.
- Van kitni badi? **Har shelf par 1 se 10^4 packets.** Van kabhi packets nahi uthaati.
- Kya 2 vans same shelves dhak sakti hain? **Haan.** Wo barabar ho sakti hain, overlap kar sakti hain, chhoo sakti hain ya door ho sakti hain. Har van baaki ke upar jodti hai.
- Kya van aakhri shelf par khatam ho sakti hai? **Haan,** `r = n` allowed hai. Difference array ke liye ye yaad rakho.

### Output ke baare me sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Kya jawab 0 ho sakta hai? **Haan,** jab sawaal ke shelves khaali shuru hon aur koi van unhe na chhoo paaye.
- Jawab kitna bada ho sakta hai? 1 shelf `10^9 + 2 · 10^5 · 10^4 = 3 · 10^9` packets par khatam ho sakta hai. Ye akela hi `2,147,483,647` se upar hai, jo sabse bada `int` hai. Saare `2 · 10^5` shelves ka sawaal `6 · 10^14` tak pahunch sakta hai. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab kaam pata hai. Chalo hal dhoondte hain.

## Hal tak pahuncho

Pehle kuch sawaal haath se hal karte hain.

**Example 1:** Sample 1, `a = 4 0 7 2 5`, vans `(1, 3, 2)` aur `(2, 5, 3)`, sawaal `(2, 4)` aur `(1, 5)` → `22` aur `36`.

**Kyun ye example?** 2 vans shelf 2 aur 3 par overlap karti hain, to un shelves ko dono milti hain. Shelf 1 ko sirf pehli van milti hai aur shelf 4 aur 5 ko sirf doosri. Beech ka ek sawaal aur poori row ka ek sawaal prefix sum ke dono siron ko jaanchte hain.

**Example 2:** Sample 2, `a = 1 1 1 1`, vans `(4, 4, 5)`, `(1, 4, 1)`, `(2, 3, 10)`, sawaal `(4, 4)`, `(1, 1)`, `(1, 4)` → `7`, `2`, `33`.

**Kyun ye example?** 2 vans shelf `n = 4` par khatam hoti hain. Difference array me jo van `r` par khatam hoti hai wo `d[r + 1]` me likhti hai, aur yahan wo `d[5]` hai, aakhri shelf se 1 jagah aage. Agar array me sirf `n + 1` slots hain, to ye write bounds ke bahar jaata hai. 1 shelf wale sawaal `l = r` jaanchte hain.

**Example 3:** Sample 3, `a = 0 0 0`, vans `(2, 2, 4)` do baar aur `(1, 3, 1)`, sawaal `(1, 3)` aur `(2, 3)` → `11` aur `10`.

**Kyun ye example?** Wahi van do baar aati hai, to uska asar do baar judna chahiye, aur 1 shelf ki van (`l = r`) `d[l]` aur `d[l + 1]` ek dusre ke bilkul paas likhti hai. Shelves khaali shuru hote hain, to vans ko bhoolne wala solution `0` aur `0` print karta hai.

Chalo Example 1 shuru se haath se karte hain. Pehle vans, ek-ek shelf par lagaakar:

- Subah: `4, 0, 7, 2, 5`.
- Van `(1, 3, 2)`: shelf 1, 2, 3 me 2 badhte hain: `6, 2, 9, 2, 5`.
- Van `(2, 5, 3)`: shelf 2, 3, 4, 5 me 3 badhte hain: `6, 5, 12, 5, 8`.

Phir sawaal, final stock jodkar:

- `(2, 4)`: `5 + 12 + 5 = 22`.
- `(1, 5)`: `6 + 5 + 12 + 5 + 8 = 36`.

Observations:

- **Sawaal sirf final stock dekhte hain.** Aakhri van ke jaane ke baad itihaas maayne nahi rakhta. Sirf 5 final numbers rakhte hain.
- **To kaam 2 layers me bant jaata hai.** Layer 1: subah ke stock aur vans ko final stock me badlo. Layer 2: final stock par range sums ka jawab do.
- **Layer 2 classic prefix sum hai.** Ek baar `pre[i] = fin[1] + ... + fin[i]` banao, phir har sawaal `pre[r] - pre[l - 1]` hai.
- **Layer 1 classic difference array hai.** Har van ek range update hai, aur jab tak saari vans na aa jaayein hume kisi shelf ki value nahi chahiye. Difference array theek isi waqt chamakta hai.

**Pehle ek galat mod.** Sawaal range sums hain, to haath seedha `a` par prefix sum likh deta hai aur turant `pre[r] - pre[l - 1]` jawab deta hai. Example 1, sawaal `(2, 4)` par ye `0 + 7 + 2 = 9` deta hai. **Par ye galat jawab hai!** Jawab 22 hai. Vans padhi gayin aur phir bhula di gayin. **Sabak: prefix sum us array ke sawaalon ka jawab deta hai jis par wo bana hai. Use us array par banao jiske baare me sawaal hai, yahan vans ke baad ka stock.**

**Doosra galat mod.** Ab haath ko lesson ka difference array yaad aata hai: `d[l] += x`, `d[r + 1] -= x`. Use ye bhi pata hai ki range sums prefix sums se aate hain. To wo `d` ka 1 prefix sum leta hai aur range ke subah wale total me `d[l] + ... + d[r]` jod deta hai. Example 1 par `d` ka van wala hissa `d[1] = 2`, `d[2] = 3`, `d[3] = 0`, `d[4] = -2`, `d[5] = 0` hai, to `(2, 4)` ke liye wo `3 + 0 - 2 = 1` jodta hai aur `9 + 1 = 10` print karta hai. **Par ye galat jawab hai!** `d[l] + ... + d[r]` "shelf `l..r` par jude packets" nahi hai. `d` ka 1 prefix sum `add[i]` deta hai, **1** shelf `i` par jude packets. To `d[l] + ... + d[r] = add[r] - add[l - 1]`: 2 shelves ka antar. **Saare** shelves `l..r` par jude packets ke liye `add` ka sum chahiye, jo pehle ke upar ek doosra prefix sum hai. **Sabak: difference array ko values banne ke liye 1 prefix pass chahiye. Un values ke range sum ke liye 1 aur pass. Layers gino.**

### Brute force

Seedha tareeka kahani ke saath chalta hai: har van uske shelves par lagao, phir har sawaal jodo.

```
stock = a
for each van (l, r, x):
    for i = l .. r: stock[i] += x
for each question (l, r):
    total = 0
    for i = l .. r: total += stock[i]
    print total
```

Ye saaf sahi hai: pehle loop ke baad `stock` final stock hai, aur doosra loop theek shelf `l` se `r` tak jodta hai. 64-bit `stock` aur `total` ke saath ye kabhi overflow nahi hota.

Ye kitna dheema hai? Har van aur har sawaal `n` shelves tak chal sakta hai. Limits par ye `(m + q) · n = 4 · 10^5 · 2 · 10^5 = 8 · 10^10` steps hain. Hamare sabse bade tests bhi, jinhe 900 KB me fit hona hai, `5 · 10^4` vans aur sawaal rakhte hain jo har ek lagbhag saare `2 · 10^5` shelves dhakte hain: lagbhag `10^10` steps. Java version 2 second ki limit ke saamne 8 second se zyada leta hai. Chhote tests ke liye ye accha checker hai.

Barbaadi kahan hai? Lambai `L` ki van `L` steps leti hai, par wo tasveer sirf 2 jagah badalti hai: jahan shuru hoti hai aur jahan rukti hai. Aur lambai `L` ka sawaal `L` steps leta hai, par prefix sum use 2 numbers se jawab de sakta hai. Dono loops wo kaam karte hain jo lesson ki 2 tricks O(1) me karti hain.

### Optimal

Har layer ek baar karo, us kram me jis me input dete hai.

**Step 1: har van ko O(1) me likho.** Size `n + 2` ka `d` banao, sab 0. Van `(l, r, x)` ke liye:

```
d[l]     += x     the extra x starts at shelf l
d[r + 1] -= x     and stops after shelf r
```

Size `n + 2` isliye hai kyunki shelves 1 se `n` tak hain aur `r = n` wali van `d[n + 1]` likhti hai. Wo slot kabhi shelf ki tarah padha nahi jaata, wo bas code ko `if` se bachata hai.

**Step 2: shelves par 1 pass.** `d` ka running sum `add` rakho. Shelf `i` par `add = d[1] + ... + d[i]`, jo shelf `i` ko dhakne wali saari vans ka kul `x` hai. Phir:

```
add    += d[i]
fin[i]  = a[i] + add
pre[i]  = pre[i - 1] + fin[i]
```

Yahan 2 layers milti hain: `d` ka running sum final stock banata hai (layer 1), aur `fin` ka running sum sawaalon ke liye prefix array banata hai (layer 2). Dono prefix sums hain. Pehla difference array ka prefix sum hai, doosra values ka prefix sum.

**Step 3: har sawaal O(1) me.**

```
answer(l, r) = pre[r] - pre[l - 1]
```

Chalo Example 1 chalaate hain. Vans likhti hain:

- Van `(1, 3, 2)`: `d[1] += 2`, `d[4] -= 2`.
- Van `(2, 5, 3)`: `d[2] += 3`, `d[6] -= 3`.

Phir shelves par pass:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[i] | - | 4 | 0 | 7 | 2 | 5 | - |
| d[i] | - | 2 | 3 | 0 | -2 | 0 | -3 |
| add | - | 2 | 5 | 5 | 3 | 3 | - |
| fin[i] | - | 6 | 5 | 12 | 5 | 8 | - |
| pre[i] | 0 | 6 | 11 | 23 | 28 | 36 | - |

- `(2, 4)`: `pre[4] - pre[1] = 28 - 6 = 22`.
- `(1, 5)`: `pre[5] - pre[0] = 36 - 0 = 36`.

Dono haath wale run se milte hain. Dhyaan do ki `d[6] = -3` likha jaata hai par kabhi padha nahi jaata: loop shelf 5 par ruk jaata hai. Ye us van ka "ruko" nishaan hai jo row ke ant tak chalti hai.

Example 2 bhi chalaane laayak hai, kyunki 2 vans aakhri shelf par rukti hain. `a = 1 1 1 1`. Van `(4, 4, 5)` likhti hai `d[4] += 5`, `d[5] -= 5`. Van `(1, 4, 1)` likhti hai `d[1] += 1`, `d[5] -= 1`. Van `(2, 3, 10)` likhti hai `d[2] += 10`, `d[4] -= 10`. To `d[1..5] = 1, 10, 0, -5, -6`. Running sum `add = 1, 11, 11, 6` deta hai, aur `fin = 2, 12, 12, 7`, aur `pre = 2, 14, 26, 33`. Sawaal `(4, 4)` hai `33 - 26 = 7`, `(1, 1)` hai `2 - 0 = 2`, aur `(1, 4)` hai `33 - 0 = 33`. `d[4] = -5` dekho: ye usi shelf par 1 van ki shuruaat (`+5`) aur doosri ka ant (`-10`) hai. Difference array ko fark nahi padta; wo bas nishaan jodta hai.

**Ek tasveer jo madad karti hai.** Har van ko shelves ke saath bichhi tape ki ek patti socho. Difference array har patti ke sirf 2 sire likhta hai: "+x yahan shuru" aur "-x iske baad". `add` ke saath baayen se daayen chalna aisa hai jaise row ke saath chalte hue gin rahe ho ki abhi tumhare upar kitni tape hai: patti shuru ho to jodo, khatam ho to ghatao. Doosra running sum, `pre`, us sab ka hisaab hai jiske paas se tum guzar chuke ho. Sawaal 1 subtraction se us hisaab ka ek tukda kaat leta hai.

> **Note:** Dono layers wahi 1-line idea hain, running sum, do baar lagaaya. Difference array hi wo cheez hai jo pehle running sum ko totals ki jagah values dilwaata hai. Agar kabhi uljhan ho, to har array se poochho: "ye nishaan hai, value hai, ya total?" `d` me nishaan hain, `fin` me values, `pre` me totals. Sawaal ko totals chahiye.

**C++.**

```cpp
vector<long long> d(n + 2, 0);
// for each van (l, r, x):
d[l] += x;
d[r + 1] -= x;
// after all the vans:
vector<long long> fin(n + 1, 0), pre(n + 1, 0);
long long add = 0;
for (int i = 1; i <= n; i++) {
    add += d[i];
    fin[i] = a[i] + add;
    pre[i] = pre[i - 1] + fin[i];
}
// for each question (l, r):
long long ans = pre[r] - pre[l - 1];
```

Sab kuch `long long` hai. Akela `add` zyada se zyada `2 · 10^9` rehta hai aur bas `int` me fit ho jaata, aur `fin` `3 · 10^9` tak pahunch sakta hai, jo fit nahi hota. `pre` `6 · 10^14` tak jaata hai. Sab ke liye 64 bits ki koi keemat nahi, aur sawaal hi khatam.

**Java.**

```java
long[] d = new long[n + 2];
// for each van (l, r, x):
d[l] += x;
d[r + 1] -= x;
// after all the vans:
long[] fin = new long[n + 1], pre = new long[n + 1];
long add = 0;
for (int i = 1; i <= n; i++) {
    add += d[i];
    fin[i] = a[i] + add;
    pre[i] = pre[i - 1] + fin[i];
}
// for each question (l, r):
long ans = pre[r] - pre[l - 1];
```

`new long[n + 2]` zeros se bhara shuru hota hai, to `d`, `fin` aur `pre[0]` bina extra loop ke sahi shuru hote hain. Java me `int` overflow crash nahi hota: wo ghoom jaata hai aur chupchaap galat number print karta hai, aksar negative.

**Ye sahi kyun hai?** Ek fix shelf `i` ke liye 1 van `(l, r, x)` dekho. Wo `d[l]` me `x` aur `d[r + 1]` me `-x` jodti hai. `add = d[1] + ... + d[i]` me `+x` tab gina jaata hai jab `l ≤ i`, aur `-x` tab jab `r + 1 ≤ i`. To van theek tab `x` deti hai jab `l ≤ i ≤ r`, warna 0. Saari vans par jodne se, shelf `i` par `add` un saari vans ka total hai jo shelf `i` ko dhakti hain, to `fin[i]` sacha final stock hai. Phir `pre[r] - pre[l - 1]` usual telescoping se `fin[l] + ... + fin[r]` hai: pehle `l - 1` terms cut jaate hain.

**Kram wala niyam itna zaroori kyun hai.** Step 2 poora `d` ek baar, baayen se daayen padhta hai. Agar koi van kuch sawaalon ke baad aati, to un sawaalon ka jawab van ke `d` me aane se pehle dena padta, aur agle sawaalon ka baad me. Hume har van ke baad `fin` aur `pre` dobara banane padte, jo har van ka O(n) hai, brute force jitna dheema. Statement vaada karta hai ki saari vans pehle aati hain, to 1 pass kaafi hai. Wahi vaada asal me is problem ka vishay hai.

**Complexity boxes.** Brute force O((m + q) · n) hai. Ab har van O(1) hai, shelves par pass O(n) hai, aur har sawaal O(1), to O(n + m + q). Isse behtar nahi ho sakta, kyunki kam se kam saare `n + 3m + 2q` numbers padhne hi hain.

## Code likho

Agar 2 layers aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `d` ka size `n + 2` hai, taaki `r = n` hone par `d[r + 1]` safe ho?
- Kya har van 2 writes se likhi gayi hai, bina loop ke?
- Kya shelves par pass **saari** vans padhne ke baad hi shuru hota hai?
- Kya `fin[i] = a[i] + add` hai, subah ke stock ke saath?
- Kya `pre` ka size `n + 1` hai `pre[0] = 0` ke saath, aur jawab `pre[r] - pre[l - 1]` hai, `l - 1` ke saath, `l` nahi?
- Kya `d`, `add`, `fin` aur `pre` sab 64-bit hain?
- Kya input tez padha jaata hai, aur `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me `2 · 10^5` shelves aur `5 · 10^4` tak vans aur sawaal hain, lagbhag 900 KB input. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (ek `BufferedReader` aur `StringTokenizer`), aur dono print karne se pehle poora output 1 string me banaate hain.

**Brute force se test karo.** Ek chhota script jo `n`, `m` aur `q` 10 tak ke random inputs banaata hai, fast solution aur brute force chalaata hai, aur pehle fark par ruk jaata hai, zyaadatar galtiyan turant pakad leta hai. Wo chhoota `a[i]`, `pre[l - 1]` ki jagah `pre[l]`, aur "1 layer kam" wala sum kuch hi koshishon me pakad leta hai. Chhota `d` wo tab tak nahi pakdega jab tak koi van shelf `n` par na ruke, to `r = n` jaan-boojhkar daalo; hamare hidden tests daalte hain. `int` overflow bhi wo nahi pakdega, kyunki chhote inputs ke totals chhote hote hain. Uske liye jaan-boojhkar bade values wala test chahiye.

**Overflow kaisa dikhta hai.** Us test me jahan `5 · 10^4` shelves me se har ek par `10^9` packets hain aur `2 · 10^4` vans sab par `10^4` jodti hain, sawaal `(1, n)` ka jawab `60000000000000` hai. `int` wala Java solution aisa number print karta hai jiska isse koi lena-dena nahi, kabhi negative. Na kuch crash hota hai, na koi warning.

[[code-tabs]]

C++ aur Java code step-by-step milte hain: subah ka stock padho, har van 2 writes se likho, 1 loop me `fin` aur `pre` banao, phir har sawaal 1 subtraction se. C version `fin` array chhod deta hai aur `a[i] + add` seedha `pre[i]` me jodta hai, kyunki `fin[i]` dobara kabhi nahi chahiye. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak har poora number exact rakhte hain; hamare totals `6 · 10^14` se neeche rehte hain, to wahan plain numbers safe hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhenge 2 vans `d` me apne nishaan likhti hain, phir shelves par pass nishaanon ko final stock aur prefix totals me badalta hai, aur phir har sawaal 1 subtraction se hal hota hai.

[[visual:shelf-totals-dry-run]]

Vans `d[1] = 2`, `d[4] = -2`, `d[2] = 3` aur `d[6] = -3` karti hain. Pass final stock `6, 5, 12, 5, 8` aur `pre = 6, 11, 23, 28, 36` deta hai. Sawaal `28 - 6 = 22` aur `36 - 0 = 36` dete hain.

**Time complexity:** har van O(1), shelves par pass O(n), har sawaal O(1), to kul O(n + m + q). `n = m = q = 2 · 10^5` ke liye ye lagbhag `6 · 10^5` simple steps hain, brute force ke `8 · 10^10` tak ke saamne.

**Space complexity:** `a`, `d`, `fin` aur `pre` ke liye O(n). Sawaalon ke liye sirf `pre` chahiye, to `fin` chhoda ja sakta hai, jaisa C version karta hai.

Dilchasp observations:

- **Difference array aur prefix sum 1 tool ke 2 sire hain.** Differences lena values ko nishaanon me badalta hai; running sum nishaanon ko waapas values me. Yahan hum running sum do baar lagaate hain: ek baar nishaanon se values, ek baar values se totals.
- **Offline chaabi ka shabd hai.** Saare updates saare sawaalon se pehle, isse har layer ek baar chalti hai. Inhe mix karo aur problem poori badal jaati hai.
- **Van ki keemat 2 writes hai, lambai kuch bhi ho.** Isi liye `10^10` steps `10^6` se neeche aa jaate hain.
- **`d[n + 1]` slot ek muft safety net hai.** Shelf `n` par rukne wali vans ise likhti hain aur ye kabhi padha nahi jaata. 1 extra slot hot loop se ek `if` hata deta hai.
- **Har layer size badha sakti hai.** 1 shelf lagbhag `3 · 10^9` me fit hota hai, shelves ka total lagbhag `6 · 10^14` me. Type sabse badi printed layer me fit hona chahiye.

Humne kaise test kiya:

- Brute force ne, jo vans shelf-ba-shelf lagaata hai, har chhota test jaancha.
- Har sample aur zyaadatar random tests subah ke stock se jawab dena pakadte hain.
- Overlap karti ya chhooti vans, aur unhe kaatte sawaal, "1 layer kam" wala sum `d[l] + ... + d[r]` pakadte hain.
- Shelf `n` par rukti vans `d` ka size jaanchti hain; 1 shelf ke sawaal `l = r` jaanchte hain; shelf 1 se shuru sawaal `pre[0]` jaanchte hain.
- `10^9` wale shelves aur `10^4` ki vans totals ko lagbhag `6 · 10^13` tak le jaate hain, jo `int` pakadta hai.
- `2 · 10^5` shelves aur `5 · 10^4` vans aur sawaal jo lagbhag har shelf dhakte hain O((m + q) · n) loops pakadte hain.

Aam galtiyan:

- Subah ke stock se jawab dena, ya vans jodna par `a[i]` bhool jaana.
- 1 prefix pass ke baad `d[l] + ... + d[r]` jodna, jo 1 layer kam reh jaata hai.
- `d` ka size `n + 1` rakhna, taaki `r = n` wali van ant ke paar likhe.
- `pre[l - 1]` ki jagah `pre[l]` lena, jo jawab se shelf `l` gira deta hai.
- `pre` (ya `fin`) ko 32-bit `int` me rakhna.

Is chapter ke related problems: `bus-route-boarding` (akele range updates ke liye difference array), `salary-hike-rounds` (bahut se range updates, phir final values), aur `paint-then-rectangle-sums` (wahi 2 layers 2D me: 2D difference array, phir 2D prefix sum).

Interview follow-ups:

- **Agar sawaal aur vans mix hon to?** Tab 1 pass kaafi nahi. Range update aur range sum wala Fenwick tree lo (2 trees, ek `d[i]` ka aur ek `i · d[i]` ka), har van aur har sawaal O(log n) me.
- **Agar saari vans ke baad sirf 1 sawaal aaye to?** Tab layer 2 ki zaroorat nahi: `d` par 1 running sum aur `l..r` par seedha loop kaafi hai. Prefix array sirf bahut se sawaalon par kaam aata hai.
- **Agar van packets utha bhi sake (`x < 0`) to?** Wahi code chalta hai: nishaan aur sums signs ki parwaah nahi karte. Bas output ab negative ho sakta hai, aur type ki seemayein badalti hain.
- **Agar shelves grid me hon aur van ek rectangle bhare to?** Har van ke 4 nishaanon wala 2D difference array lo, final grid ke liye 2D running sum, phir rectangle sawaalon ke liye 2D prefix sum. Wahi 2 layers, 2D me.
- **Agar `n` `10^9` ho par sirf `2 · 10^5` vans hon to?** Sirf wo shelves maayne rakhte hain jahan koi van shuru ya khatam hoti hai. Un points ko sort karo, compress karo, aur unke beech ke gaps par wahi 2 layers chalao.

**Revision card:** vans → `d[l] += x`, `d[r + 1] -= x` (size `n + 2`); 1 pass: `add += d[i]`, `fin[i] = a[i] + add`, `pre[i] = pre[i - 1] + fin[i]`; jawab `pre[r] - pre[l - 1]`; O(n + m + q); 64-bit; saari vans saare sawaalon se pehle.

**Jab saare updates saare sawaalon se pehle aayein, to layers gino: 1 running sum difference array ko values me badalta hai, aur 1 aur values ko jawabon me.**
