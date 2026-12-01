## Samasya

**Tara `m` rupaye se shuru karti hai aur `n` stalls se ek tay kram me milti hai. Stall `i` par rukne se uske paise `a[i]` badalte hain, jo negative (khareedari), positive (inaam) ya 0 ho sakta hai. Har stop ke baad uske paise kam se kam 0 hone chahiye. Wo zyada se zyada kitne stalls par ruk sakti hai, print karo.**

```text
Input      Output
1          6
7 3
-2 4 -5 -1 -3 2 -2
```

Wo `-5` wale stall ko chhod kar har jagah ruk sakti hai. Uske paise `3 → 1 → 5 → 4 → 1 → 3 → 1` chalte hain, kabhi 0 se neeche nahi, aur ye 6 stops hain. Saare 7 par rukna namumkin hai: kul `3 - 2 + 4 - 5 - 1 - 3 + 2 - 2 = -4` 0 se neeche hai.

## Samasya samjho

Seedhe code par mat koodo. Jin problems me "chalta jod kam se kam 0 rahe", wahan "afford kar sako to ruko" jaisa jaldi ka niyam mann me aata hai, aur wo niyam aise galat hai jo chhote examples par aasani se chhoot jaata hai. Agar pehle ek system se problem samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me poochho: "kya cheezon ka kram badal sakta hai?" Yahan nahi badal sakta: Tara line me ek baar chalti hai aur kabhi wapas nahi aati. Yahi ek jawab har us idea ko khatam karta hai jo stalls ko sort karta hai.

Statement ko uske **key parts** me todte hain:

- Stalls ek **tay kram** me aate hain. Wo kisi bhi stall ko **chhod** sakti hai, par kabhi wapas nahi ja sakti.
- Stall `i` par rukna uske paison me **`a[i]`** jodta hai. Ye **negative, positive ya 0** ho sakta hai.
- **Har** stop ke baad uske paise **kam se kam 0** hone chahiye. Theek 0 theek hai.
- Wo **`m ≥ 0`** rupaye se shuru karti hai.
- Hum **stops** ginte hain, paise nahi. Har stop 1 ginta hai, bada inaam ho ya chhoti khareedari.
- `t` fetes, har ek alag.

Kisi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```python
def most_stops(money, gains):
    # money:    the rupees Tara has at the start
    # gains[i]: the change in her money if she stops at stall i (stalls in walking order)
    # return:   the largest number of stops with the money never below 0
    ...
```

Body abhi nahi pata. Par itna pata hai ki ise ek fete milta hai aur ye ek number lautata hai.

### Input ke baare me sawaal

- Kitne stalls? **1 se `10^5`**, aur poori file me `10^5`.
- Kya kram tay hai? **Haan.** Hum stalls ko sort nahi kar sakte.
- Kya `a[i]` 0 ho sakta hai? **Haan.** Positive? **Haan.** Negative? **Haan.**
- Numbers kitne bade? `|a[i]|` **`10^9`** tak, aur `m` **`10^9`** tak.
- Kya `m` 0 ho sakta hai? **Haan.** Tab pehla stop inaam ya free stall hona chahiye.

### Plan ke baare me sawaal

- Kya inaam ya free stall par rukna kabhi bura hai? **Nahi.** `a[i] ≥ 0` wala stall kisi sahi plan me jodne se har baad wali rakam same ya zyada rehti hai, aur 1 stop judta hai.
- To asli chunaav kya hai? **Kaunsi khareedariyan karni hain.**
- Kya aakhir me paise maayne rakhte hain? **Nahi**, sirf ginti. Par **beech ke** paise maayne rakhte hain, kyunki wahi tay karte hain ki baad ki kaunsi khareedariyan fit hongi.

### Output ke baare me sawaal

- Kam se kam 0 (wo kahin na ruke), zyada se zyada `n`.
- Uske paise `10^9 + 10^5 · 10^9` tak, lagbhag `10^14` tak ja sakte hain. Paison ke liye **64 bits lo**, chahe jawab khud chhota ho.
- Kya jawab hamesha hai? **Haan**, 0 stops hamesha allowed hai.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar wo stalls kisi bhi kram me ja sakti, to problem aasan ho jaati: saare inaam lo, phir sabse sasti khareedariyan. Tay kram hi ise dilchasp banata hai.

