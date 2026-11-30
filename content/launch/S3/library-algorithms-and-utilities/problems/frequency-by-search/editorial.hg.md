## Samasya

**Ek ledger me `n` amounts kisi order me nahi hain. `q` queries `x y` me se har ek ke liye print karo ki kitni entries `x` ke barabar hain plus kitni `y` ke barabar, aur `YES` agar `x` `y` se zyada baar aata hai, warna `NO`.**

```
Input:
9 6
500 -200 500 1000 -200 500 0 1000 7
500 1000
-200 7
1000 500
0 42
42 42
7 -200

Output:
5 YES
3 YES
5 NO
1 YES
0 NO
3 NO
```

Amount 500 3 baar aata hai, 1000 do baar, -200 do baar, aur 0 aur 7 ek-ek baar. To `500 1000` 3 + 2 = 5 hai, aur 3 > 2 `YES` deta hai. `1000 500` ka total same hai, par 2 > 3 galat hai, to `NO`. Kisi ne 42 nahi likha, to `0 42` 1 + 0 hai `YES` ke saath, aur `42 42` 0 + 0 hai `NO` ke saath.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Ledger sorted nahi hai.** Entries us order me hain jisme clerk ne likhi.
- **Amounts negative, zero ya positive ho sakte hain.** Withdrawal negative hai. Range -2 · 10^9 se 2 · 10^9 hai.
- **Har query me 2 amounts hain.** Hume har ek ki ginti chahiye, sirf ye nahi ki wo hai ya nahi.
- **Hum 2 ginatiyon ka jod print karte hain, phir `YES` ya `NO`.** `YES` sirf tab jab `x` ki ginti `y` ki ginti se sakht roop se badi ho. Tie `NO` hai.
- **`x` aur `y` barabar ho sakte hain.** Tab jod ginti ka double hai, aur jawab `NO` hai, kyunki koi number khud se sakht roop se bada nahi hota.
- **Poocha gaya amount ledger me na bhi ho.** Uski ginti 0 hai. Ye normal jawab hai, error nahi.

Hal pata nahi, par dhaancha pata hai:

```
read the ledger -> prepare it once -> for each query: count x, count y -> print
```

> **Note:** "`x` kitni baar aata hai?" ek block ke baare me sawaal hai. Agar ledger sorted hai, to `x` ki saari copies bagal-bagal khadi hoti hain, aur ginti bas us block ki lambaai hai. Sorted array me block kahan shuru aur khatam hota hai, ye dhoondhne me 2 binary searches lagti hain.

### Input ke sawaal

- Kitni entries aur queries? **2 · 10^5 entries tak aur 10^5 queries tak.**
- Amount kitna bada? **-2 · 10^9 se 2 · 10^9 tak.** 32-bit `int` -2147483648 se 2147483647 tak rakhta hai, isliye har amount usme aata hai. Ginatiyaan zyada se zyada 2 · 10^5 hain, aur unka jod zyada se zyada 4 · 10^5, isliye wo bhi aati hain.
- Kya negative numbers padhne me dhyaan chahiye? **Haan, haath se likhe Java reader me.** Use `-` sign maanna hoga.

### Output ke sawaal

- Kitni lines? **`q`.** Har line ek number, ek space, aur `YES` ya `NO` hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 9 entries aur 6 queries → `5 YES`, `3 YES`, `5 NO`, `1 YES`, `0 NO`, `3 NO`.

**Kyun ye example?** 500 aur 1000 ki copies poore ledger me bikhri hain. Pair `500 1000` aur pair `1000 500` ka total same hai par jawab alag, isliye query ke andar order maayne rakhta hai. `0 42` aur `42 42` gayab amount ke baare me poochte hain, aur `42 42` `x = y` wali query hai.

**Example 2:** 4 entries `2000000000 -2000000000 2000000000 -2000000000`, queries `2000000000 -2000000000` aur `-2000000000 1` → `4 NO`, `2 YES`.

