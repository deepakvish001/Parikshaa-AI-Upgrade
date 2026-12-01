## Samasya

**`n` halwai hain. Halwai `i` din `a[i]` par pahunchta hai aur `c[i]` leta hai. Unme se theek `k` rakho. Ek team ki keemat `R · (its latest arrival day) + (the sum of its fees)` hai. Sabse kam keemat print karo.**

```text
Input      Output
1          100
5 2 10
4 20
6 40
2 50
3 40
9 70
```

Din 3 aur 4 par pahunchne wale halwai rakho. Khana din 4 par shuru hota hai, to tent `10 · 4 = 40` ka padta hai, aur fees `40 + 20 = 60` hai. Kul 100. Do sabse sasti fees, 20 aur din 6 wali 40, `10 · 6 + 60 = 120` padti.

## Samasya samjho

Seedhe code par mat koodo. Is problem me har halwai ke do numbers hain aur keemat unhe ajeeb tareeke se milati hai: ek ka **jod** hota hai, doosra sirf apni **sabse badi** value se dikhta hai. Aisi mili-juli keematon me hi jaldi ke sorting niyam galat hote hain. Agar pehle ek system se problem samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me poochho: "keemat ka har hissa har cheez par lagta hai ya poore group par ek baar?" Yahan fees har halwai ki lagti hai, par kiraya **ek baar**, sabse der se aane wale ke liye. Yahi farq poora tareeka tay karta hai.

Statement ko uske **key parts** me todte hain:

- Hum **theek `k`** halwai rakhte hain, na kam, na zyada.
- **Kiraya** `R` roz hai jab tak **sabse der** wala rakha halwai na pahunche: team par `R · max(a)`. Ye **ek baar** lagta hai.
- **Fees** **har** rakhe halwai ki lagti hai: team par `sum(c)`.
- Keemat **`R · max(a) + sum(c)`** hai, aur hum use jitna ho sake kam chahte hain.
- Halwai ek **set** hain: input ka kram kuch nahi batata.
- `t` shaadiyan, har ek alag.

Kisi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```python
def least_cost(arrive, fee, k, rent):
    # arrive[i]: the day halwai i arrives
    # fee[i]:    his fee
    # k:         how many halwais to hire
    # rent:      the tent rent per day
    # return:    the smallest R * (latest arrival) + (sum of fees) over teams of exactly k
    ...
```

Body abhi nahi pata. Par itna pata hai ki ise ek shaadi milti hai aur ye ek number lautata hai.

### Input ke baare me sawaal

- Kitne halwai? **1 se `10^5`**, aur poori file me `10^5`.
- Kitne rakhne hain? **1 se `n`**. `k = 1` aur `k = n` dono ho sakte hain.
- Kya do halwai ek hi din pahunch sakte hain? **Haan.** Same fees? **Haan.**
- Kya fees 0 ho sakti hai? **Haan.** Kya din 0 ho sakta hai? **Nahi**, kam se kam 1.
- Numbers kitne bade? Din aur fees **`10^9`** tak, kiraya **`10^6`** tak.

### Team ke baare me sawaal

- Agar pata ho ki team me sabse der se kaun aata hai, to kya kiraya fixed hai? **Haan**: `R` guna wo din.
- To team me aur kaun ho? **Jo usse der se nahi aate unme sabse saste.** Jo baad me aata hai wo nahi aa sakta, warna wahi aakhri hota.
- Kya team ke andar halwaiyon ke pahunchne ka kram maayne rakhta hai? **Nahi**, sirf sabse der wala din.

### Tareeke ke baare me sawaal

