## Samasya

**`n` bundles diye hain jinke wazan `w[1..n]` ek fixed line order me hain, aur `d` din. Wo sabse chhoti tempo capacity `C` dhoondho jisme, line ke aage se order me load karke aur har din 1 trip lagakar, har bundle `d` din ke andar pahunch jaaye.**

```
Input:
7 3
6 2 9 4 3 8 5

Output:
16
```

`C = 16` ke saath din 1 `6 + 2 = 8` le jaata hai (9 jodne se 17 ho jaata), din 2 `9 + 4 + 3 = 16` le jaata hai, aur din 3 `8 + 5 = 13`. Ye 3 din hain. `C = 15` ke saath din `6 + 2`, `9 + 4`, `3 + 8` aur `5` hain: 4 din, 1 zyada. To 16 jawab hai.

## Samasya samjho

Turant code par mat koodo. Pehle samjhte hain ki **1 fixed capacity ke liye 1 din me kya hota hai**.

Line ka order badal nahi sakta. To har din line me **ek doosre ke bagal wale bundles ka block** leta hai: din 1 bundles 1 se kisi `j` tak leta hai, din 2 `j + 1` se kisi `k` tak, aur aise hi. Trips line ko `d` ya kam lagaatar groups me kaat-ti hain, aur har group ka wazan zyada se zyada `C` hona chahiye.

Sanjay 1 din me kaise load karta hai? Statement kehta hai wo "jab tak total `C` ke andar rahe" load karta hai: wo agla bundle jodta rehta hai jab tak wo fit ho, aur tabhi nikalta hai jab wo fit na ho. To fixed `C` ke liye din poori tarah tay hain. Hum unhe 1 pass me gin sakte hain:

```
days = 1, load = 0
for each bundle x in line order:
    if load + x > C: days = days + 1, load = x     // tempo leaves, x waits for a new day
    else:            load = load + x
```

Kya ye greedy loading capacity `C` ke tempo ko use karne ka **sabse accha** tareeka bhi hai? Haan, aur jawab ke liye ye maayne rakhta hai. Jo bundle abhi fit hota hai use chhod dena kabhi madad nahi karta: agla din bas line me aur peeche se shuru hoga. Har din jitna fit ho utna lena har din ke baad kisi bhi doosre plan jitna aage pahunchta hai, to ye sabse kam din leta hai. To "kya capacity `C` `d` din me khatam kar sakti hai?" ka jawab theek isi ginti se milta hai.

Ek chhote case par dekho. Example 1 aur `C = 16` lo. Greedy din 1 par `6 2` leta hai. Maan lo koi plan din 1 par sirf `6` le, aur 2 ko chhod de. Tab din 2 ko `2` se shuru karna padta hai, aur `2 + 9 + 4 = 15` ke baad 3 fit nahi hota, to din 2 greedy plan se 1 bundle pehle khatam hota hai, aur din 3 ko `3 8 5 = 16` le jaana padta hai, bilkul bhara hua. Phir bhi 3 din, aur koi jagah nahi bachi. Kam lene se kabhi din nahi bachta; bas agla din peeche se shuru hota hai. Isliye check ko alag alag plans aazmaane ki zaroorat nahi: 1 greedy pass kaafi hai.

Ab wo details jo output tay karti hain:

- **Sabse bhaari bundle fit hona chahiye.** Bundle toda nahi ja sakta, to `C ≥ max(w)`. Usse chhota tempo us bundle ko kabhi nahi le ja sakta.
- **1 din sab le ja sakta hai.** `C = sum(w)` ke saath pehli trip poori line le leti hai. To jawab hamesha maujood hai, aur wo `max(w)` aur `sum(w)` ke beech hai.
- **`d` se kam din theek hain.** "`d` din ke andar" ka matlab zyada se zyada `d`.
- **`d` `n` se bada ho sakta hai.** Tab faltu din bas use nahi hote.

Solution ka dhaancha, use jaanne se pehle:

```
for a capacity C: count the days greedily -> compare with d -> find the smallest C that passes
```

### Input ke baare me sawaal

