## Samasya

**Points `0` se `n − 1` ki heights `h` hain. `d` metres ki chadhai ka kharch `d` energy ya ek tow hai; utraai ya seedhi road free hai. `E` energy aur `k` tows ke saath, point `0` se pahunch sakne wala sabse door point print karo, aur `k` tows ke saath aakhri point tak pahunchne ke liye sabse kam energy. `10^5` points tak.**

```text
Input              Output
8 5 1              6 7
3 6 4 5 9 9 7 10
```

Chadhaiyan `3` (0 se 1), `1` (2 se 3), `4` (3 se 4) aur `3` (6 se 7) hain. Ek tow ke saath, point 6 tak ka sabse achha plan `4` wali chadhai ko tow karta hai aur `3 + 1 = 4` energy deta hai, jo 5 me aa jaata hai. Aakhri `3` ki chadhai paid total ko kam se kam `7` bana deti, jo 5 se zyada hai, to Arjun point 6 par ruk jaata hai. Point 7 tak pahunchne ke liye use `11 − 4 = 7` energy chahiye.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai: topic chhupa hai, aur pehla kaam tool dhoondhna hai. Kahani me ek resource hai jo kharch hota hai (energy), thode se free passes hain (tows), aur ek safar hai jisme sirf aage ja sakte hain. Jab thode free passes ab tak dekhe gaye **sabse mehenge** items ko dene hon, to clue hai "ab tak ke `k` sabse bade items rakho", aur ye kaam **heap** ka hai.

> **Note:** Interview me har "limited resources ke saath kitna door ja sakte ho" wale sawaal par pehle poochho: "kya har step par future dekhe bina decide karna hai?", "kya baad me man badal sakte hain?" aur "kya kisi point tak pahunchne ke liye pehle ke saare steps chahiye?". Yahan doosre sawaal ka jawab hi chaabi hai: Arjun asal me road par chunaav nahi kar raha. Hum road ka ek prefix dekhne ke baad uske liye **sabse achha plan** chun rahe hain, to pehle ke chunaav aaram se badal sakte hain.

Statement ko uske **key parts** me todte hain:

- Sirf **chadhaiyon** ka kharch hai. Chadhai wo step hai jisme `h[i + 1] > h[i]`, aur uska size `d = h[i + 1] − h[i]` hai.
- Chadhai **energy** se (theek `d`) ya **ek tow** se (koi bhi size, hamesha ek tow) pay hoti hai.
- Kul milakar zyada se zyada `k` tows, aur kul `E` energy.
- Arjun point `p` tak pahunchta hai agar `0` aur `p` ke beech ki chadhaiyan inse pay ho sakein.
- **Pehla number** aisa sabse bada `p` hai.
- **Doosra number** wo sabse kam energy hai jo `k` tows achhe se use karne par poori road ki har chadhai pay kar de.

Koi bhi logic se pehle, un do functions ka shape likhte hain jinhe hum bharenge:

```python
def furthest_point(h, E, k):
    # h: heights of points 0 .. n-1; E: energy; k: tows
    # return the largest p such that the climbs between 0 and p can be paid
    ...

def least_energy(h, k):
    # return the least energy that pays every climb of the road with k tows
    ...
```

Andar kya jaayega, abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitne points? **1 se `10^5`.**
- Kitni oonchai? **0 se `10^6` metres.** To ek chadhai zyada se zyada `10^6` hai.
- Kitni energy? **0 se `10^12`.** Iske liye 64 bits chahiye.
- Kitne tows? **0 se `n`.**
- Kya road par ek bhi chadhai na ho, aisa ho sakta hai? **Haan.** Tab dono answers aasaan hain: `n − 1` aur `0`.

### Method ke baare me sawaal

- Ek fixed point `p` ke liye sabse achha plan kya hai? **`p` se pehle ki `k` sabse badi chadhaiyon ko tow karo, baaki pay karo.** Tow theek utni energy bachata hai jitni badi chadhai wo dhakta hai, to use sabse badi chadhaiyan dhakni chahiye.
- To kya har `p` ko sort se test kar sakte hain? **Haan, par dheere.** Har point ke liye chadhaiyan dobara sort karna lagbhag `n · n log n` kaam hai.
- Point `p` se point `p + 1` par kya badalta hai? **Zyada se zyada ek nayi chadhai.** `k` sabse badi chadhaiyon ka set zyada se zyada ek item se badalta hai. Jo structure "ab tak ke `k` sabse bade" rakhe aur unme se sabse chhote ko bahar phenk sake, wo theek **size `k` ka min-heap** hai.

