## Samasya

**Slab `i` `a[i]` centimetre ooncha hai. Unchaiyan aise badlo ki road se mandir tak wo kabhi neeche na jaayein. Har centimetre upar ya neeche ₹1 ka hai. Sabse chhota kul kharch print karo.**

```text
Input          Output
1              7
5
4 7 2 5 3
```

Ek sabse accha plan `4 4 4 4 4` hai: 7 ko 3 neeche, 2 ko 2 upar, 5 ko 1 neeche aur 3 ko 1 upar, kul `3 + 2 + 1 + 1 = 7`. Ek aur sabse accha plan `4 4 4 5 5` hai: `3 + 2 + 0 + 2 = 7`. Koi plan isse sasta nahi.

Ye raha gali ka side se chitra, plan `4 4 4 4 4` se pehle aur baad. Har column ek slab hai, aur `#` patthar ka ek centimetre mark karta hai.

```text
before:  4 7 2 5 3          after:  4 4 4 4 4
7          #
6          #
5          #     #
4        # #     #                 # # # # #
3        # #     # #               # # # # #
2        # # # # #                 # # # # #
1        # # # # #                 # # # # #
```

7 3 centimetre khota hai, 5 1 khota hai, 2 2 paata hai aur 3 1 paata hai. Gali ka road wala hissa kabhi neeche nahi jaata.

## Samasya samjho

Turant code par mat koodo. Do baatein is samasya ko dikhne se zyada mushkil banati hain. Pehli, slab **upar ya neeche** dono ja sakta hai, aur sabse accha plan aksar ek hi gali me dono karta hai. Doosri, shuruaati slab ki sahi unchai door aage ke slabs par nirbhar hai: mandir ke paas ka ek neecha slab pehle ke poore hisse ko neeche kheench sakta hai. Jo tareeka har slab ko baayen se daayen ek baar tay karta hai, mann badalne ke raaste ke bina, wo fail hoga. Jo tez tareeka hum banayenge wo bhi baayen se daayen tay karta hai, par ek heap rakhta hai jo use muft me mann badalne deta hai.

> **Note:** Interview me jab kharch `|a[i] - b[i]|` ka jod ho aur nayi values sorted honi chahiye, to "convex cost" aur "median" shabd bolo. `|·|` kharch me numbers ke group ki sabse acchi ek value unka median hai, aur poori samasya is baare me hai ki slabs ke group kaise ek unchai share karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- `n` slabs ek line me hain, unchaiyan `a[0..n-1]`.
- Hum nayi unchaiyan `b[0..n-1]` chunte hain jahan `b[0] ≤ b[1] ≤ ... ≤ b[n-1]`. **Barabar** padosi allowed hain.
- Kharch `|a[0] - b[0]| + ... + |a[n-1] - b[n-1]|` hai: har centimetre ek rupaya, upar ya neeche.
- Nayi unchaiyan **koi bhi** poore numbers ho sakti hain, sirf input wali unchaiyan nahi.
- Hum **sabse chhota kharch** print karte hain, plan nahi.
- Kharch lagbhag `5·10^4 · 10^6 = 5·10^10` tak ja sakta hai: **64-bit**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def cheapest_cost(a):
    # a[i]: the height of slab i, from the road to the temple
    # return: the smallest sum of |a[i] - b[i]| over all non-decreasing b
    ...
```

Body abhi nahi pata. Par ye pata hai ki ye ek gali leta hai aur ek number lautata hai.

### Input ke baare me sawaal

- Kya unchai 0 ho sakti hai? **Haan**, 0 se `10^6` tak.
- Kya padosi slabs pehle se barabar ho sakte hain? **Haan**, aur wo pehle se theek hai.
- Kya `n` 1 ho sakta hai? **Haan.** Tab jawab 0 hai.
- Kya unchaiyan kisi bhi kram me hain? **Haan**, kisi bhi kram me. Wo pehle se sorted ho sakti hain (jawab 0), ya poori ulti.

### Plan ke baare me sawaal

- Kya nayi unchaiyan ek doosre se alag honi chahiye? **Nahi.** `b[i] = b[i + 1]` theek hai. (Agar gali ko **strictly** upar jaana hota, uski ek trick hai; follow-ups dekho.)
- Kya nayi unchai purani range se bahar ho sakti hai, jaise har `a[i]` se neeche? Allowed hai, par kabhi madad nahi karta: aisi unchai ko range me wapas laana sirf kharch kam karta hai.
- Kya hum plan print karte hain? **Nahi.** Sirf kharch.

### Size ke baare me sawaal

- Kitne slabs? Ek gali me `10^5` tak aur poori file me `10^5`.
- Kitni alag unchaiyan? Wo bhi `10^5` tak. To har slab ki ek row aur har unchai ka ek column wali table me `10^10` cells hain: bahut slow.

### Kharch ke baare me sawaal

- Kya upar karna neeche karne jitna hi mehenga hai? **Haan**, dono taraf ₹1 per centimetre. Yahi symmetry "jodi jahan bhi mile `high - low` lagta hai" ko sach banati hai.
- Kya slab ka kharch ek hi baar gina jaata hai, chahe hum kitni baar uske baare me "mann badlein"? **Haan.** Sirf aakhri unchai maayne rakhti hai: `|a[i] - b[i]|`. Hamara tareeka apne dimaag me groups ko kai baar idhar-udhar karega, par sirf aakhri dooriyon ka bhugtaan karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
heights: 3 1 0
only raise (3 3 3):  0 + 2 + 3 = 5
only lower (0 0 0):  3 + 1 + 0 = 4
best (1 1 1):        2 + 0 + 1 = 3
```

