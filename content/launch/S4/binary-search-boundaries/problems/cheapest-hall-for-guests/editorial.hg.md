## Samasya

**`n` halls hain, har ek ki capacity `c[i]` aur kiraya `r[i]`, kisi order me nahi. `g` mehmaanon wale `q` parivaaron me se har ek ke liye `c[i] ≥ g` wale halls me sabse kam kiraya print karo, ya -1 agar koi hall kaafi bada nahi hai.**

```
Input:
5 4
300 90000
150 40000
500 120000
200 65000
450 70000
250 180 600 100

Output:
70000
65000
-1
40000
```

250 mehmaanon ke liye 300, 450 aur 500 seats wale halls kaafi bade hain. Unke kiraye 90000, 70000 aur 120000 hain, to jawab 70000 hai: 450 wala hall 300 wale se bada **aur** sasta hai. 180 mehmaanon ke liye 200 wala hall bhi unme judta hai, aur 65000 par wo sabse sasta hai. Koi hall 600 mehmaan nahi baithata, to us parivaar ko -1 milta hai. 100 mehmaanon ke liye har hall fit hota hai, aur 40000 wala 150 ka hall jeetta hai.

Us jawab ki pehli line chhote roop me poori problem hai: fit hone wala sabse chhota hall hamesha fit hone wala sabse sasta hall nahi hota. Agar hota, to ye ek seedha "first true" search hota. Aisa nahi hai, to search ke saath hume 1 aur idea chahiye.

## Samasya samjho

Statement ko hisson me todo:

- **Har hall ek pair hai:** ek capacity aur ek kiraya. 2 numbers saath chalte hain. Agar tum unme se 1 ko sort karo, to doosra uske saath hilna chahiye.
- **List kisi order me nahi hai.** Na capacity se, na kiraye se. Binary search ko order chahiye, to hume ek banana padega.
- **"Kaafi bada" matlab `c[i] ≥ g`.** Jo hall theek `g` mehmaan baithata hai wo kaafi bada hai. Isse code me `>=` aur `>` ka faisla hota hai.
- **Kaafi bade halls me hume sabse kam kiraya chahiye.** Sabse chhota hall nahi, list ka pehla hall nahi.
- **Koi kaafi bada hall nahi matlab -1.** Ye theek tab hota hai jab `g` sabse badi capacity se zyada ho.
- **Parivaar list nahi badalte.** Har sawaal unhi `n` halls ke baare me hai.

Capacity se sorted Sample 1:

| place | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| capacity | 150 | 200 | 300 | 450 | 500 |
| rent | 40000 | 65000 | 90000 | 70000 | 120000 |

Rent wali row dekho: 40000, 65000, 90000, 70000, 120000. Ye upar jaati hai, phir neeche, phir upar. **Kiraya capacity ke peeche nahi chalta.** Wahi ek row batati hai ki problem dikhne se mushkil kyun hai.

> **Note:** Halls capacity se sort ho jaayein, to `g` mehmaanon me fit hone wale halls hamesha list ka ek **suffix** hote hain: koi place `p` aur uske baad sab kuch. Place `p` ke baad ka hall place `p` wale jitna bada to hai hi, to agar wo fit hota hai, to baad ke saare bhi. Isse "fit hone wale halls" ek bikhre set se 1 shuruaati place ban jaate hain.

Hal ka dhaancha:

```
read the halls -> sort by capacity -> prepare the cheapest rent of every suffix -> for each g: find where the suffix starts, look up its cheapest rent
```

### Input ke sawaal

- Kitne halls? **1 se 10^5 tak.**
- Kitne parivaar? **1 se 10^5 tak.** To `n · q` `10^10` ho sakta hai: har parivaar ke liye har hall check karna bahut slow hai.
- Numbers kitne bade? **Capacities, kiraye aur mehmaanon ki ginti 10^9 tak.** Ye 32-bit `int` me aate hain (limit 2147483647 hai). Hum unme se 2 ko kabhi jodte nahi, to kuch overflow nahi hota. Search aadat se `mid = lo + (hi - lo) / 2` use karti hai.
- Kya 2 halls ki capacity same ho sakti hai? **Haan,** aur tab dono ko dekhna hai. Sort unhe paas-paas rakhta hai.
- Kya koi hall doosre se bada aur sasta ho sakta hai? **Haan.** Yahi to poori baat hai.