Ab hum input aur output samajh gaye. Chalo hal ki taraf badhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
m = 5:  -6 -7          ->  0
```

**Kyun ye example?** Bina jawab wala case. Dono khareedariyan uske paas jitna hai usse mehngi hain, to wo kahin nahi rukti. Hamara code 0 print kare aur khaali plan par crash na ho.

```text
m = 0:  -1 5           ->  1
```

**Kyun ye example?** Kram maayne rakhta hai. Inaam khareedari ke baad aata hai, aur 0 rupaye se wo pehle khareedari nahi chuka sakti. To sabse achha 1 stop hai, inaam par. Jo program stalls sort karta hai wo khushi se 2 kahega.

```text
m = 0:  5 -5 -1 -1 -1 -1 -1   ->  6
```

**Kyun ye example?** Ye niyam "afford kar sako to ruko" todta hai. Wo niyam `5` aur `-5` par rukta hai (paise 0), phir koi `-1` afford nahi kar sakta: 2 stops. `-5` chhodne se paanch `-1` stalls ke liye 5 rupaye bachte hain: 6 stops. Ek mehngi shuruaati khareedari ne paanch sasti rok di.

```text
m = 3:  -3 -1 -1 -1 -1  ->  3
```

**Kyun ye example?** Yahan pehli khareedari aate waqt theek lagti hai: `-3` ke liye 3 rupaye, theek 0 bachte hain. Baad me hi dikhta hai ki teen `-1` stalls behtar hain. `-3` par rukne ka faisla baad me **wapas lena** padta hai.

Haath se chalane ke liye hum pehla sample lenge, `m = 3` aur `-2 4 -5 -1 -3 2 -2`. Isme inaam aur khareedariyan hain, ek khareedari jo lene ke baad undo karni padti hai, aur aakhri paise jo 0 nahi hain. Ye dimaag me rakhne layak chhota bhi hai: 7 stalls.

Kuch observations:

- **Inaam aur free stalls par rukna hamesha faayde ka hai.** Wo sirf paise aur stamp jodte hain. To sawaal sirf khareedariyon ka hai.
- Jo khareedari **abhi** fit hoti hai wo phir bhi galti ho sakti hai: wo un paison ko kha sakti hai jo baad ki kai sasti khareedariyon ko chahiye.
- Bhavishya ke liye, beete hue ke baare me sirf **do numbers** maayne rakhte hain: ab tak kitne stops, aur kitne paise bache. Same ginti par alag paise wale do plans: amir wala kabhi bura nahi.
- To har stall ke baad sabse achhi haalat hai "**sabse zyada stops, aur unme sabse zyada paise**".

### Brute force

Index 0 se shuru karte hain, jaise kaagaz par. `n` stalls ke `2^n` stop-sets hain. Har set ke liye stalls ko kram me chalo, rakam jodo, aur jaancho ki paise kabhi 0 se neeche na jaayein. Sabse bada sahi set rakho.

```python
best = 0
for mask in range(1 << n):
    money = m
    count = 0
    ok = True
    for i in range(n):
        if mask >> i & 1:
            money += a[i]
            count += 1
            if money < 0:
                ok = False
                break
    if ok:
        best = max(best, count)
```

7 stalls ke liye ye 128 sets hain, aasan. 40 stalls ke liye lagbhag `10^12`, bekaar. Ye hamara `solutions/brute.py` hai, sirf chhote tests par chalta hai.

Ek zyada samajhdaar dheema tareeka hai: ek table. Maan lo `best[j]` hai **ab tak dekhe stalls me theek `j` stops ke baad Tara ke paas sabse zyada paise**, ya -1 agar `j` stops namumkin hain. Rakam `g` wale naye stall ke liye, `j` stops wala plan use jod sakta hai agar `best[j] + g ≥ 0`:

```python
best = [m] + [-1] * n
for g in a:
    for j in range(n - 1, -1, -1):
        if best[j] >= 0 and best[j] + g >= 0:
            best[j + 1] = max(best[j + 1], best[j] + g)
