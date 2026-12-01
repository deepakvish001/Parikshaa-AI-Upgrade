## Samasya

**`n` cadets ki heights `h[1..n]` aur ek number `k` diye hain; theek `k` cadets aise chuno ki sabse lamba minus sabse chhota jitna ho sake chhota ho, aur wo sabse chhota spread print karo.**

```
Input:
7 3
1520 1610 1490 1575 1700 1530 1600

Output:
35
```

Sort karne par heights `1490 1520 1530 1575 1600 1610 1700` hain. 1575, 1600 aur 1610 height wale 3 cadets `1610 - 1575 = 35` ka spread dete hain, aur koi 3 cadets isse behtar nahi karte.

## Samasya samjho

Turant code par mat koodo. Statement me "window" aur "lagaataar" shabd aate hi nahi, aur sabse pehle yahi dhyan dene ki baat hai: cadets kahin se bhi chune ja sakte hain.

- **Input** millimetre me `n` heights ki list hai, us order me jisme naapi gayin. Kuch heights repeat ho sakti hain.
- **Line** `n` me se koi bhi `k` cadets hain. Unka list me padosi hona zaroori nahi.
- Line ka **spread** uski sabse lambi height minus sabse chhoti height hai. Ye kabhi negative nahi.
- **Output** 1 number hai: `k` ki saari mumkin lines par sabse chhota spread.

Ye raha Sample 1, input order me aur sorted:

| input order | 1520 | 1610 | 1490 | 1575 | 1700 | 1530 | 1600 |
|---|---|---|---|---|---|---|---|
| sorted | 1490 | 1520 | 1530 | 1575 | 1600 | 1610 | 1700 |

Best line, `1575, 1600, 1610`, input me bikhri hui hai: positions 4, 7 aur 2. Sorted row me ye 3 padosi hain: positions 4, 5 aur 6. Is problem ka poora idea 1 tasveer me yahi hai.

