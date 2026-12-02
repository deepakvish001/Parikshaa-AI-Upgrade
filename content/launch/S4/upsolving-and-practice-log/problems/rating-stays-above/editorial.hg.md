## Samasya

**Order me `n` contests ke baad ki ratings `rating[1..n]` di hain, `q` targets ke jawab do: target `t` ke liye wo pehla contest `i` print karo jiske liye `rating[i]`, `rating[i + 1]`, ..., `rating[n]` sab kam se kam `t` hain, ya `-1` agar `rating[n] < t`.**

```
Input:
6 4
1200 1350 1280 1420 1390 1510
1300 1500 1600 1390

Output:
4
6
-1
4
```

1300 ke liye: rating contest 2 ke baad 1350 tak pahunchti hai, par contest 3 ke baad 1280 par gir jaati hai. Contest 4 se ye 1420, 1390, 1510 hai, kabhi 1300 se neeche nahi, to jawab 4 hai. 1500 ke liye sirf aakhri rating kaafi oonchi hai: 6. 1600 ke liye sabse nayi rating 1510 bhi kam hai: -1. 1390 ke liye contest 5 ke baad ki rating 1390 target ke barabar hai, jo allowed hai: 4.

## Samasya samjho

Ye chapter kehta hai: apni practice problems apni rating plus 100 se plus 200 par chuno. Par "tumhari rating" har contest ke baad hilti hai. Achha contest use upar dhakelta hai, bura neeche kheenchta hai. To tum kab keh sakte ho ki tum 1400 ke coder ho? Us din nahi jab pehli baar 1400 chhuaa, kyunki agla contest tumhe wapas 1330 par le ja sakta hai. Ek imaandaar jawab hai: **us contest se jiske baad tum phir kabhi 1400 se neeche nahi gaye.** Tanvi ka tracker yahi har us target ke liye nikaalta hai jo wo type karti hai.

Turant code par mat koodo. Chalo shart ko bilkul saaf karte hain.

- **Contest `i` target `t` ke liye tab kaam karta hai jab `rating[i]` se `rating[n]` tak har rating kam se kam `t` ho.** Ye contest `i` ke baad ki rating aur saare baad walon ke baare me hai. Pehle ki ratings maayne nahi rakhtin.
- **Barabar theek hai.** Theek `t` ki rating drop nahi hai. Sample 1 1390 poochhta hai, aur contest 5 ke baad rating theek 1390 hai; contest 4 phir bhi kaam karta hai.
- **Hume sabse chhota kaam karne wala `i` chahiye.** Agar `i` kaam karta hai, to `i + 1` bhi kaam karta hai, kyunki wo kam ratings check karta hai. To kaam karne wale contests ant me ek block banate hain: `i`, `i + 1`, ..., `n`. Hume chahiye ki block kahan shuru hota hai.
- **Agar `rating[n] < t`, to kuch kaam nahi karta.** Akela contest `n` bhi fail hai, to block khaali hai, aur hum `-1` print karte hain.

Ye raha Sample 1, "kam se kam 1300" ke nishaan ke saath:

| contest | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| rating | 1200 | 1350 | 1280 | 1420 | 1390 | 1510 |
| kam se kam 1300? | nahi | haan | nahi | haan | haan | haan |

1300 ka jawab wahan hai jahan "haan" ki aakhri lagaataar line shuru hoti hai: contest 4. Contest 2 bhi "haan" hai, par uske baad ek "nahi" aata hai.

Solution ka dhaancha, use jaanne se pehle:

```
read n, q and the ratings -> prepare something in O(n) -> answer each target fast -> print q lines
```

### Input ke baare me sawaal

- Kitne contests? **1 se 2 · 10^5 tak.**
- Kitne targets? **1 se 2 · 10^5 tak.**
- Rating kitni badi? **0 se 4000 tak.** Target 1 se 4000 tak.
- Kya ratings sorted hain? **Nahi.** Wo kisi bhi tarah upar-neeche jaati hain.
- Kya targets repeat ho sakte hain, ya kisi bhi order me? **Haan.** Har ek ko apni line milti hai.