# answer: the largest j with best[j] >= 0
```

Har ginti ke liye "sabse zyada paise" kyun rakhein? Upar wale observation ki wajah se: same ginti par zyada paise bhavishya ke liye kabhi bure nahi.

Pehle sample ke liye ise haath se bharte hain, `m = 3`. Dash ka matlab "namumkin".

```text
stall    best[0] best[1] best[2] best[3] best[4] best[5] best[6] best[7]
start       3       -       -       -       -       -       -       -
-2          3       1       -       -       -       -       -       -
4           3       7       5       -       -       -       -       -
-5          3       7       5       0       -       -       -       -
-1          3       7       6       4       -       -       -       -
-3          3       7       6       4       1       -       -       -
2           3       7       9       8       6       3       -       -
-2          3       7       9       8       6       4       1       -
```

Value wala sabse bada `j` 6 hai, 1 rupaya bacha: jawab 6. `-1` wali row dekho: `best[3]` 4 ban gaya, `0 - 1` nahi, kyunki ab sabse achha 3-stop plan `-2, 4, -1` hai (paise 4), `-5` wala purana nahi. Table ne chupchaap `-5` ko "undo" kar diya.

Ye table sahi hai, aur ye hamara TLE solution hai, `solutions/wrong-dp-quadratic.py`. Har stall har ginti `j` ko update karta hai, to iski keemat `O(n^2)` hai. Hamare 60000-stall wale anti test ke liye ye lagbhag `1.8 · 10^9` updates hain, Python me bahut dheema aur kisi bhi language me dheema.

Ab **complexity ke dabbe** dekhte hain:

- `O(n log n)`: heap ke saath ek pass. Ye aaraam se fit hoga.
- `O(n)`: har stall par `O(1)` ke saath ek pass. Mushkil lagta hai: upar ki row dikhati hai ki bahut peeche ka faisla badal sakta hai, aur hume badalne layak sahi faisla dhoondhna hai.
- `O(n^2)`: hamare paas wali table.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. Table ki `-1` wali row ek mazboot ishaara hai: sabse achha plan **ek purani khareedari hata kar** badla. Agar hum hamesha bata sakein ki kaunsi, to poori table ki zaroorat nahi.

### Optimal

Pehle sabse natural greedy aazmate hain.

**Galat raasta 1: "afford kar sako to ruko".** Stalls par chalo; jab `money + a[i] ≥ 0` ho tab ruko; kabhi stop wapas mat lo. Ise 0 rupaye ke saath `5 -5 -1 -1 -1 -1 -1` par chalao: wo `5` par rukta hai (paise 5), `-5` par (paise 0), aur phir koi `-1` afford nahi kar sakta. Ye 2 print karta hai. **Lekin ye galat jawab hai!** Jawab 6 hai. `-5` aate waqt fit hua, to niyam ne use le liya, aur use kabhi wapas nahi de saka. Hamare auzaar ke thaile ke liye seekh: **jo greedy sirf jodta hai wo shuruaati chunaav kabhi theek nahi kar sakta; use apna sabse bura chunaav wapas lene do.**

**Galat raasta 2: "saare inaam lo, phir sabse sasti khareedariyan".** Jab kram maayne na rakhe tab ye sahi jawab hai, aur lubhata hai kyunki lesson ke sorting greedies jaisa dikhta hai. Ise 0 rupaye ke saath `-1 5` par chalao: ye `5` leta hai, phir `-1`, aur 2 print karta hai. **Lekin ye bhi galat jawab hai!** `-1`, `5` se **pehle** aata hai, aur us pal Tara ke paas 0 rupaye hain. Seekh: **sort tabhi allowed hai jab kram chunna hamare haath me ho.**

To chalo wapas lene ki chhoot dete hain, aur kram rakhte hain. Idea:

1. Stalls par kram se chalo aur **har ek par ruko**: `a[i]` paison me jodo aur stop gino.
2. Agar paise ab bhi kam se kam 0 hain, theek.
3. Agar paise ab **0 se neeche** hain, ek stop hatana padega. **Ab tak li sabse negative khareedari undo karo** (wo abhi li hui bhi ho sakti hai): uske paise wapas do aur use ginti se hatao.

**Ek** undo hamesha paise kyun theek kar deta hai? Is stall se pehle paise kam se kam 0 the. Paise 0 se neeche gaye, to ye stall khareedari tha: `a[i] < 0`. Ab tak li sabse negative khareedari zyada se zyada `a[i]` hai. Use undo karne se kam se kam `|a[i]|` wapas judta hai, to paise kam se kam utne ho jaate hain jitne is stall se pehle the: phir se kam se kam 0.

**Beech me**, undo hui khareedari aur abhi ke beech ke stalls par, paise bhi theek kyun hain? Ek khareedari hatane se baad ke har pal par paise sirf **badhte** hain. Aur usse pehle ke pal nahi badalte. To har pal ab bhi kam se kam 0 hai.

**Sabse negative** khareedari hi kyun? Koi bhi ek stop hatane se ginti theek 1 ghat-ti hai, to ginti ko farak nahi padta ki kaunsa. Paison ko padta hai: sabse negative khareedari hatane se **sabse zyada** paise wapas milte hain, aur aage ke stalls ke liye zyada paise kabhi bure nahi. Ye lesson ka regret greedy hai: abhi lo, sabse bura baad me undo karo. Heap sabse bure ko upar rakhta hai.

Lesson se ek aur bhi kareebi rishta hai. Kyunki inaam aur free stalls hamesha liye jaate hain, stall `i` tak ke inaamon ke paise, plus `m`, ko ek **budget** `B[i]` samjho jo line ke saath sirf badhta hai. Tab stall `i` ki khareedari ek **job hai jiski length `|a[i]|` aur deadline `B[i]`** hai: stall `i` tak li khareedariyon ki kul keemat zyada se zyada `B[i]` ho. Ye theek lesson ka "deadlines se pehle sabse zyada repairs" hai, jobs pehle se deadline ke kram me, aur wahan bhi niyam wahi hai: jab clock deadline paar kare, **sabse lamba** job hatao. Yahan sabse lamba job sabse negative khareedari hai.

Ginti wale argument ko thoda dhyaan se dekhte hain. Har stall ke baad, hamare plan me dekhe gaye stalls me **sabse zyada sambhav stops** hain, aur aise plans me **sabse zyada paise**. Jab stall fit hota hai, use jodne se dono baatein bani rehti hain: ek zyada stop wale kisi bhi plan me ye stall hona chahiye, aur uska baaki hissa hamari ginti wala plan hai, jiske paas zyada se zyada hamare paise hain. Jab stall fit nahi hota, koi plan ek zyada stop nahi rakh sakta (use hamare plan se zyada paise chahiye honge), aur hamari ginti ka sabse achha plan ya to ye stall chhodta hai (zyada se zyada hamare purane paise) ya ek purani khareedari ko iske badle swap karta hai, aur sabse achha swap sabse negative khareedari lautata hai. Dono cases invariant bachate hain. Humne greedy ko hazaaron random chhote fetes par brute force se bhi jaancha.

Ek **recap**:

1. Kram se chalo; har jagah ruko; paison me jodo; stop gino.
2. Har khareedari (`a[i] < 0`) ko **min-heap** me push karo, taaki sabse negative upar ho.
3. Agar paise 0 se neeche hain: top pop karo, use paison se ghatao (isse uska size wapas judta hai), aur stop ginti se hatao.

Plan ko chahiye **khareedari jodna** aur **sabse negative khareedari hatana**: ek min-heap.

Ye raha pseudocode:

```text
heap = empty min-heap, stops = 0
for each stall amount g, in order:
    money = money + g
    stops = stops + 1
    if g < 0: push g into heap
    if money < 0:
        worst = pop the smallest from heap
        money = money - worst
        stops = stops - 1
