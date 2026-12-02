## Samasya

**`n` unsolved problems di hain, har ek ko lagne wale seconds `t[i]` ke saath, `q` budgets ke jawab do: budget `b` ke liye sabse badi ginti `k` print karo jitni problems ke times ka jod zyada se zyada `b` ho, aur `k` problems ka sabse chhota kul samay.**

```
Input:
5 4
2400 900 3600 1500 5400
3000 4800 100000 600

Output:
2 2400
3 4800
5 13800
0 0
```

Sorted, times `900 1500 2400 3600 5400` hain. Budget 3000 me 2 sabse chhoti, 900 aur 1500, 2400 seconds me fit hoti hain; 2400 aur jodne par 4800 chahiye hota. Budget 4800 me 3 problems theek 4800 seconds me fit hoti hain. Budget 100000 me saari 5, 13800 me. Budget 600 me kuch fit nahi hota, to `0 0`.

## Samasya samjho

Upsolving is chapter ki aadat ka dil hai: contest ke baad tum un problems par wapas jaate ho jo hal nahi kar paaye aur unhe poora karte ho, editorial ko hint ladder ki tarah use karke. Unsolved problems ki list jaldi badhti hai, aur kisi break me un sab ke liye samay kabhi nahi hota. To learner ek kaam ka sawaal poochhta hai: **itne samay me main kitni khatam kar sakta hoon?** Nisha kai budgets try karti hai kyunki use abhi nahi pata ki chhutti kitni khaali hogi: shaayad 10 din tak roz 1 ghanta, shaayad zyada.

Turant code par mat koodo. Pehle pakka karte hain ki kya poocha gaya hai.

- **Har problem zyada se zyada ek baar chuni jaati hai,** aur sirf poori problems ginti hain. Aadhi problem upsolve nahi hoti.
- **Chune gaye times ka jod zyada se zyada `b` hona chahiye.** Barabar theek hai: jo plan theek poora budget use kare wo fit hota hai. Sample 1 me budget 4800 hai, aur 900 + 1500 + 2400 theek 4800 hai.
- **Pehle ginti, phir samay.** Hume sabse badi sambhav ginti `k` chahiye. `k` problems wale saare plans me se hum sabse chhote total wala batate hain. Wo doosra number Nisha ko batata hai ki budget me kitna bacha.
- **List ka order maayne nahi rakhta.** Wo koi bhi problems chun sakti hai, sirf list ki shuruaat ka ek block nahi.

**Times kahan se aate hain?** Khud Nisha se. Har contest ke baad wo editorial sirf pehle hint tak padhti hai, andaaza lagati hai ki baaki kitna samay lega, aur wo number problem ke aage likhti hai. Uske andaaze mote hain, par plan banane ke liye kaafi achhe hain. Statement ko parwah nahi ki wo kitne achhe hain: wo har `t[i]` ko exact maanta hai. Ye kisi bhi planning sawaal ke liye kaam ki aadat hai: pehle model tay karo (yahan, "har problem theek `t[i]` leti hai"), model ko exact hal karo, aur tabhi socho ki wo asli zindagi ke kitna kareeb hai.

Solution ka dhaancha, use jaanne se pehle:

```
read n, q, the times and the budgets -> prepare something -> answer each budget fast -> print q lines
```

### Input ke baare me sawaal

- Kitni problems? **1 se 2 · 10^5 tak.**
- Kitne budgets? **1 se 2 · 10^5 tak.**
- Ek problem kitni lambi ho sakti hai? **1 se 10^5 seconds tak,** ek din se thoda zyada.
- Budget kitna bada hai? **1 se 10^11 seconds tak.** Ye `int` me fit nahi hota, to budget khud 64-bit me padhna hoga.
- Kya times sorted hain? **Nahi.** Wo kisi bhi order me aate hain aur repeat ho sakte hain.

### Output ke baare me sawaal

- Line me kya hai? **2 numbers: ginti `k` aur kul samay.**
- Agar kuch fit na ho to? **`0 0` print karo:** 0 problems, 0 seconds.
- Total kitna bada ho sakta hai? **Zyada se zyada `2 · 10^5 · 10^5 = 2 · 10^10`,** saare times ka jod. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. `int` sirf `2,147,483,647` tak rakhta hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch budgets ke jawab haath se dete hain.

**Example 1:** Sample 1, times `2400 900 3600 1500 5400`, budgets `3000`, `4800`, `100000`, `600` → `2 2400`, `3 4800`, `5 13800`, `0 0`.