**Kyun ye example?** Ye do sabse simple plans ko ek saath maarta hai. "Har slab ko usse pehle ke sabse oonche tak uthao" 5 ka padta hai. "Har slab ko usse baad ke sabse neeche tak giraao" 4 ka padta hai. Dono me sasta bhi galat hai: sabse accha plan 3 ko neeche **aur** 0 ko upar karta hai, 1 par milte hue, 3 me.

```text
heights: 6 5 3 1
best: every slab at one height t between 3 and 5
t = 3:  3 + 2 + 0 + 2 = 7
```

**Kyun ye example?** Unchaiyan sirf neeche jaati hain, to har slab ko **same** unchai par khatam hona hai. `|·|` kharch me group ki sabse acchi saajha unchai group ka **median** hai: yahan 3 se 5 tak koi bhi `t` 7 deta hai. Ye dikhata hai ki jawab slabs ke un groups ke baare me hai jo ek unchai share karte hain, aur unke medians ke baare me.

```text
heights: 1 1 1 0
best: raise the last slab: 1 1 1 1  ->  1
```

**Kyun ye example?** Aakhir me ek neecha slab. Teen 1 ko neeche karna 3 ka hai, 0 ko upar karna 1 ka. Tareeke ko "naye ko upar karo" bhi chun paana chahiye aur "puranon ko neeche karo" bhi.

Haath se chalane ke liye hum pehla sample lenge: isme ek bada ubhaar (7), ek gehra gaddha (2), aur ek der se aaya gaddha (3) hai jo tasveer phir badalta hai.

Kuch observations:

- Agar unchaiyan pehle se non-decreasing hain, to kuch badalna nahi: kharch 0.
- Jab do slabs "galat kram" me hain (ooncha pehle, neecha baad me), to unhe **milna** padega: pehla zyada se zyada baad wale jitna ooncha khatam hota hai. Wo dono ke beech jis bhi unchai `m` par milein, us jodi ka kharch same hai: `(high - m) + (m - low) = high - low`.
- Hamesha ek sabse accha plan hota hai jiski saari unchaiyan input se aati hain. Plan me ek unchai share karne wale slabs ka group socho: us saajha unchai ko unki purani unchaiyon ke median par le jaana kabhi zyada kharch nahi karta, aur median purani unchaiyon me se ek hai. (Group ki unchai khiskaane se wo agle group se takra sakta hai, par tab dono groups jud jaate hain, aur wahi tark dohraata hai.)

Aakhri observation batata hai ki slow par sahi tareeke ko sirf input me aayi unchaiyan try karni hain.

Chalo us aakhri observation ko thos banate hain, kyunki brute force us par tika hai. `6 5 3 1` phir lo. Chaaron slabs ko ek unchai `t` share karni hai. Kharch `|6 - t| + |5 - t| + |3 - t| + |1 - t|` hai. Jab `t` 1 badhta hai, to `t` se upar ka har slab 1 bachata hai aur `t` par ya neeche ka har slab 1 zyada leta hai. To kharch tab tak ghatta hai jab tak aadhe se zyada slabs `t` se upar hain, aur jab aadhe se zyada `t` par ya neeche hon to badhta hai. Neecha bindu ek **median** par hai: 3 se 5 tak koi bhi unchai 7 deti hai, aur 3 aur 5 input ki unchaiyan hain. Lambi gali me plan kai aise groups me bant jaata hai, har ek apne median par baitha, aur har median ek purani unchai hai. Isiliye sirf purani unchaiyan try karne me kuch nahi khota.

### Brute force

Sabse simple sahi tareeka unchaiyon par **dynamic programming** hai. Alag unchaiyon ko sort karke list `vals` banao. Phir slab-dar-slab `best[j]` rakho: ab tak ke slabs ka sabse sasta kharch, agar aakhri slab unchai `vals[j]` **ya neeche** khatam ho.

