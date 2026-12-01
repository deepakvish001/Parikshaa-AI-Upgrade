## Samasya

**`n` dinon ka munafa ya nuksaan `a[1..n]` aur ek rakam `K` di hai. Lagaatar dinon ke us sabse chhote block ki lambai dhoondho jiska total kam se kam `K` ho. Din nuksaan (negative) bhi ho sakte hain. Agar koi block `K` tak nahi pahunchta, to `-1` print karo.**

```
Input:
6 5
2 -1 2 -3 4 1

Output:
2
```

Din 5 aur 6 dete hain `4 + 1 = 5`, jo 2 dinon me `K = 5` tak pahunch jaata hai. Koi akela din 5 ya usse zyada nahi, to 1 din kaafi nahi. Saare 6 din bhi total `2 - 1 + 2 - 3 + 4 + 1 = 5` dete hain, par wo block 6 din lamba hai, aur hume sabse chhota chahiye.

## Samasya samjho

Turant code par mat koodo. Ye problem bilkul us problem jaisi dikhti hai jo humne lesson me hal ki thi, "sum kam se kam K wala sabse chhota window". Lesson ne aakhir me ye bhi kaha tha ki ye trick tab toot jaati hai jab numbers negative ho sakte hain. Ye problem wahi chetavni sach me hai. To pehla kaam ye samajhna hai ki purani trick **kyun** toot-ti hai, aur uske baad hi nayi trick banana hai.

Chalo statement ko tukdon me todte hain.

- **Block lagaatar din hai.** Din 2, 3 aur 4 ek block banate hain. Din 3 ke bina din 2 aur 4 nahi banate.
- **Block me kam se kam 1 din hai.** Khaali block, total 0 ke saath, kabhi nahi ginta.
- **Total me nuksaan bhi shaamil hai.** `-3` wala baarish ka din har us block ka total ghata deta hai jisme wo hai.
- **"Kam se kam `K`" me barabari bhi shaamil hai.** Jis block ka total theek `K` hai wo pahunch gaya. Ye zaroori hai: Sample 1 me jawab wale block ka total theek 5 hai.
- **Hum lambai print karte hain, total nahi aur din bhi nahi.** Jawab dinon ki ginti hai, 1 aur `n` ke beech, ya `-1`.

> **Note:** Interview me jaldi poochho: "Kya values negative ho sakti hain?" Sum wale problems me iska jawab poora tareeka badal deta hai. Sirf non-negative values ke saath lesson ka 2-pointer window sahi hai aur O(n) hai. Negative values ke saath wo galat hai, aur tumhe prefix sums aur deque chahiye. Bahut log ye problem isliye haarte hain kyunki wo kabhi poochhte hi nahi.

Hal ka dhaancha, hal jaane se pehle:

```
read n, K and a[1..n] -> find the shortest block with total >= K -> print its length or -1
```

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.** To O(n^2) lagbhag 2 · 10^10 steps hai: bahut slow. Hume lagbhag O(n) ya O(n log n) chahiye.
- Ek din kitna bada? **-10^9 se 10^9 tak.** Ye 0 ho sakta hai, negative ho sakta hai, aur bada bhi ho sakta hai.
- `K` kitna bada? **1 se 10^15 tak.** `K` 32-bit `int` me nahi aata, isliye hum use `long long` (C++) ya `long` (Java) me padhte hain.
- Kya `K` kabhi 0 ya negative hai? **Nahi, `K ≥ 1`.** To total 0 wala block kabhi `K` tak nahi pahunchta, aur sirf nuksaan wala block bhi nahi.
- Kya har din nuksaan ho sakta hai? **Haan.** Tab koi block `K` tak nahi pahunchta aur jawab `-1` hai.

### Output ke sawaal

- Kya print hota hai? **1 integer: lambai.** 1 aur `n` ke beech, ya `-1`.
- Kya jawab `n` ho sakta hai? **Haan,** jab sirf poora array `K` tak pahunche. Jaise `2 2 2 2 2` ke saath `K = 10`.
- Block ka total kitna bada ho sakta hai? Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak. **Iske liye 64 bits chahiye.** `int` sirf `2,147,483,647` tak rakhta hai, lagbhag `2.1 · 10^9`, to `10^9` ke 3 din hi use overflow kar dete hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se hal karte hain. Har idea ko test karne ke liye baad me inki zaroorat padegi.

**Example 1:** Sample 1, `a = 2 -1 2 -3 4 1`, `K = 5` → `2`.

**Kyun ye example?** Isme beech me nuksaan hain, jawab wala block bilkul aakhir me hai, aur ek lamba block (poora array) bhi `K` tak pahunchta hai. Yahi example lesson ke seedhe window ko todta hai, jaisa hum abhi dekhenge.

**Example 2:** `a = 4 -2 5 2`, `K = 10` → `-1`.