**Kyun ye example?** Times sorted nahi hain, to plan "list ki pehli problems" nahi hai. Budget 4800 theek ek total hai, jo check karta hai ki barabar fit hota hai. Budget 100000 sab ke liye kaafi se zyada hai, aur budget 600 sabse chhoti problem se kam hai.

**Example 2:** Sample 2, times `100000 100000 100000`, budgets `99999999999`, `250000`, `99999` → `3 300000`, `2 200000`, `0 0`.

**Kyun ye example?** Pehla budget `10^11` ke paas hai, `int` ke liye bahut bada. Aakhri budget 1 problem ke liye bhi 1 second kam hai. Saare times barabar hain, to ginti bas itni hai ki kitni copies fit hoti hain.

**Example 3:** Sample 3, times `1200 1200 1200 600`, budgets `1800`, `3000`, `1799` → `2 1800`, `3 3000`, `1 600`.

**Kyun ye example?** Sabse chhoti problem list me aakhri hai. Budget 1800 me 600 aur 1200 theek fit hoti hain; budget 1799, 1 second kam, me sirf 600 second wali problem fit hoti hai.

Chalo sabse chhoti problem se shuru karke Example 1 haath se hal karte hain, budget 3000 ke liye. Agar hume zyada se zyada problems chahiye, to sabse jaldi wali pehle lena sahi lagta hai:

- 900 lo: used 900, ginti 1.
- 1500 lo: used 2400, ginti 2.
- Agli 2400 hai: 2400 + 2400 = 4800 > 3000. Ruko.

To 2400 seconds me 2 problems. 4800 ke liye wahi chaal 900, 2400, 4800 chalti hai, aur agli 8400 bana deti. Yaani 4800 me 3. 100000 ke liye chaal saari 5 leti hai: 13800. 600 ke liye wo 900 bhi nahi le paati, to `0 0`.

Observations:

- **Sabse chhoti pehle sabse achha plan hai.** Wajah ye hai. `k` problems ka koi bhi fit hone wala plan lo. Agar wo kisi aisi problem ko use karta hai jo chhodi hui kisi problem se lambi hai, to dono ko badlo: ginti `k` rehti hai aur total chhota hota hai, to wo ab bhi fit hota hai. Tab tak dohraao jab tak koi badlaav madad na kare, aur plan `k` sabse chhoti problems ban jaata hai. To agar koi bhi `k` problems fit hoti hain, to `k` sabse chhoti bhi fit hoti hain.
- **Har budget ka jawab usi sorted list se aata hai.** `k` sabse chhoti problems `b` par nirbhar nahi. Sirf rukne ki jagah nirbhar hai.
- **`k` sabse chhoti ke totals prefix sums hain.** Sorted times `s` ke liye `pre[k] = s[1] + ... + s[k]`. Aur kyunki har time kam se kam 1 hai, `pre` strictly badhta hai: `pre[0] < pre[1] < ... < pre[n]`.
- **To har budget `pre[k] ≤ b` wala aakhri `k` poochhta hai.** Badhte array me ye ek **last true** search hai, aur `pre[k]` us `k` ka sabse chhota total bhi hai, kyunki `k` sabse chhoti hi sabse saste `k` problems hain.

**Pehle ek galat mod.** Sort chhod dena lubhaavna hai: "list ke upar se problems lo jab tak fit hon". Example 1, budget 3000 par, list 2400 se shuru hoti hai, phir 900 3300 > 3000 bana deta, to ye 1 problem par ruk jaata hai. **Par ye galat jawab deta hai!** Jawab 2 hai: 900 aur 1500 saath me 2400 me fit hoti hain. List ke upar ki ek lambi problem ne 2 chhoti problems ko rok diya. **Seekh: greedy choice ko wajah chahiye, aur yahan wajah "sabse chhoti pehle" hai. Sort ke bina greedy problems ko aise order me leta hai jiska unki keemat se koi lena-dena nahi.** Mistake log me ye ek **algorithm** galti hai.

**Ek doosra galat mod.** Koi sort karta hai aur prefix sums sahi banata hai, par `pre[k] < b` se search karta hai. Example 1, budget 4800 par: `pre[3] = 4800`, aur `4800 < 4800` false hai, to search `k = 2` par rukti hai aur `2 2400` print karti hai. **Par ye galat jawab deta hai!** Theek poora budget use karna allowed hai, to jawab `3 4800` hai. **Seekh: comparison statement se copy karo. "Zyada se zyada `b`" matlab `<=`, aur tests me hamesha ek budget hota hai jo theek ek total hai.** Mistake log me ye ek **edge case** hai.

