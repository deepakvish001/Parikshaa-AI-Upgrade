## Samasya

**`m` log hui mistakes me se har ek, jo din `d` par log hui, review ke liye din `d + 1`, `d + 3`, `d + 7` aur `d + 21` par wapas aati hai. `q` sawaalon ke jawab do: din `l` se `r` tak, dono shaamil, kitne reviews padte hain?**

```
Input:
3 3
4 1 4
5 7
12 21
4 22

Output:
4
0
9
```

Din 4 ki 2 mistakes me se har ek din 5, 7, 11 aur 25 par reviews laati hai. Din 1 ki mistake din 2, 4, 8 aur 22 par reviews laati hai. Din 5 se 7 me 5, 5, 7 aur 7 wale reviews hain: yaani 4. Din 12 se 21 me koi nahi. Din 4 se 22 me 9 hain.

## Samasya samjho

Ye problem is chapter ki review aadat ko numbers me badalti hai. Tum mistake ko usi din log karte ho jis din wo hoti hai, aur phir use 1 din baad, 3 din baad, 1 hafte baad aur 3 hafte baad dobara milte ho. Har mulaqaat chhoti hai: apna note padho, problem ko blank file se dobara try karo, aur band karo. Club ke mentor jaanna chahte hain ki dinon ka ek hissa kitna busy hoga, taaki kaafi practice rooms book hon. Yahi sawaal hai: **dinon ki ek window me kitne reviews padte hain?**

Turant code par mat koodo. Pehle pakka karte hain ki kya gina jaata hai.

- **Mistake review nahi hai.** Din `d` par log hui mistake 4 reviews banati hai, `d + 1`, `d + 3`, `d + 7` aur `d + 21` par. Din `d` khud us mistake ka koi review nahi rakhta. Sample 2 ye jaan-boojh kar kehta hai: uska sawaal "din 1 se 1000000000" theek log din par khatam hota hai aur jawab 0 hai.
- **Reviews gine jaate hain, din nahi.** Sample 1 me din 4 par 2 mistakes log hain, to din 5 par 2 reviews hain aur din 7 par 2 reviews. Din 5 se 7 ka jawab 4 hai, 2 nahi.
- **Dono ends shaamil hain.** Din `l` ya din `r` par review ginta hai. Sample 3 din 2 se 23 poochhta hai, aur uska pehla review din 2 par aur aakhri din 23 par hai. Jawab saare 8 hain.

Ye raha Sample 1, 12 reviews ki table ke roop me:

| log din | review 1 | review 2 | review 3 | review 4 |
|---|---|---|---|---|
| 4 | 5 | 7 | 11 | 25 |
| 1 | 2 | 4 | 8 | 22 |
| 4 | 5 | 7 | 11 | 25 |

Solution ka dhaancha, use jaanne se pehle:

```
read m, q and the m log days -> prepare something -> answer each (l, r) fast -> print q lines
```

### Input ke baare me sawaal

- Kitni mistakes? **1 se 5 · 10^4 tak.** To zyada se zyada `4 · 5 · 10^4 = 2 · 10^5` reviews hain.
- Kitne sawaal? **1 se 5 · 10^4 tak.**
- Kya log din sorted hain? **Nahi.** Wo kisi bhi order me aate hain, aur ek hi din kai baar aa sakta hai.
- Ek din kitna bada hai? **Log din zyada se zyada 10^9 hai, to review din zyada se zyada `10^9 + 21`.** Sawaal `2 · 10^9` tak jaate hain.
- Kya hamesha `l ≤ r` hai? **Haan.** Sawaal kabhi khaali range nahi hota, par usme 0 reviews ho sakte hain.

### Output ke baare me sawaal

- Kitni lines? **Har sawaal ki 1.**
- Jawab kitna bada ho sakta hai? **Zyada se zyada `4m = 2 · 10^5`,** jab har review window ke andar ho.
- Kya ye 0 ho sakta hai? **Haan,** aksar: reviews ke beech ki windows, pehle se pehle ya aakhri ke baad.

Kya 64 bits chahiye? Din `int` me fit hote hain (`10^9 + 21` `2,147,483,647` se neeche hai), aur `r = 2 · 10^9` bhi, par bas kinare par. Phir bhi hum din `long long` (C++) aur `long` (Java) me rakhte hain, taaki `int` ke kinare ke paas kuch bhi hume chaunka na sake. Ginti chhoti hai.