**Kyun ye example?** Ye 2 extreme amounts use karta hai. Tie, 2 ke saamne 2, ko `NO` print karna chahiye. Ye ye bhi check karta hai ki negative numbers sahi padhe jaayein, sabse chhota bhi.

**Example 3:** 1 entry `5`, queries `5 5`, `6 5` aur `5 6` → `2 NO`, `1 NO`, `1 YES`.

**Kyun ye example?** Akeli entry ke saath ginatiyaan sirf 0 ya 1 hain. `5 5` `x = y` wali query hai. `6 5` aur `5 6` same pair dono orders me hain.

Humne haath se kya kiya? Humne ledger dekha aur **barabar amounts ko saath group kiya**: teen 500, do 1000, do -200, ek 0, ek 7. Phir har query **us grouped table me 2 lookups** thi, ek jod aur ek comparison. Grouping humne ek baar ki, har query par nahi.

Observations:

- Har entry dekh kar ginna har value par O(n) leta hai.
- Agar entries sorted hain, to ek value ki copies 1 block banati hain, aur block ki lambaai uski ginti hai.
- Comparison sakht hai: barabar ginatiyaan `NO` deti hain.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Ye definition ko shabd-ba-shabd follow karta hai.

```
for each query (x, y):
    cx = number of entries equal to x      # look at all n entries
    cy = number of entries equal to y      # look at all n entries again
    print cx + cy, and YES if cx > cy else NO
```

Ye saaf sahi hai, kyunki ye har entry ko `x` aur `y` se compare karta hai. Par har query saari `n` entries do baar dekhti hai. 2 · 10^5 entries aur 8 · 10^4 queries ke saath ye 2 · 2 · 10^5 · 8 · 10^4 = 3.2 · 10^10 comparisons hain.

Library is loop ko maasoom dikhati hai. C++ me ye 1 call hai, `count(a.begin(), a.end(), x)`. Java me ye `Collections.frequency(list, x)` hai. Dono sahi hain, aur dono har call par container par poora loop hain. **Call chhoti hai, par kaam nahi.** Humne C++ `count` version aur Java `Collections.frequency` version ko apne anti tests par time kiya: dono 1 aur 2 seconds ki limits ke saamne 10 seconds se zyada chale. Java wala har step par slow hai, kyunki har element ek boxed `Integer` hai aur har comparison `equals` call karta hai.

> **Note:** Library call ki keemat uske andar ke algorithm ki keemat hai. `count`, `find`, `Collections.frequency`, `List.contains` aur `List.indexOf` sab O(n) hain. Inme se kisi ko `q` queries ke loop ke andar call karna O(n · q) hai, bhale code me sirf 1 loop dikhe.

Kya sort hamesha faayde ka hai? Agar sirf 1 query hoti, to 2 seedhi ginatiyaan lagbhag 2n steps leti, jabki akela sort lagbhag n log n leta hai, yahan lagbhag 18n. Sort tab faayde ka hai jab queries ki ginti lagbhag 10 se aage jaaye, kyunki uske baad har query 4 · 10^5 ki jagah lagbhag 72 steps leti hai. 10^5 tak queries ke saath sort saaf taur par sahi chunaav hai.

### Optimal

Library calls ke saath plan ye hai.

```
sort a                                       # once, O(n log n)
for each query (x, y):
    cx = length of equal_range(a, x)         # 2 binary searches
    cy = length of equal_range(a, y)
    print cx + cy, and YES if cx > cy else NO
```

Ye sahi kyun hai? Sort ke baad `x` ki har copy 1 block me khadi hoti hai, kyunki sorted array me 2 barabar values ke beech koi doosri value nahi baith sakti. Block pehle us index se shuru hota hai jiski value `≥ x` hai (yahi `lower_bound` hai), aur us pehle index se theek pehle khatam hota hai jiski value `> x` hai (yahi `upper_bound` hai). Beech ke har index me `x` hai, aur bahar kisi me nahi. To lambaai `upper_bound - lower_bound` theek ginti hai. Agar `x` gayab hai, to dono searches same index deti hain, aur lambaai 0 hai.