```python
vals = sorted(set(a))
best = [abs(a[0] - v) for v in vals]
best = prefix minimum of best
for x in a[1:]:
    cur = [best[j] + abs(x - vals[j]) for j in range(len(vals))]
    best = prefix minimum of cur
answer = best[-1]
```

"Ya neeche" aur prefix minimum kyun? Agar naya slab `vals[j]` par khatam hota hai, to usse pehle wala slab `vals[j]` tak kisi bhi unchai par khatam ho sakta hai, aur `best[j]` unme sabse sasta pehle se rakhta hai. Pehle sample ki table ye rahi, `vals = 2 3 4 5 7` ke saath:

```text
slab x   best[2]  best[3]  best[4]  best[5]  best[7]
4        2        1        0        0        0
7        7        5        3        2        0
2        7        6        5        5        5
5        10       8        6        5        5
3        11       8        7        7        7
```

Jawab aakhri cell hai, 7. Ek cell padho: unchai 2 wale slab ke baad `best[3] = 6` ka matlab "pehle teen slabs, sab zyada se zyada 3, sabse saste me 6", jaise `3 3 3` `1 + 4 + 1 = 6` ke saath.

Dekho table row-dar-row kaise badalti hai. Har row sirf baayen taraf badhti hai (neechi unchaiyan zyada mehengi) aur daayen taraf tab flat rehti hai jab aakhri slab jitna chahe ooncha ho sake. Aakhri column hamesha ab tak ka jawab hai. Ye bhi dekho ki unchai 2 wale slab ke baad row `7 6 5 5 5` hai: agar ab tak ki gali unchai 2 par khatam ho, to sabse sasta 7 hai (`2 2 2`: `2 + 5 + 0`), aur agar 4 ya zyada par khatam ho sake, to sabse sasta 5 hai (`4 4 4`: `0 + 3 + 2`). Har cell apne aap me ek chhota optimisation hai, aur table un sabka jawab ek saath deti hai.

Ye sahi hai, aur hamara `brute.py` yahi use karta hai. Par ye `n · m` kaam karta hai, jahan `m` alag unchaiyon ki ginti hai. `10^5` alag unchaiyon wale `10^5` slabs ke saath ye `10^10` steps hain: bahut slow. Yahi is samasya ka slow idea hai, aur hamare anti tests ise rokne ke liye bane hain.

### Optimal

Hume road se mandir tak ek pass chahiye, thodi si memory ke saath jo hume mann badalne de. Ye raha tareeka, aur phir dekhenge ki ye kyun chalta hai.

**Levels** naam ke numbers ka ek **max-heap** rakho, aur ek chalta `cost`. Har slab `x` ke liye:

1. `x` ko heap me push karo.
2. Heap ka top dekho, sabse ooncha level. Agar wo `x` se upar hai, to `top - x` chukao, top pop karo, aur `x` phir se push karo.

```python
for x in a:
    heapq.heappush(heap, -x)       # Python's heapq is a min-heap: store -level
    top = -heap[0]
    if top > x:
        cost += top - x
        heapq.heapreplace(heap, -x)
return cost
```

Bas itna hi. Jawab `cost` hai.

**`top - x` kyun chukana?** Top ab tak ka sabse ooncha level hai, aur `x` neecha hai. Is slab se pehle kahin ek slab hai jo kuch na badle to kam se kam `top` unchai par khatam hota hai, aur ye slab neecha hai: jodi galat kram me hai, to unhe `x` aur `top` ke beech kahin milna padega. Jaise dekha, milne ki unchai kuch bhi ho, jodi theek `top - x` leti hai. To hum ise abhi chuka sakte hain, ye tay kiye bina ki wo kahan milenge.

**`top` ki jagah `x` phir se push kyun?** Jodi `x .. top` me kahin milegi, aur humne chuna nahi kahan. Bhavishya ke liye sabse sasta chunaav **sabse neecha**, `x`, hai, kyunki ek aur neecha baad wala slab tab kam chadhega. To purana top ab "`top` par" nahi: wo muft me `x` jitna neeche ho sakta hai. Hum ise `top` ko `x` se badal kar likhte hain. Step 1 me push hue `x` ke saath, heap me ab `x` do baar hai: ek naye slab ke liye aur ek us purane slab ke liye jo milne neeche aaya.

Ye bhes badla hua **regret greedy** hai. Heap kabhi tay nahi karta ki jodi kahan milti hai. Ye sirf yaad rakhta hai ki har group muft me kitna neeche ja sakta hai, aur jab baad ka slab aur neecha ho, to `top - x` ka bhugtaan sabse saste group ko neeche le jaata hai. Agar baad ke slabs sab oonche hon, to aur kuch nahi chukta, aur jodiyaan jahan suvidha ho wahan mil jaati hain.