- Kya har team aazma sakte hain? **Sahi, par `C(n, k)` teams**, jo `n = 10^5` ke liye behisaab hain.
- Kya sort kar sakte hain? **Haan.** Halwai ek set hain, aur din se sort karne par "din `D` tak pahunchne wale sab" sorted list ka ek prefix ban jaata hai.
- Kya ek sort kaafi hai? **Nahi.** Din se sort kiraye ko kram deta hai, par prefix ke andar hume ab bhi sabse sasti fees chahiye, jo prefix badhne ke saath badalti hain. Ye heap ka kaam hai.
- Kya sabse achhi team kisi jaldi aane wale saste halwai ko chhod sakti hai? **Faayde se kabhi nahi.** Jaldi aane wala sasta halwai koi kiraya nahi jodta aur fees kam hai; agar wo chhoot gaya, to use sabse mehnge sadasya ki jagah rakhna kabhi bura nahi.

### Output ke baare me sawaal

- Kya team hamesha banti hai? **Haan**, kyunki `k ≤ n`.
- Keemat kitni badi? Akela `R · a`, `10^6 · 10^9 = 10^15` ho sakta hai, plus fees me `10^5 · 10^9 = 10^14` tak: lagbhag `1.1 · 10^15`. **64 bits lo**, aur guna bhi 64 bits me karo.
- Kai teams barabar ho sakti hain; hum sirf keemat print karte hain.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Jawab "agar pata ho ki aakhir me kaun aata hai, to baaki aasan hai" hi poore hal ka beej hai.

Ab hum input aur output samajh gaye. Chalo hal ki taraf badhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 1, R = 5:   (7, 3)                    ->  38
```

**Kyun ye example?** Sabse aasan shaadi: ek halwai, jise rakhna hi hai. `5 · 7 + 3 = 38`. Hamara code `n = k = 1` par chale.

```text
k = 3, R = 2:   (5, 1) (1, 1) (2, 1)      ->  13
```

**Kyun ye example?** `k = n`: koi chunaav hi nahi. Sab aate hain, aakhri din 5 par, to `2 · 5 + 3 = 13`. Hamare code ko "faltu" halwai ki zaroorat na ho.

```text
k = 2, R = 100: (1, 50) (2, 50) (100, 0)  ->  300
```

**Kyun ye example?** Muft halwai ek jaal hai. Do sabse sasti fees, 0 aur 50, rakhne ka matlab din 100 tak rukna: `100 · 100 + 50 = 10050`. Do jaldi walon ko rakhna `100 · 2 + 100 = 300` padta hai. Kam fees ke peeche bahut bada kiraya chhup sakta hai.

```text
k = 2, R = 1:   (10, 0) (10, 1) (1, 9)    ->  11
```

**Kyun ye example?** "Apni keemat" wali key `R · a + c` ka jaal. Har halwai ki apni keemat 10, 11 aur 10 hai. Do sabse chhoti lene par `(10, 0)` aur `(1, 9)` aate hain: kiraya 10, fees 9, kul 19. Par din 10 ke do halwai `10 + 1 = 11` padte hain. Din 10 ka kiraya ek hi baar lagta hai, to din 10 ka doosra halwai **koi** kiraya nahi jodta.

Haath se chalane ke liye hum pehla sample lenge: `(4, 20) (6, 40) (2, 50) (3, 40) (9, 70)` aur `k = 2`, `R = 10`. Isme 5 halwai hain, ek fees jise sasti fees aane par team se bahar karna padta hai, aur dono galat niyam is par alag-alag galat jawab dete hain: 100 ki jagah 120 aur 110.

Kuch observations:

- Kiraya team me sirf **sabse der** ke pahunchne par nirbhar hai, fees **sab** par.
- **Sabse der ka pahunchne ka din `D` fix karo.** Tab kiraya `R · D` hai, aur baaki team **din `D` tak** pahunchne walon me sabse saste hone chahiye.
- To jawab saare dinon `D` par `R · D + (the sum of the k smallest fees among halwais with a ≤ D)` ka sabse chhota hai, un dinon par jahan kam se kam `k` halwai pahunch chuke hon.
- Jaise `D` badhta hai, zyada halwai uplabdh hote hain, to "ab tak ki `k` sabse kam fees" sirf behtar hoti hai ya same rehti hai. Par `R · D` badhta hai. Sabse achha `D` dono ka santulan hai.

### Brute force

Index 0 se shuru karte hain, jaise kaagaz par. `n` halwaiyon ki `C(n, k)` teams hain. Har team ke liye uska sabse der ka din aur fees ka jod lo, aur sabse kam keemat rakho.

```python
best = None
for team in combinations(halwais, k):
    cost = rent * max(a for a, c in team) + sum(c for a, c in team)
    if best is None or cost < best:
        best = cost