### Output ke baare me sawaal

- Line me kya hai? **1 se `n` tak ka contest number, ya `-1`.**
- Jawab 1 kab hai? **Jab har rating kam se kam `t` ho,** yaani jab `t` sabse chhoti rating se zyada na ho.
- `-1` kab hai? **Theek tab jab `rating[n] < t`.** Agar sabse nayi rating kam se kam `t` hai, to contest `n` kaam karta hai, to jawab hamesha hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch targets ke jawab haath se dete hain.

**Example 1:** Sample 1, ratings `1200 1350 1280 1420 1390 1510`, targets `1300`, `1500`, `1600`, `1390` → `4`, `6`, `-1`, `4`.

**Kyun ye example?** Target 1300 pehli baar contest 2 par mil jaata hai par contest 3 par kho jaata hai, to "pehli baar rating `t` tak pahunchi" jawab nahi hai. Target 1600 sabse nayi rating se upar hai, to jawab `-1` hai. Target 1390 ek rating ke barabar hai, to ye "kam se kam" ko "se zyada" ke saamne test karta hai.

**Example 2:** Sample 2, ratings `1500 1400 1300 1200 1100`, targets `1100`, `1101`, `1000` → `1`, `-1`, `1`.

**Kyun ye example?** Rating har contest ke baad girti hai. 1100 tak ka har target poori history paas karti hai, to jawab 1 hai. Sabse nayi rating se 1 point upar ka target `-1` deta hai, jabki pehli 4 ratings usse kaafi upar hain.

**Example 3:** Sample 3, ratings `1000 1000 999 1000`, targets `1000`, `999`, `1001` → `4`, `1`, `-1`.

**Kyun ye example?** Sirf 1 point ka drop, contest 3 ke baad 999 tak, target 1000 ke liye contests 1 se 3 ko bahar kar deta hai. Ratings lagbhag sapaat hain, to sirf exact comparison tay karta hai.

Chalo aakhri contest se shuru karke Example 1 haath se hal karte hain, target 1300 ke liye. Hum peeche chalte hain jab tak rating kam se kam 1300 hai:

- Contest 6: 1510, kam se kam 1300. Chalte raho.
- Contest 5: 1390, haan. Chalte raho.
- Contest 4: 1420, haan. Chalte raho.
- Contest 3: 1280, 1300 se neeche. Ruko.

Ant se "haan" ki line contests 4 se 6 hai, to jawab 4 hai. 1500 ke liye: contest 6 me 1510, haan; contest 5 me 1390, nahi. Jawab 6 hai. 1600 ke liye: contest 6 me 1510, turant nahi, to `-1`.

Observations:

- **Sirf tail ki sabse chhoti rating maayne rakhti hai.** Contest `i` tab kaam karta hai jab `rating[i..n]` saari kam se kam `t` hon, jo ye kehne ke barabar hai: `rating[i..n]` ka minimum kam se kam `t` hai. Har contest ka 1 number sab tay karta hai.
- **Wo minimum `i` badhne par sirf badh sakta hai.** `rating[i + 1..n]` wahi `rating[i..n]` hai jisme se 1 value hati. Set se value hataana uska minimum wahi rakh sakta hai ya badha sakta hai, kabhi ghata nahi sakta.
- **To "kaam karta hai" wala column nahi, nahi, ..., phir haan, haan, ... hai.** Yahi shape binary search ko pasand hai: first true search dhoondhti hai ki haan wala hissa kahan shuru hota hai.
- **Minimums `t` par nirbhar nahi.** Hum unhe targets se pehle ek baar nikaal sakte hain, aur har target ke liye dobara use kar sakte hain.