### Output ke sawaal

- Kitni lines? **Har parivaar ki 1, `q` lines.**
- Kya print ho sakta hai? **List ka ek kiraya, ya -1.** Kabhi capacity nahi.
- Kya fark padta hai ki sabse kam kiraya kaunsa hall deta hai? **Nahi.** Sirf kiraya print hota hai, to halls ke beech ties se fark nahi padta.

## Hal tak pahuncho

Kuch parivaaron ko haath se hal karte hain.

**Example 1:** Sample 1 aur `g = 250` → `70000`.

**Kyun ye example?** Fit hone wala sabse chhota hall (300 seats, 90000) fit hone wala sabse sasta nahi hai (450 seats, 70000). Jo solution "pehla fit hone wala hall" leta hai wo yahan 90000 print karta hai.

**Example 2:** Sample 2, halls `(100, 5000)`, `(100, 3000)`, `(80, 1000)` aur `g = 100` → `3000`.

**Kyun ye example?** 2 halls theek 100 baithate hain. Dono fit hote hain, kyunki rule "kam se kam `g`" hai. Jo solution capacity ko strictly `g` se zyada maangta hai use koi hall nahi milta aur wo -1 print karta hai. Isme same capacity wale 2 halls bhi hain, aur jawab ko dono dekhne hain.

**Example 3:** Sample 2 aur `g = 80` → `1000`.

**Kyun ye example?** Har hall fit hota hai. Jawab poori list ka sabse sasta kiraya hai. Ye check karta hai ki search capacity order ke bilkul pehle hall, place 1, par utar sakti hai.

**Example 4:** Sample 1 aur `g = 600` → `-1`.

**Kyun ye example?** Koi hall fit nahi hota. Search ko kuch nahi milta, aur code ko "kuch nahi" ko -1 me badalna hai, aisa hall padhne ki jagah jo hai hi nahi.

Example 1 ko haath se karte hain, input order ke hall 1 se shuru karke:

- hall 1: 300 seats ≥ 250, fit, kiraya 90000. Ab tak best 90000.
- hall 2: 150 seats < 250, bahut chhota.
- hall 3: 500 seats, fit, kiraya 120000. Best 90000 hi rehta hai.
- hall 4: 200 seats, bahut chhota.
- hall 5: 450 seats, fit, kiraya 70000. Best 70000 ban jaata hai.

Jawab 70000 hai. Hume har hall dekhna pada, kyunki input order me chhota hall bade ke baad aa sakta hai, aur sasta wala aakhir me.

Observations:

- **Input order me kuch chhoda nahi ja sakta.** Koi bhi hall wo ho sakta hai jo fit ho aur sabse sasta ho.
- **Capacity se sort karne ke baad fit hone wale halls ek suffix hain.** `g = 250` ke liye wo places 3, 4 aur 5 hain.
- **To har sawaal "ek suffix ka sabse kam kiraya" hai.** Sirf shuruaati place `g` par nirbhar hai.
- **Sirf `n` alag suffixes hain.** Hum har suffix ka sabse kam kiraya sawaalon se pehle ek baar nikaal sakte hain, aur dobara use kar sakte hain.

**Pehle ek galat mod.** Capacity se sort karne ke baad pehla fit hone wala hall natural jawab lagta hai: pehli capacity `≥ g` ke liye binary search karo aur us hall ka kiraya print karo. Example 1 par wo 300 wala hall hai, kiraya 90000. **Par ye galat jawab deta hai!** 450 wala hall bada aur sasta hai. Capacity se sort karna halls ko size se lagaata hai, daam se nahi. **Seekh: binary search us order me boundary dhoondhti hai jisse tumne sort kiya. Agar sawaal kisi aur value ke baare me hai, to boundary ke right side ki har cheez par uska jawab dene ka tareeka abhi bhi chahiye.**