> **Note:** Interview me poochho ki kya input ka order maayne rakhta hai. "`k` students chuno" aur "ek doosre ke bagal me khade `k` students chuno" ek jaise lagte hain, par pehla tumhe sort karne deta hai aur doosra nahi. Yahan order maayne nahi rakhta, kyunki line naye sire se chuni jaati hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and h[1..n] -> sort h -> look at every k heights in a row -> print the smallest (last - first)
```

### Input ke sawaal

- Kitne cadets? **1 se 1.5 · 10^5 tak.**
- Line me kitne? **1 se `n` tak.** `k = 1` par jawab 0 hai; `k = n` par har cadet line me hai.
- Kitne lambe? **1000 se 2000 millimetre tak.** To har spread 0 aur 1000 ke beech hai.
- Kya heights repeat ho sakti hain? **Haan,** aur line me 2 barabar heights spread 0 deti hain.
- Kya list sorted hai? **Nahi,** heights us order me aati hain jisme naapi gayin.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Kya ye 0 ho sakta hai? **Haan:** `k = 1`, ya same height ke `k` cadets.
- Ye kitna bada ho sakta hai? Zyada se zyada `2000 - 1000 = 1000`. `int` kaafi hai; yahan koi overflow nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se hal karte hain.

**Example 1:** Sample 1, `k = 3` → `35`.

**Kyun ye example?** Best 3 cadets input me bikhre hain, to jo idea input order rakhta hai wo fail hota hai. Ye itna chhota hai ki har line dimaag me try ho sake, aur iska jawab sorted list ke beech ki window se aata hai, kisi kinaare se nahi.

**Example 2:** `1600 1450 1600 1720 1449`, `k = 2` → `0`.

**Kyun ye example?** 2 cadets ki height same hai. Jawab 0 sabse chhota mumkin hai, aur ye sirf isliye aata hai kyunki duplicates allowed hain. Saath hi, `1450` aur `1449` me sirf 1 ka fark hai, par 2 barabar heights unhe hara deti hain.

**Example 3:** `1800 1200 1500`, `k = 3` → `600`.

**Kyun ye example?** `k = n` ke saath sirf 1 mumkin line hai, sab log. Jawab list ka poora spread hai. Jo hal `k + 1` ki window use karta hai use yahan koi window milti hi nahi.

**Example 4:** `1900 1500 1100 1505 1502`, `k = 3` → `5`.

**Kyun ye example?** 3 paas paas ki heights, 1500, 1505 aur 1502, input me padosi nahi hain. Input order par window slide karna 405 deta hai; sahi jawab 5 hai.

Chalo seedhe sawaal se shuru karte hain: Example 1 me 3 ki kaunsi lines hain? 7 cadets ke saath `C(7, 3) = 35` lines hain. Sab haath se try karna dheema hai, to chalo sochte hain.

**Line ka sabse chhota cadet tay karo.** Maano sabse chhota 1575 height wala cadet hai. Tab baaki 2 cadets kam se kam 1575 lambe hone chahiye. Unme se kaunse 2 lein? Spread hai "sabse lamba minus 1575", to hum chahte hain ki sabse lamba jitna ho sake chhota ho. Matlab kam se kam 1575 wali 2 sabse chhoti heights lena: yahan 1600 aur 1610. Spread 35.

Sorted list me "`h[i]` jitni kam se kam lambi sabse chhoti heights" bas `h[i]` ke baad wali hain. To `h[i]` sabse chhota ho to best line `h[i], h[i + 1], ..., h[i + k - 1]` hai: sorted list ke `k` padosi. Uska spread `h[i + k - 1] - h[i]` hai.

Ab chalo Example 1 sorted list `1490 1520 1530 1575 1600 1610 1700` ke index 0 se karte hain:

- `i = 0`: `1490 1520 1530` → `1530 - 1490 = 40`. Best = 40.
- `i = 1`: `1520 1530 1575` → `1575 - 1520 = 55`. Best 40 hi rehta hai.
- `i = 2`: `1530 1575 1600` → `1600 - 1530 = 70`. Best 40 hi rehta hai.
- `i = 3`: `1575 1600 1610` → `1610 - 1575 = 35`. Best = 35.
- `i = 4`: `1600 1610 1700` → `1700 - 1600 = 100`. Best 35 hi rehta hai.

`i = 5` nahi hai: 1610 se shuru line ko 3 cadets chahiye, aur sirf 2 heights bachi hain (1610 aur 1700). To starts 0 se `n - k = 4` tak hain, yaani `n - k + 1 = 5` windows. Jawab 35 hai.

Observations:

- **Sirf sabse chhota aur sabse lamba maayne rakhte hain.** Beech ke cadets spread bilkul nahi badalte.
- **Sort ke baad best line hamesha `k` padosi ho sakti hai.** Agar line apne sabse chhote aur sabse lambe ke beech ki koi height chhodti hai, to us height ko kisi beech wale cadet ki jagah daalne se ends wahi rehte hain, to spread nahi badhta.
- **Sorted window me ends hi chhor hain.** Sabse chhota pehla element hai aur sabse lamba aakhri, to window ka spread O(1) ka hai.
- **`n - k + 1` windows hain,** index 0 se `n - k` tak shuru hone wali.
- **Duplicates ko koi khaas dhyan nahi chahiye.** Sort ke baad barabar heights ek doosre ke bagal me baithti hain, aur unpar window ka spread 0 hai.

**Pehle ek galat raasta.** Chapter sliding windows ka hai, to haath input jaise hai waise par window slide kar deta hai. Example 1 par input order me 3 ki windows hain `1520 1610 1490` (spread 120), `1610 1490 1575` (120), `1490 1575 1700` (210), `1575 1700 1530` (170) aur `1700 1530 1600` (170). Sabse chhota 120 hai. **Lekin ye galat jawab hai!** Jawab 35 hai. Best line ke 3 cadets list ki position 4, 7 aur 2 par khade hain, aur input order ki koi window un sabko nahi rakhti. **Seekh: window sirf us order par samajh me aati hai jahan chahi hui cheezein padosi hon. Jab input ke order ka koi matlab na ho, pehle sort karo, phir slide karo.**

**Doosra galat raasta.** Sort ke baad koi spread `h[i + k] - h[i]` likhta hai, kyunki "window `k` lambi hai, to `i` se `i + k` tak jaati hai". Example 1 par ye ek baar me 4 heights compare karta hai: `1575 - 1490 = 85`, `1600 - 1520 = 80`, `1610 - 1530 = 80`, `1700 - 1575 = 125`. Sabse chhota 80 hai. **Lekin ye galat jawab hai!** `i` se shuru hone wali `k` items ki window `i + k - 1` par khatam hoti hai. `h[i + k]` window ke baad ka pehla item hai. **Seekh: `i` se shuru `k` ki window `[i, i + k - 1]` dhakti hai. Ise `k = 1` se jaancho: window bas `[i, i]` hai, aur uska spread 0 hona chahiye.**

**Teesra galat raasta.** Koi `int best = 0;` likhta hai aur phir `best = min(best, diff)` rakhta hai. Har spread kam se kam 0 hai, to minimum kabhi nahi hilta, aur code har test par 0 print karta hai. **Lekin ye galat jawab hai!** Example 1 par ye 35 ki jagah 0 print karta hai. **Seekh: running minimum ek asli ummeedwaar (pehli window) se ya har jawab se badi value se shuru hona chahiye, kabhi 0 se nahi.**

### Brute force

Sabse seedha sahi tareeka, abhi bhi "padosi" wale idea ke bina, wahi hai jisse humne use dhoondha: har cadet ko sabse chhota maan kar try karo.

```
best = infinity
for each cadet i:
    taller = all heights >= h[i], sorted
    if taller has at least k heights:
        best = min(best, taller[k - 1] - h[i])