**Kyun ye example?** Koi block `K` tak nahi pahunchta. Sabse accha total 9 hai, saare 4 dinon se. Ye check karta hai ki hum `-1` print karein, 0 ya `n` nahi.

**Example 3:** `a = -4 3 3 -1 4`, `K = 6` → `2`.

**Kyun ye example?** Bilkul pehla din nuksaan hai. Din 1 se shuru hone wala har block wo `-4` saath le jaata hai. Din 2 aur 3 dete hain `3 + 3 = 6`. Jo tareeka front ke nuksaan ko "phenk" nahi sakta wo yahan fail hota hai.

**Example 4:** `a = 3 -10 2 2`, `K = 4` → `2`.

**Kyun ye example?** Ek munafa, phir ek crash, phir recovery. Sabse accha block, din 3 aur 4, crash ke theek baad shuru hota hai. Crash se pehle ka har start `-10` saath le jaata hai. Yahi input back pops ke bina wale deque ko todta hai, jaisa hum dekhenge.

Chalo din 1 se shuru karte hain aur Example 1 haath se hal karte hain, slow aur imaandaar tareeke se: har pehle din ke liye din jodte jao jab tak total 5 tak na pahunche.

- Din 1 se shuru: `2`, `2 - 1 = 1`, `1 + 2 = 3`, `3 - 3 = 0`, `0 + 4 = 4`, `4 + 1 = 5`. Din 6 par 5 tak pahunchta hai: lambai 6.
- Din 2 se shuru: `-1`, `1`, `-2`, `2`, `3`. Kabhi 5 tak nahi.
- Din 3 se shuru: `2`, `-1`, `3`, `4`. Kabhi nahi.
- Din 4 se shuru: `-3`, `1`, `2`. Kabhi nahi.
- Din 5 se shuru: `4`, `5`. Din 6 par 5 tak pahunchta hai: lambai 2.
- Din 6 se shuru: `1`. Kabhi nahi.

Sabse chhota 2 hai. Dhyaan do ki ek start se hum us pehle din par ruk sakte hain jahan total `K` tak pahunche: usi start se koi baad ka end lamba block deta hai, to wo kabhi chhota nahi ho sakta.

Observations:

- **Fixed start ke liye, `K` tak pahunchne wala pehla end hi sabse accha end hai.** Baad wale ends block ko sirf lamba karte hain.
- **Totals seedhe nahi badhte.** Din 1 se total `2, 1, 3, 0, 4, 5` jaata hai: upar, neeche, upar, neeche. Ek din jodne se total ghat sakta hai.
- **Block ke shuru me nuksaan sirf nuksaan karta hai.** Example 3 me `-4` se shuru hone wala har block usi block se bura hai jisme wo na ho.

### Ek galat mod: seedha window

Lesson ne "sum kam se kam K wala sabse chhota window" ke liye ek template sikhaya tha:

```
l = 0, sum = 0
for r = 0 .. n - 1:
    sum += a[r]
    while sum >= K:
        best = min(best, r - l + 1)
        sum -= a[l]; l++
```

Chalo ise Example 1 par chalate hain. `sum` jaata hai `2, 1, 3, 0, 4`, kabhi 5 tak nahi. `r = 5` (din 6) par `sum = 5`: lambai 6 note karo, phir `a[0] = 2` hatao, aur `sum = 3`, jo 5 se kam hai, to window shrink hona band kar deta hai. Loop khatam hota hai aur **6 print karta hai. Par ye galat jawab deta hai!** Jawab 2 hai.

Kya galat hua? Window `[day 2 .. day 6]` ka total 3 hai. Template sochta hai "sum `K` se kam hai, to front se aur din hatane par wo sirf aur chhota hoga". Ye tab sach hai jab har din 0 ya usse zyada ho. Yahan din 2 `-1` hai aur din 4 `-3` hai. Unhe hatane se total **badhta** hai: akele din 5 aur 6 5 dete hain. Template unhe kabhi dekhta hi nahi.

Example 3 aur bhi bura hai. `sum` jaata hai `-4, -1, 2, 1, 5`, kabhi 6 tak nahi, to template `-1` print karta hai, jabki din 2 aur 3 6 dete hain. Front ka `-4` kabhi hatta hi nahi, kyunki template din tabhi hatata hai jab sum pehle se kaafi bada ho.

**Seekh: shrink hone wala window isliye kaam karta hai kyunki non-negative values ke saath lambe window ka sum kabhi chhota nahi hota.** Yahi ek baat use kehne deti hai "agar ye window chhota pad gaya, to iske andar ka har window bhi chhota padega". Andar ek negative value ho to andar wale window ka sum bahar wale window se **bada** ho sakta hai. Wo baat chali gayi, aur uske saath template bhi.

### Doosra galat mod: sum 0 se neeche jaaye to dobara shuru karo

Ek natural marammat: "front par negative running sum sirf nuksaan karta hai, to jab sum 0 ya usse neeche jaaye, poora window phenk do aur agle din se naya shuru karo." Ye best sum ke liye Kadane's algorithm ka idea hai, isliye sahi lagta hai.

