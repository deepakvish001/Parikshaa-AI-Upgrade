## Samasya

**Merit list me `n` scores non-increasing order me hain, sabse zyada pehle, aur scores repeat ho sakte hain. Har sawaal `k` ke liye cutoff `a[k]` (rank `k` ka score) aur un students ki ginti print karo jinka score theek wahi hai.**

```
Input:
8 4
95 92 92 88 88 88 70 61
1 3 5 8

Output:
95 1
92 2
88 3
61 1
```

1 seat ke saath cutoff 95 hai aur kisi aur ke paas 95 nahi hai. 3 seats ke saath cutoff 92 hai, aur ranks 2 aur 3 dono ke paas hai. 5 seats ke saath cutoff 88 hai, aur ranks 4, 5 aur 6 sab ke paas hai: unme se 1 rank 5 se upar hai, 1 neeche. 8 seats ke saath cutoff 61 hai, akele aakhri student ke paas.

Admission office ko isse kya matlab? Kyunki college aadha tie admit nahi kar sakta. Agar 5 seats ka cutoff 88 hai aur 3 students ke paas 88 hai, to office ya to saare 3 ko lega (aur 1 extra seat maangega) ya kisi ko nahi lega (aur seats khaali chhodega). Tied students ki ginti hi wo number hai jo faisla karta hai.

## Samasya samjho

Statement ko hisson me todo:

- **List neeche jaati hai, upar nahi.** `a[1] ≥ a[2] ≥ ... ≥ a[n]`. Jo binary search code tumne ab tak dekha hai, aur har library bound, ek upar jaati list maanta hai. Yahan ulta hai, aur isse badalta hai ki hum kaunse comparisons likhte hain.
- **Cutoff sirf ek lookup hai.** `k` seats ke liye cutoff `a[k]` hai. Us number ke liye koi search nahi chahiye.
- **Barabar scores saath baithte hain.** List sorted hai, isliye cutoff score wale saare students padosiyon ka 1 **block** banate hain: 2 barabar scores ke beech koi aur score nahi baith sakta.
- **Ginti us block ki lambai hai.** Agar block rank `L` se rank `R` tak hai, to jawab `R - L + 1` hai.
- **Rank `k` block me kahin bhi ho sakta hai.** Shuru me, beech me ya ant me. Block rank `k` se upar bhi ja sakta hai aur neeche bhi.

Sample 1 ek table ki tarah, ranks aur 0-based indexes ke saath:

| rank | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| score | 95 | 92 | 92 | 88 | 88 | 88 | 70 | 61 |

Sawaal `k = 5` rank 5, index 4, score 88 dekhta hai. 88 ka block indexes 3 se 5 hai, ranks 4 se 6, to ginti `6 - 4 + 1 = 3` hai.

> **Note:** Shuru me hi tay karo ki tum ranks (1 se `n`) me soch rahe ho ya indexes (0 se `n - 1`) me. Statement ranks me baat karta hai; neeche ka code list ko index 0 se rakhta hai, to rank `k` hai `a[k - 1]`. Is problem ka har off-by-one in 2 ko milaane se aata hai.

Hal ka dhaancha:

```
read n, q and the scores -> for each k: cut = a[k - 1], find both ends of the block of cut -> print cut and the block length
```

### Input ke sawaal

- Kitne students? **1 se 2 · 10^5 tak.**
- Kitne sawaal? **1 se 2 · 10^5 tak.** To har sawaal ka kaam chhota hona chahiye: har sawaal par poori list chalna `4 · 10^10` steps tak hai.
- Score kitna bada? **0 se 10^9 tak.** Ye 32-bit `int` me aata hai. Hum scores jodte nahi, isliye kuch overflow nahi hota. Indexes `2 · 10^5` se neeche hain, to `mid = lo + (hi - lo) / 2` safe hai, aur hum aadat se waise hi likhte hain.
- Kya `k` hamesha sahi rank hai? **Haan,** `1 ≤ k ≤ n`. To rank `k` wala student hamesha hota hai.
- Kya same `k` do baar aa sakta hai? **Haan.** Har copy ki apni line hai.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines,** har ek me 2 numbers.
- Kya ginti 0 ho sakti hai? **Nahi.** Rank `k` wale student ka score hi cutoff hai, to ginti kam se kam 1 hai.
- Ginti kitni badi ho sakti hai? **`n` tak,** jab har student ka score same ho.