### Brute force

Seedha tarika haath ke run ke peeche chalta hai, har budget ke liye alag se: times sort karo, phir sabse chhoti problems lo jab tak fit hon.

```
for each budget b:
    s = sorted copy of t
    used = 0, cnt = 0
    while cnt < n and used + s[cnt] <= b:
        used += s[cnt], cnt += 1
    print cnt, used
```

Ye upar ke badlaav wale tark se sahi hai: ye fit hone wale sabse bade `k` ke liye `k` sabse chhoti banata hai.

Ye kitna dheema hai? Har budget `n` numbers sort karta hai, O(n log n), aur phir unme se `n` tak chalta hai. `n = 6 · 10^4` aur `q = 4 · 10^4` ke saath, jaise hamare sabse bade tests me, ye 6 · 10^4 numbers ke 4 · 10^4 sorts hain, lagbhag `4 · 10^4 · 6 · 10^4 · 16 ≈ 4 · 10^10` steps. C++ version 1 second ki limit ke saamne 10 seconds se zyada chalta hai. Baar-baar sort ke bina bhi, akeli chaal `n · q` steps tak hai, `n = 6 · 10^4` aur `q = 2 · 10^5` par `1.2 · 10^10`.

Barbaadi kahan hai? Sorted order har budget ke liye wahi hai, to dobara sort karna sirf dohraav hai. Aur running totals `900, 2400, 4800, ...` bhi har budget ke liye wahi hain. Sirf rukne ki jagah `b` par nirbhar hai.

### Optimal

**Step 1: ek baar sort.** `t` ko badhte order me sort karo.

**Step 2: ek baar prefix sums.** `k = 1..n` ke liye `pre[0] = 0` aur `pre[k] = pre[k - 1] + t[k - 1]` (yahan list 0-based hai, countings 1-based). `pre` ko 64 bits me rakho.

**Step 3: har budget `pre` par ek last true search hai.** Test `pre[k] <= b` `k = 0..n` par true, true, ..., phir false, false, ... hai, kyunki `pre` badhta hai. Hum is course ka closed template use karte hain:

```
lo = 0, hi = n, ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if pre[mid] <= b: ans = mid, lo = mid + 1
    else: hi = mid - 1
print ans, pre[ans]
```

Jab `mid` par test true hai, `mid` problems fit hoti hain, to `mid` ek candidate hai: use save karo aur badi ginti ke liye daayein dekho. Jab false hai, `mid` aur har badi ginti fail hai, to baayein dekho. Kyunki har budget ke liye `pre[0] = 0 ≤ b`, search hamesha kam se kam `k = 0` dhoondhti hai, to `ans` kabhi `-1` nahi rehta aur `pre[ans]` hamesha valid index hai. Sabse chhote time se kam budget `ans = 0` deta hai aur bina special case ke `0 0` print karta hai.

Chalo Example 1 chalte hain. Sorted, prefix sums ke saath:

| k | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| t[k - 1] | - | 900 | 1500 | 2400 | 3600 | 5400 |
| pre[k] | 0 | 900 | 2400 | 4800 | 8400 | 13800 |

- Budget 3000: `lo = 0`, `hi = 5`. `mid = 2`, `2400 <= 3000` true, `ans = 2`, `lo = 3`. `mid = 4`, `8400` false, `hi = 3`. `mid = 3`, `4800` false, `hi = 2`. Ruko: `2 2400`.
- Budget 4800: `mid = 2` true, `ans = 2`, `lo = 3`; `mid = 4` false, `hi = 3`; `mid = 3`, `4800 <= 4800` true, `ans = 3`, `lo = 4`. Ruko: `3 4800`.
- Budget 100000: har test true hai, `ans` 5 tak chadhta hai: `5 13800`.
- Budget 600: `mid = 2` false, `hi = 1`; `mid = 0`, `0 <= 600` true, `ans = 0`, `lo = 1`; `mid = 1`, `900` false, `hi = 0`. Ruko: `0 0`.

Saare 4 haath ke run se milte hain. Sorted row aur `pre` row ek baar bante hain aur har budget dobara use karta hai.