Ye Example 3 theek kar deta hai: `-4` se `sum = -4 ≤ 0` hota hai, to window din 2 se dobara shuru hota hai, phir `3`, `6`, aur 6 `K` tak pahunchta hai: lambai 2. Ye Example 4 bhi theek karta hai. Par `a = 2 -1 4`, `K = 4` try karo. `sum` jaata hai `2`, `1`, `5`. Din 3 par `5 ≥ 4`: lambai 3 note karo. Din 1 hatao: `sum = 3`, 4 se kam, to window ruk jaata hai. Ye **3 print karta hai. Par ye galat jawab deta hai!** Akela din 3 `4` hai, lambai 1.

Window `[day 2, day 3]` ka total 3 hai, `K` se kam. Din 2, ek nuksaan, hatane se ye 4 ho jaata hai. Restart ka rule sirf wo front phenkta hai jo **poora milakar** negative ho, to wo nahi dekh sakta ki window ke andar ka ek chhota tukda behtar hai. Template ko rule pe rule patch karna kabhi khatam nahi hota: har rule ke liye ek input hai jisme nuksaan thodi alag jagah par hai.

**Seekh: jab window ka sum monotone nahi, to "shrink karein ya nahi" ka faisla sirf window ke sum se nahi ho sakta. Hume ek end ke liye saare possible starts ko jaldi compare karne ka tareeka chahiye.**

### Prefix sums blocks ko pairs me badalte hain

Ye raha nazariye ka badlaav. `p[j]` ko pehle `j` dinon ka total maano:

```
p[0] = 0
p[j] = a[1] + a[2] + ... + a[j]
```

Tab din `i + 1` se `j` tak ke block ka total `p[j] - p[i]` hai. Har block prefix positions ka ek pair `i < j` hai, aur uski lambai `j - i` hai. Example 1 ke liye:

| j | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[j] | - | 2 | -1 | 2 | -3 | 4 | 1 |
| p[j] | 0 | 2 | 1 | 3 | 0 | 4 | 5 |

Jawab wala block, din 5 se 6, pair `i = 4`, `j = 6` hai: `p[6] - p[4] = 5 - 0 = 5`, lambai `6 - 4 = 2`.

Ab sawaal ye ban jaata hai: **ek pair `i < j` dhoondho jisme `p[j] - p[i] ≥ K` ho aur `j - i` jitna ho sake chhota ho.** Shart ko dobara likho: `p[i] ≤ p[j] - K`. To:

**Har end `j` ke liye hume sabse late start `i < j` chahiye jiska `p[i]` zyada se zyada `p[j] - K` ho.** Late start matlab chhota block. Neecha `p[i]` matlab bada total.

Dhyaan do ki `p` array galat modon ko bhi samjhata hai. `p` jaata hai `0, 2, 1, 3, 0, 4, 5`. Ye har nuksaan par neeche jaata hai. Seedhe window ne maana ki `p` sirf upar jaata hai, taaki "total ke liye pehle wala start hamesha baad wale jitna hi accha ho". Din 4 par `p` neeche jaane se baad wale start `i = 4` ka `p` pehle ke starts `i = 1, 2, 3` se **neecha** hai, to wo ek saath bada total aur chhota block deta hai. Seedha window use kabhi consider hi nahi karta.

**Ek tasveer jo madad karti hai.** `p` ko line chart ki tarah banao: x-axis par din `j`, y-axis par `p[j]`. Munafe ka din line ko upar le jaata hai, nuksaan neeche. Start `i` se end `j` tak ka block theek tab `K` tak pahunchta hai jab `j` wala point `i` wale point se kam se kam `K` upar ho. To sawaal ye hai: **chart ke kaun se 2 points, jisme left wala right wale se kam se kam `K` neeche ho, x me sabse paas hain?** Example 1 ke liye line `0, 2, 1, 3, 0, 4, 5` jaati hai. `x = 4` par gehri ghaati (height 0) aur `x = 6` par end (height 5) height me 5 door hain aur x me sirf 2. Seedha window apna left pointer bilkul left se, oonchi zameen par chalata hai, aur us ghaati tak kabhi nahi pahunchta.

### Brute force

Sabse seedha sahi idea haath wale run ko follow karta hai: har pehle din ke liye din jodte jao jab tak total `K` tak na pahunche, aur wahin ruk jao.

```
best = -1
for l = 1 .. n:
    total = 0
    for r = l .. n:
        total += a[r]
        if total >= K:
            best = (best == -1) ? r - l + 1 : min(best, r - l + 1)
            break
print best
```

Ye saaf taur par sahi hai: har block ek pair `(l, r)` hai, aur har `l` ke liye ye `K` tak pahunchne wala pehla `r` dhoondhta hai, jo `l` se shuru hone wala sabse chhota block hai. `total` 64-bit hona chahiye.