### Sirf top kyun maayne rakhta hai

Heap me kai levels hain, par har step sirf sabse oonche ko dekhta hai. Ye kaafi kyun hai? Naya slab `x` sirf un slabs se takrata hai jo usse **upar** khatam ho sakte hain. Sabse ooncha level wo group hai jiske paas neeche aane ki sabse zyada jagah hai, aur wahi pehla hai jise neeche aana padega agar gali `x` par non-decreasing rehni hai. Agar top `x` se upar nahi, to koi group nahi, aur kuch badalna nahi. Agar hai, to hum theek ek milan chukate hain, us group ke saath. Doosre levels bhi `x` se upar ho sakte hain, par unhe abhi bhugtaan nahi chahiye: naye slab ko `x` par rukna zaroori nahi, wo unse milne upar uth sakta hai, aur abhi mili jodi `top` tak kahin bhi baith sakti hai. Wo uthna kabhi chahiye ya nahi, ye un slabs par nirbhar hai jo humne nahi dekhe. Agle hisse ka formula theek dikhata hai ki wo levels kaise gine jaate hain. Heap sabse sasta structure hai jo hamesha sabse ooncha level dikhata hai, aur hume bas itna hi chahiye.

### Heap ka asli matlab

Chhota loop ek pakka matlab chhupata hai. Kitne bhi slabs ke baad, heap `H` aur chalte `cost` ke saath, ye sach hai:

```text
cheapest cost for the slabs so far, if the last slab must end at height v or lower
    = cost + sum over every level L in H with L > v of (L - v)
```

Ise aise padho: `cost` wo hai jo hum chuka chuke, aur `v` se upar ka har level `L - v` zyada lega agar gali ko `v` ya neeche rehna pade. Jab `v` bahut ooncha ho, koi level upar nahi, aur sabse sasta kharch bas `cost` hai. Isiliye aakhir me jawab `cost` hai.

Chalo pehle sample par jaanchte hain. Aakhir me heap me `4 3 3 2 2` hai aur `cost = 7`.

```text
v = 7:  7 + 0                          = 7     (DP table: best[7] = 7)
v = 4:  7 + 0                          = 7     (best[4] = 7)
v = 3:  7 + (4 - 3)                    = 8     (best[3] = 8)
v = 2:  7 + (4 - 2) + (3 - 2) + (3 - 2) = 11   (best[2] = 11)
```

Har value DP table ki aakhri row se milti hai. Paanch numbers ka heap table ki poori row rakhta hai, har unchai ke liye ek saath.

Loop ye matlab kaise bachaye rakhta hai? `F(v)` likho aakhri slab zyada se zyada `v` ke saath sabse saste kharch ke liye, aur `F'` naya slab `x` jodne ke baad usi ke liye. Naya slab kisi unchai `u ≤ v` par khatam hota hai, aur usse pehle ke slabs zyada se zyada `u` par, to `F'(v)` `u ≤ v` par `F(u) + |x - u|` ki sabse chhoti value hai. Do cases hain.

- **Top `x` se upar nahi.** Har level zyada se zyada `x` hai, to `u` ke `x` se neeche jaane par `F(u)` sirf badhta hai, aur `|x - u|` bhi badhta hai. To `v ≥ x` ke liye sabse accha `u` `x` hai, `F(x) = cost` ke saath; aur `v < x` ke liye sabse accha `u` khud `v` hai, jo `F(v) + (x - v)` deta hai. Dono theek wahi formula hain jisme heap me `x` juda aur koi bhugtaan nahi. Ye akela step 1 hai.
- **Top `x` se upar hai.** Ab `u` ko `x` se `top` ki taraf upar le jaana `F(u)` ko har step kam se kam 1 ghatata hai (kam se kam ek level, top, `u` se upar hai) aur `|x - u|` ko theek 1 badhata hai, to jod tab tak nahi badhta jab tak `u` doosre sabse oonche level ko paar na kare. Sabse chhoti possible value `cost + (top - x)` hai. Formula me hisaab karke, `top` hatana aur `x` do baar jodna har `v` ke liye theek `F'` deta hai: `x` se neeche `x` ki do copies `2(x - v)` jodti hain, aur gayab `top` `top - v` hatata hai, net badlaav `x - v` plus bhugtaan `top - x`, jo `F(v) + (x - v)` jaisa hi hai. Ye steps 1 aur 2 hain.

Contest me ye algebra dohraane ki zaroorat nahi. Par ye jaanna accha hai ki loop ki teen lines koi kismat wali trick nahi: ye DP table hain, chhote roop me rakhi hui, har slab par `O(log n)` me update hoti hui.