return stops
```

Pehle sample par haath se chalate hain, `m = 3`, index 0 se.

```text
stall -2:  money 3 - 2 = 1      stops 1   heap {-2}
stall 4:   money 1 + 4 = 5      stops 2   heap {-2}
stall -5:  money 5 - 5 = 0      stops 3   heap {-5, -2}
stall -1:  money 0 - 1 = -1     stops 4   heap {-5, -2, -1}
           below 0: undo -5     money 4   stops 3   heap {-2, -1}
stall -3:  money 4 - 3 = 1      stops 4   heap {-3, -2, -1}
stall 2:   money 1 + 2 = 3      stops 5   heap {-3, -2, -1}
stall -2:  money 3 - 2 = 1      stops 6   heap {-3, -2, -2, -1}
answer: 6
```

Ye 6 hai, table jaisa hi, aur aakhir ke paise, 1, table ke `best[6]` jaise hi hain. Undo dekho: `-5` aate waqt liya gaya, kyunki wo theek fit hua. Ek stall baad wo 0 se neeche gaye plan ki sabse buri khareedari tha, to wo gaya, aur uske 5 rupaye ne baad me `-1`, `-3` aur `-2` chukaaye.

Ab `m = 0` aur `5 -5 -1 -1 -1 -1 -1` bhi chalate hain:

```text
stall 5:   money 5     stops 1   heap {}
stall -5:  money 0     stops 2   heap {-5}
stall -1:  money -1    stops 3   heap {-5, -1}
           below 0: undo -5      money 4   stops 2   heap {-1}