**Doosra galat mod.** Koi search `cap[mid] > g` ke saath likhta hai. Example 2 par `g = 100` ke saath koi hall 100 se zyada nahi baithata, to search ko kuch nahi milta aur -1 print hota hai. **Par ye galat jawab deta hai!** 2 halls theek 100 baithate hain, aur 100 mehmaan unme fit hote hain. **Seekh: statement ke shabdon ko comparison me ek baar, dheere se badlo. "Kam se kam `g`" `>=` hai.**

**Teesra galat mod.** Koi perfect search aur perfect suffix minimum likhta hai, aur sort karna bhool jaata hai. Sample 1 ke input order me capacities 300, 150, 500, 200, 450 hain. `g = 250` ke liye predicate "capacity `≥ 250`" true, false, true, false, true padhta hai: wo 4 baar palatta hai, aur us par binary search kisi bhi true jagah ruk sakti hai. **Seekh: binary search utni hi achhi hai jitna uske neeche ka order. Check karo ki predicate us array par ek baar palatta hai jis par tum sach me search karte ho.**

### Brute force

Seedha tareeka definition ke peeche chalta hai:

```
for each family g:
    best = -1
    for each hall (c, r):
        if c >= g and (best == -1 or r < best): best = r
    print best
```

Ye saaf taur par sahi hai: ye har hall dekhta hai aur fit hone wala sabse sasta rakhta hai. Ye -1 bhi muft me sambhaal leta hai, kyunki jab kuch fit na ho to `best` -1 hi rehta hai.

Kitna slow hai? Har parivaar par `n` checks. `n = q = 10^5` ke saath ye `10^10` checks hain. Hamare sabse bade tests me (5.5 · 10^4 halls aur 7.5 · 10^4 parivaar) ye lagbhag `4.1 · 10^9` checks hain, aur C++ version 1 second ki limit ke saamne 10 seconds se zyada chalta hai, kyunki random data par "kya ye hall kaafi bada hai?" wali branch ka andaaza processor ke liye mushkil hai.

Barbaadi kahan hai? 2 jagah. Har parivaar har hall ko "kaafi bada" ke liye check karta hai, par sort ke baad wo halls 1 suffix hain jiski shuruaat binary search dhoondh sakti hai. Aur har parivaar ek suffix ka minimum dobara nikaalta hai, par sirf `n` suffixes hain, aur unke minimum peeche se ek baar nikaale ja sakte hain.

### Optimal

**Step 1: halls ko capacity se sort karo,** har kiraye ko uske hall ke saath rakhte hue. Sorted capacities ko `cap[0..n-1]` kaho aur usi order me kiraye `rent[0..n-1]`.

**Step 2: har suffix ka sabse sasta kiraya.** Maan lo `suf[i]` `rent[i], rent[i + 1], ..., rent[n - 1]` me sabse chhota hai. Ise peeche se bharo:

```
suf[n - 1] = rent[n - 1]
for i = n - 2 down to 0:
    suf[i] = min(rent[i], suf[i + 1])
```

`i` se shuru hone wala suffix hall `i` plus `i + 1` se shuru hone wala suffix hai, to uska minimum `rent[i]` aur `suf[i + 1]` me chhota wala hai.

**Step 3: har parivaar ke liye uske suffix ki shuruaat.** Wo pehla index hai jahan `cap[i] >= g`, ek first true. Closed template ke saath: agar `cap[mid] >= g`, to `mid` fit hota hai, aur usse chhota fit hone wala hall uske left me ho sakta hai, to `mid` save karo aur left jao. Warna right jao.

```
lo = 0, hi = n - 1, idx = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if cap[mid] >= g: idx = mid, hi = mid - 1
    else: lo = mid + 1
```

**Step 4: jawab** `suf[idx]` hai, ya -1 jab `idx = -1`.