**Pehle ek galat mod.** Sabse jaldi wala idea: "pehla contest dhoondho jiski rating kam se kam `t` hai". Example 1, target 1300 par, wo 1350 ke saath contest 2 hai. **Par ye galat jawab deta hai!** Jawab 4 hai, kyunki contest 3 1280 par girta hai. Kisi rating tak pahunchne ka samay use pakde rehne ka samay nahi hai. **Seekh: shart shabd dar shabd padho. "Phir kabhi neeche nahi gayi" har baad wale contest par shart hai, 1 contest par nahi.** Mistake log me ye ek **misread** hai.

**Ek doosra galat mod.** Koi jaanta hai ki jawab binary search hai, aur first true search seedhe ratings par chala deta hai: "pehla `i` jahan `rating[i] >= t`". Example 1, target 1300 par: `lo = 1`, `hi = 6`, `mid = 3`, `rating[3] = 1280`, false, to `lo = 4`; `mid = 5`, `rating[5] = 1390`, true, `ans = 5`, `hi = 4`; `mid = 4`, `rating[4] = 1420`, true, `ans = 4`, `hi = 3`. Ye 4 print karta hai, jo kismat se sahi hai. Target 1340 par ye `mid = 3` (1280, false), `mid = 5` (1390, true), `mid = 4` (1420, true) chalta hai aur phir 4 print karta hai, ye bhi sahi. Ab Example 3 ko target 1000 ke saath try karo: `mid = 2`, `rating[2] = 1000`, true, `ans = 2`, `hi = 1`; `mid = 1`, true, `ans = 1`. Ye 1 print karta hai. **Par ye galat jawab deta hai!** Contest 3 999 par girta hai, to jawab 4 hai. **Seekh: binary search ko monotone test chahiye. Raw ratings upar-neeche jaati hain, to `rating[mid] >= t` true aur false ke beech koodta hai aur search kahin bhi utarti hai. Pehle array ko monotone banao, yahan suffix minimums se.** Mistake log me ye ek **algorithm** galti hai.

### Brute force

Seedha tarika haath ke run ke peeche chalta hai: har target ke liye aakhri contest se peeche chalo jab tak rating kam se kam `t` hai.

```
for each target t:
    j = n
    while j >= 1 and rating[j] >= t: j -= 1
    if j == n: print -1        (even the last rating is below t)
    else: print j + 1          (the run of "yes" starts after j)
```

Ye saaf taur par sahi hai: ye `t` se neeche rating wala aakhri contest dhoondhta hai, aur jawab uske theek baad wala contest hai. Agar aisa koi nahi, to `j` 0 tak pahunchta hai aur jawab 1 hai.

Ye kitna dheema hai? Ek target ise saare `n` contests chalwa sakta hai, jab poori history paas ho. `n = q = 2 · 10^5` ke saath ye `4 · 10^10` steps hain. Hamare sabse bade tests (1.1 · 10^5 contests aur 1.1 · 10^5 neeche targets) me ye lagbhag `1.2 · 10^10` steps hain, aur C++ version 1 second ki limit ke saamne 4 seconds se zyada leta hai. Usse bhi saada brute force 1 se har `i` try karta hai aur poori tail check karta hai, har target par O(n²); use hum Python me chhote tests ke checker ki tarah use karte hain.

Barbaadi kahan hai? Har target ant se wahi ratings chalta hai aur step by step nikaalta hai ki tail saari kam se kam `t` hai ya nahi. Har tail ka minimum har target ke liye wahi hai. Hum sab ek baar nikaal sakte hain.

### Optimal

**Step 1: suffix minimums.** Maano `sufmin[i] = min(rating[i], rating[i + 1], ..., rating[n])`. Ise peeche se 1 pass me banao:

```
sufmin[n] = rating[n]
for i = n - 1 down to 1:
    sufmin[i] = min(rating[i], sufmin[i + 1])
```

**Step 2: har target `sufmin` par ek first true search hai.** Contest `i` theek tab kaam karta hai jab `sufmin[i] >= t`. Kyunki `sufmin` kabhi ghatta nahi, test `i = 1..n` par false, ..., false, true, ..., true hai. Hum is course ka closed template use karte hain:

```
lo = 1, hi = n, ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if sufmin[mid] >= t: ans = mid, hi = mid - 1
    else: lo = mid + 1
print ans
```

Jab `mid` par test true hai, `mid` kaam karta hai, to wo ek candidate hai: use save karo aur chhote ke liye baayein dekho. Jab false hai, `mid` aur uske baayein sab fail hain, to daayein dekho. Hum `ans` ko aam `hi + 1` ki jagah `-1` se shuru karte hain, taaki bina kaam karne wale contest ka target bina extra `if` ke `-1` print kare.

Chalo Example 1 chalte hain. Peeche se bana:

| i | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| rating[i] | 1200 | 1350 | 1280 | 1420 | 1390 | 1510 |
| sufmin[i] | 1200 | 1280 | 1280 | 1390 | 1390 | 1510 |

- `sufmin[6] = 1510`. `sufmin[5] = min(1390, 1510) = 1390`. `sufmin[4] = min(1420, 1390) = 1390`. `sufmin[3] = min(1280, 1390) = 1280`. `sufmin[2] = min(1350, 1280) = 1280`. `sufmin[1] = min(1200, 1280) = 1200`.
- Target 1300: `mid = 3`, `1280 >= 1300` false, `lo = 4`. `mid = 5`, `1390` true, `ans = 5`, `hi = 4`. `mid = 4`, `1390` true, `ans = 4`, `hi = 3`. Ruko: 4.
- Target 1500: `mid = 3` false, `lo = 4`; `mid = 5`, `1390` false, `lo = 6`; `mid = 6`, `1510` true, `ans = 6`, `hi = 5`. Ruko: 6.
- Target 1600: har test false hai, `lo` 6 ke paar daayein chala jaata hai, aur `ans` `-1` rehta hai.
- Target 1390: `mid = 3` false, `lo = 4`; `mid = 5`, `1390 >= 1390` true, `ans = 5`, `hi = 4`; `mid = 4`, `1390` true, `ans = 4`, `hi = 3`. Ruko: 4.

Saare 4 haath ke run se milte hain. `sufmin` wali row dekho: `1200 1280 1280 1390 1390 1510` kabhi neeche nahi jaati, jabki `rating` wali row upar-neeche jaati hai. Suffix minimum ne ubad-khabad history ko seedhiyon me badal diya.

**Ye sahi kyun hai?** Paribhasha se contest `i` `t` ke liye theek tab kaam karta hai jab `sufmin[i] >= t`. `sufmin[i] = min(rating[i], sufmin[i + 1]) ≤ sufmin[i + 1]`, to `sufmin` non-decreasing hai, aur kaam karne wale contests ka set indexes ka ek suffix `ans..n` hai (shaayad khaali). Closed first true search invariant rakhti hai "`lo` ke baayein har index fail hai, aur `ans` ab tak mila sabse chhota kaam karne wala index hai", aur `lo > hi` par khatam hoti hai, `ans` sabse chhota kaam karne wala index, ya kuch na mile to `-1`.

**Ulti taraf se wahi jawab.** Jawab dekhne ka ek doosra tarika hai. Contest `i` theek tab fail hota hai jab `i` se `n` tak koi rating `t` se neeche ho. To jawab hai "`t` se neeche rating wala aakhri contest, plus 1". Agar koi rating `t` se neeche nahi, to wo aakhri contest hai hi nahi aur jawab 1 hai; agar `rating[n]` khud `t` se neeche hai, to aisa aakhri contest `n` hai aur jawab `n + 1` hota, jiska matlab `-1`. Ye nazariya brute force samjhaata hai: ant se peeche chalna theek `t` se neeche wala wahi aakhri contest dhoondhta hai. Ye ye bhi dikhata hai ki raw ratings par search kyun nahi ho sakti: "`rating[i] < t` wala aakhri index" kisi monotone test ki boundary nahi, kyunki `t` se neeche ki ratings kahin bhi bikhri ho sakti hain. Suffix minimum us bikhri jaankari ko 1 seedhi me jamaa karta hai, to boundary search karne laayak ban jaati hai.