> **Note:** Poore convex function ko un bindu se rakhne ka tareeka jahan uska slope badalta hai aksar **slope trick** kehlata hai. Yahan heap ka har level ek bindu hai jahan `F` ka slope 1 se badalta hai. Ye tumhe mushkil samasyaon me phir milega; ye gali uska sabse dostana roop hai.

Chalo pehle sample `4 7 2 5 3` par loop haath se chalate hain.

```text
slab x   push x       top   top > x ?   pay    heap after (high to low)   cost
4        4            4     no          -      4                          0
7        7 4          7     no          -      7 4                        0
2        7 4 2        7     yes         5      4 2 2                      5
5        5 4 2 2      5     no          -      5 4 2 2                    5
3        5 4 3 2 2    5     yes         2      4 3 3 2 2                  7
```

Kharch 7 hai. Teesri row dekho: 7 aur 2 galat kram me hain, to unhe `2 .. 7` me kahin milna hai, aur ye jahan bhi milein 5 ka padta hai. 7 ki jagah 2 aata hai: ab se wo jodi muft me 2 jitni neeche baith sakti hai. Aakhri row me 5 aur 3 milte hain, 2 aur ke liye. Kisi ne aakhri unchaiyan tay nahi ki, phir bhi kharch sahi hai.

Ab pehle ke examples, usi tarah chalaye:

```text
3 1 0:      after 3: [3]        cost 0
            after 1: [1 1]      cost 2   (3 and 1 meet)
            after 0: [1 0 0]    cost 3   (1 and 0 meet)        -> 3

6 5 3 1:    after 6: [6]        cost 0
            after 5: [5 5]      cost 1
            after 3: [5 3 3]    cost 3
            after 1: [3 3 1 1]  cost 7                         -> 7

1 1 1 0:    after 1 1 1: [1 1 1]   cost 0
            after 0: [1 1 0 0]     cost 1                      -> 1
```

`3 1 0` me doosra bhugtaan group `3, 1` (jo pehle se `1..3` me kahin mil raha hai, ab 1 par likha) ko naye 0 ke saath le jaata hai: jodi `1, 0` 1 aur leti hai. Heap ko kabhi pata hona zaroori nahi tha ki plan `1 1 1` maujood hai.

Ye teen galiyan doosra sample bhi hain: `3 1 0`, `6 5 3 1` aur teesri, `1 2 2 5`, jo pehle se non-decreasing hai. `1 2 2 5` me har push naye slab ko top par rakhta hai, koi kabhi usse upar nahi, aur kharch 0 rehta hai.

Ek aur run naye slab ko bahut **upar** hote dikhata hai. `2 9 8 1` lo:

```text
slab x   heap after (high to low)   cost
2        2                          0
9        9 2                        0
8        8 8 2                      1     (9 and 8 meet: 1)
1        8 2 1 1                    8     (the 8s and the 1 meet: 7)
```

Jawab 8 hai, aur plan `2 8 8 8` hai: 9 ko 1 neeche aur aakhri slab ko 1 se poora 8 tak upar. 9 aur 8 ko 1 tak neeche laana `8 + 7 = 15` ka padta. Heap ne aakhri slab ke liye `8 - 1 = 7` chukaya bina tay kiye ki 8 neeche aayenge ya 1 upar jaayega; sabse sasta tareeka nikla "1 upar jaaye", aur kharch dono tarah sahi hai.

### Paanch galat mod

**"Sirf upar" ya "sirf neeche", ya dono me sasta.** "Har slab ko usse pehle ke sabse oonche slab tak uthao" pehla idea hai jo zyaadatar log likhte hain, kyunki ye running maximum ke saath ek line hai. "Har slab ko usse baad ke sabse neeche slab tak giraao" uska aaina hai. Koi bhi kuch slabs uthakar doosre gira nahi sakta, aur sabse accha plan aksar dono karta hai. `3 1 0` par uthana 5 ka, giraana 4 ka, aur sahi jawab 3 hai. **Seekh: jab dono dishaon ki chaal ka kharch same ho, to ek hi disha me chalne wala plan lagbhag kabhi sabse accha nahi; milne ka bindu dhoondho.**

**Bhugtaan ke baad `x` wapas push karna bhool jaana.** Loop `x` push karta hai, aur jab top `x` se upar ho, chukata hai aur top pop karta hai. Agar `x` phir push nahi karta, to abhi mili jodi ka heap me sirf **ek** level bachta hai, jaise do me se ek slab gayab ho gaya. Ek baad ka, aur neecha slab tab unme se sirf ek ko khiskata hai, aur kharch bahut chhota aata hai. `6 5 3 1` par wo version 7 ki jagah 5 print karta hai: koi plan itna sasta nahi.