```

Pehle sample ki `C(5, 2) = 10` teams hain. Kuch ki list, din aur fees ke saath:

```text
team (2,50) (3,40):   10 · 3 + 90 = 120
team (3,40) (4,20):   10 · 4 + 60 = 100
team (4,20) (6,40):   10 · 6 + 60 = 120
team (2,50) (4,20):   10 · 4 + 70 = 110
team (6,40) (9,70):   10 · 9 + 110 = 200
```

Saari 10 me sabse chhoti 100 hai. Ye hamara `solutions/brute.py` hai. Sahi hai, par `C(n, k)` phat jaata hai: `n = 40` aur `k = 20` ke liye ye lagbhag `1.4 · 10^11` hai.

Observation ek behtar dheema tareeka deta hai: **har halwai ko sabse der wala maan kar aazmao**. Halwaiyon ko pahunchne ke din se sort karo. Is kram me position `j` ke liye, positions `0..j` me `k` sabse saste lo: unki fees sort karo aur `k` sabse chhoti jodo.

```python
order = sorted(range(n), key=lambda i: arrive[i])
for j in range(k - 1, n):
    fees = sorted(fee[order[i]] for i in range(j + 1))
    cost = rent * arrive[order[j]] + sum(fees[:k])
```

Ye theek kyun hai ki positions `0..j` ke `k` sabse saste me khud halwai `j` na ho? Tab unka sabse der ka din zyada se zyada `a[j]` hai, to unki asli keemat hamari nikaali keemat se zyada nahi. Hum sirf aisi keematein nikaalte hain jinhe koi asli team **barabar ya behtar** karti hai, aur sabse achhi team ke liye, uske sabse der wale halwai ki position par, hum uski apni keemat se zyada nahi nikaalte. To sabse chhoti nikaali keemat theek jawab hai.

Ye sahi hai, aur ye hamara TLE solution hai, `solutions/wrong-slow-every-day.py`. Ye har `j` ke liye `n` tak fees sort karta hai: `O(n^2 log n)`. Hamare 50000-halwai wale anti test ke liye ye arabon kadam hain.

Ab **complexity ke dabbe** dekhte hain:

- `O(n log n)`: din se ek sort, plus ek structure jo `j` badhne par "ab tak ki `k` sabse kam fees" sasta rakhe. Wo structure heap hai.
- `O(n)`: bilkul sort nahi. Mushkil lagta hai: hume din kram me chahiye.
- `O(n^2 log n)`: hamare paas wala "har sabse der wala halwai" tareeka.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. Jo maayne rakhta hai wo hai "sabse bada din fix karo, phir sabse sasti fees lo". Ye do-key problem ko "ek key se sort, doosri se heap" bana deta hai.

### Optimal

Pehle natural greedies aazmate hain, aur unhe brute force se jaanchte hain.

**Galat raasta 1: "`k` sabse saste halwai rakho".** Ye fees kam karta hai. Ise `(1, 50) (2, 50) (100, 0)` par `k = 2`, `R = 100` ke saath chalao: ye din 100 ka muft halwai aur ek 50 wala rakhta hai, aur `100 · 100 + 50 = 10050` deta hai. **Lekin ye galat jawab hai!** Jawab 300 hai. Fees keemat ka sirf aadha hissa hai.

**Galat raasta 2: "har halwai ki apni keemat, `R · a + c`, se sort karo aur pehle `k` lo".** Ye dono numbers ko barabari se use karta lagta hai. Ise `(10, 0) (10, 1) (1, 9)` par `k = 2`, `R = 1` ke saath chalao: apni keematein 10, 11 aur 10 hain, to ye `(10, 0)` aur `(1, 9)` leta hai, aur `10 + 9 = 19` deta hai. **Lekin ye bhi galat jawab hai!** Jawab 11 hai. Ye key kiraya **har halwai par ek baar** lagati hai, par asli kiraya har team par ek baar lagta hai. Usi der wale din ka doosra halwai koi extra kiraya nahi leta.

Hamare auzaar ke thaile ke liye seekh: **jab keemat ka ek hissa maximum ho aur doosra jod, to unhe ek key me mat milao. Maximum fix karo, aur jod ko optimise karo.**

To theek yahi karte hain, tezi se. Hum halwaiyon par **pahunchne ke kram** me chalte hain. Har kadam par hume "ab tak sab me se `k` sabse kam fees" aur unka jod chahiye. Jab nayi fees aati hai:

1. Use rakhe hue group me push karo, aur jod me jodo.
2. Agar group me ab `k + 1` fees hain, to **sabse mehngi** kabhi phir `k` sabse kam me nahi aa sakti (aage ke kadam sirf aur fees jodte hain). Use hatao, aur ghatao.
3. Agar group me theek `k` fees hain, to abhi ka din `a` sabse der wale din ka ummeedwaar hai: keemat `R · a + sum`.

Kadam 2 ko "sabse badi fees hatao" chahiye: group fees ka **max-heap** hai. Ye pichhle chapter ka "sabse achhe `k` rakho" pattern hai, aur lesson ka "ek key se sort, doosri se heap".

Hatai hui fees phir kabhi kyun nahi chahiye? Jis pal wo jaati hai, group me `k` fees usse chhoti ya barabar hain. Har aage ka kadam sirf fees jodta hai. To wo phir kabhi `k` sabse kam me nahi hogi. Ye pehle jaisa hi exchange argument hai: jo team ise use kare wo ise un `k` sasti fees me se kisi ek se, jo der se nahi aati, badal sakti hai, aur keemat nahi badhegi.

Ek **recap**:

1. Halwaiyon ko pahunchne ke din se sort karo.
2. Us kram me chalo; fees ka max-heap aur unka 64-bit jod rakho.
3. Har fees push karo; agar heap me `k` se zyada hain, sabse mehngi pop karo.
4. Jab heap me theek `k` hon, `R · a + sum` ek ummeedwaar hai. Jawab sabse chhota ummeedwaar hai.

Proof ko teen chhote daavon me likhte hain, kyunki har ek doosri problems me dobara kaam aata hai.

**Daava 1: har team ko ek "din `D` tak sabse saste" wali team barabar ya behtar karti hai.** Koi bhi team `T` lo, aur `D` uska sabse der ka din ho. `T` ka har sadasya din `D` tak pahunchta hai. `T` ki fees ki jagah din `D` tak pahunchne wale **sab** halwaiyon ki `k` sabse kam fees rakho. Fees ka jod sirf ghat sakta hai ya same reh sakta hai, aur nayi team ka sabse der ka din zyada se zyada `D` hai, to kiraya bhi sirf ghat sakta hai ya same reh sakta hai. To nayi team `T` se zyada nahi padti.

**Daava 2: to jawab dinon par ek minimum hai.** Daave 1 se, jawab `R · D + S(D)` ki sabse chhoti value hai, jahan `S(D)` un halwaiyon ki `k` sabse kam fees ka jod hai jinka `a ≤ D`, un dinon `D` par jahan kam se kam `k` halwai pahunch chuke hon. Aisi har value kisi asli team ki keemat ya usse zyada hai, to sabse chhoti theek jawab hai.

**Daava 3: heap sahi palon par `S(D)` rakhta hai.** Din `D` ke aakhri halwai ke baad, heap me `a ≤ D` wale sab ki `k` sabse kam fees hoti hain, kyunki koi fees tabhi pop hoti hai jab usse zyada nahi wali `k` fees pehle se rakhi hon, aur aage ke halwai sirf aur jodte hain. To har din ke aakhri halwai ke baad nikla ummeedwaar theek `R · D + S(D)` hai. Baaki ummeedwaar, usi din ke pehle halwaiyon ke baad wale, kam se kam utne bade hain aur koi nuksaan nahi karte.

Ye raha pseudocode:

```text
sort halwais by arrival day
heap = empty max-heap, total = 0, best = none
for each halwai (a, c) in this order:
    push c, total = total + c
    if size of heap > k:
        total = total - pop the largest
    if size of heap == k:
        best = min(best, R * a + total)