**Ek search kitne steps leti hai?** `n = 6` ke liye loop zyada se zyada 3 baar chalta hai, kyunki har step range `lo..hi` ko aadha karta hai: 6, phir 3, phir 1, phir khaali. `n = 2 · 10^5` ke liye ye zyada se zyada 18 baar chalta hai, kyunki `2^18 = 262144` `n` se bada hai. Isiliye 2 · 10^5 targets kul milakar sirf kuch million steps lete hain. Ise ant se chalne se compare karo, jo akele 1 target ke liye `2 · 10^5` steps le sakta hai.

**Target values hume kya batati hain.** Dhyaan do ki `sufmin[1]` poori history ki sabse chhoti rating hai. `sufmin[1]` tak ka koi bhi target turant 1 se hal hota hai, aur `sufmin[n] = rating[n]` se upar ka koi bhi `-1` se. Baaki har target seedhi ke kisi 1 step par, strictly andar, utarta hai. Example 1 me steps 1200 (contest 1), 1280 (contests 2 aur 3), 1390 (contests 4 aur 5) aur 1510 (contest 6) hain. 1201 aur 1280 ke beech ka target 2 deta hai, 1281 aur 1390 ke beech 4 deta hai, aur 1391 aur 1510 ke beech 6 deta hai. To poori answer table me utni hi alag values hain jitne steps.

> **Note:** Binary search likhne se pehle test likho aur check karo ki wo monotone hai: false, ..., false, true, ..., true. Agar tum nahi bata sakte ki wo monotone kyun hai, to search ek andaaza hai. Yahan wajah 1 line ki hai: chhoti tail ka minimum wahi ya bada hota hai.

**C++.**

```cpp
vector<int> sufmin(n + 2, 0);
sufmin[n] = rating[n];
for (int i = n - 1; i >= 1; i--)
    sufmin[i] = min(rating[i], sufmin[i + 1]);
// for each target t:
int lo = 1, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (sufmin[mid] >= t) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`mid = lo + (hi - lo) / 2` course ki aadat hai. Yahan `lo + hi` waise bhi `int` me fit hota, par aadat ka kuch kharcha nahi aur ye un problems me bachaati hai jahan range badi hai.

**Java.**

```java
int[] sufmin = new int[n + 2];
sufmin[n] = rating[n];
for (int i = n - 1; i >= 1; i--)
    sufmin[i] = Math.min(rating[i], sufmin[i + 1]);
// for each target t:
int lo = 1, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (sufmin[mid] >= t) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Array 1-based hai, index 0 bina use ke, to code me contest numbers statement ke contest numbers hain aur jawab jaisa hai waisa print hota hai.

**Complexity ke dabbe.** Brute force O(n · q) hai. Suffix minimums ek baar O(n) lete hain. Uske baad har target O(log n) leta hai, `n = 2 · 10^5` ke liye lagbhag 18 steps. Yaani O(n + q log n). Kyunki ratings sirf 4000 tak hain, ek O(n + 4000) tarika bhi hai: har sambhav target ke jawab ki table, 1 sweep se bhari. Use hum follow-ups me batate hain; binary search kisi bhi size ki ratings ke liye kaam karti hai, isliye wahi mukhya tarika hai.

## Code likho

Agar `sufmin` ki seedhi saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `sufmin[n] = rating[n]` hai, aur loop `n - 1` se 1 tak neeche chalta hai?
- Kya har step `min(rating[i], sufmin[i + 1])` leta hai, maximum nahi?
- Kya test `sufmin[mid] >= t` hai, `>=` ke saath?
- Kya search `lo = 1`, `hi = n`, `ans = -1` se shuru hoti hai?
- True ke baad kya ye `hi = mid - 1` karti hai aur chalti rehti hai, rukti nahi?
- Kya output 1 string me bana aur ek baar print hua?