**Bade tests par unchaiyon wala DP.** Ye sahi jawab hai, aur chhote tests par heap ka sabse accha check hai. `10^5` alag unchaiyon ke saath ye `10^10` steps hai.

Chautha, shaant galti `cost` ka type hai. `10^5` slabs ki aari jaisi gali `1000000 0 1000000 0 ...` lagbhag `5·10^10` ki padti hai, jo 32-bit `int` me nahi aati.

Paanchva lalchane wala idea hai **har buri jodi ko wahin theek karna**: gali par chalo, aur jab bhi `a[i] < a[i - 1]`, dono ko do me se ek value par set karke aage badho. Ye heap wale tareeke jaisa lagta hai, par ateet bhool jaata hai: jodi ek baar theek hui to phir kabhi nahi hilti. `3 1 0` par ye `3 1` ko `1 1` karta hai (kharch 2), phir `1 0` dekhta hai aur use `0 0` karta hai (1 aur), par ab plan `1 0 0` hai, jo shuru me abhi bhi neeche jaata hai. Ise theek karne ke liye pehla slab phir hilana padega. Heap hamare liye theek yahi hisaab rakhta hai: jo group mil chuka wo apne sabse neeche muft level par heap me rehta hai, phir hilne ke liye taiyaar.

Humne heap wale tareeke ko DP ke khilaaf aur 0 se 6 tak ki unchaiyon wale saare non-decreasing plans par exhaustive search ke khilaaf, 6 slabs tak ki hazaaron random galiyon par jaancha. Sab milte hain. "Uthane aur giraane me sasta" niyam har das me se ek se zyada gali par fail hota hai, aur gayab push-back bahut si girti galiyon par fail hota hai, aur wahin se upar ke counter-examples aate hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya heap **max-heap** hai? Haan. Python me `heapq` min-heap hai, to hum `-x` rakhte hain; Java me `PriorityQueue` ko `Collections.reverseOrder()` chahiye; C++ me `priority_queue` pehle se max-heap hai.
- Kya hum `x` **pehle** push karte hain, aur phir top se compare? Haan. Agar `x` ab tak sabse ooncha hai, to wahi top hai aur kuch nahi chukta.
- Jab top `x` se upar ho, kya hum `top - x` chukate hain, top pop karte hain **aur `x` phir push karte hain**? Haan, to `x` heap me do baar aata hai.
- Kya `cost` 64-bit number hai? Haan.

[[code-tabs]]

C version apna max-heap khud likhta hai, kyunki C me priority queue nahi, aur JavaScript version ek chhoti heap class use karta hai. JavaScript me kharch `2^53` se neeche rehta hai, to simple `Number` exact hai. Python me `heapq.heapreplace` top pop karke nayi value ek hi step me push karta hai.

Badi files par input tez padhna maayne rakhta hai: `10^5` slabs ki gali ek lambi line hai. Python me hum poora standard input ek saath padhkar split karte hain; Java me `In` class `BufferedReader` se tokens padhti hai; C++ me hum C streams ke saath sync band karte hain. Kisi language ko yahan recursion ya gehre stack nahi chahiye, aur heap me kabhi `n` se zyada numbers nahi hote, to memory kam hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har slab heap me push hota hai, aur jab sabse ooncha level usse upar ho, to farak chukaya jaata hai aur sabse ooncha level naye slab se badla jaata hai.

[[visual:gali-dry-run]]

Frames padhte waqt do numbers dimaag me rakho: bhugtaan se pehle heap ka top, aur slab ki unchai `x`. Fix frame hamesha kharch me `top - x` jodta hai, aur uske baad top pehle se neecha hota hai. Bina fix ka push frame matlab gali is slab par abhi bhi upar ja rahi hai, ya barabar hai.

### Time complexity kya hai?

Har slab ek push, zyada se zyada ek pop aur zyada se zyada ek aur push karta hai. Har heap operation `O(log n)` hai. To Time complexity har gali ke liye `O(n log n)` hai, aur file par `O(N log N)` jahan `N ≤ 10^5`.

### Space complexity kya hai?

Heap har slab ka ek level rakhta hai: `O(n)`.

### Dilchasp observations