Sample 1 par chalte hain. Sort ke baad:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| cap[i] | 150 | 200 | 300 | 450 | 500 |
| rent[i] | 40000 | 65000 | 90000 | 70000 | 120000 |
| suf[i] | 40000 | 65000 | 70000 | 70000 | 120000 |

`suf` right se bharta hai: `suf[4] = 120000`, `suf[3] = min(70000, 120000) = 70000`, `suf[2] = min(90000, 70000) = 70000`, `suf[1] = min(65000, 70000) = 65000`, `suf[0] = min(40000, 65000) = 40000`.

Ab `g = 250`:

- `lo = 0`, `hi = 4`, `mid = 2`. `cap[2] = 300 >= 250`: true. `idx = 2` save karo, `hi = 1`.
- `lo = 0`, `hi = 1`, `mid = 0`. `cap[0] = 150 >= 250`: false. `lo = 1`.
- `lo = 1`, `hi = 1`, `mid = 1`. `cap[1] = 200 >= 250`: false. `lo = 2`.
- `lo = 2 > hi = 1`: ruko. `idx = 2`.

Jawab `suf[2] = 70000` hai. Suffix minimum ne place 4 wala 450 ka hall "dekh liya", jabki search place 3 par ruki.

`g = 180`: `mid = 2` true (`idx = 2`, `hi = 1`), `mid = 0` false (`lo = 1`), `mid = 1` true (`idx = 1`, `hi = 0`), ruko. Jawab `suf[1] = 65000`.

`g = 600`: `mid = 2` false, `mid = 3` false, `mid = 4` false (500 < 600), `idx = -1` ke saath ruko. Jawab -1.

`g = 100`: `mid = 2` true, `mid = 0` true (`idx = 0`, `hi = -1`), ruko. Jawab `suf[0] = 40000`.

Dhyaan do ki right jaane par `suf` kabhi neeche nahi jaata: hamesha `suf[i] ≤ suf[i + 1]`, kyunki `i` wale suffix me `i + 1` wala suffix shaamil hai. To jitne zyada mehmaan, utni baad ki shuruaat, aur jawab sirf same reh sakta hai ya badh sakta hai. Ye aam samajh se milta hai: bade parivaar ke paas chunne ko kam halls hain.

**Same capacity wale halls ka kya?** Sort unhe paas-paas rakhta hai. First true unme se pehle par utarta hai, to suffix me wo sab hain, aur `suf` sabse sasta leta hai. Sample 2 par, `(80, 1000)`, `(100, 3000)`, `(100, 5000)` ki tarah sorted, 100 wale parivaar ko `idx = 1` aur `suf[1] = min(3000, 5000) = 3000` milta hai. Pairs ko sort karna same capacities ko kiraye se bhi sort karta hai, par kuch bhi us par nirbhar nahi.

**`suf` ko dekhne ka ek aur tareeka: wo halls phenk do jo kabhi jeet nahi sakte.** Ek hall bekaar hai agar koi doosra hall kam se kam utna bada ho aur usse zyada na le: jo parivaar bekaar hall me fit hota hai wo doosre me bhi fit hota hai, aur wahan zyada nahi deta. Sample 1 par 300 wala hall (90000) bekaar hai, kyunki 450 wala hall bada hai aur 70000 ka hai. Use hatao, aur baaki padhte hain 150 (40000), 200 (65000), 450 (70000), 500 (120000): ab kiraye capacity ke saath badhte hain, aur un halls ke liye "pehla fit hone wala hall" sach me sabse sasta hai. Hamara `suf` array bina kuch hataye wahi idea hai. `suf[2] = 70000` kehta hai "place 3 se aage tum jo best kar sakte ho wo 450 wala hall hai", jo theek wahi hai jo bekaar 300 wala hall apne bade, saste padosi ko saunp deta hai. Dono nazariye same jawab dete hain; `suf` bas likhne me chhota hai.

**C++.**