## Hal tak pahuncho

Pehle kuch sawaal haath se hal karte hain.

**Example 1:** Sample 1, scores `95 92 92 88 88 88 70 61` aur sawaal `k = 5` → `88 3`.

**Kyun ye example?** Rank 5 apne block ke beech me baitha hai. Block usse 1 rank upar (rank 4) aur 1 rank neeche (rank 6) tak jaata hai. Jo solution sirf rank `k` ke neeche dekhta hai, ya sirf upar, wo isme galat hota hai.

**Example 2:** Sample 2, `50 50 50 50 50` ke saath `k = 1`, `k = 3`, `k = 5` → har baar `50 5`.

**Kyun ye example?** Poori list 1 block hai. Block bilkul pehle index par shuru hota hai aur bilkul aakhri par khatam, to dono searches ko list ke siron tak pahunchna hai. Ye har us solution ka worst case bhi hai jo block ko step by step chalta hai.

**Example 3:** Sample 3, `100 0 0 0` ke saath `k = 2` → `0 3`.

**Kyun ye example?** Cutoff 0 hai, sabse chhota mumkin score. 0 ka cutoff bhi asli score hai, aur jin 3 students ke paas ye hai wo tied hain. Jo solution 0 ko "koi jawab nahi" samajhta hai wo galat cheez print karta hai.

**Example 4:** `9 9 9 1 1 1` ke saath `k = 3` aur `k = 4` → `9 3` aur `1 3`.

**Kyun ye example?** Ranks 3 aur 4 padosi hain, par alag blocks me baithe hain. Rank 3 9 ke block ka aakhri rank hai, aur rank 4 1 ke block ka pehla rank. 2 searches ko blocks ke beech ki border par theek rukna hai, 1 step aage nahi.

Example 1 ko haath se karte hain, index 0 se shuru karke. Cutoff `a[4] = 88` hai. Ab list par chalo aur har score ko mark karo:

- index 0, score 95: 88 se zyada.
- index 1, score 92: zyada.
- index 2, score 92: zyada.
- index 3, score 88: barabar. **Block yahan shuru hota hai.**
- index 4, score 88: barabar.
- index 5, score 88: barabar. **Block yahan khatam hota hai.**
- index 6, score 70: kam.
- index 7, score 61: kam.

To block indexes 3 se 5 hai, aur ginti 3 hai.

Observations:

- **List 3 zones me batti hai:** cutoff se zyada, uske barabar, usse kam. Isi order me, kyunki list neeche jaati hai.
- **Block ki shuruaat wo pehla index hai jiska score zyada nahi hai,** yaani pehla index jahan `a[i] ≤ cut`.
- **Block ka ant wo aakhri index hai jiska score kam nahi hai,** yaani aakhri index jahan `a[i] ≥ cut`.
- **Dono sawaal ek aise predicate ke baare me hain jo sirf ek baar palatta hai.** "Kya `a[i] ≤ cut`?" Example 1 par false, false, false, true, true, true, true, true padhta hai. "Kya `a[i] ≥ cut`?" true, true, true, true, true, true, false, false padhta hai. Ek baar palatne wala predicate theek wahi hai jiske liye binary search bana hai.

**Pehle ek galat mod.** Pichhle chapters se hum library bounds jaante hain: C++ me `lower_bound` aur `upper_bound`, Python me `bisect_left` aur `bisect_right`. Ek value ki ginti `upper_bound - lower_bound` hai. To haath likh deta hai `bisect_right(a, cut) - bisect_left(a, cut)`. Example 1 par `cut = 88` ke saath ye 8 print karta hai, 3 nahi. **Par ye galat jawab deta hai!** Ye functions maante hain ki list **upar** jaati hai. Andar `bisect_left` poochhta hai "kya `a[mid] < cut`? to right jao". Hamari list par chhota score matlab hum pehle hi bahut right aa chuke hain, to search ulti disha me chalti hai aur kahin bhi utar jaati hai. Kuch crash nahi hota; numbers bas galat hote hain. **Seekh: library bound me ek disha andar bani hoti hai. Neeche jaati list par ya to library ko batao (C++ comparator leta hai) ya predicate khud likho aur check karo ki wo kis taraf palatta hai.**