- Heap kabhi aakhri unchaiyan tay nahi karta. Ye sirf itni jaankari rakhta hai ki aakhri slab ki har possible unchai ke liye sabse sasta kharch pata ho.
- Aakhri jawab ko sirf `cost` chahiye, par aakhir ka heap ye bhi batata hai ki agar gali ko kisi unchai `v` **par ya neeche** khatam hona pade to sabse sasta kharch kya hai: `cost + sum of (L - v)` `v` se upar ke levels par.
- Bhugtaan hamesha "jodi se jodi milti hai" hote hain. Fix ko kabhi jaanna nahi padta ki top level kis purane slab se aaya, sirf ye ki slabs ka koi group abhi bhi muft me `top` tak neeche ja sakta hai.
- Agar input pehle se non-decreasing hai, to har push ke baad top naya slab hi hai, aur kuch nahi chukta. Agar input girta hai, to pehle ke baad har slab kuch chukata hai.
- Ek unchai share karne wale slabs ke group ki sabse acchi unchai unki purani unchaiyon ka **median** hai. Har sabse accha plan aise groups se bana hai, har ek median par, aur groups ki unchaiyan road se mandir tak upar jaati hain.
- Heap har slab par ek level badhta hai aur kabhi chhota nahi hota: fix ek level pop karta hai aur ek push. Aakhir me usme theek `n` levels hain, har slab ka ek, halaanki har level kisi slab ki aakhri unchai nahi.
- Har slab ke baad ka chalta kharch us slab par kati gali ka jawab hai. To ek pass har prefix ke liye "agar gali yahin khatam ho to?" ka jawab bhi deta hai.

### Sirf kharch nahi, plan bhi

Heap ek aur array ke saath ek sabse accha plan bhi de sakta hai. Aage wale pass me har slab ke baad heap ka top likh lo: use `top[i]` kaho. Phir peeche chalo: aakhri slab ko `b[n-1] = top[n-1]` milta hai, aur har pehle wala slab `b[i] = min(top[i], b[i + 1])`. Pehle sample par har slab ke baad ke tops `4 7 4 5 4` hain, to peeche chalne par `b = 4 4 4 4 4` milta hai, kharch 7 ka plan. Interview me ye accha follow-up jawab hai, kyunki ye dikhata hai ki tum jaante ho heap kis cheez ke liye khada hai.

### Doosra purana tareeka, haath se

Ek doosra sahi tareeka hai jise bahut log tasveer me sochna aasaan paate hain: **blocks jodo**. Road se slabs par chalo. Har slab apna block banakar apni unchai par baithta hai. Jab bhi koi block apne pichhle block se neeche baithe, to dono ko unchai share karni hai, to unhe ek block me jodo jo unki saari purani unchaiyon ke **median** par baithe (do hon to neecha median lo). Jab tak kram toota hai, peeche ki taraf jodte raho. Aakhir me har slab apne block ke median par baithta hai.

Pehle sample par:

```text
4            blocks: [4]@4
7            blocks: [4]@4 [7]@7
2            [2]@2 is below [7]@7: merge -> [7 2]@2
             [7 2]@2 is below [4]@4: merge -> [4 7 2]@4
5            blocks: [4 7 2]@4 [5]@5
3            [3]@3 is below [5]@5: merge -> [5 3]@3
             [5 3]@3 is below [4 7 2]@4: merge -> [4 7 2 5 3]@4
cost:        |4-4| + |7-4| + |2-4| + |5-4| + |3-4| = 0 + 3 + 2 + 1 + 1 = 7
```

Wahi jawab, 7. Ise tez banane ke liye har block ko jodne ke baad apna median dhoondhne ka tareeka chahiye, jaise har block ke do heaps jo chhote-ko-bade me jode jaayein. Ye hamare teen line ke loop se zyada code hai, isiliye hum pehle levels ka heap sikhaate hain. Par blocks jawab kisi aur ko **samjhane** ka accha tareeka hain: gali hisson me bant jaati hai, har hissa apne median par flat hota hai, aur hisse upar jaate hain.

### Aam galtiyan

- Sirf uthana, sirf giraana, ya dono me sasta: `3 1 0` 3 ki jagah 4 ya 5 deta hai.
- Bhugtaan ke baad `x` wapas push na karna: `6 5 3 1` 7 ki jagah 5 deta hai.
- Max-heap ki jagah min-heap: top **sabse neecha** level hoga, aur bhugtaan galat hoga.
- Push se pehle compare karna, aur phir jab kuch na chukta ho to push bhool jaana.
- 32-bit `cost`: aari jaisi galiyan `2^31` paar karti hain.
- Bade tests par saari unchaiyon wala DP: sahi par bahut slow.
- `top - x` chukakar pop hua `top` bhi wapas push karna: tab heap me bahut oonche levels ho jaate hain, aur baad ke slabs ek hi group ke liye do baar chukate hain.
- Galti se slabs mandir ki taraf se padhna: shart "non-increasing" ban jaati hai, aur jawab badal jaate hain. Code se pehle statement me disha jaancho.

### Tests har galti ko kaise pakadte hain

