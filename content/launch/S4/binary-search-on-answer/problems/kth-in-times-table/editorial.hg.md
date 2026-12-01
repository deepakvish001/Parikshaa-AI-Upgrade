## Samasya

**Ek chart me `n` rows aur `m` columns hain, aur row `i`, column `j` wale cell me `i × j` hai. Ek side me zyada se zyada 10^5 lines hain, doosri me 10^9 tak. Saare `n · m` numbers 1 sorted list me likho, repeats samet, aur uska `k`-va number print karo.**

```
Input:
4 6 15

Output:
9
```

Rows me `1..6`, 2 ke kadmon me `2..12`, 3 ke kadmon me `3..18` aur 4 ke kadmon me `4..24` hain. Theek 14 cells zyada se zyada 8 hain aur theek 15 cells zyada se zyada 9, to sorted list ka 15va number 9 hai: cell `3 × 3`.

## Samasya samjho

Turant code par mat koodo. Chart ki tasveer banana aasan hai, par uska size nahi: `10^5` rows aur `10^9` columns ke saath usme `10^14` cells hain. To sabse pehle ye samajhna hai ki hum kya **nahi** kar sakte.

- **List kabhi banti hi nahi.** `10^14` numbers 800 TB memory lete. `10^9` numbers ki 1 row sort karna bhi bahut slow hai.
- **Cells sab alag nahi.** `2 × 3` aur `3 × 2` aur `1 × 6` aur `6 × 1` sab 6 hain. Har cell list ki 1 entry hai, to 6 kai jagah bhar sakta hai.
- **"`k`-va number" ka matlab `k`-vi entry hai** us sorted list ki, repeats ginte hue. `3 × 3` chart me list `1, 2, 2, 3, 3, 4, 6, 6, 9` hai, to 5va number 3 hai aur 4tha bhi.
- **Ek side chhoti hai, doosri lambi ho sakti hai.** Hamesha rows hi chhoti nahi hoti. Sample 2 me `10^9` rows aur sirf 2 columns hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, k -> pick the short side -> find the k-th number without the list -> print it
```

> **Note:** Interview me "k-th smallest" task ke baare me pehla sawaal hai "repeats ke saath ya bina?". "k-va alag number" aur "sorted list ki k-vi entry" 2 alag problems hain jinke 2 alag jawab hain. Yahan repeats gine jaate hain.

### Input ke sawaal

- Kitni rows aur columns? **Har ek 1 se 10^9 tak, par 2 me se chhota zyada se zyada 10^5.**
- Kaunsi side chhoti hai? **Koi bhi.** Code ko dono dekh kar chunna hoga.
- `k` kitna bada? **1 se `n · m` tak,** to `10^5 · 10^9 = 10^14` tak. Ye `2^31 - 1` se bahut upar hai: `k` ko `long long` / `long` me padhna hoga.
- Kya 1 se zyada sawaal hain? **Nahi.** 1 line, 1 jawab.

### Output ke sawaal

- Kya print hota hai? **1 integer, chart ka ek number.**
- Ye kitna bada ho sakta hai? **`n · m` tak,** neeche-daayein wala cell, to `10^14` tak. Phir se 64 bits.
- Kya hamesha jawab hai? **Haan,** kyunki `k ≤ n · m`.
- Kya jawab hamesha ek asli cell value hai? **Haan.** Wo list ki ek entry hai. (Hamara tareeka kuch list kiye bina use dhoondhta hai, aur hum check karenge ki wo kabhi aisa number nahi lautaata jo chart me na ho.)

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se hal karte hain.

**Example 1:** Sample 1, `n = 4`, `m = 6`, `k = 15` → `9`.

**Kyun ye example?** Ye itna chhota hai ki poora likha ja sake, isme bahut repeats hain (4 3 baar aata hai: `1 × 4`, `2 × 2`, `4 × 1`; 6 aur 12 bhi), aur jawab 9 list ke beech me hai, kisi sire par nahi.

**Example 2:** Sample 2, `n = 10^9`, `m = 2`, `k = 1999999999` → `1999999998`.

**Kyun ye example?** Rows lambi side hain. Jo program hamesha rows par loop karta hai wo har sawaal par `10^9` steps karta hai. Aur `k` `2^31 - 1` se upar hai, to 32-bit `k` toot-ta hai.

**Example 3:** Sample 3, `n = 3`, `m = 3`, `k = 5` → `3`.

**Kyun ye example?** Jawab ek dohraaya number hai. 4thi aur 5vi entries dono 3 hain. Jo tareeka sirf alag numbers ginta hai wo alag jawab deta hai.

**Example 4:** `n = 1`, `m = 1000`, `k = 777` → `777`.

**Kyun ye example?** 1 row ke saath chart bas `1, 2, ..., 1000` hai, aur jawab khud `k` hai. Kisi bhi formula ke liye ye achha sanity check hai.

Chalo Example 1 haath se karte hain, sabse chhote number se upar. 4 rows ye hain:

| row | cells |
|---|---|
| 1 | 1 2 3 4 5 6 |
| 2 | 2 4 6 8 10 12 |
| 3 | 3 6 9 12 15 18 |
| 4 | 4 8 12 16 20 24 |

Unhe order me milao: `1, 2, 2, 3, 3, 4, 4, 4, 5, 6, 6, 6, 8, 8, 9, ...`. Chalo gino: 1 (1 entry), 2 (2 entries, total 3), 3 (2, total 5), 4 (3, total 8), 5 (1, total 9), 6 (3, total 12), 8 (2, total 14), 9 (1, total 15). 15vi entry 9 hai.

Ye haath se chalta hai, par sirf isliye ki chart chhota hai. Dekho humne **asal me kya use kiya**: har number ke liye humne poochha "yahan tak kitni entries hain?" aur total 15 pahunchne par ruk gaye. Chalo isi ko auzaar banaate hain.

**Kitne cells zyada se zyada `x` hain?** Row `i` me `i, 2i, 3i, ..., m · i` hain, ek sorted list. Uske jo cells zyada se zyada `x` hain wo `i, 2i, ..., t · i` hain jahan `t · i ≤ x`, to `t = x / i` (integer division). Par row me sirf `m` cells hain, to ginti `min(m, x / i)` hai. Saari rows par:

```
count(x) = min(m, x / 1) + min(m, x / 2) + ... + min(m, x / n)
```

Example 1 par check, `x = 9`: `min(6, 9) + min(6, 4) + min(6, 3) + min(6, 2) = 6 + 4 + 3 + 2 = 15`. Aur `x = 8`: `6 + 4 + 2 + 2 = 14`. Haath ki ginti se milta hai.

**`count(x)` ki ek tasveer.** Chart ko dots ki grid ki tarah banao, row `i` neeche jaati hui aur column `j` daayein. `i × j ≤ x` wale cells curve `i × j = x` ke neeche ke dots hain, ek curve jo upar-baayein kone ke paas tezi se girta hai aur phir chapta ho jaata hai. Har row me curve ke neeche ke dots row ka ek prefix banate hain: columns `1` se `x / i` tak. Upar ki taraf curve chart ke daayein kinaare se aage hai, to poori row ginti hai aur cap `m` lagta hai. Aur neeche curve chart ke andar aa jaata hai aur row sirf `x / i` cells ginti hai. To `count(x)` upar-baayein kone me ek seedhi jaise aakaar ke hisse ka size hai, aur `x` badhne par seedhi sirf bahar ki taraf badhti hai. Ye tasveer me monotonicity hai.

Observations:

- **`count(x)` aasan hai.** Har row ka 1 term: O(n). Ya, symmetry se, har column ka 1 term: O(m). Hum chhoti side chunte hain.
- **`x` badhne par `count(x)` kabhi nahi girta.** Jo cell zyada se zyada `x` hai wo zyada se zyada `x + 1` bhi hai.
- **`k`-va number wo sabse chhota `x` hai jiske liye `count(x) ≥ k`.** Agar `count(x) ≥ k`, to kam se kam `k` entries `≤ x` hain, to `k`-vi entry `≤ x` hai. Agar `count(x) < k`, to `k` se kam entries `≤ x` hain, to `k`-vi entry `> x` hai.
- **To jawab "kya `count(x) ≥ k`?" aise dikhte hain `no ... no yes ... yes`.** Aur switch theek jawab par hai.

Ye is chapter ki chaal hai, apne "k-th smallest" roop me: **sawaal "`k`-va number kya hai?" ban jaata hai "kya kam se kam `k` numbers `≤ x` hain?", aur binary search wo pehla `x` dhoondhta hai jahan jawab haan ho.**

**Pehle ek galat raasta.** Ek seedhi pehli ginti: "row `i` me `≤ x` wale cells `x` tak `i` ke multiples hain, to wo `x / 1 + x / 2 + ... + x / n` hain." Example 1 par `x = 9` ke saath ye jod `9 + 4 + 3 + 2 = 18` hai, 15 nahi. **Lekin ye galat jawab hai!** Row 1 me sirf 6 cells hain, 9 nahi: numbers 7, 8 aur 9 row 1 me hain hi nahi, kyunki chart column 6 par khatam hota hai. Is ginti ke saath search pehla `x` dhoondhta hai jiski bina cap wali ginti kam se kam 15 ho, jo `x = 8` hai (`8 + 4 + 2 + 2 = 16`, jabki `x = 7` `7 + 3 + 2 + 1 = 13` deta hai), aur 8 print karta hai. **Seekh: "`x` tak `i` ke kitne multiples hain" `x / i` sirf ek ant-heen line par hai. Chart ki row ek line hai jiska ant hai, to use cap karo: `min(m, x / i)`.**

**Ek doosra galat raasta.** "Rows par loop karo, jaisa formula kehta hai." Sample 2 par ye har ginti me `10^9` terms hain, aur binary search ko wahan lagbhag 31 ginti chahiye: `3 · 10^10` steps. **Bahut slow, haalaanki sahi.** Symmetry se hum columns se bhi gin sakte hain: column `j` me `j, 2j, ..., n · j` hain, aur unme se `min(n, x / j)` `≤ x` hain. Wahi total, par sirf 2 terms. **Seekh: jab formula kisi bhi side par likha ja sake, to use chhoti side par likho.**

### Brute force

Sabse seedha sahi tareeka: rows `r` sorted lists hain, to unhe min-heap se merge karo, jaise sorted files merge karte hain, aur `k` baar pop karo. (Yahan `r` chhoti side hai.)

```
push (i, row i, column 1) for every line i of the short side
repeat k times: pop the smallest (v, i, j); push (i * (j + 1), i, j + 1) if j < c
print the last v popped
```

Ye saaf sahi hai: har pop sorted list ki agli entry leta hai. Iska kharcha shuru me O(r) aur har pop par O(log r) hai, to kul O(k log r).

Ye kitna slow hai? `k` `10^14` ho sakta hai. `10^8` pops per second par bhi ye 10^6 seconds hai, lagbhag 12 din. Poori list banakar sort karna aur bura hai: `10^14` numbers kahin fit nahi hote. Hamara test checker heap use karta hai, list ke us sire se pop karte hue jo `k` ke zyada paas hai, jo chhote tests aur samples par fast hai.

Barbaadi kahan hai? Heap `k`-vi se pehle ki har entry ek ek karke banata hai, jabki hame sirf ye jaanna hai ki `k`-vi entry **kahan** hai. Ginti hame kisi bhi `x` ke liye 1 pass me batati hai ki "kitni entries `≤ x` hain", aur binary search kuch gintiyon ko exact position me badal deta hai.

### Optimal

**Kadam 1: decision sawaal.** Ek number `x` ke liye:

```
enough(x) = "at least k cells of the chart are <= x"   (count(x) >= k)
```

Hame sabse **chhota** `x` chahiye jiske liye `enough(x)` true ho.

**Kadam 2: monotonicity, seedhe shabdon me.** Har cell jo zyada se zyada `x` hai wo zyada se zyada `x + 1` bhi hai, to `count(x + 1) ≥ count(x)`. Agar kam se kam `k` cells `≤ x` hain, to kam se kam `k` cells `≤ x + 1` hain. `enough` `false ... false true ... true` hai, aur jawab **first true** hai.

**Kadam 3: check.** Maan lo `r = min(n, m)` chhoti side hai aur `c = max(n, m)` lambi. Tab

```
count(x) = sum over i = 1..r of min(c, x / i)
```

2 chhote speed-ups jo ise sahi rakhte hain: jab `x / i` 0 ho jaaye, to har baad wala term bhi 0 hai, to ruko; aur jab running total `k` tak pahunche, to "kam se kam `k`?" ka jawab pehle hi haan hai, to ruko. Doosra lesson wala **cap** hai, aur ye total ko `k` se bahut aage badhne se bhi rokta hai.

**Kadam 4: lo aur hi.**

- `lo = 1`. Sabse chhota cell `1 × 1 = 1` hai, aur `k ≥ 1`, to jawab kam se kam 1 hai.
- `hi = n · m`. Sabse bada cell neeche-daayein wala, `n × m`, hai, aur har cell zyada se zyada utna hai, to `count(n · m) = n · m ≥ k`: `enough(n · m)` true hai. Jawab zyada se zyada `n · m` hai. Ye product `10^14` tak hai: ise 64 bits me nikaalo.

Aur tight bounds hain, par har ek ko apna proof chahiye, aur isse fark nahi padta: `log2(10^14) ≈ 47` checks pehle hi bahut chhote hain. 1 line ki wajah se safe bound 1 input par galat tight bound se behtar hai.

**Jawab asli cell kyun hai.** Maan lo `x` first true hai: `count(x) ≥ k` par `count(x - 1) < k`. 2 gintiyan alag hain, to koi cell `≤ x` hai par `≤ x - 1` nahi: wo cell `x` ke barabar hai. To search kabhi 7 jaisa number nahi lautaata jo `4 × 6` chart me nahi. Wo kaafi cells wala sabse chhota `x` lautaata hai, aur wo `x` hamesha ek cell value hai.

**Values par search, positions par nahi.** Pichhle chapters me binary search sorted array ke **indexes** par chalta tha: "kaunsi position par pehli value `≥ t` hai?". Yahan index karne ko koi array nahi. To search khud **values** par chalta hai, 1 se `n · m` tak, aur check "`a[mid]` dekho" ki jagah "`≤ mid` wale cells gino" le leta hai. Template bilkul nahi badalta; sirf `lo`, `hi` aur `mid` ka matlab badalta hai. Yahi "binary search on the answer" ka dil hai: jab bhi tum jawab jaane bina "kya jawab zyada se zyada `x` hai?" ka jawab de sako, to mumkin jawabon ki range ek sorted array hai jise tumhe kabhi banana nahi padta.

**Kadam 5: template.** Module ke template ka "first true" roop:

```
lo = 1, hi = n * m, ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= k: ans = mid; hi = mid - 1
    else:               lo = mid + 1