**C++: `sort` aur `equal_range`.** `equal_range(first, last, v)` iterators ka ek pair deta hai: `first` `lower_bound(v)` hai aur `second` `upper_bound(v)`. Ginti unka antar hai:

```cpp
sort(a.begin(), a.end());
auto [lo, hi] = equal_range(a.begin(), a.end(), x);
int cx = hi - lo;
```

`auto [lo, hi]` wala form structured binding hai, C++17 se. Har query 4 binary searches leti hai, lagbhag 4 · 18 = 72 steps, 4 · 10^5 ki jagah.

Chalo sorted ledger `-200 -200 0 7 500 500 500 1000 1000` par, indexes 0 se 8 ke saath, `x = 500` ke liye 2 searches dekhte hain. `lower_bound` pehli aisi value dhoondhta hai jo 500 se neeche nahi. Ye beech, index 4, check karta hai, jisme 500 hai: 500 se neeche nahi, to jawab index 4 ya usse pehle. Ye index 2 check karta hai, jisme 0 hai: 500 se neeche, to jawab uske baad. Index 3 me 7 hai, ye bhi neeche, to block index 4 se shuru hota hai. `upper_bound` 500 se upar ki pehli value dhoondhta hai. Index 4 me 500 hai, upar nahi, to ye right jaata hai. Index 7 me 1000 hai, upar, to jawab index 7 ya usse pehle. Index 6 me 500 hai, upar nahi, to jawab uske baad: block index 7 se theek pehle khatam hota hai. Ginti 7 - 4 = 3 hai. Har search bache hue hisse ko aadha karti hai, isliye 2 · 10^5 entries ke liye bhi use bas kuch steps chahiye.

Ab lubhaane wala shortcut: "`equal_range` binary search hai, to tez hai. Sort par time kyun lagayein?" Example 1 par bina sort kiye try karte hain. Ledger `500 -200 500 1000 -200 500 0 1000 7` hai. 500 ke liye `equal_range` index 7 par khaali block deta hai, to kehta hai 500 0 baar aata hai. 1000 ke liye ye index 7 se index 9 tak ka block deta hai, jisme 1000 aur 7 hain, to kehta hai 1000 2 baar aata hai. Pehli query `2 NO` print karti hai. **Lekin ye galat jawab deta hai!** Sahi line `5 YES` hai. Binary search maan leta hai ki beech ke left sab chhota hai aur right sab bada. Unsorted array par ye galat hai, isliye search wo aadha phenk deti hai jisme jawab hai. Koi error nahi aata; numbers bas galat hote hain.

> **Note:** `lower_bound`, `upper_bound`, `equal_range` aur `binary_search` sabko sorted range chahiye. Library ye tumhare liye check nahi karti. Agar data sorted nahi, to result "slow" nahi, bekaar hai.

**Java: `Arrays.sort` aur haath se likhe 2 bounds.** Java me `equal_range` nahi hai aur `lower_bound` bhi nahi. `Arrays.binarySearch(a, x)` `x` wala **ek** index dhoondhta hai, agar ho, aur block ke baare me kuch nahi batata. Tum us index se left aur right chal kar sire dhoondh sakte ho, par tab 10^5 baar aane wali value har query par 10^5 steps legi, aur hum wapas har query O(n) par aa jaate hain.

Isliye Java reference `int[]` ko `Arrays.sort` se sort karta hai aur 2 chhote loops likhta hai: `lowerBound(v)`, pehla index jisme `a[i] ≥ v`, aur `upperBound(v)`, pehla index jisme `a[i] > v`. Dono me 1 character ka farak hai: `a[mid] < v` ke saamne `a[mid] <= v`. Ginti `upperBound(v) - lowerBound(v)` hai.

Ek trick jo tum dekh sakte ho wo `lowerBound(v + 1) - lowerBound(v)` hai. Integers ke liye ye kaam karta hai, kyunki `v` se badi pehli value `v + 1` ke barabar ya usse badi pehli value hai. Yahan `v + 1` zyada se zyada 2000000001 hai, jo abhi bhi `int` me aata hai. Par agar amounts 2147483647 tak ja sakte, to `v + 1` overflow hokar negative number ban jaata. Asli `upperBound` likhna is sawaal se bacha leta hai.