### Output ke baare me sawaal

- Kya pehla answer `0` ho sakta hai? **Haan**, agar pehla step chadhai hai, tows nahi hain, aur `E` usse chhota hai.
- Kya pehla answer `n − 1` ho sakta hai? **Haan**, agar har chadhai pay ho sakti hai.
- Doosra answer kitna bada ho sakta hai? Lagbhag `5 · 10^4` chadhaiyan, har ek `10^6` tak: `5 · 10^10` tak. Ye `2^31 − 1` se zyada hai, to **64 bits**.

### Kaunsa tool aur kyun

Clue words the "zyada se zyada `k` free passes" aur "sabse door kahan tak ja sakte ho". Costs ke set par `k` passes ka sabse achha istemaal hamesha "`k` sabse badi costs" hai. Set har step par ek item badhta hai, aur har step ke baad hume uske `k` sabse bade items phir chahiye. Har baar dobara sort bahut slow hai. Ek **min-heap** jo abhi ki `k` sabse badi chadhaiyan rakhta hai, towed chadhaiyon me sabse chhoti turant deta hai, aur wahi akeli chadhai hai jo nayi aane par apna tow kho sakti hai. To tool hai **heap ke saath greedy**, jise ek **exchange argument** sahi saabit karta hai.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
n = 5, E = 3, k = 1, heights 0 9 0 2 3   ->  4 3
```

**Kyun ye example?** Pehli chadhai `9` hai, agli `2` aur `1`. Agar hum tow pehli milne wali chadhai par lagayein, to `9` tow hota hai aur `2 + 1 = 3` pay hota hai: hum point 4 tak pahunchte hain. Yahan ye sahi nikalta hai. Ab agla example dekho.

```text
n = 5, E = 8, k = 1, heights 0 2 0 9 9   ->  4 2
```

**Kyun ye example?** Pehli chadhai `2` hai, doosri `9`. Pehli milne wali chadhai par tow lagane se `9` pay karna padta hai, jo Arjun ki 8 units se zyada hai: wo plan point 2 par ruk jaata hai. Iski jagah **sabse badi** chadhai ko tow karne par sirf `2` pay hota hai aur point 4 tak pahunchte hain. Chadhaiyon ka order tay nahi karega ki tow kise mile; **size** tay karega.

```text
n = 5, E = 0, k = 2, heights 1 2 3 2 5   ->  3 1
```

**Kyun ye example?** Ye doosra sample hai. Bilkul energy nahi. Chadhaiyan `1`, `1` aur `3` hain. Do tows pehli do chadhaiyon ko dhakte hain, aur Arjun point 3 tak pahunchta hai. Aage jaane ke liye use teen me se ek chadhai pay karni hogi; sabse sasti `1` hai, aur uske paas 0 hai. Dhyan do ki point 4 par sabse achha plan `3` aur ek `1` ko tow karta hai, aur doosra `1` pay karta hai: poori road ke liye sabse kam energy `1` hai.

```text
n = 1, E = 0, k = 0, heights 7           ->  0 0
```

**Kyun ye example?** Ek point, koi step nahi. Arjun pehle se aakhri point par hai. Dono loops kuch nahi karte, aur answers `0` aur `0` hain.

Jo dikha wo likh lete hain:

- Ek fixed prefix ke liye sabse achha plan usme ki **`k` sabse badi** chadhaiyon ko tow karta hai. Exchange se proof: agar koi plan chhoti chadhai `a` ko tow karta hai aur badi chadhai `b` pay karta hai, to unhe badalne se (tow `b`, pay `a`) tows utne hi lagte hain aur `b − a ≥ 0` energy bachti hai. Ye tab tak dohraao jab tak tows sabse badi chadhaiyon par na baith jaayein; koi swap plan ko kabhi bura nahi banata.
- To point `p` tak pahunchne ki energy hai: **(`p` se pehle ki chadhaiyon ka sum) minus (unme se `k` sabse badi ka sum)**.
- `p` badhne par ye zaroorat **kabhi kam nahi hoti**. Nayi chadhai ya to towed set me aakar ek chhoti ko bahar dhakelti hai (jo ab pay hoti hai), ya khud pay hoti hai. Dono tarah paid sum kam se kam 0 badhta hai. To pahunch wale points ek prefix `0, 1, ..., far` banate hain, aur hum pehle na pahunch sakne wale point par ruk sakte hain.

### Brute force

Pehla sahi idea observation ko seedha follow karta hai: har point ke liye ab tak ki chadhaiyan sort karo aur `k` sabse badi chhod kar baaki jodo.

```python
def furthest_point(h, E, k):
    far = 0
    for p in range(1, len(h)):
        climbs = sorted((h[i + 1] - h[i] for i in range(p) if h[i + 1] > h[i]), reverse=True)
        if sum(climbs[k:]) <= E:
            far = p
        else:
            break
    return far