Ye kitna slow hai? Jab har start se koi block jaldi `K` tak pahunch jaata hai, to andar ka loop jaldi ruk jaata hai. Par jab kam blocks `K` tak pahunchte hain, ya koi nahi, to andar ka loop har start se aakhir tak chalta hai. Wo `n + (n - 1) + ... + 1 = n(n + 1) / 2` steps hain, `n = 2 · 10^5` ke liye lagbhag `2 · 10^10`. C++ me ye 1 second se kahin zyada hai. Hamare hidden tests me poore saal ke nuksaan hain (koi block `K` tak nahi pahunchta) aur `+1` dinon ki ek run hai `K = n` ke saath (sirf poora array `K` tak pahunchta hai), aur C++ brute force ko un par kai seconds lagte hain.

Barbaadi kahan hai? Ek fixed end `j` ke liye brute force har start try karta hai. Par zyadatar starts bekaar hain: jo start kisi doosre start se pehle bhi hai aur ooncha bhi, wo kabhi jawab nahi ho sakta. Chalo ise saaf karte hain.

### Better

Ek end `j` fix karo. 2 starts `i1 < i2` compare karo jinme `p[i1] ≥ p[i2]`. Start `i2` baad wala hai (chhota block) **aur** ooncha nahi (total kam se kam utna hi bada). To `j > i2` wale **har** end ke liye pair `(i2, j)` kam se kam `(i1, j)` jitna accha hai: agar `(i1, j)` `K` tak pahunchta hai, to `(i2, j)` bhi, aur wo chhota hai. **Start `i1` hamesha ke liye dominate ho gaya.** Hum use delete kar sakte hain.

Saare dominated starts delete karne ke baad kya bachta hai? Starts ki ek list jisme baad wale starts ka `p` strictly bada hai. List index aur `p` dono me badhti hai. Example 1 ke liye, `j = 0 .. 5` padhne ke baad bache starts `4, 5` hain, `p = 0, 4` ke saath. Starts `0, 1, 2, 3` sab start 4 se dominate ho gaye, jiska `p` 0 hai.

Is list ko hum stack ki tarah rakh sakte hain jab `j` ko 0 se `n` tak chalate hain: `j` jodne se pehle, top ke har us start ko pop karo jiska `p` kam se kam `p[j]` hai (unme se har ek `j` se dominate hai), phir `j` push karo. Aur har end `j` ke liye, kyunki list me `p` badhta hai, `p[i] ≤ p[j] - K` wale starts list ka ek prefix banate hain. Sabse accha us prefix ka aakhri start hai, jise binary search O(log n) me dhoondh leta hai.

Ye O(n log n) deta hai, 2 · 10^5 dinon ke liye kaafi tez. Par ek observation aur hai, aur wo `log` hata deta hai.

### Optimal

Ye raha doosra observation. Maano start `i` list ka front hai (sabse purana start jo abhi bhi hai), aur current end `j` ke liye `p[j] - p[i] ≥ K` hai. Hum lambai `j - i` note karte hain. Kya start `i` kabhi kisi baad ke end `j' > j` ke saath **chhota** block de sakta hai? Nahi: `j' - i > j - i`. **To start `i` ek baar use hone ke baad khatam ho jaata hai, aur hum use front se delete kar sakte hain.**

Ab dono deletions ko saath rakho. List ke 2 khule sire chahiye: dominated starts back se delete hote hain, aur khatam ho chuke starts front se. Jis structure me dono siron par tez insert aur delete ho wo **deque** (double-ended queue) hai. Har end `j` ke liye, order me `j = 0, 1, ..., n`:

1. **Front pops:** jab tak deque khaali nahi aur `p[j] - p[front] ≥ K`, `j - front` ko candidate jawab ki tarah note karo aur front pop karo.
2. **Back pops:** jab tak deque khaali nahi aur `p[back] ≥ p[j]`, back pop karo. Wo starts `j` se dominate hain.
3. **Push:** `j` ko back par push karo. Ye aage ke ends ke liye ek start hai.

Aakhir me sabse chhoti noted lambai jawab hai, ya `-1` agar kuch note nahi hua.

Front pops `j` ke liye sabse accha start kyun dhoondhte hain? Kyunki deque me `p` badhta hai, to end `j` ke saath `K` tak pahunchne wale starts (jinka `p[i] ≤ p[j] - K`) deque ka ek front hissa banate hain. Hum unhe ek ek karke pop karte hain, aur aakhri pop hone wala unme sabse late hai, is `j` ka sabse accha start. Hum unme se har ek note karte hain, aur minimum baaki sambhaal leta hai. Us front hisse ke pehle wale waise bhi khatam ho chuke hain.

Par ruko: kya end `j` par pop hua start kisi baad ke end ka sabse accha start ho sakta tha? Us end ke saath wo lamba block deta, aur chhota wala hum pehle hi note kar chuke. To kuch nahi khota.