**Doosra galat mod.** Koi block ka ant ek achhi binary search se dhoondhta hai aur phir `last - (k - 1) + 1` print karta hai, rank `k` se block ke ant tak ginta hai. Example 1 par `k = 5` ke saath ye indexes 4 se 5 hai, ginti 2. **Par ye galat jawab deta hai!** Rank 4 ke paas bhi 88 hai, aur wo rank 5 se upar hai. Aam taur par rank `k` apne block ki shuruaat nahi hota. **Seekh: block ke 2 sire hain, aur rank `k` unme se koi nahi batata. Dono dhoondho.**

### Brute force

Seedha tareeka definition ke peeche chalta hai: cutoff lo, phir barabar scores gino.

```
for each question k:
    cut = a[k - 1]
    count = 0
    for each score v in a:
        if v == cut: count += 1
    print cut, count
```

Thoda smart version rank `k` se shuru karta hai aur upar chalta hai jab tak score abhi bhi `cut` hai, phir neeche chalta hai jab tak score abhi bhi `cut` hai. Ye sirf block ko dekhta hai, poori list ko nahi.

Dono saaf taur par sahi hain. Kitne slow hain? Pehla har sawaal par `n` steps hai: `n = q = 2 · 10^5` ke saath ye `4 · 10^10` steps hain. Doosra har sawaal par "block ki lambai" steps hai, jo behtar lagta hai, par block poori list ho sakta hai. Hamare sabse mushkil tests me 2 · 10^5 students ka 1 hi score hai aur 6.5 · 10^4 sawaal aate hain: ye lagbhag `1.3 · 10^10` steps hain, aur C++ version 1 second ki limit ke saamne kai seconds chalta hai.

Barbaadi kahan hai? Har sawaal wahi block dobara chalta hai, ek ek student karke, jabki list sorted hai aur kuch hi nazron me bata sakti hai ki block kahan khatam hota hai.

### Optimal

Block ka har sira 1 binary search se dhoondho. Hum pichhle chapter ka closed template use karte hain, ek answer variable ke saath jise hum tab save karte hain jab predicate true ho.

**Block ki shuruaat: `a[i] ≤ cut` ka first true.** Non-increasing list par agar `a[mid] ≤ cut` hai, to `mid` ke right ke har index ka score bhi `≤ cut` hai. To `mid` ek candidate hai, aur first true `mid` par ya uske left me hai: `mid` save karo aur left jao. Agar `a[mid] > cut` hai, to first true right me hai.

```
lo = 0, hi = n - 1, first = k - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= cut: first = mid, hi = mid - 1
    else: lo = mid + 1
```

**Block ka ant: `a[i] ≥ cut` ka last true.** Agar `a[mid] ≥ cut` hai, to `mid` ke left ke har index ka score bhi `≥ cut` hai. To `mid` save karo aur right jao. Warna left jao.

```
lo = 0, hi = n - 1, last = k - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= cut: last = mid, lo = mid + 1
    else: hi = mid - 1
```

**Jawab** `last - first + 1` hai.

Hum `first` aur `last` ko `k - 1` se kyun shuru karte hain? "ans" variable ka default wo hai jo tum print karte ho jab predicate kabhi true na ho. Yahan predicate index `k - 1` par hamesha true hai (wahan score theek `cut` hai), to searches hamesha kuch save karti hain, aur `k - 1` ek safe default hai jo galti se kabhi print nahi hota. `-1` ya `n` se shuru karna bhi chalta; `k - 1` bas wo kehta hai jo hum jaante hain.

Pehli search Example 1 par, `cut = 88`, haath se chalao:

- `lo = 0`, `hi = 7`, `mid = 3`. `a[3] = 88 ≤ 88`: true. `first = 3` save karo, `hi = 2`.
- `lo = 0`, `hi = 2`, `mid = 1`. `a[1] = 92 ≤ 88`: false. `lo = 2`.
- `lo = 2`, `hi = 2`, `mid = 2`. `a[2] = 92 ≤ 88`: false. `lo = 3`.
- `lo = 3 > hi = 2`: ruko. `first = 3`.