**Input ke size ke baare me.** Sabse bade tests me 1.1 · 10^5 ratings aur 1.1 · 10^5 targets hain, 800 KB input ke kareeb, aur ek aur test me 2 · 10^5 tak targets. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`), aur dono poora output print se pehle 1 string me banate hain.

**Tests kya cover karte hain.** Hidden tests me aisi ratings hain jo badhti hain aur phir aakhri dasve hisse me girti hain (ye "pehli rating kam se kam `t`" ko pakadti hain), rating ke barabar targets (ye `>` ko pakadte hain), zigzag histories (ye raw-rating search ko galat utaarti hain), sapaat histories, bahut se targets se neeche sabse nayi rating (jawab `-1`), 0 ki ratings, sabse ooncha target 4000, aur lambi histories par neeche targets, jahan har jawab 1 hai aur ant se chalne ko poori history paar karni padti hai.

**Brute force ke saamne test karo.** Ek chhota stress loop yahan har galti jaldi dhoondhta hai: 995 aur 1005 ke beech 5 se 8 ratings ki random histories, taaki barabar values aur 1-point ke drops aam hon, aur usi band me targets. Raw-rating search kuch hi koshishon me fail hoti hai, kyunki chhoti ubad-khabad histories theek wahi jagah hain jahan wo galat andaaza lagati hai. Strict `>` tab fail hota hai jaise hi koi target kisi tail ke minimum ke barabar ho. Aur "pehli rating kam se kam `t`" der wale dip wali kisi bhi history par fail hota hai. Tang value bands hi trick hain: 0 se 4000 me faili ratings ke saath random target kabhi-kabhi hi kisi rating ke barabar hota hai, aur strict `>` wali galti bahut se random tests jhel jaati.

[[code-tabs]]

C++ aur Java code step by step milte hain: ratings padho, `sufmin` peeche se banao, phir har target closed first true search se hal karo. C version saade arrays ke saath wahi hai. JavaScript ratings aur minimums ke liye `Int32Array` aur aadha karne ke liye `(hi - lo) >> 1` use karta hai; numbers chhote hain, to shift safe hai. Python reference bhi search haath se likhta hai, taaki uski marked lines C++ aur Java walon se milein.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum suffix minimums ko peeche se bante dekhte hain, aur phir har target ko 1 binary search se hal hote.

[[visual:rating-stays-dry-run]]

Suffix minimums `1200 1280 1280 1390 1390 1510` nikalte hain. 4 searches 4, 6, -1 aur 4 deti hain.

**Time complexity:** suffix minimums ke liye O(n) aur har target O(log n), to kul O(n + q log n). `n = q = 2 · 10^5` ke liye ye lagbhag `2 · 10^5 + 2 · 10^5 · 18 ≈ 4 · 10^6` steps hain, ant se chalne ke `4 · 10^10` tak ke saamne.

**Space complexity:** ratings aur suffix minimums ke liye O(n). `sufmin` banne ke baad ratings ki zaroorat nahi, to ise usi jagah bhi banaya ja sakta hai.

Dilchasp observations:

- **Pehle monotone banao, phir search karo.** Upar-neeche jaane wale raw data par binary search kaam nahi karti. Suffix minimum (ya prefix maximum, ya non-negative values ka prefix sum) use monotone array me badalta hai, aur tab search safe hai. Ye pattern aksar lautta hai: "pehli baar jab koi baat yahan se aage hamesha sach ho".
- **"Yahan se aage" matlab suffix.** "Saari baad wali" values ki shartein suffix shartein hain, aur suffix minimums ya maximums unhe pakadte hain. "Saari pehle wali" values ki shartein prefix shartein hain.
- **Answer variable khaali case sambhaalta hai.** `ans` ko `-1` se shuru karna "koi jawab nahi" wala output muft deta hai, jaise `hi + 1` se shuru karna "ant ke paar" deta hai.
- **Barabar values kinara hain.** Is problem ki zyaadatar galtiyan `>` ke saamne `>=` me chhupi hain. Ratings ke barabar targets wale tests hi unhe alag batate hain.

Humne kaise test kiya:

- Brute force, jo har contest try karke uski tail check karta hai, ne har chhota test check kiya.
- Jo histories badhti hain aur phir der se dip karti hain, wo "pehli rating kam se kam `t`" ko pakadti hain.
- Ratings ke barabar targets strict `>` ko pakadte hain.
- Zigzag aur random histories raw ratings par binary search ko pakadti hain.
- 1.1 · 10^5 neeche targets ke saath 1.1 · 10^5 contests ant se chalne ko pakadte hain.

Aam galtiyan, har ek apni mistake-log category ke neeche:

- **Misread:** wo pehla contest print karna jiski rating `t` tak pahunchti hai, baad ke drops ignore karke. `wrong-first-reach` solution yahi karta hai.
- **Edge case:** `sufmin[mid] > t` test karna, to `t` ke barabar rating drop gini jaati hai. `wrong-strict-above` solution yahi karta hai.
- **Algorithm:** raw ratings par binary search, jo monotone nahi. `wrong-search-raw` solution yahi karta hai.
- **Algorithm:** har target par ant se peeche chalna, O(n · q). `wrong-scan-from-end` solution yahi karta hai aur samay khatam kar deta hai.
- **Edge case:** `-1` wala case bhoolna aur `n + 1`, ya 0, print karna jab sabse nayi rating bhi `t` se neeche ho.

Is chapter ki related problems: `practice-window-picks` (apni rating plus 100 se plus 200 par problems chunna), `reviews-due-queries` (range me values ginne ke liye sorted array par 2 binary searches) aur `upsolve-time-budget` (prefix sums par binary search, ek aur array jo banaavat se monotone hai).

Interview follow-ups:

- **Ratings sirf 4000 tak hain. Kya har target O(1) me hal ho sakta hai?** Haan. 1 se 4000 tak har value `v` ke liye jawab pehla `i` hai jahan `sufmin[i] >= v`. `i` ko `n` se 1 tak neeche sweep karo aur har naye minimum ke liye note karo ki wo kaunsi values cover karta hai; ya saari 4000 values ke jawab 1 pointer se nikaalo jo `v` badhne par daayein chalta hai. Tab har target ek table lookup hai.
- **Agar ant me naye contests judte rahein to?** Nayi aakhri rating `x` har `i` ke liye `sufmin[i]` ko `min(sufmin[i], x)` bana deti hai, jo har contest par O(n) hai. Iske badle suffix minimum ke "steps" ka ek stack rakho (monotonic stack): `x` jodna har us step ko pop karta hai jiska minimum `x` se bada hai. Phir targets stack par binary search karte hain.
- **Agar sawaal ho "pehla contest jiske baad rating zyada se zyada `t` rahi"?** Suffix maximums use karo aur pehla `i` dhoondho jahan `sufmax[i] <= t`.
- **Agar rating ko hamesha ke liye nahi, sirf agle `k` contests tak kam se kam `t` rehna ho to?** Tab ye length `k` ki windows par sliding window minimum hai, aur jawab pehli window hai jiska minimum kam se kam `t` ho.
- **Agar 2 shartein hon, kam se kam `t` aur zyada se zyada `u`?** Suffix minimums aur suffix maximums dono banao. Dono shartein `i` me monotone hain, to unka "aur" bhi monotone hai, aur 1 search ab bhi kaam karti hai.

**Revision card:** `sufmin[i] = min(rating[i..n])` peeche se bana; ye kabhi ghatta nahi; closed template se pehla `i` jahan `sufmin[i] >= t`, `ans` `-1` se shuru; O(n + q log n).

**Jab koi shart "yahan se aage" sach rehni ho, to use suffix minimum ya maximum me badlo, aur ubad-khabad data ek seedhi ban jaata hai jis par binary search chadh sakti hai.**
