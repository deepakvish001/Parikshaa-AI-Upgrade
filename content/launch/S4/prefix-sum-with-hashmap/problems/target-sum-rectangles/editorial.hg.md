## Samasya

**Munafe `a[i][j]` ka ek `n` by `m` grid (negative numbers allowed) aur ek target `k` diya hai. Wo blocks gino, rows `r1..r2` aur sections `c1..c2`, jinka total theek `k` hai.**

```
Input:
2 3 2
1 -1 2
0 3 -2

Output:
4
```

Total 2 wale 4 blocks hain: row 1, sections 1 se 3 (`1 - 1 + 2 = 2`); row 1, akela section 3 (`2`); rows 1 se 2, section 2 (`-1 + 3 = 2`); aur rows 1 se 2, sections 2 se 3 (`-1 + 2 + 3 - 2 = 2`).

## Samasya samjho

Turant code par mat koodo. Ye ek jaani-pehchaani problem ka 2D cousin hai: "array ke wo stretches gino jinka total `k` hai". Plan hoga 2D problem ko kai baar usi 1D problem tak utaarna. Par pehle pakka kar lete hain ki block kya hai aur cheezein kitni badi hoti hain.

**Block** 4 numbers se chuna jaata hai: upar ki row `r1`, neeche ki row `r2 ≥ r1`, baayaan section `c1` aur daayaan section `c2 ≥ c1`. Usme kam se kam 1 plot hai. 1 row ka block (`r1 = r2`) allowed hai, 1 section ka bhi, aur akela plot bhi. Do blocks alag hain agar 4 me se koi bhi number alag ho.