return best
```

Pehle sample par haath se chalate hain, sorted list ke index 0 se. Din se sorted: `(2, 50) (3, 40) (4, 20) (6, 40) (9, 70)`, aur `k = 2`, `R = 10`.

```text
halwai (2, 50):  push 50   total 50    size 1   no candidate
halwai (3, 40):  push 40   total 90    size 2   cost 10 · 3 + 90 = 120    best 120
halwai (4, 20):  push 20   total 110   size 3   pop 50, total 60
                                       size 2   cost 10 · 4 + 60 = 100    best 100
halwai (6, 40):  push 40   total 100   size 3   pop 40, total 60
                                       size 2   cost 10 · 6 + 60 = 120    best 100
halwai (9, 70):  push 70   total 130   size 3   pop 70, total 60
                                       size 2   cost 10 · 9 + 60 = 150    best 100
answer: 100
```

Ye 100 hai, brute force jaisa hi. Din 6 dekho: nayi fees 40 rakhi hui 40 ke barabar hai, aur unme se ek pop hoti hai; farak nahi padta kaunsi. Din 9 dekho: naya halwai turant pop hota hai, kyunki 70 sabse mehngi hai. Uska ummeedwaar, 150, rakhi team `(4, 20)` aur ek 40 se nikalta hai, jisme wo nahi hai. Us team ki asli keemat 150 se kam hai, aur wo apne sabse der wale din par pehle hi gini ja chuki hai. To aise ummeedwaar kabhi asli jawab se neeche nahi hote, aur kabhi galat jeet-te nahi.

Ab jaal `(10, 0) (10, 1) (1, 9)` bhi chalate hain, `k = 2` aur `R = 1`. Sorted: `(1, 9) (10, 0) (10, 1)`.

```text
halwai (1, 9):   push 9    total 9     size 1   no candidate
halwai (10, 0):  push 0    total 9     size 2   cost 10 + 9 = 19    best 19
halwai (10, 1):  push 1    total 10    size 3   pop 9, total 1
                                       size 2   cost 10 + 1 = 11    best 11