```

Ye sahi hai, kyunki ye har prefix ki theek zaroorat nikalta hai. Par ye `n` points me se har ek ke liye `n` tak chadhaiyan sort karta hai: lagbhag `n^2 log n` steps, `n = 10^5` ke liye bahut zyada. Ye hamara **wrong turn** hai: hum sahi idea (sabse badi ko tow karo) rakhte hain par har step par use shuru se dobara nikalte hain. Seekh: jab set ek-ek item se badhe aur uske `k` sabse bade baar-baar chahiye hon, to sort karne ki jagah un `k` items ko heap me rakho.

### Optimal

Ek **min-heap `tows`** rakho un chadhaiyon ka jinke paas abhi tow hai. Point 0 se road par chalo:

1. Seedha ya utraai wala step free hai. Aage badho.
2. Chadhai `d`: use `tows` me push karo (abhi ke liye use tow milta hai).
3. Agar `tows` me ab `k + 1` chadhaiyan hain, ek tow zyada: heap se **sabse chhoti** chadhai pop karo, aur use energy se pay karo: `left −= small`.
4. Agar `left < 0`, to point `i + 1` wala step pay nahi ho sakta. Arjun point `i` par rukta hai.
5. Agar aisa hue bina walk khatam ho, to Arjun point `n − 1` tak pahunchta hai.

Ye brute force jaisa hi kyun hai? Har step ke baad heap me theek ab tak dekhi gayi `k` sabse badi chadhaiyan hoti hain (ya saari, agar wo `k` se kam hain), aur `E − left` baaki saari chadhaiyon ka sum hai. Jab nayi chadhai aati hai, `k` sabse badi ka naya set purana set plus nayi chadhai hai, minus un `k + 1` me sabse chhoti. Wo sabse chhoti min-heap ka top hai. To paid sum hamesha brute force ki zaroorat ke theek barabar hai.

```text
for each step i -> i + 1:
    d = h[i + 1] - h[i]
    if d <= 0: continue                 # free
    push d into tows                    # give it a tow for now
    if size(tows) > k:
        small = pop smallest from tows  # the cheapest towed climb loses its tow
        left -= small                   # and is paid with energy
        if left < 0: return i           # point i + 1 cannot be reached