stall -1:  money 3     stops 3
stall -1:  money 2     stops 4
stall -1:  money 1     stops 5
stall -1:  money 0     stops 6
answer: 6
```

Aur `m = 0` ke saath `-1 5`:

```text
stall -1:  money -1    stops 1   heap {-1}
           below 0: undo -1      money 0   stops 0   heap {}
stall 5:   money 5     stops 1
answer: 1
```

Yahan undo hui khareedari **nayi** wali hai, aur ye theek hai: heap me wahi sabse negative hai.

Ek aur run, `m = 3` ke saath `-3 -1 -1 -1 -1`, jahan pehli khareedari theek fit hoti hai aur phir bhi galti hai:

```text
stall -3:  money 0     stops 1   heap {-3}
stall -1:  money -1    stops 2   heap {-3, -1}
           below 0: undo -3      money 2   stops 1   heap {-1}
stall -1:  money 1     stops 2   heap {-1, -1}
stall -1:  money 0     stops 3   heap {-1, -1, -1}
stall -1:  money -1    stops 4   heap {-1, -1, -1, -1}
           below 0: undo -1      money 0   stops 3   heap {-1, -1, -1}
answer: 3
```

Doosra undo ek `-1` hatata hai, aur farak nahi padta ki barabar walon me se kaunsa: sab same rakam hain. Ginti 3 rehti hai, paise 0. Saare 32 sets par brute force bhi maanta hai: kisi plan me 4 stops nahi, kyunki 4 khareedariyon ki keemat kam se kam `3 + 1 + 1 + 1 = 6` ya `1 + 1 + 1 + 1 = 4` hai, dono 3 se zyada.

**Greedy ko table se milao.** Har stall ke baad, greedy ki ginti table ki us row me value wala sabse bada `j` hai, aur greedy ke paise theek wahi value hain. Pehle sample me `-1` stall ke baad table ki row `3 7 6 4` hai, to sabse badi ginti 3 hai 4 rupaye ke saath, aur greedy ke paas 3 stops aur 4 rupaye hain. Aakhri stall ke baad row `best[6] = 1` par khatam hoti hai, aur greedy ke paas 6 stops aur 1 rupaya hai. Greedy har row ka sirf aakhri kaam ka cell rakhta hai, aur heap batata hai ki jab stall fit na ho to us cell ko kaise khiskaana hai. Regret greedy ko haath se jaanchne ka ye achha tareeka hai: chhote case ki table likho aur dekho ki greedy uske kinaare par chalta hai.

**Bacha masla #1: heap ki disha.** Hum **sabse negative** khareedari, sabse chhota number, undo karte hain. Ye rakamon ka **min-heap** hai: Python ka `heapq` aur Java ka `PriorityQueue` jaise hain waise, aur C++ me `priority_queue<long long, vector<long long>, greater<long long>>`. Max-heap sabse sasti khareedari undo karta aur paise bahut kam chhodta.

**Bacha masla #2: heap me inaam.** Hum sirf khareedariyan push karte hain. Agar inaam heap me hota, to jab tak koi khareedari wahan ho wo min-heap ke upar kabhi nahi aata, to nuksaan nahi karta, par use bahar rakhna saaf hai. Aur jab paise 0 se neeche jaate hain, heap me hamesha kam se kam ek khareedari hoti hai: abhi li hui.

**Bacha masla #3: paison ka size.** `m` `10^9` tak plus `10^9` ke `10^5` tak inaam: lagbhag `10^14`. C aur C++ me `long long`, Java me `long` lo. `int`, `2147483647` ke baad ghoom jaata hai, paise negative dikhte hain, aur ek achha stop undo ho jaata hai.

**Bacha masla #4: "kam se kam 0", "0 se upar" nahi.** Jaanch `money < 0` hai. Stop ke baad theek 0 rupaye allowed hain.

**Bacha masla #5: barabar khareedariyan.** Jab heap me do khareedariyon ki rakam same ho, koi bhi undo ho sakti hai; ginti aur paise same aate hain. To heap ko tie ka niyam nahi chahiye, aur output ko bhi nahi.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum stalls par **input ke kram** me chalte hain, bina sort? Haan.
- Kya hum pehle **har jagah rukte** hain, aur phir paise theek karte hain? Haan.
- Kya heap **khareedariyon ka min-heap** hai? Haan.
- Kya jaanch **`money < 0`** hai? Haan.
- Kya paise **64-bit** hain? Haan.
- Kya hum har stall par **zyada se zyada ek** stop undo karte hain? Haan: humne dikhaya ki ek hamesha kaafi hai.
- Kya har fete ke liye naya heap aur nayi ginti shuru hoti hai? Haan: wo function ke andar rehte hain.

[[code-tabs]]

> **Note:** Dekho loop kitna chhota hai: jodo, gino, shayad undo. Asli kaam ye dekhna tha ki khareedari baad me wapas li ja sakti hai, aur wapas lene wali hamesha sabse negative hai. Jab greedy "abhi fit, baad me rukaawat" ho, to poochho ki undo karne ki sabse sasti cheez kya hai, aur use heap ke upar rakho.

> **Note:** `best[j]` wali table likhne layak hai, chahe wo bahut dheemi ho. Wo medium sizes ke liye sahi brute force hai, apni rows ke andar undo hote dikhati hai, aur random tests par use greedy se milana hi wo tareeka tha jisse humne greedy par bharosa kiya.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Har stall liya jaata hai; jab paise 0 se neeche jaate hain, ab tak ki sabse buri khareedari plan se bahar jaati hai.

[[visual:fete-stalls-dry-run]]

### Time complexity kya hai?

Har stall zyada se zyada ek baar push aur zyada se zyada ek baar pop hota hai, har ek `O(log n)`. Time complexity har fete `O(n log n)` hai, aur poori file par `O(N log N)`, jahan `N ≤ 10^5`. Hamare 60000-stall wale anti test ke liye ye zyada se zyada 120000 heap operations hain, lagbhag 16 levels ke: kuch million kadam, table ke `1.8 · 10^9` ke saamne.

### Space complexity kya hai?

Heap me abhi plan me wali khareedariyan rehti hain: zyada se zyada `n` values, `O(n)`. Table wale tareeke ko bhi `O(n)` memory chahiye; wo time par haarta hai, memory par nahi.

### Dilchasp observations

- Inaam aur free stalls kabhi undo nahi hote. `a[i] ≥ 0` wala stop har baad wale pal ki sirf madad karta hai, to heap me sirf khareedariyan rehti hain.
- Undo hui khareedari **kabhi wapas nahi aati**. Jab wo gayi, wo plan me sabse negative thi; baad ke stalls plan ko sirf zyada bhara banate hain, to wo phir sabse pehle jaati.
- Aakhri ginti heap ka size **plus inaam aur free stalls ki ginti** hai. Hamara code bas har stop ginta hai aur undo wale ghatata hai, jo wahi baat hai.
- Ye problem bhes badal kar lesson ka "deadlines se pehle sabse zyada jobs" hai: khareedariyan jobs hain, unke size lengths hain, aur ab tak ke inaam deadlines banate hain. Nayi kahani me purani problem dekhna is chapter ka sabse kaam ka hunar hai.
- `best[j]` wali table pichhle chapter ki deadline problem wala hi DP hai. Dono problems me greedy us table ka aakhri kaam ka column padhne ka tez tareeka hai.

### Aam galtiyan

- **Kabhi undo nahi.** "Afford kar sako to ruko" `5 -5 -1 -1 -1 -1 -1` par fail hota hai. Hamare `trap` tests kai chhoti khareedariyon ke aage ek badi rakhte hain.
- **Kram nazarandaaz karna.** Rakamein sort karna un khareedariyon ko ginta hai jo unhe chukane wale inaamon se pehle aati hain. Hamare `order` tests har khareedari pehle rakhte hain.
- **Max-heap.** Ye sabse sasti khareedari undo karta hai, jo sabse kam paise lautati hai.
- **Paison ke liye `int`.** Hamare `rich` tests `10^9` rupaye se shuru karte hain aur bade inaam jodte hain.
- **`<` ki jagah `<=`.** 0 rupaye par khatam hona allowed hai.
- **Inaam undo karna.** Agar galti se inaam max-heap me jaayein, to inaam undo ho sakta hai, jo paise ghatata hai.
- **Bade input par `O(n^2)` table.** Sahi, par hamare 60000-stall tests par bahut dheemi.

### Hamare tests kaunse edge cases dekhte hain

Ek khareedari jo wo nahi chuka sakti, 0 rupaye ke saath free stall, paise theek 0 par khatam, `2147483647` se aage paise, sabse bade inaam se pehle sabse badi khareedari, ek khareedari jo saare `10^9` rupaye le leti hai, jaal `5 -5 -1 -1 -1 -1 -1`, inaam se pehle khareedari, koi stop sambhav nahi, sirf free stalls, ek khareedari teen ke badle, barabar khareedariyan, aur ek file me `5000` chhote fetes.

### Interview follow-ups

- "Wo stalls print karo jahan wo rukti hai." Heap me `(amount, index)` rakho aur undo hue indices mark karo; stops wo saare stalls hain jo mark nahi hue.
- "Har stop par alag sankhya me stamps milte hain." Tab stop ki keemat 1 nahi rehti, aur sabse negative khareedari hatana sahi nahi; ye knapsack jaisi problem ban jaati hai, aur imaandaar jawab chhote sizes ke liye DP hai.
- "Wo `L` rupaye tak udhaar bhi le sakti hai." `m + L` se shuru karo aur wahi greedy rakho: farsh 0 se `-L` par khisak jaata hai.
- "Wo line me do baar chalti hai." Tab kram usi tarah tay nahi rehta, aur problem badal jaati hai; poochho ki doosri baar chalne me kya allowed hai.
- "Line ke har prefix ke liye sawaal ka jawab do." Greedy ke paas har stall ke baad jawab pehle se hai: har kadam ke baad ginti print karo.
- "Sabse zyada stops wale plans me se wo sabse zyada paise print karo jinke saath wo khatam kar sakti hai." Greedy ise pehle se rakhta hai: hamare loop ke ant ke paise theek wahi rakam hain, usi invariant se jisne ginti sabit ki.

**Reflection naye idea ko purane se jodta hai: jab koi chunaav abhi fit ho par baad ke behtar chunaavon ko rok sake, use lo, heap me rakho, aur plan tootne par sabse bura undo karo; yahan khareedariyan lesson ke jobs hain aur inaam unki deadlines banate hain, to wahi "sabse lamba hatao" niyam sabse zyada stops deta hai.**