## Hal tak pahuncho

Chalo kuch sawaalon ke jawab haath se dete hain.

**Example 1:** Sample 1, din `4 1 4`, sawaal `(5, 7)`, `(12, 21)`, `(4, 22)` → `4`, `0`, `9`.

**Kyun ye example?** Isme ek hi din 2 mistakes hain, to kuch review dinon par 2 reviews hain. Isme ek window hai jisme koi review hi nahi, din 11 aur din 22 ke beech. Aur iska aakhri sawaal ek review din (din 4) par shuru hota hai aur ek (din 22) par khatam, to dono ends shaamil hone chahiye.

**Example 2:** Sample 2, din `1000000000` par 1 mistake, sawaal `(1000000001, 1000000001)`, `(1, 1000000000)`, `(1000000004, 1000000021)` → `1`, `0`, `2`.

**Kyun ye example?** Din range ke upar ke paas hain. Theek 1 din ki window me theek 1 review hai. Log din par khatam hone wali window me 0 hain, jo check karta hai ki log din gina nahi jaata. Aakhri window theek 4th review par khatam hoti hai.

**Example 3:** Sample 3, din `1 2`, sawaal `(1, 1)`, `(2, 23)`, `(8, 9)` → `0`, `8`, `2`.

**Kyun ye example?** 2 mistakes ke reviews ek doosre me guthe hain: 2, 3, 4, 5, 8, 9, 22, 23. Unhe log din se sort karna reviews ko sort nahi karta; hume reviews ko hi sort karna hoga. Window 2 se 23 pehle aur aakhri review ko theek chhooti hai.

Chalo pehli mistake se shuru karke Example 1 haath se hal karte hain. Hum reviews ki list banate hain:

- Mistake 1, din 4: reviews 5, 7, 11, 25 par.
- Mistake 2, din 1: reviews 2, 4, 8, 22 par.
- Mistake 3, din 4: reviews 5, 7, 11, 25 par.

Ab har sawaal, saare 12 reviews check karke:

- `(5, 7)`: 5 haan, 7 haan, 11 nahi, 25 nahi, 2 nahi, 4 nahi, 8 nahi, 22 nahi, 5 haan, 7 haan, 11 nahi, 25 nahi. Yaani 4.
- `(12, 21)`: 12 me se koi bhi 12 aur 21 ke beech nahi. Yaani 0.
- `(4, 22)`: 2, 25 aur 25 ke alawa sab. Yaani `12 - 3 = 9`.

Ye haath ka run pehle se hi brute force hai. Chalo dekhte hain isme kya dheema hai, aur 3 jawabon me kya common hai.

Observations:

- **Reviews ban jaane ke baad mistakes maayne nahi rakhtin.** Sawaal sirf review dinon ke baare me poochhta hai. Use parwah nahi ki review kis mistake se aaya. To hum saare `4m` review din 1 list me daal sakte hain aur baaki bhool sakte hain.
- **List sawaalon ke beech nahi badalti.** Input ke baad koi mistake judti ya hatti nahi. To hum use taiyaar karne me ek baar samay laga sakte hain, aur phir har sawaal ka jawab jaldi de sakte hain.
- **Sorted list me values ki window padosiyon ka ek block hai.** Sorted, Example 1 `2 4 5 5 7 7 8 11 11 22 25 25` hai. 5 aur 7 ke beech ke reviews 4 numbers `5 5 7 7` hain, saath-saath khade. 4 aur 22 ke beech ke reviews 2nd se 10th tak ke 9 numbers hain. Hume bas dhoondhna hai ki block kahan shuru hota hai aur kahan khatam.
- **Barabar values rehti hain.** Do 5 matlab 2 reviews. Sorted list dono rakhti hai, to ginti bina kisi extra kaam ke sahi hai.

**Pehle ek galat mod.** Ek lubhaavna shortcut: "review apne log din ke paas hota hai, to `l` aur `r` ke beech log hui mistakes gino aur 4 se guna karo". Example 1, sawaal `(5, 7)` par, din 5 se 7 par koi mistake log nahi hai, to ye 0 print karta hai. **Par ye galat jawab deta hai!** Jawab 4 hai: din 4 ki 2 mistakes ke reviews din 5 aur 7 par padte hain. **Seekh: wahi sawaal hal karo jo poocha gaya. Window review dinon ke baare me hai, aur review apne log din se 1 se 21 din baad padta hai, to window ke log din aur review din alag sets hain.** Is chapter ke mistake log me ye ek **misread** hai.