- Kitne bundles? **1 se 5 · 10^4 tak.**
- Kitne bhaari? **Har ek 1 se 10^4 kilo.**
- Kitne din? **1 se 10^5 tak, shayad `n` se zyada.**
- Total kitna bada ho sakta hai? **5 · 10^4 · 10^4 = 5 · 10^8,** jo 32-bit `int` me fit hota hai (limit lagbhag 2.1 · 10^9 hai). To is problem me `int` safe hai; `chapter-split-for-k-readers` me nahi hoga.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan,** `sum(w)` hamesha kaam karta hai.
- Sabse chhota mumkin jawab kya hai? **`max(w)`,** jaise jab `d ≥ n`.
- Kya kai outputs sahi ho sakte hain? **Nahi.** Hum kaam karne wali sabse chhoti capacity print karte hain.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7, d = 3`, wazan `6 2 9 4 3 8 5` → `16`.

**Kyun ye example?** Jawab `max(w) = 9` aur `sum(w) = 37` ke theek beech me hai, aur capacity 15 sirf 1 din se fail hoti hai. Ye greedy loading dikhata hai: din 1 par `6 + 2` ke baad 9 fit nahi hota, to wo intezaar karta hai.

**Example 2:** `n = 4, d = 1`, wazan `5 1 7 2` → `15`.

**Kyun ye example?** 1 din ke saath sirf ek plan hai, sab kuch le kar 1 trip, to jawab `sum(w)` hai, range ka bilkul upar wala sira. Jis search ka `hi` `sum(w)` se neeche hai wo ise chhod deta hai.

**Example 3:** `n = 4, d = 6`, wazan `3 10 2 4` → `10`.

**Kyun ye example?** Bundles se zyada din hain, to din problem nahi hain. Sabse bhaari bundle problem hai: jawab `max(w)` hai, range ka bilkul neeche wala sira. Jo search `max(w)` se neeche shuru hota hai aur ye check nahi karta ki har bundle fit hota hai, wo yahan galat hota hai.

Example 1 par kuch capacities ke liye din haath se ginte hain, sabse bhaari bundle se shuru karke:

| `C` | trips | days |
|---|---|---|
| 9 | 6 2, 9, 4 3, 8, 5 | 5 |
| 12 | 6 2, 9, 4 3, 8, 5 | 5 |
| 13 | 6 2, 9 4, 3 8, 5 | 4 |
| 15 | 6 2, 9 4, 3 8, 5 | 4 |
| 16 | 6 2, 9 4 3, 8 5 | **3** |
| 19 | 6 2 9, 4 3 8, 5 | 3 |
| 23 | 6 2 9 4, 3 8 5 | 2 |
| 37 | all 7 bundles | 1 |

`C` badhne par dino ki ginti sirf ghatti hai (ya waisi rehti hai). To sawaal "zyada se zyada 3 din?" ke jawab **no, no, no, no, yes, yes, yes, yes** hain. Ek baar koi capacity kaam kar gayi, to har badi capacity kaam karti hai.

Observations:

- **Har din ek lagaatar block hai,** kyunki order fixed hai.
- **Fixed `C` ke liye greedy loading sabse kam din deti hai.**
- **`C` badhne par din kabhi nahi badhte.**
- **Jawab `max(w)..sum(w)` me hai,** aur dono sire jawab ho sakte hain (Examples 3 aur 2).

### Brute force

Seedha tareeka neeche se har capacity aazmata hai:

```
C = max(w)
while days(C) > d:
    C = C + 1