Block ka **total** uske plots ka seedha jod hai. Kyunki plot negative ho sakta hai (nuksaan), ek plot jodne se total chhota ho sakta hai. Ye yaad rakho: ye har us trick ko khatam karta hai jise badhte totals chahiye.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, k and the grid -> reduce to many 1D counting problems -> print 1 count
```

> **Note:** Interview me poochho ki grid ki kaunsi side chhoti hai. Yahan rows zyada se zyada 30 hain aur sections zyada se zyada 5000. Achha grid algorithm aksar "chhoti side ka square guna badi side" leta hai, aur kaunsi side square karte ho isse bahut farak padta hai.

### Input ke sawaal

- Kitni rows? **1 se 30 tak.** Chhota number.
- Kitne sections? **1 se 5000 tak.** Bada number.
- Munafa kitna bada? **-10^5 se 10^5 tak.** Ye 0 ho sakta hai aur negative bhi.
- `k` kitna bada? **-1.5 · 10^10 se 1.5 · 10^10 tak.** Ye 0 ya negative ho sakta hai, aur `int` me nahi aata.
- Kya grid kisi tarah sorted hai? **Nahi.** Munafe kisi bhi order me aate hain.

### Output ke sawaal

- Kya print hota hai? **1 integer, total `k` wale blocks ki ginti.**
- Kya ye 0 ho sakta hai? **Haan.**
- Total kitna bada ho sakta hai? Poore map me `30 · 5000 = 1.5 · 10^5` plots hain, har ek `10^5` tak, to total size me `1.5 · 10^10` tak ja sakta hai. **Ye 2^31 − 1 se aage hai, to totals ko 64 bits chahiye.**
- Ginti kitni badi ho sakti hai? Blocks ki ginti (rows ke chunaav) guna (sections ke chunaav) hai: `30 · 31 / 2 = 465` aur `5000 · 5001 / 2 = 12502500`, to `465 · 12502500 = 5813662500`. Agar har munafa 0 hai aur `k = 0`, to har block match karta hai. **Ye lagbhag 5.8 · 10^9 hai, to ginti ko bhi 64 bits chahiye.**

Totals aur ginti dono ko C++ me `long long` aur Java me `long` chahiye. Ek akela plot `int` me aata hai, aur yahi jaal hai: values chhoti dikhti hain, jod nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote maps haath se dekhte hain.

**Example 1:** Sample 1, map `1 -1 2` ke neeche `0 3 -2`, `k = 2` → `4`.

**Kyun ye example?** Isme 1-row block hai, akela plot hai, 2-row blocks hain, section 1 se shuru hone wala block hai aur andar negative plots wale blocks hain. Isme sirf 18 blocks hain, to hum sab check kar sakte hain.

**Example 2:** map `0 0` ke neeche `0 0`, `k = 0` → `9`.

**Kyun ye example?** Har block match karta hai. Ye dikhata hai ki ginti kitni tezi se badhti hai: 2 by 2 map me hi `3 · 3 = 9` blocks hain. Ye ye bhi dikhata hai ki har block apne 4 numbers se gina jaata hai, apne total se nahi.

**Example 3:** map `-1 -2` ke neeche `2 -1`, `k = -3` → `2`.

**Kyun ye example?** Target negative hai. Row 1 (`-1 - 2`) aur section 2 (`-2 - 1`) dono -3 dete hain. Tareeke me kuch bhi `k > 0` maan kar nahi chal sakta.

**Example 4:** 1-row map `1 2 0 3 -3`, `k = 3` → `5`.

**Kyun ye example?** 1 row ke saath problem theek "array ke total `k` wale stretches gino" hai. Matching stretches hain `1 2`, `1 2 0`, `0 3`, `3` aur poori row; neeche inhe dhyan se ginte hain. Yahi 1D problem hum dobara use karenge.

Chalo Example 4 se shuru karte hain aur haath se, dheere wale tareeke se ginte hain. Left end fix karo aur right badhao:

- Section 1 se: `1`, `3` ✓, `3` ✓, `6`, `3` ✓. 3 matches.
- Section 2 se: `2`, `2`, `5`, `2`. Koi match nahi.
- Section 3 se: `0`, `3` ✓, `0`. 1 match.
- Section 4 se: `3` ✓, `0`. 1 match.
- Section 5 se: `-3`. Koi match nahi.

Kul `3 + 0 + 1 + 1 + 0 = 5`. Section 3 ka 0 match `1 2` ko double karta hai, aur ant ka -3 `1 2 0 3 -3` ko phir total 3 bana deta hai, to total `k` paar karne ke baad bhi match wapas aa sakta hai.

Ab Example 1. Block rows ka chunaav plus sections ka ek stretch hai. Rows ke 3 chunaav hain: row 1, row 2, rows 1 se 2. Har ek ke liye chuni rows par har section jodo; ise `col` kaho:

| rows | col for sections 1, 2, 3 | stretches of col with total 2 |
|---|---|---|
| 1 to 1 | `1 -1 2` | `1 -1 2`, `2` |
| 1 to 2 | `1 2 0` | `2`, `2 0` |
| 2 to 2 | `0 3 -2` | none |

`2 + 2 + 0 = 4`. ✓ Beech wali row dekho: section 2 aur sections 2 se 3 ke 2-row blocks array `col = 1 2 0` ke stretches `2` aur `2 0` ban gaye.

Observations:

- **Block = row range + section range.** Row range fix hote hi block ka total section range par `col` ka jod hai.
- **To har row range ek 1D problem hai.** `col` ke total `k` wale stretches gino. Ye is chapter ke lesson ki problem hai, aur negative numbers ke saath uska auzaar prefix total aur hash map hai.
- **Row ranges kam hain.** Zyada se zyada `30 · 31 / 2 = 465`. Size 5000 ki 465 1D problems hal karna sasta hai.
- **`col` ek baar me 1 row se ban sakta hai.** Fixed top row ke liye bottom row ko 1 neeche le jaana bas us row ko `col` me jodta hai.

**Pehle ek galat raasta.** Pichhle chapters ne "total `k` wale stretch" ke liye sliding window sikhaya: total `k` se kam ho to right end badhao, zyada ho to left end chhota karo. Chalo row `1 2 0 3 -3` par `k = 3` ke saath try karte hain. Window `1`: 3 se kam, badhao. `1 2` = 3 ✓. Badhao: `1 2 0` = 3 ✓. Badhao: `1 2 0 3` = 6, 3 se zyada, chhota karo: `2 0 3` = 5, chhota karo: `0 3` = 3 ✓, badhao: `0 3 -3` = 0... Window `1 2 0 3 -3` (total 3) aur akele `3` (total 3) ko paar kar chuki hai, aur unpar kabhi wapas nahi aayegi. Ye 5 me se 3 dhoondhti hai. **Lekin ye galat jawab hai!** Negative number ke saath plot jodne se total ghat sakta hai, to "bahut bada, chhota karo" un windows ko phenk deta hai jinhe baad ka negative number theek kar deta. **Seekh: sliding window ko aise totals chahiye jo window badhne par sirf badhein, yaani koi negative number nahi. Negatives ke saath prefix totals aur hash map use karo.**

### Brute force

Seedha tareeka har block try karta hai. 2D prefix table `P[i][j]` (rows 1 se `i` aur sections 1 se `j` ka total) ke saath har block ka total 4 lookups leta hai:

```
for r1 = 1 .. n:
  for r2 = r1 .. n:
    for c1 = 1 .. m:
      for c2 = c1 .. m:
        total = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
        if total == k: ans = ans + 1