**Ye sahi kyun hai?** Badlaav ke tark se, har `k` ke liye `k` problems ka sabse sasta set `k` sabse chhoti hain, total `pre[k]` ke saath. To `k` problems `b` me theek tab fit hoti hain jab `pre[k] ≤ b`. Kyunki `pre` badhta hai, fit hone wali countings kisi `K` ke liye `0, 1, ..., K` hain, aur last true search wahi `K` lautati hai. `K` problems ka sabse chhota total `pre[K]` hai, `K` sabse chhoti ki keemat.

**Example 3 par badlaav ka tark.** Times `1200 1200 1200 600` aur budget 1800 lo. Plan "list ki pehli 2 problems" `1200 + 1200 = 2400` ka hai, jo fit nahi hota. Ye ek 1200-second problem use karta hai aur 600-second wali chhodta hai, to dono badlo: plan `1200 + 600 = 1800` ban jaata hai, ab bhi 2 problems, aur ab theek fit hota hai. Aage koi badlaav madad nahi karta, kyunki plan me pehle se 2 sabse chhoti hain. Ye chhote roop me poora proof hai: koi bhi plan bina mehenga hue usi size ke sabse chhote plan me badla ja sakta hai.

**Ek aur nazariya: answer par binary search.** Ginti ka shape pichhle chapter ke "binary search on the answer" jaisa bhi hai. `fits(k)` = "`k` sabse chhoti problems zyada se zyada `b` seconds leti hain" maano. Ye `k = 0` ke liye true hai, aur ek baar false hone par false hi rehta hai, kyunki problems jodna sirf samay jodta hai. To hum `fits(k)` true wala aakhri `k` dhoondhte hain. `pre` ek baar banne par `fits(k)` ek akela comparison `pre[k] <= b` hai, isiliye search itni sasti hai. `pre` ke bina har check `k` times jodta aur O(k) leta, aur search har budget par O(n log n) hoti, chalne se behtar nahi.

> **Note:** Interview me badlaav ka tark zor se bolne laayak hai: "agar plan lambi problem use karta hai aur chhoti chhodta hai, to unhe badalna ginti rakhta hai aur total ghataata hai". Ye 1 vaakya leta hai, aur "mujhe lagta hai greedy kaam karta hai" ko "greedy kaam karta hai kyunki ..." me badal deta hai.

**C++.**

```cpp
sort(t.begin(), t.end());
vector<long long> pre(n + 1, 0);
for (int k = 1; k <= n; k++)
    pre[k] = pre[k - 1] + t[k - 1];
// for each budget b (a long long):
int lo = 0, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (pre[mid] <= b) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
// print ans and pre[ans]
```

`pre` `long long` hai aur `b` bhi. C++ me yahi jawab `upper_bound(pre.begin(), pre.end(), b) - pre.begin() - 1` hai, jo loop khud likh paane ke baad use karna theek hai.

**Java.**

```java
Arrays.sort(t);
long[] pre = new long[n + 1];
for (int k = 1; k <= n; k++)
    pre[k] = pre[k - 1] + t[k - 1];
// for each budget b (a long):
int lo = 0, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (pre[mid] <= b) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
// print ans and pre[ans]
```

`t` ek `long[]` hai, to primitives par `Arrays.sort` tez hai. `b` ko `nextLong()` se padho: `Integer.parseInt("99999999999")` exception phenkta hai, to `int` budget Sample 2 par turant fail hota hai.

**Yahan overflow kaisa dikhta hai.** Hamare us test me jisme lagbhag 95000 seconds ki 1 · 10^5 problems hain, sab ka total lagbhag `9.5 · 10^9` hai. `int` prefix sums ke saath `pre[k]` lagbhag 22600 problems ke baad wrap ho kar negative ho jaata hai. Negative `pre[mid]` har budget ke liye `pre[mid] <= b` paas karta hai, aur wrap hui values ab badhte order me nahi, to search galat ginti par utarti hai aur wrap hua total print karti hai. Kuch crash nahi hota, aur chhote samples paas ho jaate hain, isiliye prefix sums ke har test plan me badi values wala test hota hai.

**Complexity ke dabbe.** Brute force O(q · n log n) hai. Ek baar sort O(n log n) leta hai. Prefix sums O(n). Uske baad har budget O(log n), lagbhag 18 steps. Kul O((n + q) log n). Aam taur par hum sort se nahi bach sakte, kyunki jawab times ke order par nirbhar hai.

## Code likho

Agar sorted table aur uski `pre` row saaf hai, to code chhota hai. Pehle sanity checks:

- Kya prefix sums banne se pehle list sorted hai?
- Kya `pre[0] = 0` hai, aur kya `pre` 64-bit hai?
- Kya budget 64-bit me padha gaya?
- Kya test `pre[mid] <= b` hai, `<=` ke saath?
- Kya search `lo = 0..n` chalti hai aur true ke baad `lo = mid + 1` karti hai?
- Kya output `ans` aur `pre[ans]` print karta hai, `0 0` apne aap aate hue?
- Kya output 1 string me bana aur ek baar print hua?

**Input ke size ke baare me.** Sabse bade tests me 6 · 10^4 times aur 4 · 10^4 budgets hain, lagbhag 800 KB input, aur doosron me 2 · 10^5 chhote times ya 8 · 10^4 budgets. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`), aur dono poora output print se pehle 1 string me banate hain.

**Tests kya cover karte hain.** Hidden tests me aisi lists hain jinki sabse lambi problems pehle aati hain (ye sort chhodne ko pakadti hain), prefix total ke barabar budgets aur 1 kam wale (ye `<` ko pakadte hain), sabse chhoti problem se kam budgets (`0 0`), sab ke total se upar ke budgets (saari `n`), barabar times, `10^10` ke paas ke totals (ye `int` prefix sums ko pakadte hain), aur bahut se budgets wali badi lists (ye har budget par sort ko pakadti hain).

**Brute force ke saamne test karo.** 1 aur 20 ke beech 8 tak times aur kuch random budgets wala stress test sort ka na hona aur strict `<` kuch hi runs me dhoondh leta hai, aur jin failing tests tak wo chhota karta hai wo bahut chhote hain: 2 aur 1 seconds ki 2 problems budget 3 ke saath, jahan jawab `2 3` hai. Chhoda hua sort yahan kismat se `2 3` deta hai, to loop aage badhta hai, jabki strict `<` turant `1 1` print karta hai. Har chhote test ki tarah ye `int` overflow nahi dekh sakta; uske liye jaan-boojh kar badi values wale tests chahiye.

[[code-tabs]]

C++ aur Java code step by step milte hain: times padho aur sort karo, `pre` banao, phir har budget closed last true search se hal karo. C version `qsort` aur ek comparator se sort karta hai jo `(x > y) - (x < y)` return karta hai. JavaScript times aur prefix sums `Float64Array`s me rakhta hai: typed array number se sort hota hai, aur 64-bit float lagbhag `9 · 10^15` tak har poora number exact rakhta hai, hamare sabse bade total `2 · 10^10` se bahut upar.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum sorted times ko running totals me badalte dekhte hain, aur phir har budget ko un totals par 1 binary search se hal hote.

[[visual:upsolve-budget-dry-run]]

Totals `900 2400 4800 8400 13800` tak badhte hain. 4 budgets `k = 2`, `3`, `5` aur `0` par rukte hain, aur `2 2400`, `3 4800`, `5 13800` aur `0 0` print karte hain.

**Time complexity:** sort ke liye O(n log n), prefix sums ke liye O(n) aur har budget O(log n), to kul O((n + q) log n). `n = q = 2 · 10^5` ke liye ye kuch million steps hain, har budget par dobara sort ke lagbhag `7 · 10^11` ke saamne.

**Space complexity:** sorted times aur prefix sums ke liye O(n).

Dilchasp observations:

- **Greedy ko prove karo, phir use karo.** "Sabse chhoti pehle" hi poora idea hai, aur badlaav ka tark uska proof hai. Proof ke bina galat greedy chunna aasaan hai, jaise "list ke order me" ya "sabse lambi pehle".
- **Positive numbers ke prefix sums sorted hote hain.** Isiliye hum unpar binary search kar sakte hain. Yahi trick dukaanon, packing aur scheduling problems me "budget me kitne items fit hote hain" ka jawab deti hai.
- **Sabse chhota total muft milta hai.** `k` sabse chhoti problems sabse zyada fit karne wala plan bhi hain aur us size ka sabse sasta plan bhi, to `pre[k]` bina extra kaam ke doosre sawaal ka jawab deta hai.
- **Budget bhi overflow ka jaal hai.** Sirf sums nahi: `10^11` ka budget 64-bit variable me padhna hoga.

**1 jawab se aur padho.** Print hue 2 numbers jitna lagta hai usse zyada batate hain. Bacha samay `b - pre[k]` hai: Example 1 me budget 3000 ke liye ye `3000 - 2400 = 600` seconds hai. Sorted order me agli problem ko `t[k]` seconds (0-based) chahiye, yahan 2400, to Nisha jaanti hai ki 1 aur problem khatam karne ke liye use `pre[k + 1] - b = 4800 - 3000 = 1800` seconds aur chahiye. Asli plan me aisa hi number madad karta hai: "agar mujhe 30 minute aur milein, to main 1 aur problem kar sakti hoon". Dono values usi `pre` array se aati hain, search ke baad phir se O(1) me.

Humne kaise test kiya:

- Brute force, jo har budget par sort karke chalta hai, ne har chhota test check kiya.
- Jin lists me sabse lambi problems pehle hain, wo sort chhodne ko pakadti hain.
- Theek prefix total par budgets strict `<` ko pakadte hain.
- `10^10` ke paas ke totals `int` prefix sums ko pakadte hain.
- 4 · 10^4 budgets ke saath 6 · 10^4 times har budget par sort ko pakadte hain.

Aam galtiyan, har ek apni mistake-log category ke neeche:

- **Overflow:** `int` me prefix sums, jo `2^31 - 1` ke paar wrap hote hain. `wrong-int-prefix` solution yahi karta hai.
- **Algorithm:** bina sort kiye list ke order me problems lena. `wrong-input-order` solution yahi karta hai.
- **Edge case:** `pre[mid] < b` test karna, jo theek budget use karne wala plan mana karta hai. `wrong-strict-budget` solution yahi karta hai.
- **Algorithm:** har budget ke liye times ki copy sort karna. `wrong-resort-each-budget` solution yahi karta hai aur samay khatam kar deta hai.
- **Overflow:** budget ko `int` me padhna.

Ise apni upsolve list par use karo: har unsolved problem ke aage andaaza samay likho, aur khaali weekend se pehle check karo ki sabse chhoti me se kitni fit hoti hain. Phir unhe is chapter ki hint ladder ke order me karo, aur raaste me hui har nayi galti log karo.

Is chapter ki related problems: `upsolve-list-order` (contest ki kaunsi problems upsolve list me jaati hain), `weakest-category-in-days` (mistake log par prefix counts) aur `rating-stays-above` (suffix minimums par binary search, ek aur array jise search se pehle monotone banaya jaata hai).

Interview follow-ups:

- **Agar har problem ki ek value bhi ho, aur budget me sabse zyada value chahiye to?** Tab sabse chhoti pehle galat hai, aur ye 0/1 knapsack problem ban jaati hai, chhote budgets ke liye O(n · b) me dynamic programming se hal.
- **Agar budgets ke beech problems ek-ek karke aati hain to?** Times ko balanced structure ya time values par Fenwick tree me rakho, taaki wo sabse bada `k` dhoondh sako jiske `k` sabse chhote times fit hon, har step O(log) me.
- **Agar budget ko 2 logon me baanta ja sake jo saath kaam karte hain?** Ye scheduling problem hai; diye gaye `k` ke liye sawaal ban jaata hai "kya `k` sabse chhoti ko 2 groups me baant sakte hain jinme har ek zyada se zyada `b` ho", jiske liye prefix sum se zyada chahiye.
- **Agar times 0 ho sakein to?** Tab `pre` non-decreasing hai, strictly badhta nahi, aur last true search ab bhi kaam karti hai: wo fit hone wala aakhri `k` dhoondhti hai, jo har 0-second problem le leta hai.
- **Agar `q` budgets pehle se pata hon aur sorted hon to?** Tab `pre` par daayein chalne wala 1 pointer sort ke baad sab ka jawab O(n + q) me deta hai.
- **Agar har time sirf ek range wala andaaza ho, jaise 1200 se 2400 seconds?** Safe rehne ke liye upper ends se plan karo, aur best case dekhne ke liye lower ends se. Dono times ki alag list par wahi problem hain, aur 2 jawab milkar `k` ki range dete hain: "kam se kam 3 problems, shaayad 5". Dono lists ke liye ek baar sort karke `pre` banao, aur har budget 1 ki jagah 2 searches leta hai.

**Revision card:** ek baar sort; `pre[k]` = `k` sabse chhoti ka total, 64-bit; har budget par closed template se `pre[k] <= b` wala aakhri `k`; `k` aur `pre[k]` print karo; O((n + q) log n).

**Jab sawaal ho "kitne fit hote hain", to sabse chhote pehle lo, unhe ek baar jodo, aur binary search ko dhoondhne do ki budget kahan khatam hota hai.**