Aur doosri search:

- `lo = 0`, `hi = 7`, `mid = 3`. `a[3] = 88 ≥ 88`: true. `last = 3` save karo, `lo = 4`.
- `lo = 4`, `hi = 7`, `mid = 5`. `a[5] = 88 ≥ 88`: true. `last = 5` save karo, `lo = 6`.
- `lo = 6`, `hi = 7`, `mid = 6`. `a[6] = 70 ≥ 88`: false. `hi = 5`.
- `lo = 6 > hi = 5`: ruko. `last = 5`.

Ginti `5 - 3 + 1 = 3` hai, aur humne list chalne ki jagah kul 7 scores dekhe.

Ab Example 4, `9 9 9 1 1 1` ke saath `k = 4`, `cut = 1`. `a[i] ≤ 1` ka first true: `mid = 2` 9 deta hai, false, `lo = 3`; `mid = 4` 1 deta hai, true, `first = 4`, `hi = 3`; `mid = 3` 1 deta hai, true, `first = 3`, `hi = 2`; `first = 3` ke saath ruko. `a[i] ≥ 1` ka last true: `mid = 2` true, `lo = 3`; `mid = 4` true, `lo = 5`; `mid = 5` true, `last = 5`, `lo = 6`; ruko. Ginti `5 - 3 + 1 = 3`. Pehli search 9s aur 1s ki border par theek rukti hai, kyunki 9s "cutoff se zyada" hain aur `a[i] ≤ 1` me fail hote hain.

**Strict sign kya karta hai.** Maan lo pehli search `a[mid] <= cut` ki jagah `a[mid] < cut` use karti. Example 1 par `cut = 88` ke saath predicate "kya `a[i] < 88`?" sirf index 6 (score 70) se true hai. To `first` 6 ban jaata hai, jabki `last` abhi bhi 5 hai, aur ginti `5 - 6 + 1 = 0` hai. Search ne apna kaam bilkul theek kiya; usne bas ek alag sawaal ka jawab diya, "neeche wala zone kahan shuru hota hai?". Isiliye sign likhne se pehle predicate ko shabdon me bolna faayde ka hai: "pehla score jo cutoff se **zyada nahi** hai" `<=` hai, aur "pehla score jo **kam** hai" `<` hai.

**C++.**

```cpp
int cut = a[k - 1];
int lo = 0, hi = n - 1, first = k - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= cut) {
        first = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
lo = 0;
hi = n - 1;
int last = k - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= cut) {
        last = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
int tied = last - first + 1;
```

**Java.**

```java
int cut = a[k - 1];
int lo = 0, hi = n - 1, first = k - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= cut) {
        first = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
lo = 0;
hi = n - 1;
int last = k - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= cut) {
        last = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
int tied = last - first + 1;
```

2 loops ek jaise dikhte hain, aur yahi baat hai: sirf comparison aur "true" ke baad ki disha badalti hai. Agar tumhe yaad hai "first true: save karo aur left jao; last true: save karo aur right jao", to baaki apne aap likh jaata hai.

**Ye sahi kyun hai?** Phir se 3 zones lo: zyada, barabar, kam. Predicate `a[i] ≤ cut` "zyada" zone par false hai aur baaki 2 par true, to uska first true "barabar" zone ka pehla index hai. Predicate `a[i] ≥ cut` "zyada" aur "barabar" par true hai aur "kam" par false, to uska last true "barabar" zone ka aakhri index hai. "Barabar" zone kabhi khaali nahi hota, kyunki index `k - 1` usme hai. To `first ≤ k - 1 ≤ last`, aur `last - first + 1` zone ki lambai hai. Har search template ke invariant se sahi hai: `lo` ke left sab kuch pakka false hai (first true ke liye) ya pakka true (last true ke liye), `hi` ke right sab ulta, aur `first`/`last` hamesha ab tak ka sabse achha true rakhta hai.

> **Note:** C++ ye library se kar sakta hai agar tum use disha batao: `lower_bound(a.begin(), a.end(), cut, greater<int>())` aur `upper_bound(a.begin(), a.end(), cut, greater<int>())` list ko `>` se sorted maante hain, aur unka fark ginti hai. Python ka `bisect` ek `key` leta hai par ulta order nahi, to wahan tum negated scores par search karoge. 2 predicates khud likhna dono tricks se bachata hai, aur interviewer yahi dekhna chahta hai.