Java ke reader ko bhi dhyaan chahiye. 4 · 10^5 numbers ke liye `Scanner` bahut slow hai. Reference `DataInputStream` se bytes padhta hai aur har number haath se banata hai, aur withdrawals ke liye shuru ka `-` maanta hai.

**Python: `sort` aur `bisect`.** `bisect_right(a, x) - bisect_left(a, x)` ginti hai, searches ka wahi pair.

**JavaScript:** `Int32Array` numbers ki tarah sort karta hai, jo negative values ke saath maayne rakhta hai: plain array ka default `sort()` strings compare karta hai, aur wo -200 ko -2000000000 se pehle aur 1000 ko 7 se pehle rakh deta.

**C: `qsort` aur 1 bound function.** C me `qsort` aur `bsearch` hain, par `bsearch`, Java ke `binarySearch` ki tarah, sirf koi ek barabar element dhoondhta hai. C reference `qsort` se sort karta hai aur flag wala 1 bound function likhta hai: flag ke bina ye tab right jaata hai jab `a[mid] < v`, jo `lower_bound` hai; flag ke saath ye `a[mid] == v` par bhi right jaata hai, jo `upper_bound` hai.

**Map ka kya?** Wo bhi achha jawab hai. Har amount ek baar hash map me gino (C++ me `unordered_map<int, int>`, Java me `HashMap<Integer, Integer>`), phir har query 2 lookups hai, average O(1). Ya sorted map (`map`, `TreeMap`) use karo, O(log n) lookups ke saath. To yahan sort plus search "library wala tareeka" kyun hai?

- Ye `int` ka 1 array hai. Na hashing, na boxed `Integer` keys, na har entry par extra memory. Java me 2 · 10^5 entries wala `HashMap<Integer, Integer>` `int[]` se kai guna memory leta hai.
- Hash maps ko jaan-boojh kar slow kiya ja sakta hai. Contests me kuch tests aise banaye jaate hain ki bahut si keys ek hi bucket me girein. Sorted array har search par hamesha O(log n) leta hai, values kuch bhi hon.
- Wahi sorted array bina extra code ke aur sawaalon ke jawab deta hai: "kitne amounts `l` aur `r` ke beech hain?" `upper_bound(r) - lower_bound(l)` hai, jo hash map nahi kar sakta.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya kisi bhi binary search se **pehle** array sort hua?
- Kya ginti `upper - lower` hai, upar wale sire ke liye pehla index `> v` use karke, `≥ v` nahi?
- Kya comparison sakht hai, `cx > cy`, taaki tie `NO` print kare?
- Kya gayab amount ginti 0 deta hai?
- Kya Java reader `-` sign sambhalta hai?
- Kya output 1 string me bana aur ek baar print hua?

[[code-tabs]]

C++ code ledger ko `vector<int>` me padhta hai, use ek baar sort karta hai, aur `equal_range` ko ek chhote lambda `countOf` me lapetta hai jo block ki lambaai deta hai. Har query use do baar call karti hai aur output string me 1 line jodti hai. Java code `DataInputStream` se padhta hai, `Arrays.sort` se sort karta hai, aur apne `lowerBound` aur `upperBound` use karta hai. Python version sort karta hai aur `bisect_left` aur `bisect_right` use karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur sorted ledger aur ginatiyaan dekhte hain.

[[visual:ledger-dry-run]]

Sort ke baad ledger `-200 -200 0 7 500 500 500 1000 1000` hai. Query `500 1000`: 500 ka block indexes 4 se 6 hai, 3 entries; 1000 ka block indexes 7 aur 8 hai, 2 entries; to `5 YES`. Query `-200 7`: 2 aur 1, to `3 YES`. Query `1000 500`: 2 aur 3, to `5 NO`. Query `0 42`: 1 aur 0, to `1 YES`; 42 ke liye dono searches index 4 par rukti hain, jahan 500 42 se upar ki pehli value hai, isliye block khaali hai. Query `42 42`: 0 aur 0, to `0 NO`. Query `7 -200`: 1 aur 2, to `3 NO`.