print ans
```

Chalo Example 1 chalate hain. `r = 4`, `c = 6`, `lo = 1`, `hi = 24`, `k = 15`.

| lo | hi | mid | count(mid) | ≥ 15? | phir |
|---|---|---|---|---|---|
| 1 | 24 | 12 | 6 + 6 + 4 + 3 = 19 (16 par rukta hai) | haan | ans = 12, hi = 11 |
| 1 | 11 | 6 | 6 + 3 + 2 + 1 = 12 | nahi | lo = 7 |
| 7 | 11 | 9 | 6 + 4 + 3 + 2 = 15 | haan | ans = 9, hi = 8 |
| 7 | 8 | 7 | 6 + 3 + 2 + 1 = 12 | nahi | lo = 8 |
| 8 | 8 | 8 | 6 + 4 + 2 + 2 = 14 | nahi | lo = 9 |

Ab `lo = 9 > hi = 8`, aur `ans = 9`. 24 cells banane ki jagah 4 terms wali 5 gintiyan. `mid = 12` ke liye ginti 3 rows ke baad `6 + 6 + 4 = 16` par ruk jaati hai, kyunki 16 pehle hi kam se kam 15 hai; 4thi row ki kabhi zaroorat nahi padti.

Aur Sample 2: `r = 2` (columns), `c = 10^9`, `hi = 2 · 10^9`. `x = 1999999998` ke liye: column 1 `min(10^9, 1999999998) = 10^9` deta hai, column 2 `min(10^9, 999999999) = 999999999` deta hai, total `1999999999 ≥ k`. `x = 1999999997` ke liye: `10^9 + 999999998 = 1999999998 < k`. To jawab 1999999998 hai, 2 terms wali lagbhag 31 gintiyon se mila.

> **Note:** Chapter 1 template rakhta hai: closed range, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`. Yahan `lo + hi` zyada se zyada `2 · 10^14` hota, to `(lo + hi) / 2` bhi 64 bits overflow nahi karta, par har baar `lo + (hi - lo) / 2` likhne ka matlab hai ki tumhe kabhi check nahi karna padta.