print C
```

Ye saaf sahi hai: ye kaam karne wali pehli capacity lautata hai. Ye hamesha rukta hai, zyada se zyada `sum(w)` par.

Ye kitna dheema hai? Jawab `sum(w)` jitna bada ho sakta hai, 5 · 10^8 tak (jab `d = 1`). Har capacity `n = 5 · 10^4` bundles ka ek pass leti hai. Ye `5 · 10^8 · 5 · 10^4 = 2.5 · 10^13` steps tak hai: ghante, seconds nahi. Ye hamara `brute.py` hai, sirf chhote tests par use hota hai.

### Optimal

"Sabse chhoti capacity kya hai?" ki jagah **decision question** poochho: **"Kya capacity `C` ka tempo sab kuch `d` din ke andar pahuncha sakta hai?"** Iska jawab hum greedy ginti se dete hain: `days(C) ≤ d`.

**Jawab monotone kyun hai?** Maan lo capacity `C` zyada se zyada `d` din me kaam karti hai. Dekho capacity `C + 1` kya plan banati hai. Din 1 par bada tempo kam se kam wahi bundles leta hai jo chhota, kyunki jo `C` me fit hua wo `C + 1` me bhi fit hota hai. Ab maan lo kisi din ke baad bada tempo line me chhote jitna ya usse aage hai. Agle din wo usi jagah se ya aage se shuru karta hai, aur jo block `C` me fit hota hai wo `C + 1` me bhi fit hota hai, to wo phir kam se kam utna aage pahunchta hai. To har din ke baad bada tempo kabhi peeche nahi hota. Isliye wo line zyada se zyada utne hi dino me khatam karta hai: `days(C + 1) ≤ days(C) ≤ d`. Seedhe shabdon me: **bade tempo ko kabhi ek extra din nahi chahiye.** Aur agar `C` fail hoti hai, to har chhoti capacity bhi fail hoti hai.

To `max(w)` se `sum(w)` tak `C` ke liye jawab `false, ..., false, true, ..., true` hain, aur hume **first true** chahiye.

**`lo` aur `hi` chunna.** `lo = max(w)`, kyunki koi chhota tempo sabse bhaari bundle le hi nahi ja sakta; aur `max(w)` khud jawab ho sakta hai (Example 3). `hi = sum(w)`, kyunki wo tempo din 1 par sab le jaata hai, to wo pakka kaam karta hai; aur wo jawab ho sakta hai (Example 2). Hum `ans = hi` se shuru karte hain, ek value jo hum jaante hain ki kaam karti hai.

`lo = max(w)` ki ek doosri wajah bhi hai. Hamari greedy ginti maan kar chalti hai ki har bundle khaali tempo par fit hota hai. Agar hum `C < max(w)` aazmaate, to line `load = x` bahut bade bundle ko tempo par rakh deti aur ginti bahut chhoti aati. `max(w)` se shuru karna check ko bina kisi extra test ke imaandaar rakhta hai.

Chapter ke template ke saath:

```
lo = max(w), hi = sum(w), ans = sum(w)
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if days(mid) <= d:      // mid works: remember it, try smaller
        ans = mid
        hi = mid - 1
    else:                   // mid is too small: the answer is bigger
        lo = mid + 1