print best
```

Ye sahi hai: koi na koi cadet best line ka sabse chhota hai, aur us cadet ke best saathi kam se kam utni lambi `k - 1` sabse chhoti heights hain. (Barabar heights hon to cadet khud `taller` me hai, jo theek hai.) Par ye har cadet ke liye `n` tak heights ikattha karke sort karta hai: O(n^2 log n), `n = 1.5 · 10^5` ke liye bahut dheema.

Doosra brute force optimal ke zyada paas hai: pehle sort karo, phir `k` ki har window ke liye saari `k` heights scan karke sabse lambi aur sabse chhoti dhoondho.

```
sort h
for i = 0 .. n - k:
    lo = hi = h[i]
    for j = i .. i + k - 1:
        lo = min(lo, h[j]); hi = max(hi, h[j])
    best = min(best, hi - lo)
```

Ye bhi sahi hai, aur dikhata hai ki sorted order use na karne ki keemat kya hai. Ye `(n - k + 1) · k` steps karta hai. `n = 1.5 · 10^5` aur `k = 75000` ke saath ye lagbhag `75000 · 75000 ≈ 5.6 · 10^9` steps hain. C++ me ye hamare sabse bade tests par 1 second ki limit ke saamne 4 second se zyada chalta hai.

Barbaadi kahan hai? Sorted window ke andar sabse lambe ki khoj hamesha aakhri element par khatam hoti hai, aur sabse chhote ki khoj hamesha pehle par. Scan wo nikaalta hai jo hum pehle se jaante hain.

### Optimal

**Step 1: heights sort karo.** O(n log n).

**Step 2: 0 se `n - k` tak har start `i` ke liye window `h[i..i + k - 1]` ka spread `h[i + k - 1] - h[i]` hai.** Koi scan nahi: ends hi chhor hain.

**Step 3: sabse chhota spread rakho.** `best` pehli window, `h[k - 1] - h[0]`, se shuru karo, taaki shuru se hi wo asli value ho.

```
sort h
best = h[k - 1] - h[0]
for i = 0 .. n - k:
    best = min(best, h[i + k - 1] - h[i])