**Ek doosra galat mod.** Koi review dinon ko set me daal deta hai, "unhe sorted rakhne ke liye". Example 1, sawaal `(5, 7)` par, set me `5` aur `7` ek-ek baar hain, aur ginti 2 hai. **Par ye galat jawab deta hai!** Jawab 4 hai. Set barabar values ko mila deta hai, aur yahan barabar values alag reviews hain. **Seekh: container chunte waqt poochho ki duplicates ka kya hota hai. Cheezein ginne ke liye multiset ya sorted array chahiye, set nahi.** Ye bhi ek **misread** hai: statement kehta hai ki har review apne aap me ginta hai.

### Brute force

Seedha tarika haath ke run ke peeche chalta hai: har sawaal ke liye har mistake aur uske 4 review din dekho, aur window ke andar wale gino.

```
for each question (l, r):
    cnt = 0
    for each mistake day d:
        for off in 1, 3, 7, 21:
            if l <= d + off <= r: cnt += 1
    print cnt
```

Ye saaf taur par sahi hai: ye har sawaal par har review ko theek ek baar dekhta hai aur andar hone par ginta hai.

Ye kitna dheema hai? Har sawaal `4m` checks leta hai. `m = 5 · 10^4` aur `q = 5 · 10^4` ke saath ye `4 · 5 · 10^4 · 5 · 10^4 = 10^10` checks hain. Hamare sabse bade tests (5 · 10^4 mistakes aur lagbhag 4 · 10^4 sawaal) me C++ version 1 second ki limit ke saamne lagbhag 8 seconds leta hai. Chhote tests ke liye ye achha checker hai, aur hum ise waise hi use karte hain.

Barbaadi kahan hai? Har sawaal wahi `4m` review din, usi bikhre order me, shuru se chalta hai. 1 sawaal se seekhi koi baat agle ki madad nahi karti. Agar din sorted hote, to sawaal ko unme se zyaadatar dekhne hi na padte.

### Optimal

**Step 1: list banao.** Har mistake `d` ke liye `d + 1`, `d + 3`, `d + 7`, `d + 21` ko 1 array `days` me jodo. Isme `total = 4m` values hain.

**Step 2: ise ek baar sort karo.** Ab barabar din saath khade hain aur window `[l, r]` padosiyon ka ek block hai.

**Step 3: har sawaal ke liye binary search se block ke 2 ends dhoondho.**

- `first` = pehla index jahan `days[i] ≥ l`. Usse pehle ka har index `l` se chhota din rakhta hai.
- `last` = aakhri index jahan `days[i] ≤ r`. Uske baad ka har index `r` se bada din rakhta hai.
- Jawab `last - first + 1` hai, `first` se `last` tak ke indexes ki ginti.

Dono searches is course ka closed template use karti hain: `lo = 0`, `hi = total - 1`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, aur ek answer variable jise hum update karte hain aur kabhi jaldi return nahi karte.

"Pehla index jahan `days[i] ≥ l`" ek **first true** search hai. Test `days[mid] >= l` sorted array par false, false, ..., phir true, true, ... hai. Jab `mid` par ye true hai, `mid` ek candidate hai: use `first` me save karo aur `hi = mid - 1` se aur baayein dekho. Jab false hai, jawab daayein hai: `lo = mid + 1`. `first = total` se shuru karo, jiska matlab "aisa koi index nahi": har din `l` se chhota hai.

"Aakhri index jahan `days[i] ≤ r`" ek **last true** search hai, uska aaina. Test `days[mid] <= r` true, true, ..., phir false, false, ... hai. Jab true hai, `mid` ko `last` me save karo aur `lo = mid + 1` se daayein dekho. Jab false hai, `hi = mid - 1`. `last = -1` se shuru karo, jiska matlab "aisa koi index nahi": har din `r` se bada hai.

Chalo Example 1 chalte hain. Sorted, 12 din ye hain:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| din | 2 | 4 | 5 | 5 | 7 | 7 | 8 | 11 | 11 | 22 | 25 | 25 |