print ans
```

Example 1 ko shuru se chalate hain, `lo = 9, hi = 37`:

- `mid = 9 + (37 - 9) / 2 = 23`. Trips `6 2 9 4`, `3 8 5`: 2 din ≤ 3. Kaam karti hai: `ans = 23`, `hi = 22`.
- `mid = 9 + (22 - 9) / 2 = 15`. Trips `6 2`, `9 4`, `3 8`, `5`: 4 din > 3. Bahut chhoti: `lo = 16`.
- `mid = 16 + (22 - 16) / 2 = 19`. Trips `6 2 9`, `4 3 8`, `5`: 3 din. Kaam karti hai: `ans = 19`, `hi = 18`.
- `mid = 16 + (18 - 16) / 2 = 17`. Trips `6 2 9`, `4 3 8`, `5`: 3 din. Kaam karti hai: `ans = 17`, `hi = 16`.
- `mid = 16`. Trips `6 2`, `9 4 3`, `8 5`: 3 din. Kaam karti hai: `ans = 16`, `hi = 15`.
- `lo = 16 > hi = 15`: ruko. 16 print karo.

29 capacities ki range ke liye 5 checks. 5 · 10^8 ki range ke liye lagbhag 29 checks kaafi hain.

**Ye sahi kyun hai?** Har pal, `lo` se neeche ki saari capacities fail hoti hain ye pata hai, `hi` se upar ki saari kaam karti hain ye pata hai, aur `ans` ab tak dekhi gayi kaam karne wali sabse chhoti hai. Jab loop rukta hai, `lo = hi + 1`: kuch anjaan nahi bachta, aur kaam karne wali pehli capacity `lo` hai, jo `ans` me rakhi aakhri value hai.

Ab lalchaane wale galat mod.

Pehla neeche wala sira hai. Bahut log aadat se `lo = 1` likhte hain, "sabse chhoti capacity 1 hai". Greedy ginti waisi hi rakhne par, Example 3 par capacity 4 trips `3`, `10`, `2`, `4` deti hai: 4 din ≤ 6, to 4 "kaam karti hai". **Par ye galat jawab deta hai!** 4 kilo ka tempo 10 kilo ka bundle nahi le ja sakta. Ginti ne `load = x` se 10 ko phir bhi tempo par rakh diya. Seekh: **range wahan se shuru honi chahiye jahan check sahi hai.** Ya to `max(w)` se shuru karo, ya check ko "nahi" lautaane do jab koi bundle `C` se bhaari ho.

Doosra galat mod din 0 se ginna hai. "Har baar tempo nikle to ek din jodo" natural lagta hai. Par aakhri trip us line ko kabhi trigger nahi karti, kyunki uske baad koi bundle nahi aata. 0 se shuru karna 1 din kam ginta hai, to bahut chhoti capacity kaam karti lagti hai. 1 se shuru karo: pehli trip bhi ek din hai.

Teesra galat mod `hi = sum(w) - 1` hai, is soch ke saath "sab kuch le kar 1 trip extreme case hai, jawab chhota hi hoga". `d = 1` ke saath extreme case hi akela case hai. Wahi sawaal poochho jo hamesha: **kya `hi` jawab ho sakta hai?** Yahan haan.

> **Note:** Jo check sirf range ke andar sahi hai wo theek hai, jab tak range kabhi usse bahar na jaaye. Yahan greedy ginti sirf `C ≥ max(w)` ke liye sahi hai. Isi wajah se `lo = max(w)`: bound aur check saath me design kiye gaye the.

**C++: greedy ginti aur first-true search.**

```cpp
int daysAt(const vector<int>& w, int cap) {
    int days = 1, load = 0;
    for (int x : w) {
        if (load + x > cap) {
            days++;
            load = x;
        } else {
            load += x;
        }
    }
    return days;
}

int lo = heaviest, hi = total;
int ans = hi;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (daysAt(w, mid) <= d) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
cout << ans << "\n";
```

**Java: wahi.**

```java
static int daysAt(int[] w, int cap) {
    int days = 1, load = 0;
    for (int x : w) {
        if (load + x > cap) {
            days++;
            load = x;
        } else {
            load += x;
        }
    }
    return days;
}