```

Ye saaf sahi hai: ye har block ek baar dekhta hai, aur 2D prefix formula uska exact total deta hai. Prefix table ke bina ye aur bhi dheema hota, kyunki block ko plot-plot jodne me har block par `n · m` tak steps lagte hain.

Ye kitna dheema hai? Blocks ki ginti `465 · 12502500` hai, lagbhag `5.8 · 10^9`. Har block par 4 lookups ke saath bhi ye arabon steps hain; hamara C++ version sabse bade tests par 1 second limit ke saamne 4 seconds se zyada leta hai. Hamara Python brute force, jo har row range ke columns jodta hai aur phir har section range try karta hai, chhote maps ke liye achha checker hai, aur hum use waise hi use karte hain.

Barbaadi kahan hai? Fixed row range ke liye brute force saari `m(m + 1) / 2` section ranges ek-ek karke try karta hai. Par "kitni section ranges ka total `k` hai" ginti ka sawaal hai, aur array ke stretches ke ginti wale sawaal hash map ke saath 1 pass me hal ho sakte hain. Ye 2 andar ke loops ko 1 se badal deta hai.

### Optimal

**Step 1: 1D auzaar.** Array `col[1..m]` ke liye maano `pre[0] = 0` aur `pre[j] = col[1] + ... + col[j]`. Stretch `c1..c2` ka total `pre[c2] - pre[c1 - 1]` hai. Ye `k` ke barabar theek tab hai jab

```
pre[c1 - 1] = pre[c2] - k
```

To `c2` ko 1 se `m` tak running `pre` ke saath chalao, aur ek map `seen` rakho jo prefix total ko batata hai ki wo `pre[0..c2 - 1]` me kitni baar aaya. Har section par: `pre` update karo, `seen[pre - k]` answer me jodo, phir `seen[pre]` me 1 jodo. Map `pre[0]`, khaali prefix, ke liye `{0: 1}` se shuru hota hai, jo stretch ko section 1 se shuru hone deta hai.

Chalo ise Example 4 par chalate hain, `col = 1 2 0 3 -3`, `k = 3`:

| section | col | pre | need = pre - 3 | seen[need] | ans |
|---|---|---|---|---|---|
| start | - | 0 | - | - | 0 |
| 1 | 1 | 1 | -2 | 0 | 0 |
| 2 | 2 | 3 | 0 | 1 | 1 |
| 3 | 0 | 3 | 0 | 1 | 2 |
| 4 | 3 | 6 | 3 | 2 | 4 |
| 5 | -3 | 3 | 0 | 1 | 5 |

5, haath wali ginti jitna. Section 4 par prefix 3 ki 2 copies (sections 2 aur 3 ke baad) stretches `0 3` aur `3` deti hain. Section 5 par 0 ki copy khaali prefix hai, aur stretch poori row hai.

**Step 2: rows fix karo.** Har top row `top` aur har bottom row `bot ≥ top` ke liye `col[c]` banao = rows `top..bot` par section `c` ka total, aur `col` par 1D auzaar chalao. Har block theek ek baar ginta hai: apni row range wale run me, apne right section par.

**Step 3: `col` saste me banao.** Fixed `top` ke liye `col` saara 0 se shuru karo. Phir `bot = top, top + 1, ..., n` ke liye row `bot` ko `col` me jodo (`m` additions) aur 1D auzaar chalao (`m` steps). Pehla run, `bot = top`, 1-row blocks hai; use chhodna nahi hai.

Chalo Example 1 ko `k = 2`, `top = row 1` ke saath chalate hain:

- `bot = row 1`: `col = 1 -1 2`. Prefixes `1, 0, 2`. Section 1 par hume `-1` chahiye: koi nahi. Section 2 par `-2` chahiye: koi nahi. Section 3 par `pre = 2`, hume `0` chahiye: `seen[0] = 2` (khaali prefix aur section 2 ke baad wala prefix). Ye sections 1 se 3 aur akela section 3 deta hai. Ginti 2.
- `bot = row 2`: row 2 jodo, `col = 1 2 0`. Prefixes `1, 3, 3`. Section 2 par `pre = 3`, hume `1` chahiye: ek baar mila (section 1 ke baad), stretch section 2 hai. Section 3 par `pre = 3`, hume `1` chahiye: phir ek baar mila, stretch sections 2 se 3 hai. Ginti 4.

Phir `top = row 2`, `bot = row 2`: `col = 0 3 -2`, prefixes `0, 3, 1`. Hume baari-baari `-2`, `1` aur `-1` chahiye, aur inme se koi pehle ka prefix nahi. Ginti 4 hi rehti hai. ✓

> **Note:** Har pair `(top, bot)` ke liye map dobara shuru karo. Ek row range ke prefixes ka doosri row range ke prefixes se koi lena-dena nahi; map me purani entries chhodna unhe mila deta hai aur aise "blocks" ginta hai jinka top aur bottom unke left aur right edges ke beech badal jaata hai.

**Kaunsi side square karein.** Kharcha `(row pairs) · m = n(n + 1) / 2 · m` hai. `n = 30` aur `m = 5000` ke saath ye `465 · 5000 ≈ 2.3 · 10^6` map steps hain. Agar hum sections ke pairs fix karke rows par chalte, to ye `12502500 · 30 ≈ 3.75 · 10^8` hota: 160 guna zyada. Jis problem me koi bhi side chhoti ho sakti hai, wahan roles badlo (ya grid transpose karo) taaki hamesha chhoti side square ho.

**Ek madadgaar tasveer.** Map ki ek patti ko 2 rulers ke beech pakdo, ek row `top` ke saath aur ek row `bot` ke saath. Patti ko upar se neeche dabaa kar flat karo, taaki har section 1 number ban jaaye: wahi `col` hai. Har block jiske upar aur neeche ke kinaare 2 rulers par baithte hain, ab is flat patti ka ek stretch hai. Neeche wale ruler ko 1 row neeche le jaana bas 1 aur row patti me dabaata hai, isiliye `col` 1 row jodkar badhta hai aur use kabhi dobara banana nahi padta.

**2D prefix table kahan gayi?** Brute force ko block ka total `O(1)` me paane ke liye uski zaroorat thi. Optimal solution ko nahi, kyunki wo kabhi kisi diye hue block ka total nahi poochhta. Wo 1 row range ke sections par order me chalta hai, aur running `pre` section 1 se current section tak ke block ka total hai; `col` khud rows `top..bot` par column ka prefix total hai. Ek tarah se 2D prefix ka idea abhi bhi hai, 2 running sums me bata hua: 1 rows ke neeche (`col` ke andar) aur 1 sections ke paar (`pre` ke andar). Unhe store karne ki jagah running rakhna hi map ko 2 andar ke loops ki jagah lene deta hai.

**Ek doosra galat raasta.** Koi "rows ka pair fix karo" padhta hai aur `for bot = top + 1 .. n` likhta hai, kyunki pair 2 alag rows hona chahiye. Example 1 par ye akeli row 1 aur akeli row 2 ke runs chhod deta hai, aur 2 print karta hai. **Lekin ye galat jawab hai!** Blocks "row 1, sections 1 se 3" aur "row 1, section 3" kho jaate hain. **Seekh: rows ki range me 1 row ki range bhi shaamil hai. Jab `l ≤ r` par loop karo, `r` ko `l` se shuru karo, `l + 1` se nahi.**

**C++.**

```cpp
vector<long long> col(m);
unordered_map<long long, long long> seen;
for (int top = 0; top < n; top++) {
    fill(col.begin(), col.end(), 0);
    for (int bot = top; bot < n; bot++) {          // bot = top: 1-row blocks
        for (int c = 0; c < m; c++) col[c] += g[bot][c];
        seen.clear();
        seen[0] = 1;                               // the empty prefix
        long long pre = 0;
        for (int c = 0; c < m; c++) {
            pre += col[c];
            auto it = seen.find(pre - k);
            if (it != seen.end()) ans += it->second;
            seen[pre]++;                           // store after the lookup
        }
    }
}
```

`col`, `pre`, `k` aur `ans` sab `long long` hain. Lookup `find` use karta hai, taaki missing keys insert na hon. Loops se pehle ek baar `seen.reserve(2 * m + 2)` `clear` ko sasta rakhta hai aur rehash se bachata hai.

**Java.**

```java
long[] col = new long[m];
HashMap<Long, Integer> seen = new HashMap<>();
for (int top = 0; top < n; top++) {
    Arrays.fill(col, 0);
    for (int bot = top; bot < n; bot++) {          // bot = top: 1-row blocks
        for (int c = 0; c < m; c++) col[c] += g[bot][c];
        seen.clear();
        seen.put(0L, 1);                           // the empty prefix
        long pre = 0;
        for (int c = 0; c < m; c++) {
            pre += col[c];
            ans += seen.getOrDefault(pre - k, 0);
            seen.merge(pre, 1, Integer::sum);      // store after the lookup
        }
    }
}
```

Map ke counts `int` me aate hain (har row range me zyada se zyada `m + 1`), par keys `Long` hain aur `ans` `long` hai. `HashMap<Long, Integer>` har key ko box karta hai; in limits par Java ke liye 2.3 · 10^6 operations theek hain, aur isiliye sections 5000 par rukte hain.

**Ye sahi kyun hai?** Koi bhi block `(r1, r2, c1, c2)` lo. `top = r1`, `bot = r2` wale run me array `col` theek un rows par har section ka total rakhta hai, to block ka total `pre[c2] - pre[c1 - 1]` hai. Jab loop `c2` par hai, map `pre[0..c2 - 1]` rakhta hai, `pre[c1 - 1]` samet, aur lookup use tabhi ginta hai jab total `k` ho. Har block theek 1 run me aur theek 1 section par aata hai, to wo theek ek baar ginta hai.

**Complexity ke dabbe.** Brute force `O(n^2 · m^2)` hai. Isse behtar kya ho sakta hai? `O(n^2 · m log m)` har row range ke prefixes sort karke binary search se aata, jo chalta hai aur hash map ke bina tum yahi karte. `O(n^2 · m)` har row range par 1 pass hai, har section par `O(1)` map ka kaam, jo hamare paas hai. `O(n^2 · m)` se behtar ke liye har row range ko alag se dekhne se bachna padega, aur negative numbers ke saath exact totals ke liye aam taur par ye mumkin nahi maana jaata.

## Code likho

Agar Example 1 ki table saaf hai, to code 3 nested loops hai. Pehle sanity checks:

- Kya `bot` `top` se shuru hota hai, taaki 1-row blocks ginein?
- Kya `top` badalne par `col` 0 par reset hota hai, aur `bot` hilne par sirf judta hai?
- Kya har pair `(top, bot)` ke liye map clear hokar `{0: 1}` hota hai?
- Kya lookup `pre - k` hai (`k - pre` nahi), aur kya wo `pre` store karne se pehle aata hai?
- Kya `col`, `pre`, `k` aur `ans` 64-bit hain?
- Kya chhoti side hi square ho rahi hai? Yahan rows zyada se zyada 30 hain, to haan.
- Kya input tez padha jaata hai? 1.5 · 10^5 tak numbers.

**Memory.** Hum grid rakhte hain (`1.5 · 10^5` numbers), size `m` ka 1 array `col`, aur zyada se zyada `m + 1` keys ka 1 map. Ye kuch megabytes hain. Hum poore map ki 2D prefix table kabhi nahi banate, aur uski zaroorat bhi nahi.

**Brute force ke saath test karo.** 10 rows aur 60 sections tak ke random maps banao, munafe -2 se 2 me taaki bahut se blocks match karein, aur brute force se milao. Aisa loop missing `{0: 1}` turant pakadta hai (section 1 se shuru hone wala koi bhi block), aur `bot = top + 1` bhi turant (koi bhi 1-row block). Ye `int` totals nahi pakdega; uske liye hamare paas tests hain jahan har munafa `10^5` ya `-10^5` hai, jinke running totals size me `6 · 10^9` tak jaate hain.

[[code-tabs]]

C++ aur Java code kadam-kadam milte hain: grid padho, phir `top` aur `bot` par loops, phir map ke saath sections par 1 pass. Python `col` me row tezi se jodne ke liye `list(map(add, col, g[bot]))` aur map ke liye `dict` use karta hai. C me hash map nahi, to C version ki apni chhoti table hai: linear probing wale 16384 slots, aur har slot par ek stamp taaki "map clear karo" ka koi kharcha na ho. JavaScript totals ko `Number` me rakhta hai, jo yahan exact hai kyunki har total 2^53 se bahut neeche rehta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Har row range ke column totals, running prefix, aur ginti ka badhna dekho.

[[visual:rectangles-dry-run]]

Akeli row 1 ke liye lookups 2 blocks paate hain, rows 1 se 2 ke liye 2 aur, aur akeli row 2 ke liye koi nahi: program 4 print karta hai.

**Time complexity:** `O(n^2 · m)`: `n(n + 1) / 2` row ranges, aur har ek ke liye `col` me `m` additions aur `m` map steps. Limits par ye lagbhag `2.3 · 10^6` map steps hain, brute force ke lagbhag `5.8 · 10^9` blocks ke saamne.

**Space complexity:** padhe hue grid ke liye `O(n · m)`, plus `col` aur map ke liye `O(m)`.

Dilchasp observations:

- **2 rows fix karna 2D problem ko 1D bana deta hai.** Yahi chaal "sabse bade sum wala rectangle" (`col` par Kadane ke saath) aur "total `k` wale rectangles gino" (`col` par prefix map ke saath) dono hal karti hai.
- **Chhoti side square karo.** Jab `n = 30` aur `m = 5000` hon, to `n^2 · m` aur `m^2 · n` bahut alag hain.
- **1D auzaar wahi hai.** Prefix total, `{0: 1}` se shuru map, `pre - k` dhoondho, phir store karo. Sirf wo array naya hai jis par ye chalta hai.
- **Negative numbers auzaar tay karte hain.** Wo sliding window tod dete hain, aur prefix map ko signs ki parwaah nahi.
- **Chhoti values, bade jod.** Har plot `int` me aata hai; totals aur ginti nahi.

Humne kaise test kiya:

- Brute force ne har chhota map check kiya.
- Samples aur wo random tests jo `k` ko section 1 se shuru hone wale block par nishana banate hain, `{0: 1}` ke bina wala map pakadte hain.
- Lagbhag har test me matching 1-row block hai, jo `bot = top + 1` pakadta hai.
- Har munafa `10^5` ya `-10^5` aur 2000 sections wale maps running totals ko size me `6 · 10^9` tak le jaate hain, jo `int` totals pakadta hai.
- `k = 0` ke saath 30 by 5000 ka saara-zero map `5813662500` matches deta hai, jo `int` ginti pakadta hai.
- 30 rows aur 5000 sections har block ka `O(n^2 · m^2)` check pakadte hain.
- 1 row aur 1 section wale maps check karte hain ki side 1 hone par loops chalte hain.

Aam galtiyan:

- `bot` ko `top + 1` se shuru karna.
- `{0: 1}` bhoolna, ya row ranges ke beech map clear na karna.
- `col` ya `pre` ko `int` me rakhna kyunki har plot fit hota hai.
- Badi side square karna: rows kam hone par sections ke pairs fix karna.
- `pre - k` ki jagah `k - pre` dhoondhna.

Is chapter ke related problems: `stretches-divisible-by-k` (1D ginti, key `pre mod k` ke saath), `longest-target-stretch-signed` (ginti ki jagah sabse lambe stretch ke liye 1D prefix map) aur `xor-target-stretches` (wahi ginti, sums ki jagah XOR ke saath).

Interview follow-ups:

- **Agar dono sides 300 tak ho sakti hain?** Tab `n^2 · m ≈ 1.35 · 10^7` map steps: C++ aur Java me ab bhi theek. Hamesha chhoti side square karo.
- **Agar ginti ki jagah sabse bada block total chahiye?** Usi tarah 2 rows fix karo aur prefix map ki jagah `col` par Kadane ka algorithm chalao.
- **Agar total zyada se zyada `k` wale blocks chahiye?** Har row range ke liye, har `pre` par, `≥ pre - k` wale pehle ke prefixes ki ginti chahiye. Ek sorted structure (compressed prefixes par Fenwick tree, ya merge sort counting) `O(n^2 · m log m)` deta hai.
- **Agar saare munafe non-negative hon?** Tab fixed row range ke liye totals window ke saath badhte hain, aur 2-pointer sliding window bina map ke total `k` wale stretches gin leti hai.
- **Agar grid me sirf 1 row ho?** Tab ye theek 1D problem hai, aur algorithm 1 row range chalata hai.

**Revision card:** rows `top ≤ bot` fix karo (`bot` ko `top` se shuru karke); `col[c] +=` row `bot`; prefix map `{0: 1}`, `pre - k`, pehle lookup phir store se `col` ke total `k` wale stretches gino; chhoti side square karo; 64-bit totals aur ginti; `O(n^2 · m)`.

**Jab 2D sawaal sub-rectangles ke baare me poochhe, 2 rows fix karo, columns ko 1 array me dabao, aur wahi 1D auzaar dobara use karo jo pehle se chalta hai.**