Aur kya back se pop hua start zaroori ho sakta tha? Wo `j` se dominate hai, jo deque me tab tak rehta hai jab tak ya to use nahi hota (uska block note ho jaata hai) ya khud kisi aur baad wale aur neeche start se dominate nahi hota. Dono tarah, pop hua start jo kar sakta tha, deque me bacha koi start kam se kam utna hi accha karta hai.

Chalo Example 1 chalate hain, `K = 5`. Yaad rakho `p = 0, 2, 1, 3, 0, 4, 5`.

| j | p[j] | front pops | back pops | push ke baad deque | best |
|---|---|---|---|---|---|
| 0 | 0 | - | - | 0 | none |
| 1 | 2 | `2 - 0 = 2 < 5` | `0 < 2`, none | 0, 1 | none |
| 2 | 1 | `1 - 0 < 5` | `p[1] = 2 ≥ 1`: pop 1 | 0, 2 | none |
| 3 | 3 | `3 - 0 < 5` | none | 0, 2, 3 | none |
| 4 | 0 | `0 - 0 < 5` | pop 3, pop 2, pop 0 | 4 | none |
| 5 | 4 | `4 - 0 < 5` | none | 4, 5 | none |
| 6 | 5 | `5 - 0 = 5 ≥ 5`: 2 note, pop 4; `5 - 4 < 5` | none | 5, 6 | 2 |

Jawab 2 hai, haath wale run se match. `j = 4` dekho: `p[4] = 0` utna hi neecha hai jitna `p[0]`, to start 0 bhi nikal jaata hai. Barabari par naya start jeet-ta hai, kyunki wo usi total ke saath chhota block deta hai. Isiliye back pop `≥` use karta hai, `>` nahi.

Chalo Example 4 bhi chalate hain, `a = 3 -10 2 2`, `K = 4`. `p = 0, 3, -7, -5, -3`.

- `j = 0`: 0 push. Deque: 0.
- `j = 1`, `p = 3`: `3 - 0 < 4`. Koi back pop nahi (`0 < 3`). Deque: 0, 1.
- `j = 2`, `p = -7`: `-7 - 0 < 4`. Back pops: `p[1] = 3 ≥ -7`, pop; `p[0] = 0 ≥ -7`, pop. Deque: 2.
- `j = 3`, `p = -5`: `-5 - (-7) = 2 < 4`. Koi back pop nahi. Deque: 2, 3.
- `j = 4`, `p = -3`: `-3 - (-7) = 4 ≥ 4`: `4 - 2 = 2` note, 2 pop. `-3 - (-5) = 2 < 4`. Deque: 3, 4.

Jawab 2 hai: din 3 aur 4. Din 2 ke crash ne start 2 ko sabse neecha point bana diya, aur back pops ne purane, oonche starts 0 aur 1 ko uske raaste se hata diya.

Ek run aur, Example 3, `a = -4 3 3 -1 4`, `K = 6`, kyunki iska nuksaan din 1 par hai. `p = 0, -4, -1, 2, 1, 5`.

- `j = 0`: 0 push. Deque: 0.
- `j = 1`, `p = -4`: `-4 - 0 < 6`. Back pop: `p[0] = 0 ≥ -4`, to start 0 nikal jaata hai. Deque: 1.
- `j = 2`, `p = -1`: `-1 - (-4) = 3 < 6`. Deque: 1, 2.
- `j = 3`, `p = 2`: `2 - (-4) = 6 ≥ 6`: `3 - 1 = 2` note, 1 pop. `2 - (-1) = 3 < 6`. Deque: 2, 3.
- `j = 4`, `p = 1`: `1 - (-1) = 2 < 6`. Back pop: `p[3] = 2 ≥ 1`, 3 pop. Deque: 2, 4.
- `j = 5`, `p = 5`: `5 - (-1) = 6 ≥ 6`: `5 - 2 = 3` note; best 2 hi rehta hai. 2 pop. `5 - 1 = 4 < 6`. Deque: 4, 5.

Jawab 2 hai, din 2 aur 3. Dekho `j = 1` par kya hua: din 1 ke nuksaan ne start 1 ko start 0 se neecha bana diya, to start 0, "wo block jisme `-4` hai", turant nikal gaya. Yahi theek "front ka nuksaan phenk do" wala kadam hai jo seedha window nahi kar paaya. Aur `j = 5` par `K` tak pahunchne wala ek doosra block mila, din 3 se 5 `3 - 1 + 4 = 6` ke saath, par wo 3 din lamba hai, to minimum 2 rakhta hai.

**Aur back pops ke bina?** Deque starts 0, 1, 2, 3 ko order me rakhta. `j = 4` par front start 0 hota, `p[4] - p[0] = -3 < 4` ke saath, to front loop turant ruk jaata, aur uske peeche ka start 2 kabhi dekha hi nahi jaata. Program `-1` print karta. Back pops optimisation nahi hain; wahi deque me `p` ko badhte order me rakhte hain, aur front loop jaldi rukne ke liye isi order par tika hai. Sample 1 par yahi galti 6 print karti hai.