**Time complexity:** O(n log n + q log n). Sort O(n log n) hai. Har query 4 binary searches hai, O(log n).

**Space complexity:** array ke liye O(n). Na map, na extra copies.

Dilchasp baatein:

- **Ek baar sort, kai baar search.** Sort ek baar O(n log n) leta hai; uske baad har query sasti hai.
- **Ginti ek block ki lambaai hai.** `equal_range` 1 call me dono sire deta hai.
- **Chhoti library call poora loop chhupa sakti hai.** `count` aur `Collections.frequency` dono O(n) hain.
- **Unsorted data par binary search galat jawab deti hai, slow nahi.**
- **Map bhi kaam karta hai,** par sorted array chhota hai, bure hash cases se safe hai, aur range counts ka jawab bhi deta hai.

Humne kaise test kiya:

- Brute force, jo har entry ko `x` aur `y` se compare karta hai, ne har chhota test check kiya.
- Har amount ki bahut copies wale shuffled ledgers bina sort ke `equal_range` ko pakadte hain.
- Pehle se sorted ledger check karta hai ki do baar sort karne se nuksaan nahi.
- -2 · 10^9, -1, 0, 1 aur 2 · 10^9 wale amounts negative numbers aur range ke sire check karte hain.
- `x = y`, ties, aur gayab amounts wali queries `YES` aur `NO` ka niyam check karti hain.
- 8 · 10^4 queries ke saath 2 · 10^5 chhote amounts `count` aur `Collections.frequency` ko pakadte hain.

Aam galtiyan:

- Har query ke liye `count` ya `Collections.frequency` call karna.
- Ledger sort karne se pehle us par `equal_range` ya `lower_bound` use karna.
- `Arrays.binarySearch` use karna aur maan lena ki ye batata hai kitni copies hain.
- Tie par `YES` print karna.
- Aisa Java reader jo `-` sign gira de.
- `lowerBound(v + 1)` jahan `v + 1` overflow ho sakta hai.

Is chapter ki related problems: `dedupe-sorted-list` (sort aur binary search, par copies ginne ki jagah hatana) aur `target-day-prefix` (running totals par `lower_bound`, jahan barabar values bhi aati hain).

Interview follow-ups:

- **Agar query pooche ki kitne amounts `l` aur `r` ke beech hain?** Sorted array par ye `upper_bound(r) - lower_bound(l)` hai, O(log n). Hash map iska jawab nahi de sakta.
- **Agar queries ke beech nayi entries aati rahein?** Sorted array me insert karna slow hai. Amount se ginti ka map (`map` ya `HashMap`) use karo aur har nayi entry par 1 jodo.
- **Agar hume sirf ye jaanna ho ki `x` aata hai ya nahi?** C++ me `binary_search` ya Java me `Arrays.binarySearch(a, x) >= 0` kaafi hai.
- **Agar hume sabse zyada baar aane wala amount chahiye?** Sorted array par ek baar chalo aur sabse lamba block yaad rakho: sort ke baad O(n).
- **Agar amounts 10^18 tak hote to?** Sirf type badalta hai: C++ me `long long`, Java me `long[]`. Sorting aur 2 searches waise hi kaam karte hain, aur ginatiyaan abhi bhi `int` me aati hain.

**Revision card:** ek value ki copies kai baar ginne ke liye ek baar sort karo aur uske block ki lambaai lo: C++ me `equal_range(b, e, x)` (`hi - lo`), Java me haath se likha `upperBound(x) - lowerBound(x)`, Python me `bisect_right - bisect_left`. `count` aur `Collections.frequency` har call par O(n) hain. Binary search ko sorted data chahiye.

**Ledger ek baar sort karo, aur har ginti ek block ki lambaai ban jaati hai jise 2 binary searches dhoondh leti hain.**