- `(5, 7)`: pehla din `≥ 5` index 2 par hai, aakhri din `≤ 7` index 5 par. Jawab `5 - 2 + 1 = 4` hai.
- `(12, 21)`: pehla din `≥ 12` index 9 (din 22) par hai, aakhri din `≤ 21` index 8 (din 11) par. Jawab `8 - 9 + 1 = 0` hai.
- `(4, 22)`: pehla din `≥ 4` index 1 par hai, aakhri din `≤ 22` index 9 par. Jawab `9 - 1 + 1 = 9` hai.

Saare 3 haath ke run se milte hain. Beech wale ko dhyaan se dekho: `last`, `first` se 1 kam hai, aur formula bina kisi `if` ke 0 deta hai.

Chalo 1 search ko step by step trace karte hain, `l = 5` ke liye first true search, taaki template jaadu na lage:

- `lo = 0`, `hi = 11`, `first = 12`. `mid = 5`, `days[5] = 7 ≥ 5`: true, to `first = 5`, `hi = 4`.
- `lo = 0`, `hi = 4`. `mid = 2`, `days[2] = 5 ≥ 5`: true, to `first = 2`, `hi = 1`.
- `lo = 0`, `hi = 1`. `mid = 0`, `days[0] = 2 ≥ 5`: false, to `lo = 1`.
- `lo = 1`, `hi = 1`. `mid = 1`, `days[1] = 4 ≥ 5`: false, to `lo = 2`.
- `lo = 2 > hi = 1`: ruko. `first = 2`.

Search ko pehle index 5 par true value mili, par wo wahan ruki nahi. Wo baayein dekhti rahi, aur use index 2 par sabse baayan true mila. Pehle match par ruk jaana counting problems me binary search ki sabse aam galti hai: ye **koi** 5 dhoondhta hai, **pehla** 5 nahi.

**`last - first + 1` kabhi negative kyun nahi hota?** Kyunki `l ≤ r`, `first` se pehle ka har index `< l ≤ r` din rakhta hai, to wo saare indexes `days[i] ≤ r` bhi paas karte hain. Matlab `last ≥ first - 1`, aur jawab kam se kam 0 hai. Jab window me koi review nahi, to theek `last = first - 1` hota hai, jaise beech wale sawaal me.

**Ye sahi kyun hai?** Sorted array me `days[i] ≥ l` wale indexes `first` se shuru hone wala ek suffix hain, aur `days[i] ≤ r` wale indexes `last` par khatam hone wala ek prefix. Review window ke andar tab hai jab dono sach hon, jo suffix aur prefix ka overlap hai: indexes `first` se `last`. Har index 1 review hai, barabar din shaamil, to overlap ka size hi jawab hai.

> **Note:** Container chunne se pehle poochho "kya barabar values alag ginti hain?". Yahan jawab haan hai, to hum duplicates ke saath sorted array rakhte hain. Set ke saath Example 1 ke din 5 ke 2 reviews 1 ban jaate, aur har busy din kam gina jaata.

**C++.**

```cpp
sort(days.begin(), days.end());
int lo = 0, hi = total - 1, first = total;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (days[mid] >= l) { first = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0; hi = total - 1;
int last = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (days[mid] <= r) { last = mid; lo = mid + 1; }
    else hi = mid - 1;
}
int ans = last - first + 1;
```

2 loops sirf 3 jagah alag hain: test (`>= l` ke saamne `<= r`), true ke baad kaunsi side hilti hai (`hi` ke saamne `lo`), aur answer ki shuruaati value (`total` ke saamne `-1`). C++ me yahi 2 jawab `lower_bound(days.begin(), days.end(), l) - days.begin()` aur `upper_bound(days.begin(), days.end(), r) - days.begin() - 1` hain. Jab tum loops khud likh sako, tab inhe use karna theek hai.

**Java.**

```java
Arrays.sort(days);
int lo = 0, hi = total - 1, first = total;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (days[mid] >= l) { first = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0; hi = total - 1;
int last = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (days[mid] <= r) { last = mid; lo = mid + 1; }
    else hi = mid - 1;
}
int ans = last - first + 1;
```

`days` ek `long[]` hai, aur primitive array par `Arrays.sort` tez hai. Yahan `Arrays.binarySearch` mat uthao: duplicates ke saath wo **kisi** barabar value ka index deta hai, pehle ya aakhri ka nahi, to wo gin nahi sakta. 2 loops likhna use theek karne se chhota hai.