> **Note:** Deque, aur "monotonic deque" ka idea, S5 me apne chapter ke saath poora sikhaya jaata hai: sliding-window maximum, deque ko sorted kaise rakhein, aur har index zyada se zyada ek baar push aur pop kyun hota hai. Yahan tumhe sirf upar ke 3 kadam chahiye. C++ me ye `std::deque<int>` hai, Java me `ArrayDeque<Integer>`, aur C ya JavaScript me 2 indexes, `head` aur `tail`, wala ek saada array bhi utna hi accha kaam karta hai.

**Ye O(n) kyun hai?** Har index `0..n` theek ek baar push hota hai. Har pop, front se ho ya back se, ek push hua index hatata hai, to poore run me kul milakar zyada se zyada `n + 1` pops hain. `while` loops `j` ki 1 value ke liye kai baar chal sakte hain, jaise Example 1 me `j = 4` par, par un pops ki keemat pehle ke pushes de chuke hain. Kul kaam O(n) hai. Ye lesson ke window wala hi amortised argument hai: har element ek baar aata hai aur ek baar jaata hai.

**C++.**

```cpp
vector<long long> p(n + 1, 0);
for (int i = 0; i < n; i++) p[i + 1] = p[i] + a[i];
int best = n + 1;
deque<int> dq;
for (int j = 0; j <= n; j++) {
    while (!dq.empty() && p[j] - p[dq.front()] >= k) {
        best = min(best, j - dq.front());
        dq.pop_front();
    }
    while (!dq.empty() && p[dq.back()] >= p[j]) dq.pop_back();
    dq.push_back(j);
}
// print best <= n ? best : -1
```

`best = n + 1` matlab "abhi tak kuch nahi mila". Ye aisi lambai hai jo kisi block ki nahi ho sakti, to aakhir me `best <= n` batata hai ki block mila. `front()` ya `back()` se pehle hamesha `!dq.empty()` check karo: khaali `std::deque` par wo undefined behaviour hain, jo crash kar sakte hain ya chupchaap kachra padh sakte hain.

**Java.**

```java
long[] p = new long[n + 1];
for (int i = 0; i < n; i++) p[i + 1] = p[i] + a[i];
int best = n + 1;
ArrayDeque<Integer> dq = new ArrayDeque<>();
for (int j = 0; j <= n; j++) {
    while (!dq.isEmpty() && p[j] - p[dq.peekFirst()] >= k) {
        best = Math.min(best, j - dq.pollFirst());
    }
    while (!dq.isEmpty() && p[dq.peekLast()] >= p[j]) dq.pollLast();
    dq.addLast(j);
}
// print best <= n ? best : -1
```

`peekFirst()` aur `peekLast()` khaali deque par `null` dete hain, aur `null` ko unbox karna `NullPointerException` throw karta hai, isliye yahan bhi `isEmpty()` checks zaroori hain. `k` ek `long` hai, aur `p` `long[]` hai, to `p[j] - p[...]` 64 bits me compute hota hai.

**Ye sahi kyun hai, 1 paragraph me?** Asli jawab lo, pair `(i*, j*)` jisme `p[j*] - p[i*] ≥ K` aur `j* - i*` sabse chhota. Jab `j = j*`, kya `i*` ya usse kam se kam utna accha kuch deque me hai? Agar `i*` back se pop hua, to wo ek baad wale, oonche nahi start `i'` se dominate hua jisme `i' < j*`, jo usi end ke saath chhota block aur kam se kam utna bada total deta hai, jo is baat se takraata hai ki `(i*, j*)` sabse chhota hai. Agar `i*` kisi pehle ke end `j < j*` par front se pop hua, to `(i*, j)` note hua, aur wo `(i*, j*)` se chhota hai, phir se takraav. To `j = j*` par `i*` abhi bhi deque me hai. Uske aage ke har start ka `p` chhota hai, to wo bhi `j*` ke saath `K` tak pahunchta hai aur pop aur note hota hai, aur phir `i*` khud front par aata hai aur lambai `j* - i*` ke saath note hota hai. Minimum mil jaata hai.

**Complexity ke dabbe.** Brute force O(n^2) hai. Prefix totals ko sort karne se dinon ka order kho jaata hai, jo lambaiyon ke liye chahiye. Binary search wala stack O(n log n) hai. Deque O(n) hai, aur hum isse behtar nahi kar sakte, kyunki saare `n` numbers padhne hi padenge.

## Code likho