return n - 1
```

Doosra answer yahi heap idea **poori** road par bina energy limit ke lagata hai: size `k` ka min-heap rakho jisme sabse badi chadhaiyan hon, aur answer hai saari chadhaiyon ka total minus heap ke andar ka total.

Pehla sample haath se chalaate hain, index 0 se. `E = 5`, `k = 1`, heights `3 6 4 5 9 9 7 10`.

| step | d | heap after push | popped and paid | left |
|---|---|---|---|---|
| 0 to 1 | 3 | 3 | none (1 tow allowed) | 5 |
| 1 to 2 | −2 | free | | 5 |
| 2 to 3 | 1 | 1 3 | 1 | 4 |
| 3 to 4 | 4 | 3 4 | 3 | 1 |
| 4 to 5 | 0 | free | | 1 |
| 5 to 6 | −2 | free | | 1 |
| 6 to 7 | 3 | 3 4 | 3 | −2 |

6 se 7 wale step par `left` `−2` ho jaata hai, to Arjun point **6** par rukta hai. 3 se 4 wala step dekho: `4` ki chadhai pehle step ki `3` wali chadhai se tow le leti hai, aur `3` wali chadhai ab pay hoti hai. Asli zindagi me Arjun ko future pata hona chahiye tha; problem me hum sirf har prefix ke liye sabse achha plan chunte hain, aur heap pehle ke chunaav ko badalne deta hai.

Doosre answer ke liye: chadhaiyan `3, 1, 4, 3` hain, total `11`. Size 1 ka heap `4` ke saath khatam hota hai. To poori road ke liye sabse kam energy `11 − 4 = 7` hai. Output `6 7` hai.

### Pehli failure par rukna safe kyun hai

Method pehle us step par lautta hai jahan `left` negative hota hai. Kya ho sakta hai ki Arjun point `p` tak na pahunche par kisi baad ke point `q` tak pahunch jaaye? Formula se check karte hain. Prefix ki zaroorat uski chadhaiyon ka sum minus uski `k` sabse badi chadhaiyon ka sum hai. Ek prefix se lambe prefix par jaane se sirf chadhaiyan **judti** hain. Set me chadhai `d` jodne se zaroorat do me se ek amount se badalti hai:

- agar `d` naye `k` sabse badon me nahi hai, to zaroorat `d` se badhti hai;
- agar `d` sabse chhoti towed chadhai `s` ko bahar dhakelti hai, to zaroorat `s` se badhti hai.

Dono kam se kam 0 hain. To lambe prefix ki zaroorat kabhi chhoti nahi hoti, aur agar point `p` pahunch se bahar hai, to har baad ka point bhi bahar hai. Yahi **monotone** property ek left-to-right walk ko sawaal ka jawab dene deti hai. Jo problems milti-julti dikhti hain par ye property kho deti hain (jaise jab utraai energy wapas de), unhe alag method chahiye.

### Doosra answer, step by step

`leastEnergy` wahi idea bina energy limit ke chalata hai. Pehle sample ke liye, `k = 1` ke saath:

| climb | heap after push | popped | total | kept |
|---|---|---|---|---|
| 3 | 3 | none | 3 | 3 |
| 1 | 1 3 | 1 | 4 | 3 |
| 4 | 3 4 | 3 | 8 | 4 |
| 3 | 3 4 | 3 | 11 | 4 |

Answer `total − kept = 11 − 4 = 7` hai. Heap akeli sabse badi chadhai, `4`, ke saath khatam hota hai, jo theek wahi chadhai hai jise ek tow ko dhakna chahiye.

## Code likho

Code me plan:

1. `n`, `E`, `k` aur heights padho. `E` aur har sum ko 64 bits me rakho.
2. `furthestPoint`: upar jaise min-heap ke saath steps par chalo. Pehle negative `left` par `i` lautao, warna `n − 1`.
3. `leastEnergy`: zyada se zyada size `k` ke naye min-heap ke saath steps par phir chalo. `total` (saari chadhaiyan) aur `kept` (heap ki chadhaiyan) ko 64-bit sums rakho. `total − kept` lautao.
4. Dono numbers ek line par print karo.

Har language me kuch details zaroori hain:

- **`k = 0`** bina kisi special case ke chalta hai: har chadhai push hote hi pop hoti hai, to poori pay hoti hai.
- **`left` negative** sirf ek baar ho sakta hai: usi pal hum lautte hain. `left < 0` check karo, `left <= 0` nahi: poori energy theek kharch karna allowed hai.
- C++ me min-heap `priority_queue<long long, vector<long long>, greater<long long>>` hai; default `priority_queue` **max**-heap hai. Java me `PriorityQueue<Long>` pehle se min-heap hai. C aur JavaScript ki standard library me heap nahi hai, to reference ek chhota heap likhta hai.
- Utraai wala step `d < 0` deta hai. Use skip kiya jaata hai; wo energy wapas **nahi** jodta. Neeche utarne se Arjun refill nahi hota.

### Heap sahi chadhaiyan kyun rakhta hai: invariant

Maan lo `S` ab tak dekhi gayi chadhaiyan hain. Har step ke baad invariant ye hai:

- `tows` me `S` ki `min(k, |S|)` sabse badi chadhaiyan hain;
- `E − left` `S` ki baaki saari chadhaiyon ka sum hai.

Shuru me `S` khaali hai, heap khaali hai aur `E − left = 0`: sach. Maan lo ye sach hai aur nayi chadhai `d` aati hai. Agar `|S| < k`, to nayi chadhai heap me judti hai aur kuch pay nahi hota: ab bhi sach. Warna heap me `k` sabse badi thi; `S ∪ {d}` ki `k` sabse badi wo `k` plus `d` hain, minus `k + 1` me sabse chhoti. `d` push karna aur minimum pop karna theek yahi karta hai, aur popped chadhai paid side me chali jaati hai. To invariant har step ke baad sach rehta hai, aur `E − left` hamesha prefix ki theek sabse kam energy hai. Method ka poora proof yahi hai.

### Ek aur wrong turn: paid chadhaiyon ka max-heap

Kuch log iski jagah **paid chadhaiyon ka max-heap** rakhte hain, aur energy khatam hone par sabse badi paid chadhai ko "tow de dete hain". Ye bhi chalta hai, par tabhi jab wo dhyan se ginein ki kitne tows bache hain aur kabhi ek tow do baar na dein. Ye bhoolna aasaan hai ki jis chadhai ko pehle se tow mila hai use dobara nahi ginna. Towed chadhaiyon ka min-heap simple hai: uska size hi istemaal me tows ki ginti hai, to tow ki ginti `size > k` se muft me check ho jaati hai.

### Har language me heap calls

Har reference me wahi teen heap operations alag naamon se aate hain:

| operation | Python `heapq` | C++ | Java |
|---|---|---|---|
| chadhai jodo | `heappush(tows, d)` | `tows.push(d)` | `tows.add(d)` |
| sabse chhoti dekho | `tows[0]` | `tows.top()` | `tows.peek()` |
| sabse chhoti hatao | `heappop(tows)` | `tows.top(); tows.pop()` | `tows.poll()` |

C++ me `pop()` kuch nahi lautata, to code pehle `top()` padhta hai aur phir `pop()` bulata hai. Java me `poll()` hatayi gayi value turant lautata hai. Python me `heapq` ek saadi list par kaam karta hai, aur sabse chhota item hamesha index 0 par hota hai.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ghat-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- Sirf neeche jaati road: `n − 1` aur `0`.
- `k ≥` chadhaiyon ki ginti: `n − 1` aur `0`, kisi bhi `E` ke liye.
- `k = 0`: Arjun bas har chadhai order me pay karta hai; pehla number wo aakhri point hai jiske baad chadhaiyon ka running sum `E` paar karta hai, aur doosra number saari chadhaiyon ka sum hai.
- Pehle step par chadhai ke saath `E = 0` aur `k = 0`: `0`, aur saari chadhaiyon ka sum.

### Doosra hand run: doosra sample

`n = 5`, `E = 0`, `k = 2`, heights `1 2 3 2 5`.

| step | d | heap after push | popped and paid | left |
|---|---|---|---|---|
| 0 to 1 | 1 | 1 | none | 0 |
| 1 to 2 | 1 | 1 1 | none | 0 |
| 2 to 3 | −1 | free | | 0 |
| 3 to 4 | 3 | 1 1 3 | 1 | −1 |

Arjun point **3** par rukta hai. Poori road ke liye chadhaiyan `1, 1, 3` hain, total `5`; do sabse badi `3` aur `1` hain, to sabse kam energy `5 − 4 = 1` hai. Output `3 1` hai. Dhyan do ki jab tak tows chalte hain, energy limit `E = 0` use nahi rokti.

### Code ko khud test karna

Submit karne se pehle ek chhota plan jo is problem ke zyaadatar bugs pakadta hai:

1. Dono samples chalao. Wo beech me rukna aur `E = 0` test karte hain.
2. Bina chadhai ki road banao, jaise `5 4 4 2 0`: dono loops kuch nahi karte, aur output `4 0` hai.
3. Aisi road banao jisme `k` chadhaiyon ki ginti se bada ho: kuch pop nahi hota, aur output `n − 1` aur `0` hai.
4. Upar wale section se brute force likho aur 12 points tak ki kuch sau random roads par use apne heap code se compare karo. Koi fark ek chhoti road dikhata hai jise haath se debug kar sako.
5. `10^5` points ki ek road banao jisme `h` `0` aur `10^6` ke beech badalta rahe. Ye speed aur 64-bit sum ek saath check karti hai.

### Kitna fast kaafi hai?

| Method | Work for `n = 10^5` | Time |
|---|---|---|
| har point par dobara sort | lagbhag `n^2 log n`, `10^11` se zyada | minutes |
| size `k` ka min-heap | lagbhag `n log k`, lagbhag `2 · 10^6` | kuch ms |

### Time aur space

Time complexity dono walks me se har ek ke liye **`O(n log k)`** hai: har chadhai ek baar push aur zyada se zyada ek baar pop hoti hai, aur heap me kabhi `k + 1` se zyada items nahi hote. `k ≤ n` ke saath ye zyada se zyada `O(n log n)` hai. Heap ke liye extra space **`O(k)`** hai.

Brute force ka time `O(n^2 log n)` hai.

### Observations

- **`k` free passes ka sabse achha istemaal `k` sabse badi costs par hai.** Exchange argument ise ek line me saabit karta hai: tow ko chhoti chadhai se badi par le jaane me kabhi energy nahi lagti.
- **Zaroorat sirf badhti hai.** Isse pahunch wale points ek prefix bante hain, to hum pehli failure par ruk sakte hain. Iske bina pehli failure ka matlab ant nahi hota.
- **Rakhe gaye items ka min-heap.** `k` sabse bade rakhne ke liye aisa heap lo jiska top unme **sabse chhota** ho, kyunki wahi bahar dhakela jaata hai.
- **Plan chunna aur cycle chalana ek baat nahi.** Hum poora prefix ek saath dekhte hain, to pehle ki chadhai baad me apna tow kho sakti hai. Heap us badlaav ko sasta banata hai.

### Aam galtiyan

- **Pehli milne wali `k` chadhaiyon ko tow karna.** Ye sizes ko nazar-andaaz karta hai. Jis test me badi chadhaiyan der se aati hain wo ise pakadta hai.
- **Min-heap ki jagah max-heap** (C++ ka default `priority_queue`). Tab sabse badi chadhai pehle tow khoti hai: bilkul ulta.
- **`int` sums.** Doosra answer lagbhag `5 · 10^10` tak ja sakta hai. Saw-tooth tests ise pakadte hain.
- **Utraai wale step par energy wapas jodna.** Utraai free hai, par refill nahi.
- **`left < 0` ki jagah `left <= 0`.** Theek saari energy kharch karna allowed hai.
- **Har point par dobara sort.** Sahi, par `O(n^2 log n)`. Hamara anti test `10^5` points ki lambi road hai.

### Test kiye gaye edge cases

- `n = 1`; bina chadhai ki road; poori tarah seedhi road.
- `k = 0` aur `k = n`.
- `E = 0`, aur `E` poori road ki zaroorat ke theek barabar, aur usse ek kam.
- Sabse badi chadhaiyan pehle, aur bilkul aakhir me ek bahut badi chadhai.
- Badi saw-tooth chadhaiyon wali `10^5` points ki lambi roads, jahan doosra answer `2^31` paar karta hai.

### Interview follow-ups

- **"`E` ki bahut si values ka jawab ek saath do."** Har prefix ki zaroorat ek non-decreasing list hai; use heap se ek baar nikaalo, phir har `E` ka jawab us list par binary search se do.
- **"Tows sirf kisi size `T` tak ki chadhaiyan dhak sakte hain."** Tab `T` se badi chadhai pay karni hi padegi; sirf `T` tak ki chadhaiyan tows ke liye ladti hain, aur wahi heap un par kaam karta hai.
- **"Utraai par energy wapas milti hai."** Tab zaroorat monotone nahi rehti, aur pehli failure par rukna galat hai; problem running balance ke saath reachability ka sawaal ban jaati hai.
- **"Har tow ki ek keemat hai, aur tows ka bhi budget hai."** Tab tow free nahi rehta, aur tow aur energy ke beech chunaav dono keemton par depend karta hai; achha jawab pehle poochhta hai ki kya tow hamesha us chadhai se sasta hai jise wo badalta hai.
- **"Kya heap ke bina kar sakte ho?"** Answer `p` par binary search, aur har guess ke liye `p` se pehle ki chadhaiyan sort karo: `O(n log^2 n)`. Ye bhi kaafi fast hai, aur interview me achha doosra jawab hai.

**Reflection: jab `k` free passes badhti list ke sabse mehenge items ko dene hon, un `k` items ko min-heap me rakho aur jo bahar gire use pay karo; exchange argument chunaav ko saabit karta hai, aur heap use sasta banata hai.**