print best
```

Chalo 4 examples jaanchte hain:

- Example 1: spreads 40, 55, 70, 35, 100 hain → 35.
- Example 2: sorted `1449 1450 1600 1600 1720`, `k = 2`: spreads 1, 150, 0, 120 → 0.
- Example 3: sorted `1200 1500 1800`, `k = 3`: sirf `i = 0`, spread `1800 - 1200 = 600`.
- Example 4: sorted `1100 1500 1502 1505 1900`, `k = 3`: spreads 402, 5, 398 → 5.

Saare 4 milte hain.

**Ye sahi kyun hai? Indexes ke saath ek proof.** Cadets ko sorted list me unki jagah se number do, 0 se `n - 1`. `k` cadets ki koi bhi line lo, aur `i` ko line ka sabse chhota sorted index maano. Tab `h[i]` line ki sabse chhoti height hai. Line ke baaki `k - 1` cadets ke `k - 1` alag sorted indexes hain, sab `i` se bade. `i` se bade `k - 1` alag poore numbers sab `i + k - 1` se neeche nahi ho sakte: unme se kam se kam 1 `i + k - 1` ya usse zyada hai. List sorted hai, to wo cadet kam se kam `h[i + k - 1]` lamba hai, to line ka sabse lamba kam se kam `h[i + k - 1]` hai. To line ka spread kam se kam `h[i + k - 1] - h[i]` hai, `i` se shuru window ka spread. Shabdon me: **har line kisi na kisi window jitni kam se kam chaudi hai, aur har window khud ek line hai.** To sabse chhoti window hi sabse chhoti line hai.

Dekho proof barabar heights ke saath kya karta hai: unhe alag sorted indexes milte hain, to 1600 mm ke 2 cadets 2 alag positions hain, aur unpar window ka spread 0 hai. Kuch khaas nahi chahiye.

**Swap wala tark, wahi idea tasveeron me.** Sabse chhote `a` aur sabse lambe `b` wali line lo. Agar sorted list me `a` aur `b` ke beech ki koi height line me nahi, to use kisi aise cadet ki jagah daalo jo na `a` hai na `b`. Ends rehte hain, spread rehta hai. Ye baar baar karne se line bina kabhi bigde sorted list ke padosiyon me simat jaati hai.

Yahi baat aasaan tareeke se: **tay sabse chhote cadet ke liye best saathi sorted order me agli `k - 1` heights hain.** Koi aur chunaav sabse lambe ko sirf aur lamba kar sakta hai.

Chalo Example 2 bhi dheere se chalate hain, kyunki duplicates par log ghabraate hain. Sorted: `1449 1450 1600 1600 1720`, `k = 2`, to windows 0, 1, 2 aur 3 se shuru hoti hain:

- `i = 0`: `1449 1450` → `1450 - 1449 = 1`. Best = 1.
- `i = 1`: `1450 1600` → 150. Best 1 hi rehta hai.
- `i = 2`: `1600 1600` → 0. Best = 0.
- `i = 3`: `1600 1720` → 120. Best 0 hi rehta hai.

1600 mm ke 2 cadets input ki position 1 aur 3 par the, beech me 1450 ke saath. Sort ke baad wo padosi hain, aur window unhe dhoondh leti hai.

**Window "slide" kya karti hai?** Yahan kuch jodna ya hatana nahi padta, kyunki spread jod nahi hai: wo sirf 2 ends dekhta hai. Window ab bhi `k` positions ki fixed-size window hai, aur ab bhi index 0 se `n - k` tak 1 step ek baar me chalti hai. Index ka hisaab theek lesson wala hai: window `[i, i + k - 1]`, `n - k + 1` windows. Sorting hume ye deti hai ki window ka maximum aur minimum uske ends par baithe hain. Unsorted data par sliding window ke maximum ko deque chahiye ("window maximum" technique), par yahan uski kabhi zaroorat nahi.

> **Note:** Sorting badal deti hai ki kaunsa cadet kis index par hai, to sort ke baad tum "cadets 4, 7 aur 2" nahi bata sakte. Yahan ye theek hai, kyunki output sirf spread hai. Agar interviewer cadets ke asli numbers maange, to saadi heights ki jagah pairs `(height, number)` sort karo.

**C++.**

```cpp
sort(h.begin(), h.end());
int best = h[k - 1] - h[0];
for (int i = 0; i + k - 1 < n; i++) {
    int diff = h[i + k - 1] - h[i];
    best = min(best, diff);
}
cout << best << '\n';
```

**Java.**

```java
Arrays.sort(h);
int best = h[k - 1] - h[0];
for (int i = 0; i + k - 1 < n; i++) {
    int diff = h[i + k - 1] - h[i];
    best = Math.min(best, diff);
}
System.out.println(best);
```

Loop condition `i + k - 1 < n` kehti hai "window ka aakhri index abhi array ke andar hai", jo `i ≤ n - k` ke barabar hai. Ise aise likhne se window ka ant condition me dikhta rehta hai. Java me `int[]` par `Arrays.sort` tez dual-pivot quicksort hai; heights saade `int` hain, `Integer` nahi, to koi boxing nahi.

**Complexity ke dabbe.** Pehla brute force O(n^2 log n) hai, doosra sort ke baad O(n · k). Behtar kya ho sakta hai? Hume jaanna hai ki kaunsi heights kiske paas hain, aur sorting theek yahi O(n log n) me deti hai. Uske baad har window O(1) aur sab milakar O(n). Kya sort chhod sakte hain? Har height 1000 aur 2000 ke beech hai, to 1001 buckets par counting sort O(n + 1001) me sort kar dega, aur phir windows counts par chalaayi ja sakti hain. Is range ke liye ye achhi chaal hai, par `n = 1.5 · 10^5` ke liye O(n log n) pehle hi limit se bahut neeche hai, to saada sort saaf chunaav hai.

## Code likho

Program me logic ki 3 lines hain: sort, loop, minimum. Pehle sanity checks:

- Kya loop se pehle heights sort hui?
- Kya window ka aakhri index `i + k - 1` hai (`i + k` nahi, `i + k - 2` nahi)?
- Kya loop `i = 0 .. n - k` tak, dono shaamil, chalta hai, taaki aakhri window gine?
- Kya `best` pehli window (ya bahut badi value) se shuru hua, 0 se nahi?
- Kya `k = n` 1 window aur `k = 1` spread 0 deta hai?
- JavaScript me kya sort numeric hai?

**`k` ki 2 chhor wali values, loop me chalakar.** `k = 1` ke saath `best` `h[0] - h[0] = 0` se shuru hota hai, loop `i = 0 .. n - 1` chalta hai, aur har `diff` `h[i] - h[i] = 0` hai: jawab 0 hai, jaisa hona chahiye, kyunki akele 1 cadet ka koi spread nahi. `k = n` ke saath `best` `h[n - 1] - h[0]` se shuru hota hai, loop sirf `i = 0` ke liye chalta hai (kyunki `0 + n - 1 < n` sach hai par `1 + n - 1 < n` jhooth), aur jawab list ki poori range hai. Dono cases aam code se bina `if` ke nikalte hain, jo achha sanket hai ki loop ki seemayein sahi hain. `h[i + k]` wala version theek yahin fail hota hai: `k = n` par index `0 + n` array ke bahar hai, to uska loop kabhi nahi chalta aur wo wahi print karta hai jisse `best` shuru hua tha.

**JavaScript ka jaal.** `[1520, 1000, 999].sort()` strings ki tarah sort karta hai aur `[1000, 1520, 999]` deta hai. 4 digits wali heights ke saath ye sanyog se chal jaata, par aadat khatarnaak hai. Hamara JavaScript reference heights `Int32Array` me rakhta hai, jiska `sort()` numeric hai; saade array ke saath `sort((a, b) => a - b)` likho.

**Input size ke baare me.** Sabse bade tests me 1.5 · 10^5 heights hain, lagbhag 750 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java `BufferedReader` aur `StringTokenizer` wali chhoti `In` class.

**Brute force ke khilaaf test karo.** `n ≤ 8`, chhoti range ki heights (taaki duplicates aam hon) aur random `k` wala stress loop sorted window ko "har cadet sabse chhota" wale brute force se milaata hai. Ye chhoota sort lagbhag turant pakadta hai, aur `k + 1` window bhi.

[[code-tabs]]

C++ aur Java code step-dar-step milte hain: `n`, `k` aur heights padho, sort karo, `best` pehli window se shuru karo, aur saari windows par `h[i + k - 1] - h[i]` ka minimum lo. C version `qsort` aur ek comparator se sort karta hai jo `(x > y) - (x < y)` lautata hai, jo badi values par `x - y` ki tarah overflow nahi ho sakta. JavaScript version `Int32Array` sort karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum heights ko ek baar sort hote dekhte hain, aur phir 3 ki window ko sorted list par slide hote, har spread uske 2 ends se padha hua.

[[visual:march-row-dry-run]]

Spreads 40, 55, 70, 35 aur 100 hain, aur best 35 hai, 1575 se 1610 tak.

**Time complexity:** Sort ke liye O(n log n), plus `n - k + 1` windows ke liye O(n). `n = 1.5 · 10^5` ke liye ye lagbhag `2.5 · 10^6` steps hain, har window scan karne ke lagbhag `5.6 · 10^9` ke muqaable.

**Space complexity:** Heights ke liye O(n). Sort apni jagah par kaam karta hai.

Dilchasp observations:

- **Sorting "koi bhi `k`" ko "`k` lagaataar" me badal deti hai.** Isiliye yahan window kaam karti hai, jabki statement kabhi "consecutive" nahi kehta.
- **Spread sirf ends padhta hai.** To sorted window bina running sum ya frequency table ke O(1) ki padti hai.
- **Swap wala tark hi proof hai.** Beech ke cadet ko ends ke beech chhooti height se badalna spread kabhi nahi badhata.
- **Jawab height ki range se bandha hai.** 1000 se 2000 ki heights ke saath spread 0 aur 1000 ke beech hai, isiliye counting sort bhi mumkin hai.
- **Order-free problems sort ko bulaate hain.** Jab input ke order ka koi matlab na ho, pehle sort karna aksar wo step hai jo baaki sab aasaan kar deta hai.

Humne kaise test kiya:

- Har cadet ko sabse chhota maan kar try karne wale brute force ne har chhota test jaancha.
- Input me door door rakhi paas ki heights ("cluster" tests, aur Examples 1 aur 4) unsorted list par window pakadti hain.
- Wo tests jahan `h[i + k]` aur `h[i + k - 2]` `h[i + k - 1]` se alag jawab dete hain window size ki 1 ki chook pakadte hain, aur `k = n` `k + 1` window ko poori tarah pakadta hai.
- Har sample ka spread 0 se upar hai, to `best` 0 se shuru karna turant fail hota hai.
- Saari barabar heights, bahut se duplicates, `k = 1` aur `k = n` kinaare jaanchte hain.
- `n / 2` ke paas `k` ke saath 1.5 · 10^5 heights har window me maximum aur minimum scan karna pakadti hain.

Aam galtiyan:

- Bina sort kiye input order par window slide karna.
- `h[i + k] - h[i]` ya `h[i + k - 2] - h[i]`: galat size ki window.
- `best` 0 se shuru karna, ya 1000 jaise chhote number se jo har jawab se upar nahi.
- Loop `i < n - k` par rokna, jo aakhri window chhod deta hai.
- JavaScript me numbers ko default string sort se sort karna.

Is chapter ke related problems: `k-hour-rain-average` (time order wale data par saadi fixed window, jahan sort karna galat hota), `window-sum-divisible-count` (running window sum) aur `circular-group-ones-swaps` (window jiska size data se aata hai).

Interview follow-ups:

- **Agar ye bhi print karna ho ki kaunse cadets chunne hain to?** Pairs `(height, original number)` sort karo, best start `i` rakho, aur positions `i .. i + k - 1` ke numbers print karo.
- **Agar cadets ko queue me bhi ek doosre ke bagal me khada hona ho to?** Tab sort nahi kar sakte; original order ki har window ka maximum aur minimum chahiye, jo monotonic deque O(n) me deta hai.
- **Agar sabse bada spread chahiye to?** Wo bas kisi bhi `k` ki poori range hai: kul sabse chhota aur sabse lamba lo, aur koi bhi `k - 2` aur, jab tak `k ≥ 2`.
- **Agar `k` ki 2 lines hon, aur koi cadet dono me na ho sake to?** Ab windows overlap nahi kar sakti. Har index par ya usse pehle khatam hone wali best window aur uske baad shuru hone wali best window nikaalo, phir unhe jodo, O(n log n) me.
- **Agar heights ek-ek karke aayein aur har naye cadet ke baad jawab dena ho to?** Heights ek sorted structure (multiset ya balanced tree) me rakho aur sirf nayi height ke aas-paas ki windows update karo.

**Revision card:** sort; best line = sorted list ke `k` padosi; `i = 0 .. n - k` ke liye spread `h[i + k - 1] - h[i]`; `best` pehli window se shuru; O(n log n); jaal: sort nahi, window `k ± 1`, `best = 0`, har window scan karna.

**Jab problem tumhe koi bhi `k` items chunne de aur sirf chhor maayne rakhein, pehle sort karo: best chunaav `k` padosi ban jaata hai, aur sorted list par fixed window use dhoondh leti hai.**