```cpp
sort(halls.begin(), halls.end());   // pairs (capacity, rent)
for (int i = 0; i < n; i++) {
    cap[i] = halls[i].first;
    rent[i] = halls[i].second;
}
for (int i = n - 1; i >= 0; i--) {
    suf[i] = (i == n - 1) ? rent[i] : std::min(rent[i], suf[i + 1]);
}
// for each family g:
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (cap[mid] >= g) {
        idx = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
int ans = (idx >= 0) ? suf[idx] : -1;
```

**Java.**

```java
long[] halls = new long[n];   // capacity * 2^31 + rent
for (int i = 0; i < n; i++) {
    long c = in.nextInt(), r = in.nextInt();
    halls[i] = (c << 31) | r;
}
Arrays.sort(halls);
for (int i = 0; i < n; i++) {
    cap[i] = (int) (halls[i] >> 31);
    rent[i] = (int) (halls[i] & ((1L << 31) - 1));
}
for (int i = n - 1; i >= 0; i--) {
    suf[i] = (i == n - 1) ? rent[i] : Math.min(rent[i], suf[i + 1]);
}
// for each family g:
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (cap[mid] >= g) {
        idx = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
int ans = (idx >= 0) ? suf[idx] : -1;
```

Java version har hall ko 1 `long` me pack karta hai: capacity upar ke bits me aur kiraya neeche ke 31 bits me. Kiraya 2^31 se neeche hai, to 2 hisse kabhi milte nahi, aur `long` values ko sort karna halls ko pehle capacity se sort karta hai. Isse comparator ke saath objects ka array sort karne se bachte hain, jo Java me slow hai aur galat karna aasaan hai. `Arrays.sort(halls, (x, y) -> Integer.compare(x[0], y[0]))` ke saath ek `int[][]` bhi chalta hai aur yahan kaafi tez hai.

**Ye sahi kyun hai?** Sort ke baad `cap` non-decreasing hai, to "`cap[i] >= g`" ek prefix par false hai aur baaki par true: ye ek baar palatta hai, aur first-true search true hisse ka pehla index lautaati hai, ya -1 jab wo khaali ho. True hissa theek fit hone wale halls ka set hai. `suf[idx]`, apni definition se, theek usi set par sabse kam kiraya hai. Jab set khaali hai, koi hall fit nahi hota aur -1 sahi hai. Search khud template ke invariant se sahi hai: `lo` ke left sab pakka bahut chhote hain, `hi` ke right sab pakka fit hote hain, aur `idx` ab tak dekha gaya sabse left fit hone wala index hai.

> **Note:** C++ me search ek library call ho sakti hai: `cap` sort karne ke baad `lower_bound(cap.begin(), cap.end(), g) - cap.begin()` `cap[i] >= g` wala pehla index hai, aur jab koi na ho to `n` ke barabar hai. Predicate `cap[i] < g` ke saath `partition_point` wahi jagah deta hai. Python ka `bisect_left(cap, g)` bhi yahi karta hai. Suffix minimum ka koi library shortcut nahi; ye solution ka wo hissa hai jo tumhe khud sochna hai.

**Complexity ke dabbe.** Brute force O(n · q) hai. Sort ek baar O(n log n) leta hai, suffix minimum ek baar O(n), aur har sawaal O(log n). Kya hum sort chhod sakte hain? Bina order ke koi sawaal kisi hall ko rule out nahi kar sakta, to halls ko order dene wali kuch taiyaari chahiye. Kya sawaal O(1) ho sakte hain? Agar capacities chhoti hoti, maan lo 10^6 tak, to hum har `g` ke liye `best[g]` seedha bhar sakte the. 10^9 tak ki capacities ke saath wo table bahut bada hai, aur O(log n) sahi target hai.

## Code likho

Pehle sanity checks:

- Kya halls capacity se sorted hain, har kiraya abhi bhi apne hall se juda hua?
- Kya `suf` peeche se bhara gaya, `suf[n - 1] = rent[n - 1]` ke saath?
- Kya search `cap[mid] >= g` use karti hai, `>=` ke saath?
- True ke baad kya wo `mid` save karke left jaati hai (`hi = mid - 1`)?
- Kya `idx = -1` output -1 me badla, aur kya `suf[idx]` sirf `idx >= 0` par padha?
- Kya output 1 string me jama karke ek baar print hua?