int lo = heaviest, hi = total;
int ans = hi;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (daysAt(w, mid) <= d) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
System.out.println(ans);
```

`heaviest` aur `total` padhte samay milte hain. `load + x` zyada se zyada `C + 10^4` hai, 5.1 · 10^8 se neeche, to yahan har jagah `int` kaafi hai.

## Code likho

Pehle sanity checks:

- Kya tum padhte samay `max(w)` aur `sum(w)` nikaalte ho?
- Kya dino ki ginti 1 se shuru hoti hai?
- Kya naya din tab shuru hota hai jab `load + x > C` (strictly bada), `load = x` ke saath?
- Kya range `lo = max(w)`, `hi = sum(w)` hai, aur `ans` `sum(w)` se shuru hota hai?
- "Kaam karti hai" par `ans = mid` aur `hi = mid - 1`; "bahut chhoti" par `lo = mid + 1`?

[[code-tabs]]

Saare 5 programs wazan padhte hain, `lo = max(w)` aur `hi = sum(w)` lete hain, aur us pehli capacity ke liye binary search karte hain jiski greedy din ginti zyada se zyada `d` ho. Check bundles par 1 pass hai. Totals 5 · 10^8 se neeche rehte hain, to C, C++ aur Java me 32-bit integers kaafi hain, aur JavaScript numbers exact hain. Java `In` reader se padhta hai.

## Jaancho aur seekho

Code ko Example 1 par chalaate hain aur range ko band hote dekhte hain.

[[visual:tempo-capacity-dry-run]]

Capacities 23, 19 aur 17 kaam karti hain, to `hi` girta rehta hai. 15 fail hoti hai, to `lo` 16 par koodta hai. 16 kaam karti hai, aur range khaali hai: jawab 16 hai.

**Time complexity:** O(n · log(sum(w))), jo **log(range) × 1 check ki keemat** hai. Range `sum(w) - max(w)` 5 · 10^8 se neeche hai, to lagbhag 29 checks, har ek `n ≤ 5 · 10^4` bundles ka 1 pass: lagbhag 1.5 · 10^6 steps.

**Space complexity:** wazan ke liye O(n).

Dilchasp observations:

- **Check ek greedy hai.** Fixed capacity ke liye "jitna fit ho utna load karo" sabse accha plan hai, to check exact hai.
- **"Aage rehne" se monotone.** Bada tempo kisi bhi din ke baad kabhi peeche nahi hota, to use kabhi zyada din nahi chahiye.
- **Range ke dono sire asli jawab hain.** `max(w)` jab din bahut hain, `sum(w)` jab `d = 1`.
- **Bound check ki raksha karta hai.** `max(w)` se shuru karne ka matlab check ko kabhi aisa bundle nahi milta jo fit na ho.
- **Ye "minimise the maximum" hai.** Hum sabse bhaari din ko jitna ho sake halka bana rahe hain. Wahi search `chapter-split-for-k-readers` me aata hai.

Humne kaise test kiya:

- Brute force ne, har capacity aazma kar, har chhota test check kiya.
- `d = 1` wale tests jawab ko `sum(w)` banate hain aur `hi = sum(w) - 1` pakadte hain.
- `d ≥ n` wale, ya 1 bahut bhaari bundle wale tests jawab ko `max(w)` banate hain aur `lo = 1` pakadte hain.
- Har test 0 se shuru hone wali din ginti pakadta hai, jo har capacity ko 1 din tez dikhati hai.
- Bahut bundles aur halki line me bikhre bhaari bundles wale tests, `d` ko `n` ke paas rakh kar, dono siro par zor daalte hain.
- `n = 5 · 10^4` wale tests speed check karte hain.

Aam galtiyan:

- Har bundle fit hone ka check kiye bina `lo = 1` se shuru karna.
- Din 0 se ginna.
- `>` ki jagah `load + x >= C` use karna: tempo ko theek bharne wali trip allowed hai.
- `hi` ko `sum(w) - 1` par, ya `sum(w) / d` jaisi kisi cheez par rakhna, jo bahut chhoti ho sakti hai.
- Bundles sort karna: order fixed hai, to sort karna problem badal deta hai.

Is chapter ke related problems: `mango-eating-speed-for-guests` (wahi first-true search, check me upar round ki hui ginti), `chapter-split-for-k-readers` (wahi split, 10^9 tak pages, 64-bit sums, aur split khud print hota hai) aur `ration-packet-size` (ek ginti wala check jisme "koi jawab nahi" case hai).

Interview follow-ups:

- **Agar theek `d` din use karne hon, har din kam se kam 1 bundle?** `d ≤ n` ke saath jawab nahi badalta: kam dino wala plan aur kaata ja sakta hai, kyunki har akela bundle fit hota hai. `chapter-split-for-k-readers` tumse aisa split print karwata hai.
- **Agar order maayne na rakhta to?** Tab ye packing problem ban jaata hai, kaafi mushkil; upar wala greedy check ab exact nahi rehta.
- **Agar har din 2 tempo hote to?** Har din 2 blocks le jaata; check trips ginta hai aur `2 · d` allow karta hai.
- **Agar wazan 10^9 ho sakte to?** Tab `sum(w)` 2^31 paar karta hai: 64-bit `lo`, `hi`, `load` aur `total` use karo.
- **Kya binary search se bach sakte ho?** General wazan ke liye kisi simple tareeke se nahi; par search sirf lagbhag 29 checks hai, to sasta hai.

**Revision card:** decision question "kya capacity `C` `d` din me khatam kar sakti hai?"; greedy ginti, din 1 se, naya din jab `load + x > C`; monotone kyunki bada tempo kabhi peeche nahi hota; `lo = max(w)`, `hi = sum(w)`; first true; O(n · log(sum w)).

**Jab ek greedy "kya `x` kaam karta hai?" ka jawab de sake aur bada `x` kabhi nuksaan na kare, to sabse chhota `x` bas ek binary search door hai: aise bounds chuno jo greedy ko imaandaar rakhein.**