**Complexity ke dabbe.** Brute force O(m · q) hai. Kya behtar kar sakte hain? Din fixed hain, to ek baar ka sort affordable hai: `4m` values ke liye O(m log m). Uske baad har sawaal 2 searches leta hai, har ek lagbhag 18 steps ki, kyunki `2^18 > 2 · 10^5`. Kya prefix count array har sawaal O(1) me kar sakta hai? Sirf tab jab din chhote hon, kyunki use har din ka 1 cell chahiye, aur din `10^9 + 21` tak jaate hain. Sorting plus binary search kisi bhi size ke din ke liye kaam karta hai, isliye yahan wahi tool hai.

## Code likho

Agar sorted table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya array me `4m` values hain, har mistake ki 4, offsets 1, 3, 7 aur 21 ke saath?
- Kya pehle sawaal se pehle array sorted hai?
- Kya pehli search `>= l` use karti hai aur `first` ko `total` se shuru karti hai?
- Kya doosri search `<= r` use karti hai aur `last` ko `-1` se shuru karti hai?
- Kya dono loops `while (lo <= hi)` chalte hain, aur match ke baad bhi chalte rehte hain?
- Kya duplicates rakhe gaye hain (array, set nahi)?
- Kya output 1 string me bana aur ek baar print hua?