Tez ubhaar aur gaddhon ke saath upar jaati galiyon ko uthana aur giraana dono chahiye, to "sirf uthana", "sirf giraana" aur "dono me sasta" sab un par fail hote hain. Girti galiyan har slab ko ek bade group me jodti hain, jahan gayab push-back dikhta hai: kharch bahut kam aata hai. `10^5` alag unchaiyon wali badi galiyan unchaiyon wala DP rokti hain. Aur aari jaisi galiyan, baari-baari `10^6` aur 0, kharch ko lagbhag `5·10^10` tak, 32-bit `int` se aage, le jaati hain.

### Edge cases jo hamare tests jaanchte hain

Ek akela slab; sahi kram aur galat kram me do slabs; pehle se sorted gali (jawab 0); poori ulti gali; saare slabs barabar; aakhir me ek neecha slab; shuru me ek ooncha slab; ek hi gali me unchai 0 aur `10^6`; kuch unchaiyon par lambe flat hisse; aur `10^5` slabs ki galiyan. Ek file me bahut si chhoti galiyan ye bhi jaanchti hain ki test cases ke beech heap aur kharch reset hote hain, ek bug jo koi akeli-gali test nahi pakad sakta.

### Wahi idea doosre sire se

Tum mandir se road ki taraf bhi chal sakte ho. Tab chalne ki disha me unchaiyan kabhi **upar** nahi jaani chahiye, to bhoomikaayein ulat jaati hain: **min-heap** rakho, aur jab naya slab sabse neeche level se upar ho, to farak chukao aur us level ko naye slab se badlo. Dono raaste same jawab dete hain, kyunki wo same samasya hal karte hain. Aaine wale version ko `3 1 0` par (`0 1 3` ki tarah chalakar) haath se chalana ye jaanchne ka accha tareeka hai ki tum samajhte ho har step jo chukata hai wo kyun chukata hai: `0`, phir `1` sabse neeche level 0 se upar, 1 chukao; phir `3` sabse neeche level se upar, aur chukao. Poora karo to phir 3 milta hai.

### Apna version kaise test karo

Heap submit karna ho tab bhi pehle unchaiyon wala DP likho. Phir bahut si chhoti random galiyan banao: lambai 1 se 8, unchai 0 se 10, plus kuch khaas aakaar (sorted, ulti, sab barabar, ek ubhaar, ek gaddha). Dono jawab milao. Jo version push-back bhoolta hai wo ulti galiyon par lagbhag turant fail hota hai; jo sirf uthata hai wo shuru me ek gaddhe par fail hota hai. Agar dono kuch hazaar cases par milte hain, to `10^5` alag unchaiyon par speed jaancho, jahan DP ko bahut der lagni chahiye aur heap ko nahi.

### Interview follow-ups

- "Unchaiyan **strictly** upar jaani chahiye." `a[i]` ko `a[i] - i` se badlo, non-decreasing samasya hal karo, aur jawab wahi hai: poore numbers ke liye `b[i] < b[i + 1]` wahi hai jo `b[i] - i ≤ b[i + 1] - (i + 1)`.
- "Gali ko non-**increasing** banao." Gali ulto, ya comparisons palat kar min-heap use karo.
- "Uthana `p` per centimetre aur giraana `q` ka hai." Jodi ka kharch ab sirf `high - low` nahi, aur simple heap ko weights chahiye; slope-trick idea phir bhi chalta hai, har level weight ke saath push karke.
- "Ek sabse accha plan print karo." Upar wali peeche ki chaal use karo.
- "Gali banate waqt har naye slab ke baad kharch print karo." Har slab ke baad ka chalta `cost` theek wahi hai, to ek pass saare jawab print karta hai.
- "Kuch slabs par nakkashi hai aur wo hil nahi sakte." Aise slab ko per centimetre bahut bada kharch do; simple ek-rupaya heap ab laagu nahi, par slope trick ka weighted version hai.
- "Ek aur purana tareeka hai." Haan: **blocks jodo**. Slabs par chalo, groups ka stack rakho, har ek ke median ke saath; jab naye group ka median pichhle group ke median se neeche ho, unhe jodo. Har group ke jodne laayak heap ke saath ye bhi `O(n log n)` hai. Ye accha doosra jawab hai, par teen line ka heap loop chhota hai.
- "Agar kharch square `(a[i] - b[i])^2` ho to?" Tab group ki sabse acchi unchai uska **average** hai, median nahi, aur blocks jodne wala tareeka averages ke saath chalta hai.

**Reflection: jab galat kram ki har jodi ko milna hi ho aur milne ka bindu keemat na badle, to farak turant chukao aur sirf ye rakho ki har group muft me kitna neeche ja sakta hai; un levels ka max-heap kuch numbers me poori DP table hai, har slab par `O(log n)` me update hoti hui.**