Agar 3 kadam aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `p` ka size `n + 1` hai, `p[0] = 0` ke saath, taaki din 1 se shuru hone wale blocks pair `(0, j)` hon?
- Kya index 0 deque me push hota hai, `j = 0` par, kisi end ke check hone se pehle?
- Kya `p`, `K` aur har difference `p[j] - p[i]` 64-bit hai?
- Kya front loop `p[j] - p[front] >= K` compare karta hai, `>=` ke saath, taaki theek `K` wala total gine?
- Kya back loop `p[back] >= p[j]` par pop karta hai, `>=` ke saath, taaki barabari par naya start rahe?
- Kya dono loops "deque khaali nahi" se guarded hain?
- Kya order sahi hai: front pops, phir back pops, phir push?
- Kya "kuch nahi mila" `-1` ki tarah print hota hai?

**3 kadamon ka ye order kyun?** End `j` ke front pops `j` ke push hone se pehle hone chahiye, kyunki block me kam se kam 1 din chahiye: `j` apne hi end ka start nahi ho sakta, aur pair `(j, j)` khaali block hota. Back pops front pops ke baad aate hain taaki jo start end `j` ke saath `K` tak pahunchta hai wo kuch aur use hataye usse pehle hamesha note ho jaaye. Agar hum unhe badal dein, kya back loop aisa start pehle hata sakta hai? Sirf tab jab `p[j] - p[i] ≥ K` aur `p[i] ≥ p[j]` ek saath sach hon, jiska matlab `K ≤ p[j] - p[i] ≤ 0`. Hamara `K ≥ 1` ise rok deta hai, to yahan badalna nuksaan nahi karta. Phir bhi order "front, back, push" rakho: ye natural order hai, aur agar koi follow-up `K ≤ 0` allow kare to bhi sahi rehta hai.

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 din hain, lagbhag 600 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`). Output 1 number hai, to yahan output ki speed maayne nahi rakhti.

**Har language me `K` ke baare me.** `K` `10^15` ho sakta hai. C++ me use `long long` me padho; Java me `Long.parseLong` ke saath `long` me; C me `%lld` ke saath. Python me har integer exact hai. JavaScript me `Number` `2^53 ≈ 9 · 10^15` tak har poora number exact rakhta hai, aur hamare prefix totals size me `2 · 10^14` se neeche rehte hain, to `Number` safe hai; `p` ke liye `Float64Array` ise tez rakhta hai.

**Ise brute force ke against test karo.** Ek chhota stress loop, 10 tak lambai ke random arrays jinki values -9 se 9 hon aur `K` 1 se 20 tak, brute force se compare karke, seedhe window ka bug turant aur missing back pops kuch hi koshishon me pakad leta hai. Ye `int` overflow nahi pakdega, kyunki chhoti values chhote totals deti hain; uske liye jaan-boojh kar `10^9` ke paas ki values wala test chahiye. Hamare hidden tests me `10^9` har ek ke 65,000 din hain.

[[code-tabs]]

C++ aur Java code 3 kadamon ko line by line follow karte hain. C aur JavaScript versions 2 indexes ke saath ek saada array `dq` use karte hain: deque `dq[head .. tail - 1]` hai, front pop `head++` hai, back pop `tail--` hai, aur push `dq[tail++] = j` hai. Kyunki har index ek baar push hota hai, size `n + 1` ka array hamesha kaafi hai, aur `head` kabhi `tail` se aage nahi jaata. Python version `collections.deque` use karta hai, jiska `popleft()` O(1) hai; saadi Python `list` ka index 0 pop karna har baar O(n) hota aur poori cheez ko O(n^2) bana deta.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain har start deque me judta hai, back pops un starts ko saaf karte hain jo kabhi jeet nahi sakte, aur aakhri din front pop jawab note karta hai.

[[visual:repair-money-dry-run]]

Deque `0, 2, 3` tak badhta hai, phir neecha point `p[4] = 0` use saaf karke sirf `4` chhodta hai. Aakhir me `j = 6` par start 4 `5 - 0 = 5` deta hai aur jawab 2 print hota hai.

**Time complexity:** `p` banane me O(n), aur deque walk me O(n), kyunki `n + 1` indexes me se har ek ek baar push aur zyada se zyada ek baar pop hota hai. To kul O(n), `n = 2 · 10^5` ke liye lagbhag `10^6` saade steps, brute force ke lagbhag `2 · 10^10` ke muqable.

**Space complexity:** `p` aur deque ke liye O(n).

Dilchasp observations:

- **Seedhe window ko monotone prefix sums chahiye.** Non-negative values ke saath `p` kabhi neeche nahi jaata, `K` tak pahunchne wala sabse late start sirf right jaata hai, aur 1 pointer `l` kaafi hai. Nuksaan ke saath `p` upar neeche jaata hai, aur acche starts ka set ab ek seedhi range nahi.
- **Domination key idea hai.** Jo pehle wala start kisi baad wale start se neecha nahi, wo hamesha ke liye bekaar hai. Bekaar candidates phenkna hi saare starts ki list ko ek chhote, sorted deque me badalta hai.
- **"Khatam ho chuka" doosra key idea hai.** Jab ek start `K` tak pahunch gaya, baad ke ends uska block sirf lamba kar sakte hain. To wo front se ja sakta hai.
- **Deque prefix totals ki neeche-left wali seedhi rakhta hai.** Isme index upar jaate hain aur `p` bhi upar jaata hai. Har naya neecha point apne upar ka sab saaf kar deta hai.
- **Jawab poora array ho sakta hai, ya 1 din.** Dono test hue hain: har din `+1` `K = n` ke saath, aur kam se kam `K` ka koi akela din.
- **Yahan 0-total wala block kabhi `K` tak nahi pahunchta,** kyunki `K ≥ 1`. Agar koi follow-up `K ≤ 0` allow kare, to khaali block aur kadamon ke order ko dhyaan chahiye.

Humne ise kaise test kiya:

- Brute force ne, har pehla din try karke, har chhota test check kiya.
- Samples 1 aur 3 aur front par nuksaan wala ek hidden test seedhe window ko pakadte hain.
- Ek munafa, ek crash aur ek recovery, kai baar dohraaye hue, back pops ke bina wale deque ko pakadte hain.
- Theek `K` ke barabar totals, aur barabar prefix totals, dono loops me `>=` check karte hain.
- `10^9` ke 65,000 din `K = 6.5 · 10^13` ke saath, aur `10^9` ke 3 din `K = 3 · 10^9` ke saath, `int` prefix ko pakadte hain.
- Nuksaan ke 2 · 10^5 din, aur `+1` ke 2 · 10^5 din `K = n` ke saath, O(n^2) brute force ko pakadte hain.
- `K = 10^15`, har possible total se upar, sabse bade `K` par `-1` wala case check karta hai.

Aam galtiyan:

- Lesson ka seedha shrink hone wala window use karna; wo sirf negative values ke bina sahi hai.
- Back pops bhool jaana, to deque sorted nahi rehta aur front loop bahut jaldi ruk jaata hai.
- Back ko `>=` ki jagah `>` se pop karna; ye phir bhi sahi hai par bekaar starts rakhta hai. Front ko `>=` ki jagah `>` se pop karna galat hai: theek `K` wala total ginna chahiye.
- `p` ya `K` ko 32-bit `int` me rakhna.
- `p[0] = 0` bhool jaana ya index 0 push na karna, to din 1 se shuru hone wale blocks kabhi nahi milte.
- Khaali `std::deque` par `front()` bulana, ya loop me Python list ka index 0 pop karna.

Is chapter ke related problems: `shortest-stretch-reach-target` (sirf non-negative values ke saath yahi sawaal, jahan seedha window sahi hai), `budget-longest-stretch` (sum limit wala sabse lamba window) aur `min-window-all-letters` (ek sabse chhota window jahan shart counts ke baare me hai, sums nahi).

Interview follow-ups:

- **Agar pata ho ki saari values non-negative hain?** Tab `p` kabhi nahi ghat-ta aur seedha 2-pointer window kaafi hai, O(1) extra space ke saath. Ye pehle kaho: isse dikhta hai ki tum jaante ho deque kyun chahiye.
- **Agar hume kam se kam `K` total wala sabse lamba block chahiye?** Har end `j` ke liye ab hume `p[i] ≤ p[j] - K` wala sabse pehla start chahiye. Prefix minimum rakho: chhote `p` wale sabse pehle starts left se ek ghat-ti seedhi banate hain, aur binary search ya right se 2-pointer walk jawab O(n log n) ya O(n) me deta hai.
- **Agar hume kam se kam `K` total wale blocks ki ginti chahiye?** Har `j` ke liye `p[i] ≤ p[j] - K` wale starts gino. Iske liye order-statistics structure chahiye, sorted prefix totals par Fenwick tree ya merge sort count, O(n log n) me.
- **Agar shart "kam se kam" ki jagah "zyada se zyada `K`" ho?** Signs palto: zyada se zyada `K` total wala block `-a` ka kam se kam `-K` total wala block hai, to wahi deque negate kiye array par kaam karta hai.
- **Agar din stream ki tarah ek ek karke aayein?** Deque wala tareeka pehle hi har din ek baar padhta hai aur sirf deque rakhta hai, to ye stream par kaam karta hai; sirf deque ke indexes ka `p[j]` store karna padta hai.

**Revision card:** prefix totals `p[0..n]`, 64-bit; starts ka deque jisme `p` strictly badhta hai; har end `j` ke liye: front pop karo jab tak `p[j] - p[front] >= K` (`j - front` note karo), back pop karo jab tak `p[back] >= p[j]`, `j` push karo; jawab minimum ya `-1`; O(n).

**Jab window ka sum window ke badhne par ghat sakta hai, to 2 pointers chalana band karo aur prefix totals compare karna shuru karo: sirf wahi starts rakho jo abhi bhi jeet sakte hain.**