**Input ke size ke baare me.** Sabse bade tests me 5 · 10^4 log din aur lagbhag 4 · 10^4 sawaal hain, 900 KB input ke kareeb. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`), aur dono jawabon ko print se pehle 1 string me jamaa karte hain.

**Tests kya cover karte hain.** Hidden tests me aisi windows hain jo theek review din par shuru ya khatam hoti hain (ye `>= l` ki jagah likhe `> l` ko pakadti hain), ek hi din bahut si mistakes (ye set ko pakadti hain), windows jo sirf log din cover karti hain (ye window me mistakes ginne ko pakadti hain), reviews ke beech ki windows (jawab 0), saare `2 · 10^5` reviews wali ek window, `10^9` ke paas ke din, aur 3 tests itne bade ki brute force ka samay khatam ho jaata hai.

[[code-tabs]]

C++ aur Java code step by step milte hain: log din padho, har mistake ki 4 values se `days` banao, sort karo, phir har sawaal 2 loops se hal karo. C version `qsort` aur ek comparator se sort karta hai jo `(x > y) - (x < y)` return karta hai, jo kabhi overflow nahi hota, badi values par `x - y` ke ulat. JavaScript din `Float64Array` me rakhta hai: iska `sort()` numbers compare karta hai, jabki saade array ka `sort()` unhe strings ki tarah compare karke `100` ko `25` se pehle rakh deta. Python reference wahi 2 loops haath se likhta hai, jo code ko baaki jaisa rakhta hai; `bisect_left` aur `bisect_right` wahi indexes aur tez dete.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum review dinon ko judte, array ko ek baar sort hote, aur har sawaal ko uske 2 indexes se hal hote dekhte hain.

[[visual:reviews-due-dry-run]]

3 mistakes 12 review din jodti hain. Sorted, wo `2 4 5 5 7 7 8 11 11 22 25 25` hain. Sawaal index 2 se 5, 9 se 8 (khaali) aur 1 se 9 tak ke blocks lete hain, aur 4, 0 aur 9 dete hain.

**Time complexity:** `4m` review din sort karne me O(m log m), phir har sawaal ke liye O(log m), to kul O((m + q) log m). `m = q = 5 · 10^4` ke liye ye sort ke lagbhag `2 · 10^5 · 18` steps aur sawaalon ke `5 · 10^4 · 2 · 18` hain, kuch million steps, brute force ke `10^10` ke saamne.

**Space complexity:** `4m` review dinon ke liye O(m).

Dilchasp observations:

- **Ek baar sort, kai baar search.** Jab data fixed hai aur sawaal bahut, to har sawaal ko O(log n) banane ke liye ek baar O(n log n) dena standard sauda hai.
- **Range me ginti 2 boundaries hai.** "`[l, r]` me kitni values hain" hamesha "aakhri index `≤ r`" minus "pehla index `≥ l`" plus 1 hai. Yahi 2 searches "kitni `< x` hain" (wo `x` ke liye `first` hai) aur "kitni `> x` hain" (wo `x` ke liye `total - 1 - last` hai) ka jawab bhi deti hain.
- **Khaali jawab muft milta hai.** `first` ko `total` se aur `last` ko `-1` se shuru karne par, bina review wali window `last = first - 1` aur jawab 0 deti hai, bina kisi special case ke.
- **Mistakes gayab ho jaati hain.** Step 1 ke baad problem bhool jaati hai ki kaunsa review kis mistake se aaya. Ye pehchaanna ki sawaalon ko kis cheez ki parwah nahi, aksar tez solution ka pehla kadam hota hai.

Humne kaise test kiya:

- Brute force, jo har sawaal par har review check karta hai, ne har chhota test check kiya.
- Jin windows ke ends theek review din hain, wo strict `> l` ko pakadti hain.
- 1 din par bahut si mistakes, aur alag mistakes ke reviews ka 1 din par milna, set ko pakadte hain.
- Jo windows log din cover karti hain par reviews nahi, wo window me log hui mistakes ginne ko pakadti hain.
- 5 · 10^4 mistakes aur lagbhag 4 · 10^4 chaudi sawaal O(m · q) scan ko pakadte hain.

Aam galtiyan, har ek apni mistake-log category ke neeche:

- **Edge case:** `≥ l` ki jagah pehla din `> l` dhoondhna (jahan `bisect_left` chahiye wahan `bisect_right`), jo din `l` ke khud ke reviews chhod deta hai. `wrong-strict-first` solution yahi karta hai.
- **Misread:** din set me daalna, to 1 din ke 2 reviews ek baar gine jaate hain. `wrong-distinct-days` solution yahi karta hai.
- **Misread:** `[l, r]` me log hui mistakes ginna aur 4 se guna karna. `wrong-logged-in-range` solution yahi karta hai.
- **Algorithm:** har sawaal par har mistake scan karna, O(m · q). `wrong-scan-every-mistake` solution yahi karta hai aur samay khatam kar deta hai.
- **Edge case:** search ke andar pehle `days[mid] == l` par return karna, jo koi barabar din dhoondhta hai, pehla nahi.

Jab contest me inme se koi tumhare saath ho, to use uski category ke saath apne mistake log me likho. Phir yahi problem tumhe batati hai ki use dobara kab dekhna hai: din 1, 3, 7 aur 21 baad.

Is chapter ki related problems: `review-days-schedule` (wahi 4 offsets, par har review din ko uski ginti ke saath list karna), `weakest-category-in-days` (log par hi range sawaal, prefix counts se hal) aur `rating-stays-above` (ek array par binary search jise pehle monotone banaya jaata hai).

Interview follow-ups:

- **Agar sawaalon ke beech mistakes judti hain to?** Sorted array ko har insert par O(m) kaam chahiye. Order statistics wala ordered multiset, ya compressed dinon par Fenwick tree use karo, har insert aur har sawaal O(log m) me.
- **Agar har mistake ki offsets ki apni list ho to?** Kuch nahi badalta: har mistake ki jo bhi offsets hain unse list banao, sort karo, aur search karo. Kul size list lengths ka jod hai.
- **Agar din chhote hon, maano 10^6 tak?** Tab har din ki ginti aur dinon par prefix sum har sawaal O(1) me hal karte hain, O(max day) memory ke saath. Dinon ke size se chuno, aadat se nahi.
- **Agar sawaal ho "`[l, r]` me sabse busy din"?** Tab ginti 2 boundaries se kaam nahi karti. Barabar dinon ko (day, count) pairs me group karo aur pairs par sparse table jaisa range maximum structure use karo.
- **Agar `q` bahut bada hai par saare sawaal pehle se pata hain?** Sawaalon ko bhi sort karo aur dono lists ko 2 pointers se sweep karo, sorts ke liye O((m + q) log) aur uske baad linear.

**Revision card:** saare `4m` review din 1 array me daalo, ek baar sort karo; har sawaal par closed template se pehla index `≥ l` aur aakhri index `≤ r`; jawab `last - first + 1`; duplicates rakho.

**Jab bahut se sawaal poochhein ki ek range me kitni values padti hain, to values ek baar sort karo aur 2 binary searches ko block ke 2 ends dhoondhne do.**