**C++.**

```cpp
long long cells_upto(long long x, long long r, long long c, long long k) {
    long long total = 0;
    for (long long i = 1; i <= r; i++) {
        long long t = x / i;
        if (t == 0) break;
        total += (t < c ? t : c);
        if (total >= k) break;
    }
    return total;
}
// in main:
long long r = (n < m ? n : m), c = (n < m ? m : n);
long long lo = 1, hi = n * m, ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (cells_upto(mid, r, c, k) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Har variable `long long` hai: `n`, `m` aur `k` bhi. `int n, m` ke saath `n * m` store hone se pehle overflow ho jaata, `long long hi` me bhi.

**Java.**

```java
static long cellsUpto(long x, long r, long c, long k) {
    long total = 0;
    for (long i = 1; i <= r; i++) {
        long t = x / i;
        if (t == 0) break;
        total += Math.min(t, c);
        if (total >= k) break;
    }
    return total;
}
// in main:
long r = Math.min(n, m), c = Math.max(n, m);
long lo = 1, hi = n * m, ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (cellsUpto(mid, r, c, k) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Saare 3 numbers `nextLong()` se padho. Yahan `int total` ginti `2,147,483,647` paar karte hi chupchaap lipat jaata, jo aasani se hota hai: bade `x` ke liye `count(x)` `n · m` ke kareeb hai.

**Ye sahi kyun hai?** `count(x)` theek `≤ x` wale cells ki ginti hai (har line apne pehle `min(c, x / i)` cells deti hai). `count(x) ≥ k` `x` me monotone hai. Jawab `[1, n · m]` me hai. Pehla true `x` list ki `k`-vi entry hai, kyunki usse neeche `k` se kam entries hain aur kam se kam `k` uske barabar ya chhoti hain.

**Complexity ke dabbe.** Heap O(k log r) hai, lagbhag `10^15` tak. Kya behtar ho sakta hai? Check O(r) hai `r ≤ 10^5` ke saath, aur `[1, 10^14]` par binary search ko `log2(10^14) ≈ 47` checks chahiye: lagbhag `4.7 · 10^6` steps. Kya check aur fast ho sakta hai? Haan, ek trick se jo same `x / i` wale `i` ko group karti hai (har ginti O(√x)), par yahan O(r) pehle hi kaafi hai.

## Code likho

Agar ginti aur upar wali table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `n`, `m`, `k`, `lo`, `hi`, `mid` aur ginti sab 64-bit hain?
- Kya ginti **chhoti** side par loop karti hai aur har term ko **lambi** side par cap karti hai?
- Kya cap `min(c, x / i)` hai, sirf `x / i` nahi?
- Kya ginti `k` tak pahunchne par (aur `x / i` 0 hone par) rukti hai?
- Kya comparison `count(mid) >= k` hai, `>=` ke saath?
- Kya ye "first true" hai: true branch me `ans = mid; hi = mid - 1`?
- Kya `hi = n * m` 64-bit values se nikla hai?

**Brute force ke khilaaf test karo.** `8 × 8` tak ke saare charts aur har `k` par ek stress loop binary search ko "list banao aur sort karo" se milaata hai. Chhoota hua cap list ke ant ke paas `k` wale zyaadatar charts par fail hota hai (bada `x` `x / 1` ko row ki lambai se aage le jaata hai). 32-bit ginti chhote charts par bilkul nahi dikhti; use aisa test chahiye jahan ginti `2^31` paar kare, aur hamare hidden tests me aise kai hain (`10^5 × 10^9` charts ke saath `2^31` se upar `k`).

**Overflow kaisa dikhta hai.** `n = 10^5`, `m = 10^9` aur `2^31` se upar ka ek `k` lo. Bade `mid` ke liye, jaise `mid = 10^14`, har row bhari hai, aur sahi ginti `10^5 · 10^9 = 10^14` hai. Java `int` me wo total `276447232` par lipat jaata hai, jo `k` ki kai values se neeche hai. Tab search maan leta hai "cells kam hain", `lo` ko jawab se aage le jaata hai, aur bahut bada number print karta hai. Kuch crash nahi hota. C++ me wahi `int` overflow undefined behaviour hai, jo aur bura hai: program kuch bhi print kar sakta hai. 64-bit gintiyan dono theek karti hain, aur `k` par early stop total ko waise bhi `k` ke kareeb rakhta hai.

**Input ke baare me.** Ye 1 line hai, to input ki speed maayne nahi rakhti. Time `10^5` tak steps wali lagbhag 47 gintiyon me jaata hai; Python me ye kuch sau milliseconds hai, C++ me kuch milliseconds.

[[code-tabs]]

Saare 5 versions ek hi program hain: chhoti side chuno, cap aur early stop ke saath gino, aur "first true" loop. JavaScript me numbers lagbhag `9 · 10^15` tak exact hain, aur yahan har value zyada se zyada `10^14` rehti hai, to saadharan numbers chalte hain; `Math.floor(x / i)` integer division deta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur binary search ki har ginti dekhte hain.

[[visual:times-table-dry-run]]

Search `x = 12` (kaafi), 6 (kam), 9 (kaafi), 7 aur 8 (kam) aazmata hai. Kam se kam 15 cells wala sabse chhota `x` 9 hai.

**Time complexity:** `log(range)` checks, jahan range `[1, n · m]` hai, zyada se zyada `10^14` numbers, to lagbhag 47 checks, guna har check ka O(min(n, m)): O(min(n, m) · log(n · m)), limits par lagbhag `4.7 · 10^6` steps.

**Space complexity:** O(1). Hum chart, koi row, ya list kabhi store nahi karte.

Dilchasp observations:

- **`k`-va sabse chhota wo pehla `x` hai jiske liye `count(x) ≥ k`.** Ye kisi bhi "bahut bade chhupe set ka k-va sabse chhota" ko "gino kitne `≤ x` hain" me badal deta hai, aur ginna aksar aasan hota hai jab list banana namumkin ho.
- **Monotone kyunki gintiyan sirf badhti hain.** Proof 1 vaakya hai: `≤ x` wala cell `≤ x + 1` bhi hai.
- **First true ek asli value hai.** `count(x) > count(x - 1)` ka matlab koi cell `x` ke barabar hai. Koi extra check nahi chahiye.
- **Side chuno.** Ek hi ginti ka ek chhota roop hai aur ek lamba. Har check me `10^5` banaam `10^9` milliseconds aur minutes ka fark hai.
- **Pehle cap, phir gino.** `x / i` ant-heen line par multiples ginta hai; row `c` cells ke baad khatam ho jaati hai.

Humne kaise test kiya:

- Heap brute, paas wale sire se pop karte hue, har chhota test aur saare 3 samples check karta hai.
- Lambi rows wale charts (`10^9 × 10^5`, `10^9 × 2`) aur lambe columns wale charts galat side par loop pakadte hain.
- `10^5 × 10^9` charts par `2^31` se upar `k` 32-bit `k` ya ginti pakadta hai.
- Square chart ke ant ke paas `k` chhoota hua cap pakadta hai.
- `k = 1` aur `k = n · m` jawab 1 aur `n · m` (`10^14` tak) dete hain.
- 1-row aur 1-column charts jawab `k` dete hain.

Aam galtiyan:

- Row ki lambai par cap ke bina `x / i` ginna.
- Ginti, `k` ya `n · m` ko 32 bits me rakhna.
- Lambi side par loop karna.
- "Last true" moves use karna (true branch me `lo = mid + 1`): tab search `hi` tak chalta hai aur har `k` ke liye `n · m` print karta hai.
- List banana ya rows ko `k` baar merge karne ki koshish.

Is chapter ke related problems: `kth-closest-height-gap` (saare pair gaps ka k-va sabse chhota, 2 pointers se gina), `kth-cheapest-combo-meal` (2 lists ke jod ka k-va sabse chhota, wahi "`≤ x` gino" idea) aur `kth-in-sorted-price-grid` (sorted rows aur columns wali grid par koi formula nahi, staircase walk se gini).

Interview follow-ups:

- **Agar repeats sirf ek baar ginein?** Tab sawaal `k`-va **alag** product hai, aur `count(x)` ko `≤ x` wali alag values ginni hongi, jo bahut mushkil hai. Jaldi poochho.
- **Agar dono sides `10^9` tak hon?** Grouping trick se gino: `i` 1 se `x` tak, value `x / i` sirf lagbhag `2√x` alag values leti hai, aur same value wale `i` ka poora block ek saath juda jaata hai.
- **Agar 1 chart par alag `k` ke saath `q` sawaal hon?** Har sawaal apna binary search hai: `q · 47 · min(n, m)` steps.
- **`k`-ve sabse bade ka kya?** Wo `(n · m - k + 1)`-va sabse chhota hai.
- **Agar tumhe jawab wala ek cell bhi batana ho?** Search ke baad chhoti side ek baar chalo aur aisa `i` dhoondho jo jawab ko divide kare aur `answer / i ≤ c` ho. Us line me jawab column `answer / i` me hai. Aisa `i` hamesha hota hai, kyunki jawab ek cell value hai.
- **Agar chart me `i × j` ki jagah `i + j` ho?** Tab `count(x)` rows par `min(c, max(0, x - i))` ka jod hai, ab bhi monotone, ab bhi binary search.

**Revision card:** `count(x)` = chhoti side par `min(long side, x / i)` ka jod, `k` par cap; jawab pehla `x` hai jiske liye `count(x) ≥ k`; monotone kyunki `≤ x` wala cell `≤ x + 1` hai; `lo = 1`, `hi = n · m` (64-bit); first true; O(min(n, m) · log(n · m)).

**Jab list banane ke liye bahut badi ho, to `k`-vi cheez mat dhoondho: gino ki kitni cheezein zyada se zyada `x` hain, aur binary search ko wo pehla `x` dhoondhne do jahan ginti `k` tak pahunche.**