**Input size ke baare me.** Sabse bade tests me lagbhag 5.5 · 10^4 halls aur 7.5 · 10^4 parivaar hain, lagbhag 900 KB input; stated limits har ek ke 10^5 allow karti hain. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath), aur dono poora output 1 baar me print karte hain.

**Brute force ke khilaaf test karo.** 1 se 20 tak ki capacities aur kirayon wali random hall lists banao, taaki same capacities, same kiraye aur "bada par sasta" halls aam hon, aur mehmaanon ki ginti 1 se 22 tak, taaki kuch parivaaron ko -1 mile. "Har hall dekho" wale brute force se milao. Yahan chhoti ranges zaroori hain: 10^9 tak ki values ke saath mehmaanon ki ginti aur capacity ka theek milna lagbhag kabhi sanyog se nahi hota, aur `>` wala bug pass ho jaata.

**Samples par bugs kya print karte hain.** Samples aise chune gaye ki har galat mod unpar fail ho. Pehle fit hone wale hall ka kiraya lena Sample 1 par `90000 65000 -1 40000` print karta hai: pehli line 70000 honi chahiye. `>` use karna Sample 2 par `-1 3000 3000` print karta hai: 100 wale parivaar ko koi hall nahi milta, aur 80 wala parivaar 80 ka hall chhod deta hai. Sort bhoolna Sample 1 par `40000 40000 -1 40000` print karta hai: input order par search index 0 par rukti hai, aur wahan se suffix minimum 40000 wale 150 ke hall ko bhi le leta hai, jo 250 mehmaanon ke liye bahut chhota hai. Agar tumhara output inme se 1 jaisa dikhta hai, to tum jaante ho kaunsi line dekhni hai.

[[code-tabs]]

C++ aur Java code step by step milte hain: halls padho aur sort karo, `suf` peeche se bharo, phir har parivaar ke liye 1 first-true search chalao aur `suf[idx]` ya -1 print karo. Python version tuples ki list sort karta hai, jo pehle capacity se sort hoti hai. C version `qsort` se structs ka array sort karta hai, aur JavaScript version 2 numbers ke arrays ko capacity par comparator se sort karta hai.

## Jaancho aur seekho

Code ko Sample 1 par chalate hain. Pehle hum dekhte hain ki `suf` sabse bade hall se sabse chhote tak peeche ki taraf kaise bharta hai, phir har parivaar ki search.

[[visual:cheapest-hall-dry-run]]

Peeche se `suf` 120000, 70000, 70000, 65000, 40000 banta hai. 250, 180, 600 aur 100 mehmaanon wale parivaar places 3, 2, koi nahi aur 1 se shuru hote hain, aur 70000, 65000, -1 aur 40000 paate hain.

**Time complexity:** sort ke liye O(n log n), suffix minimum ke liye O(n), aur har parivaar ke liye O(log n), to kul O((n + q) · log n). `n = q = 10^5` ke liye ye lagbhag `3.4 · 10^6` steps hain, brute force ke `10^10` tak ke saamne.

**Space complexity:** sorted halls aur `suf` ke liye O(n).

Dilchasp observations:

- **Condition ki key se sort karo, jawab ki key se nahi.** Condition capacity ke baare me hai, to hum capacity se sort karte hain. Jawab kiraye ke baare me hai, to hum suffixes par kiraya taiyaar karte hain.
- **"Key ≥ g wale saare items" sort ke baad ek suffix hai.** Us roop ka koi bhi sawaal "shuruaat dhoondho, phir suffix dekho" ban jaata hai.
- **Suffix minimum ulta padha gaya prefix minimum hai.** Wahi 1 line ka loop, doosre sire se bhara.
- **`g` badhne par jawab sirf badhta hai.** `suf` non-decreasing hai, jise tum apne output par sanity check ki tarah use kar sakte ho.
- **Sirf kuch halls hi kabhi jawab ban sakte hain.** Jo hall kisi doosre se chhota aur mehenga hai wo kabhi nahi jeetta. Agar tum unhe hatao, to baaki halls ke kiraye capacity ke saath badhte hain, aur tab pehla fit hone wala hall hi sabse sasta hai. Ye hal karne ka ek aur tareeka hai, aur `suf` bina hataye wahi idea hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Jahan bada matlab sasta hai wo halls "pehle fit hone wale hall ka kiraya lo" ko pakadte hain.
- Ek sasta hall jo theek `g` baithata hai, baaki sab mehenge, `>=` ki jagah `>` ko pakadta hai.
- Random input order wale halls sort se pehle chali search ko pakadte hain.
- Same capacity wale kai halls check karte hain ki first true unme se pehle par utarta hai.
- Har hall se bade parivaar -1 check karte hain; har hall se chhote parivaar place 1 check karte hain.
- 10^9 ke paas ki capacities aur kiraye range ke sire check karte hain.
- 5.5 · 10^4 halls aur 7.5 · 10^4 parivaar "har hall dekho" wale solution ko bahut slow kar dete hain.

Aam galtiyan:

- Fit hone wale sabse saste hall ki jagah pehle fit hone wale hall ka kiraya print karna.
- "Kam se kam `g` mehmaan" ke liye `>=` ki jagah `>` use karna.
- Input order ke halls par binary search chalana.
- Capacities aur kirayon ko 2 alag arrays ki tarah sort karna, jo pairs tod deta hai.
- `suf` aage se banana, jo **chhote** halls me sabse sasta deta hai.
- `idx = -1` ke saath `suf[idx]` padhna.

Is chapter ke related problems: `first-tall-enough-pole` (prefix maximum par first true, is suffix minimum ka aaina), `last-affordable-day` (sorted list par ek akeli boundary search) aur `admission-cutoff-ties` (ulti taraf sorted list par 2 boundary searches).

Interview follow-ups:

- **Agar parivaar ka budget bhi ho aur use usme sabse bada hall chahiye to?** Kiraye se sort karo, capacities ka prefix maximum banao, aur "kiraya `≤` budget" par last true karo.
- **Agar saare sawaal pehle se pata hon to?** Parivaaron ko `g` se bade se chhote sort karo, aur halls ko capacity ke order me bade se chhote jodo, ek running minimum rakhte hue. Har parivaar apni baari aane par running minimum padhta hai. Kul wahi O((n + q) log) hai, bina kisi binary search ke.
- **Agar season ke dauraan halls judte rahein to?** Fixed `suf` ab kaam nahi karta. Halls ko capacity se ordered aise structure me rakho jo "capacities `≥ g` me minimum kiraya" bata sake, jaise compressed capacities par segment tree.
- **Agar parivaar ko fit hone wale 3 sabse saste halls chahiye to?** Tab har suffix ko apne 3 sabse chhote kiraye chahiye. Har suffix ke liye 1 number ki jagah size 3 ki chhoti sorted list rakho.
- **Agar hall ki ek minimum mehmaan ginti bhi ho jo wo leta hai to?** Tab fit hone wale halls 1 suffix nahi rehte, kyunki ab har hall ki `g` ki ek range hai. Ye interval problem ban jaati hai: halls ko events maan kar `g` par sweep karo.

**Revision card:** capacity se sort karo; peeche se `suf[i] = min(rent[i], suf[i + 1])`; `idx` = `cap[i] >= g` ka first true (`mid` save karo, left jao; default -1); jawab `suf[idx]` ya -1; O((n + q) log n); kabhi pehle fit hone wale hall ka kiraya mat print karo, kabhi `>` mat use karo, kabhi sort se pehle search mat karo.

**Jab sawaal kahe "threshold ke aage ke saare items me best value", to threshold wali key se sort karo, har suffix ki best value taiyaar karo, aur binary search ko dhoondhne do ki suffix kahan shuru hota hai.**