**Complexity ke dabbe.** Brute force har sawaal par O(n) hai. Kya hum har sawaal par O(log n) se behtar kar sakte hain? Aam taur par sorted list par sirf comparisons se nahi. Par ek alag trick hai: blocks sawaalon ke beech nahi badalte, to hum har index ke liye pehle se nikaal sakte hain ki uska block kahan shuru aur khatam hota hai, O(n) ke 1 pass me. Tab har sawaal O(1) hai. Ye bhi achha jawab hai, aur iski baat ant me karenge. Binary search wala version wo hai jo ye chapter sikhata hai, aur ye tab bhi kaam karta hai jab list preprocess karne ke liye bahut badi ho ya jab sawaal aise scores ke baare me hon jo list me nahi hain.

## Code likho

Agar 3 zones saaf hain, to code chhota hai. Pehle sanity checks:

- Kya rank `k` index `k - 1` ki tarah padha gaya?
- Kya pehli search `<=` use karti hai aur true ke baad left jaati hai (`hi = mid - 1`)?
- Kya doosri search `>=` use karti hai aur true ke baad right jaati hai (`lo = mid + 1`)?
- Kya doosri search se pehle `lo` aur `hi` reset hue?
- Kya ginti `last - first + 1` hai, `+ 1` ke saath?
- Kya output 1 string me jama karke ek baar print hua?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 scores aur 2 · 10^5 tak sawaal hain. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath), aur dono poora output print karne se pehle banate hain. 2 · 10^5 tak output lines ke saath unhe ek ek karke print karna bekaar me bahut time khaata hai.

**Brute force ke khilaaf test karo.** Boundary searches ki jodi par bharosa karne ka sabse tez tareeka stress test hai. `n` 10 tak aur scores 0 se 3 tak ki random lists banao (taaki ties har jagah hon), unhe non-increasing order me sort karo, random `k` chuno, aur apna jawab "barabar scores gino" wale brute force se milao. Chhoti score range zaroori hai: 10^9 tak ke scores ke saath random lists me lagbhag kabhi ties nahi hote, aur galat boundary bhi pass ho jaati. Ye loop "sirf neeche gino" wala bug aur ulta `<=`/`<` kuch hi koshishon me pakad leta hai.

[[code-tabs]]

C++ aur Java code line by line milte hain: list padho, aur har sawaal ke liye cutoff lo, 2 searches chalao, aur 1 line jodo. Python code wahi program hai; yahi expected outputs likhta hai, aur apni time limit se kaafi neeche rehta hai kyunki har sawaal sirf lagbhag 36 comparisons ka hai. C version `sprintf` se 1 bade buffer me print karta hai, aur JavaScript version saare numbers ek saath padhta hai aur ant me lines jodta hai.

## Jaancho aur seekho

Code ko Sample 1 par chalate hain. Har sawaal ke liye hum cutoff dekhte hain, phir uske block ke 2 sire.

[[visual:cutoff-ties-dry-run]]

Cutoffs 95, 92, 88 aur 61 hain. Unke blocks ranks 1 se 1, 2 se 3, 4 se 6 aur 8 se 8 hain, to ginti 1, 2, 3 aur 1 hai.

**Time complexity:** list padhne me O(n), aur har sawaal par O(log n) ki 2 binary searches, to kul O(n + q · log n). `n = q = 2 · 10^5` ke liye `log n` lagbhag 18 hai, to lagbhag `7 · 10^6` comparisons, brute force ke `4 · 10^10` tak ke saamne.

**Space complexity:** list ke liye O(n). Har sawaal kuch variables use karta hai.

Dilchasp observations:

- **Sorted list me barabar values 1 block banati hain, aur block 2 boundaries hai.** Ginti "dono boundaries dhoondho" hai, kabhi "block chalo" nahi.
- **List ki disha predicate tay karti hai.** Upar jaati list par `x` ka block pehle `a[i] ≥ x` par shuru hota hai. Neeche jaati list par wo pehle `a[i] ≤ x` par shuru hota hai. Predicate ko pehle shabdon me likhna ("pehla score jo zyada nahi hai") sign sahi kar deta hai.
- **First true aur last true judwaan hain.** Wahi loop, true ke baad ulti disha. 1 seekho aur doosra 1 line ka badlaav hai.
- **Safe default us cheez se aata hai jo tum jaante ho.** Rank `k` khud block ke andar hai, to dono jawabon ke liye wo sahi shuruaati value hai.
- **Library galat nahi hai, bas ulti taraf mudi hai.** `greater<int>()` ke saath `lower_bound` descending list par kaam karta hai. Comparator ke bina wo chupchaap kachra deta hai.

Humne kaise test kiya:

- Brute force ne, barabar scores gin kar, har chhota test check kiya.
- Jo lists 1 bada block hain (saare students ka same score) wo check karti hain ki searches list ke dono siron tak pahunchti hain, aur "block chalo" wale solution ko bahut slow kar deti hain.
- Saare alag scores wali lists check karti hain ki har ginti 1 hai.
- Jin sawaalon ka rank block ke andar hai, kabhi shuru me nahi, wo rank `k` se sirf neeche ginna pakadte hain.
- Padosi blocks, jaise `9 9 9 1 1 1` ke saath `k = 3` aur `k = 4`, check karte hain ki har search border par theek rukti hai.
- 0 aur 10^9 ke cutoffs score range ke siron ko check karte hain.
- Ties wala lagbhag har test bina comparator ke library bounds ko pakadta hai, kyunki wo upar jaati list maante hain.

Aam galtiyan:

- Descending list par `lower_bound`, `upper_bound` ya `bisect` aise chalana jaise wo upar jaati ho.
- Rank `k` se block ke ant tak ginna aur rank `k` se upar ke tied students chhod dena.
- Pehli search me `<=` ki jagah `<` (ya doosri me `>=` ki jagah `>`), jo 1 block door utarta hai aur 0 ya negative ginti de sakta hai.
- Doosri search se pehle `lo` aur `hi` reset karna bhool jaana.
- 0-based list ke saath `a[k]` use karna, jo rank `k + 1` wala student padhta hai aur `k = n` par list se bahar chala jaata hai.

Is chapter ke related problems: `first-and-last-roll-call` (wahi 2 boundary searches upar jaati list par), `register-span-between-names` (1 value ki pehli position aur doosri ki aakhri position) aur `last-affordable-day` (sorted list par ek akela last true).

Interview follow-ups:

- **Agar sawaal rank ki jagah score `s` dein to?** Tab `s` list me na bhi ho. Wahi 2 searches phir bhi kaam karti hain: agar `first > last`, to kisi ke paas `s` nahi aur ginti 0 hai.
- **Agar office poochhe ki saare tied students admit karne par kitne students andar aate hain?** Wo `last + 1` hai, wo rank jahan block khatam hota hai. Wo tumhare paas pehle se hai.
- **Agar sawaal students se bahut zyada hon, maan lo `q = 10^7`?** Har index ke liye `start[i]` aur `end[i]` 1 pass me pehle se nikaalo (block wahan shuru hota hai jahan score badalta hai) aur har sawaal O(1) me do.
- **Agar sawaalon ke beech naye students jude to?** Sorted list ab achhe se kaam nahi karti. Ek balanced tree ya score par chalne wala counting structure use karo, jaise score se ginti ka `map<int, int>`, saath me "rank `k` ka score" ke liye order-statistics tree.
- **Agar list ties ko roll number se todkar sorted ho, aur office tied students ke roll numbers chahe to?** Block `[first, last]` wahi hai; un indexes par rakhe roll numbers print karo.

**Revision card:** cutoff = `a[k - 1]`; non-increasing list par `first` = `a[i] <= cut` ka first true, `last` = `a[i] >= cut` ka last true; ginti = `last - first + 1`; har sawaal O(log n); descending list par library bounds bina comparator ke kabhi mat chalao, aur kabhi sirf rank `k` ke neeche mat gino.

**Jab sorted list me barabar values baithi hon, to ginti hamesha 2 boundaries hai: har ek ko ek baar palatne wale predicate ki tarah likho, us disha me jidhar list sach me jaati hai, aur flip ko binary search se dhoondhne do.**