answer: 11
```

Din 10 ke pehle ummeedwaar ne fees 9 use ki, kyunki din 10 ka doosra halwai abhi dikha nahi tha. Usi din ke doosre ummeedwaar ne din 10 tak aane wale sab dekhe, aur 11 paaya. Isiliye hum **har** halwai ke baad ummeedwaar dekhte hain, har din ek baar nahi: din ka aakhri halwai us din ke sab dekhta hai.

Aur `(1, 50) (2, 50) (100, 0)`, `k = 2`, `R = 100` ke saath:

```text
halwai (1, 50):  push 50   total 50    size 1
halwai (2, 50):  push 50   total 100   size 2   cost 200 + 100 = 300      best 300
halwai (100, 0): push 0    total 100   size 3   pop 50, total 50
                                       size 2   cost 10000 + 50 = 10050   best 300
answer: 300
```

Aakhir me, doosre sample ki teesri shaadi, `(1, 100) (50, 1) (60, 1)`, `k = 2` aur `R = 1` ke saath, jahan sasta kiraya rukna faydemand banata hai:

```text
halwai (1, 100): push 100  total 100   size 1
halwai (50, 1):  push 1    total 101   size 2   cost 50 + 101 = 151    best 151
halwai (60, 1):  push 1    total 102   size 3   pop 100, total 2
                                       size 2   cost 60 + 2 = 62       best 62
answer: 62
```

Mehnga jaldi wala halwai pehli team me tha, aur do sasti fees pata chalte hi heap ne use bahar kar diya. Kiraye ke das aur din 10 rupaye pade aur fees me 99 bachaye.

**Bacha masla #1: `R · a` me overflow.** `R` `10^6` tak aur `a` `10^9` tak `10^15` dete hain. Java me do `int` ke saath `rent * a` `int` me nikalta hai aur `long` me jaane se **pehle** ghoom jaata hai. Dono ko `long` padho. C aur C++ me `long long` lo. JavaScript me yahan har value `2^53` se neeche rehti hai (isiliye `R ≤ 10^6`), to `Number` exact hai.

**Bacha masla #2: heap ki disha.** Hum **sabse mehngi** fees hatate hain, to ye **max-heap** hai: C++ ka `priority_queue` jaisa hai, Java ka `PriorityQueue` `Collections.reverseOrder()` ke saath, Python ka `heapq` negated fees ke saath.

**Bacha masla #3: din par ties.** Ek hi din ke halwai sorted list me kisi bhi kram me aa sakte hain. Unme se **aakhri** ke baad wala ummeedwaar sab ko dekhta hai, to unke aapsi kram se jawab sahi hi rehta hai.

**Bacha masla #4: pehla ummeedwaar.** `k` halwai dekhne se pehle koi ummeedwaar nahi. `best` ko "kuch nahi" se shuru karo (code me hum -1 lete hain), aur pehla asli ummeedwaar use badal deta hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **pahunchne ke din** se sort karte hain? Haan.
- Kya heap **fees ka max-heap** hai? Haan.
- Kya hum **sirf tab pop** karte hain jab size `k` se aage jaaye? Haan.
- Kya heap me `k` hone ke baad **har** halwai par ummeedwaar lete hain? Haan.
- Kya `R · a` **64 bits** me nikalta hai? Haan.
- Kya `k = n` chalta hai? Haan: kuch pop nahi hota, aur akela ummeedwaar aakhri halwai par hai.
- Kya `k = 1` chalta hai? Haan: heap ab tak ki akeli sabse sasti fees rakhta hai.

[[code-tabs]]

> **Note:** Dekho loop kitna chhota hai: push, shayad pop, shayad ummeedwaar. Asli kaam ye faisla tha ki koi chaalaak akeli key dhoondhne ki jagah **sabse bada din fix karo**. Jab keemat me "max" hissa aur "jod" hissa ho, to max fix karne se ye jaana-pehchana "sabse achhe `k` rakho" pattern ban jaata hai.

> **Note:** Is editorial ke dono galat raaste is problem ke do sabse aam jawab hain, aur dono kai random tests paas karte hain. Chhoti random shaadiyon par brute force har ek ka counter-example seconds me dhoondh leta hai. Do keys wale kisi bhi greedy par bharosa karne se pehle ye aadat banao.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Har halwai ki fees rakhe group me judti hai; jab group `k` se aage jaata hai, sabse mehngi bahar jaati hai; jab theek `k` hon, is din ko sabse der wala maan kar keemat ek ummeedwaar hai.

[[visual:halwai-dry-run]]

### Time complexity kya hai?

Sort `O(n log n)` leta hai. Har fees ek baar push aur zyada se zyada ek baar pop hoti hai, har ek `O(log k)`. Time complexity har shaadi `O(n log n)` hai, aur poori file par `O(N log N)` jahan `N ≤ 10^5`. Hamare 50000-halwai test par ye lagbhag ek million kadam hain, dheeme tareeke ke arabon ke saamne.

### Space complexity kya hai?

Sorted kram ko `O(n)` chahiye, aur heap me zyada se zyada `k + 1` fees: kul `O(n)`.

### Dilchasp observations

- Jawab **dinon** par ek minimum hai, halwaiyon par nahi: sabse bada din fix karna sets ki problem ko ek sweep ki problem bana deta hai.
- Der se aane wale halwai sirf isliye bekaar nahi ki kiraya zyada hai: jab `R` chhota ho, saste halwaiyon ka intezaar jeet-ta hai, jaise doosre sample ke teesre case me.
- Heap me kabhi `k + 1` se zyada fees nahi hoti. Jab `k` chhota ho, har heap kadam chhota hai; jab `k`, `n` ke paas ho, bahut kam pop hote hain.
- Yahi dhaancha kai "ek key ka max plus doosri ka jod" problems hal karta hai. Pichhle chapter ki squad problem me keemat ek **guna** thi, `sum · min`, aur wahi sweep doosri key ko ulta sort karke chala.
- Sweep aage badhne par rakhi fees ka jod sirf **ghat** sakta hai, jabki `R · a` sirf **badh** sakta hai. Jawab wahan hai jahan dono sabse achhe se milte hain, aur sweep bas har milne ka bindu aazmata hai.
- Jin ummeedwaaron me abhi wala halwai nahi, wo nuksaan nahi karte: wo kabhi kisi asli team ki keemat se neeche nahi hote. Unhe allow karna code ko special cases se mukt rakhta hai.

### Aam galtiyan

- **`k` sabse saste rakhna.** Hamare `late` tests saste halwaiyon ko sabse baad me laate hain.
- **`R · a + c` se sort karna.** Hamare `key` tests us key ko sab ke liye lagbhag barabar banate hain, to wo bura chunta hai.
- **`R · a` me overflow.** Hamare boundary tests `R = 10^6` aur `10^9` ke paas ke din lete hain.
- **Min-heap.** Sabse sasti fees pop karna mehngi fees ko team me rakhta hai.
- **Har din sirf ek ummeedwaar.** Tab bhare din ka pehla halwai, baakiyon ke dikhne se pehle, us din ka ummeedwaar tay karta hai. Har halwai ke baad ummeedwaar lena isse bachata hai.
- **Shaadiyon ke beech heap aur jod reset karna bhoolna.** Tab pichhli shaadi ki purani fees nayi team me jud jaati hain.
- **Har ummeedwaar ke liye fees dobara sort karna.** Sahi, par hamare 50000-halwai tests par bahut dheema.

### Hamare tests kaunse edge cases dekhte hain

Bina fees ek halwai, `k = 1`, `k = n`, do barabar halwai, `10^15` ke paas sabse badi keemat, `2147483647` se aage `R · a`, bahut der se aane wala muft halwai, `R · a + c` jaal, sab ek hi din, saari fees 0, aur ek file me `5000` chhoti shaadiyan.

### Interview follow-ups

- "Team print karo." Heap me `(fee, index)` rakho, aur sabse achhe ummeedwaar ka din yaad rakho; phir us din tak aane walon me `k` sabse saste dobara banao.
- "**Kam se kam** `k` halwai rakho." Halwai jodne se keemat kabhi kam nahi hoti: fees kam se kam 0 hai aur sabse der ka din neeche nahi ja sakta. To sabse achhi team me ab bhi theek `k` hain, aur jawab same hai.
- "Kiraya din `S` ke **baad** se roz lagta hai, jab tent lagta hai." `R · max(0, D - S)` lo; sweep nahi badalta.
- "Har halwai ki ek skill bhi hai, aur team ko kul skill kam se kam `X` chahiye." Ye upar se knapsack hai; heap ki trick ab kaafi nahi.
- "Kiraya iski jagah **sabse pehle** rakhe halwai ke aane tak lagta hai." Tab keemat `R · min(a) + sum(c)` hai: din ko sabse der se sabse pehle tak sort karo aur wahi sweep chalao, har kadam par minimum din fix rakh kar.
- "Alag-alag `k` ke kai queries ka jawab do." Persistent ya merge-sort-tree structure har ek ka jawab de sakta hai; interview me ye kehna theek hai ki sweep har query `O(n log n)` hai aur limits poochho.

**Reflection naye idea ko purane se jodta hai: jab keemat ek key ka sabse bada plus doosri ka jod ho, to sabse bade ko sort se fix karo, aur doosri ke sabse achhe heap me rakho; ye lesson ka "ek key se sort, doosri se heap" hai, rating se tasks kholne aur gain se chunne jaisa hi.**
