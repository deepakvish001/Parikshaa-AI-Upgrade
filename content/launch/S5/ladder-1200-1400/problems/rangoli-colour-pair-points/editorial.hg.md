## Samasya

**Dots `R`, `G`, `Y`, `B` ki ek strip `s`. Do padosi dots `RG` hatane par `x` milta hai, `GR` hatane par `y`; strip sikud kar judti hai, aur `Y` aur `B` kabhi nahi hatte aur apne dono taraf ko alag rakhte hain. Sabse bada kul points print karo. `5 · 10^5` dots tak, points `10^9` tak.**

```text
Input          Output
5 3            18
GRGRRGBRG
```

`RG` 5 deta hai aur `GR` 3, to hum pehle `RG` pairs saaf karte hain. `B` ke left dots `GRGRRG` hain: jagah 1 aur 2 ka `RG` jaata hai, phir jagah 4 aur 5 ka `RG`, aur `GR` bachta hai. `B` ke right `RG` jaata hai. Ye teen `RG` pairs hain, `15` points. Bacha `GR` 3 aur deta hai: `18`.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai, to pehle pata lagate hain ki ye kis tarah ki problem hai. Hum **padosi pairs** hataate hain aur strip **sikud kar judti** hai: ye **stack** problem ka classic shape hai, jaise matching brackets hatana. Naya hissa chunaav hai: alag keemat wale do tarah ke pairs, aur ek tarah ko hatana doosri tarah ke mauke mita ya bana sakta hai. Ek fixed order me liya gaya chunaav, jo plans compare karke safe saabit ho, **exchange argument wala greedy** hai.

> **Note:** Interview me har "points ke liye padosi pairs hatao" wale sawaal par pehle poochho: "kya baaki letters hat sakte hain, ya wo rokte hain?", "kya hatane ka order baad me mumkin cheezein badalta hai?" aur "kya total bada ho sakta hai?". Yahan: wo rokte hain, haan, aur haan (`2^31` se aage).

Statement ko uske **key parts** me todte hain:

- Pair do aise dots hain jo **abhi ki strip** me padosi hain.
- `RG` (laal phir hara) `x` deta hai; `GR` (hara phir laal) `y` deta hai. Do letters ka order maayne rakhta hai.
- Hatane ke baad strip **sikud kar judti** hai, to naye padosi aate hain.
- `Y` aur `B` kabhi nahi hatte. Unke paar kabhi pair nahi ban sakta, to wo strip ko **independent blocks** me kaat dete hain.
- Hume **sabse bada total** chahiye. Jaldi rukna allowed hai, par har pair positive points deta hai, to jaldi rukna kabhi madad nahi karta.

Koi bhi logic se pehle, un functions ka shape likhte hain jinhe hum bharenge:

```python
def remove_pairs(s, a, b):
    # remove every "ab" pair you can in one left-to-right pass
    # return (dots left, number of pairs removed)
    ...

def best_points(s, x, y):
    # the largest total of points for the strip s
    ...
```

Andar kya jaayega, abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Strip kitni lambi? **1 se `5 · 10^5` dots.**
- `x` aur `y` kitne bade? **1 se `10^9`.** Dono positive.
- Kaunse letters? **Sirf `R`, `G`, `Y`, `B`.**
- Kya `x` `y` ke barabar ho sakta hai? **Haan.** Tab order maayne nahi rakhta.

### Method ke baare me sawaal

- Kya hatane ka har order try kar sakte hain? **Nahi.** 40 dots ki strip ke bhi bahut bade number me orders hain.
- Kya "best pair dhoondho, hatao, phir dhoondho" simulate kar sakte hain? **Sahi order ke liye sahi hai, par slow**: string ke beech se har search aur har removal `O(n)` hai, aur `n / 2` removals ho sakte hain.
- Kya koi fixed order hamesha best hai? **Haan: pehle zyada dene wali tarah ke saare pairs hatao, phir doosri tarah ke saare.** Hum ise saabit karenge.
- "Saare `RG` pairs" jaldi kaise hatayein? **Stack se**, ek pass me: har dot push karo; agar top `R` hai aur naya dot `G`, to iski jagah pop karo. Matching brackets bilkul aise hi hatte hain.

### Output ke baare me sawaal

- Total kitna bada ho sakta hai? `10^9` points ke zyada se zyada `2.5 · 10^5` pairs: `2.5 · 10^14`. **64 bits.**
- Agar koi pair hat na sake to? **`0`** print karo.

### Kaunsa tool aur kyun

Clue tha "padosi pairs gayab hote hain aur strip sikud kar judti hai". **Stack** sikud kar judne ko muft me sambhalta hai: stack ka top hamesha saaf strip me current dot ke theek left wala dot hai. Doosra clue tha "alag points wale do tarah ke pairs": ek **greedy** jo pehle behtar tarah ke saare leta hai, aur ek **exchange argument** jo dikhata hai ki koi plan isse behtar nahi kar sakta. Tool hai **stack plus greedy**, wahi jodi jo bracket problems me milti hai, chunaav ke ek twist ke saath. Heap ki zaroorat nahi, kyunki hatane ka order pair ki tarah se tay hota hai, kisi badalti value se nahi.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
x = 3, y = 7, strip RGRGRG             ->  17
```

**Kyun ye example?** Ye doosra sample hai. Yahan `GR` zyada deta hai. Pehle `RG` pairs hatane se teeno nikal jaate hain: `9` points. Pehle `GR` pairs hatane se andar ke do nikalte hain, pehle aur doosre `GR` ke jaane ke baad `RGRGRG` `RG` ban jaata hai, aur phir wo aakhri `RG` 3 deta hai: `7 + 7 + 3 = 17`. Jo solution hamesha pehle `RG` hatata hai wo `9` print karta hai.

```text
x = 5, y = 5, strip RGYGR              ->  10
```

**Kyun ye example?** `Y` strip ko `RG` aur `GR` me baantta hai. Har aadha ek pair deta hai: `10` points. Wall maayne rakhti hai chahe yahan answer na badle; agla example aisi strip dikhata hai jahan badalta hai.

```text
x = 1, y = 1, strip RYG                ->  0
```

**Kyun ye example?** Laal aur hara padosi nahi hain, aur unhe kabhi padosi nahi banaya ja sakta, kyunki `Y` rehta hai. Answer `0` hai. Jo solution baaki rangon ko nazar-andaaz karta hai wo `1` print karta hai.

```text
x = 10^9, y = 10^9, strip RG repeated 2.5 · 10^5 times   ->  2.5 · 10^14
```

**Kyun ye example?** Total `2^31` se bahut aage hai. 32-bit arithmetic me ye ghoom jaata hai.

Jo dikha wo likh lete hain:

- **Blocks independent hain.** `Y` aur `B` kabhi hilte ya gayab nahi hote, to unke beech `R` aur `G` ka block ek alag puzzle hai. Total saare blocks ka sum hai.
- **Ek block me pairs ki ginti fixed hai.** Maan lo block me `r` laal aur `g` hare hain. Jab tak dono rang bache hain, kahin na kahin ek laal aur ek hara padosi hain (laalon ki run ko haron ki run se milna hi hai), to ek pair hat sakta hai. To jaldi na rukne wala har plan theek `min(r, g)` pairs hatata hai, aur har pair kam se kam 1 deta hai, to best plan kabhi jaldi nahi rukta.
- **Sirf tarahon ka mishran badal sakta hai.** Agar un `min(r, g)` pairs me se `k` behtar tarah ke hain, to total `k · high + (min(r, g) − k) · low` hai. Kyunki `high ≥ low`, bada `k` kabhi bura nahi. To hume **behtar tarah ke sabse zyada mumkin pairs** chahiye.

### Brute force

Pehla sahi idea hatane ka har order try karta hai, dekhi hui strips yaad rakh kar:

```python
from functools import lru_cache

def best_points(s, x, y):
    @lru_cache(maxsize=None)
    def best(t):
        res = 0
        for i in range(len(t) - 1):
            if t[i] == "R" and t[i + 1] == "G":
                res = max(res, x + best(t[:i] + t[i + 2:]))
            elif t[i] == "G" and t[i + 1] == "R":
                res = max(res, y + best(t[:i] + t[i + 2:]))
        return res
    return best(s)
```

Ye sahi hai, par jin alag strips tak ye pahunch sakta hai unki ginti lambai ke saath bahut tezi se badhti hai. Ye 12 dots ke liye chalta hai, `5 · 10^5` ke liye nahi. Ye sirf chhote tests par fast method check karne ke kaam ka hai.

Ek doosra, kaafi tez wrong turn sahi order ko shabdashah follow karna hai: string search se pehla `RG` dhoondho, use erase karo, aur phir shuru se dhoondho. Har search aur har erase `O(n)` le sakta hai, aur `2.5 · 10^5` removals ho sakte hain: `RRR...GGG` jaisi strip par lagbhag `10^11` steps. Ye hamara **wrong turn** hai: order sahi hai, par har removal string dobara banata hai. Seekh: jab pairs gayab hon aur strip sikud kar jude, scan karte hue stack ko judne ka kaam karne do.

### Optimal

Maan lo `RG` zyada deta hai (`x ≥ y`); doosra case letters badal kar wahi hai.

1. **Pehla pass**: strip ko stack ke saath scan karo. Har dot push karo; par agar top `R` hai aur dot `G`, to iski jagah `R` pop karo aur ek `RG` pair gino.
2. **Doosra pass**: stack par bache dots ko (order me) usi tarah scan karo, ab `GR` pairs hatate hue.
3. Total `(RG count) · x + (GR count) · y` hai.

```text
remove_pairs(s, a, b):
    stack = [], removed = 0
    for c in s:
        if stack not empty and top(stack) == a and c == b:
            pop(stack); removed += 1          # the pair "ab" vanishes, the strip closes up
        else:
            push(stack, c)
    return stack, removed

best_points(s, x, y):
    if x >= y: rest, k1 = remove_pairs(s, R, G); _, k2 = remove_pairs(rest, G, R); return k1*x + k2*y
    else:      rest, k1 = remove_pairs(s, G, R); _, k2 = remove_pairs(rest, R, G); return k1*y + k2*x
```

Stack **jitne ho sake utne `RG` pairs** kyun hatata hai? `R` ko khulta bracket, `G` ko band hota bracket, aur `Y`, `B` ko walls padho. `RG` pairs hatana bilkul matched brackets hatana hai, aur stack pass har `G` ko usse pehle ke sabse paas ke abhi khule `R` se milata hai. Koi bhi plan jo `RG` pairs hatata hai wo laalon ko baad ke haron se milata hai, aur pairs kabhi cross nahi karte: agar do pairs cross karte, to ek ke andar ke dots doosre ke dots ke beech tab bhi baithe hote jab wo hataya gaya. Aise non-crossing set me block ke har prefix me band hue haron ki ginti ab tak khule laalon se zyada nahi ho sakti. Stack ka bracket matching theek us seema tak pahunchta hai, to koi plan pehle pass se zyada `RG` pairs nahi hata sakta.

Doosra pass baaki sab kyun hata sakta hai? Pehle pass ke baad block ke andar koi `RG` nahi bachta, to jo bacha uska har block `GG...GRR...R` jaisa dikhta hai: pehle saare hare, phir saare laal. Us seema ke paar har `GR` ek ke baad ek hat sakta hai, jab tak ek rang khatam na ho. Ye `min(r − k, g − k) = min(r, g) − k` pairs hain: bache hue saare pairs. To greedy ek saath best `k` aur poora `min(r, g)` paata hai, aur upar ke observations se yahi best total hai.

Pehla sample haath se chalaate hain, index 0 se. `x = 5`, `y = 3`, strip `GRGRRGBRG`. Pehla pass, `RG` hatate hue:

| place | dot | stack before | action | stack after | RG count |
|---|---|---|---|---|---|
| 0 | G | | push | G | 0 |
| 1 | R | G | push | G R | 0 |
| 2 | G | G R | top R, dot G: pop | G | 1 |
| 3 | R | G | push | G R | 1 |
| 4 | R | G R | push | G R R | 1 |
| 5 | G | G R R | top R, dot G: pop | G R | 2 |
| 6 | B | G R | push | G R B | 2 |
| 7 | R | G R B | push | G R B R | 2 |
| 8 | G | G R B R | top R, dot G: pop | G R B | 3 |

`G R B` par doosra pass, `GR` hatate hue: `G` push hota hai, phir `R` top `G` se milta hai: ek `GR` pair. `B` push hota hai. Total `3 · 5 + 1 · 3 = 18`.

Jagah 6 dekho: `B` kisi bhi dot ki tarah stack par jaata hai, aur top par baithta hai. Agle `R` aur `G` uske upar pair bante hain. `B` khud kabhi kisi se nahi milta, to uske paar kuch pair nahi ban sakta: wall stack me muft me ban jaati hai.

### Teesra wrong turn: jo pair pehle dikhe wahi lo

Ek swabhavik plan hai ek baar scan karna aur **koi bhi** pair dikhte hi hatana, `RG` ho ya `GR`. Ye bhi stack use karta hai, aur poore `min(r, g)` pairs hatata hai, par tarahon ka mishran kismat par chhod deta hai. `RG` ke liye `x = 2` aur `GR` ke liye `y = 1` ke saath `RRRGGGRRR` lo. Block me 6 laal aur 3 hare hain, to kisi bhi poore plan me 3 pairs hatte hain. Pehle `RG` hatana teeno haron ko unse pehle ke laalon se milata hai: `3 · 2 = 6`. Jo pair pehle dikhe wahi hatana bhi wahan chal jaata hai. Par usi keemat ke saath `GRG` lo. Scan pehle `GR` se milta hai aur use 1 point ke liye hatata hai, aur aakhri `G` ke liye koi nahi bachta: total 1. Pehle `RG` hatana `R` ko aakhri `G` ke saath 2 points ke liye leta hai, aur pehla `G` akela rehta hai: total 2. Seekh: jab do tarah alag points dein, to tarahon ka order ek faisla hona chahiye, scan ka sanyog nahi.

### Ek block par passes ka order

Dekhte hain `RRRGGGRRR` par pehla chunaav kitna maayne rakhta hai:

```text
x = 2 (RG), y = 1 (GR):  RG first -> 3 RG pairs = 6, nothing left that pairs      total 6
x = 1 (RG), y = 2 (GR):  GR first -> 3 GR pairs = 6, then 0 RG pairs              total 6
x = 1 (RG), y = 2 (GR):  RG first by mistake -> 3 RG pairs = 3                   total 3
```

Block symmetric hai: teen hare jinke dono taraf laal hain. Jo bhi tarah zyada de, greedy teeno pairs us tarah ke bana sakta hai, kyunki har hare ke left me ek laal (`RG` ke liye) aur right me ek laal (`GR` ke liye) hai. Galat order aadhe points chhod deta hai. Bina aisi symmetry wali strips par fark chhota ho sakta hai, par kabhi greedy ke khilaaf nahi.

### Doosra pass kya dekhta hai

Pehla pass har `RG` hata de, to bache hue ka har block me koi laal seedhe hare se pehle nahi hota, to uska shape `GG...GRR...R` hai: kuch hare, phir kuch laal. Doosra pass phir seema par `GR` pairs ek ke baad ek hatata hai: aakhri hara pehle laal ke saath, phir agle, jab tak ek rang khatam na ho. Pehle sample me `B` ke left ka block `GR` par khatam hota hai aur ek `GR` pair deta hai; `B` ke right ka block khaali khatam hota hai. Doosra pass chhota aur saada hai kyunki pehle pass ne har block ko pehle hi shape de diya.

### Pehle sample ki tasveer

Jagah 6 ka `B` strip ko do blocks me kaatta hai. Har block akele hal hota hai, aur totals judte hain.

```text
place      0 1 2 3 4 5 6 7 8
dot        G R G R R G B R G
block      [--- first ---] | [2nd]
RG pass    . x x . x x   | x x      (x = swept as RG)
left       G       R       |          the first block leaves "G R", the second nothing
GR pass    x       x                (one GR pair from the first block)
```

Pehle block me 3 laal aur 3 hare hain: 3 pairs, unme do `RG` aur ek `GR`. Doosre block me ek laal aur ek hara hai: 1 pair, `RG`. Kul 3 `RG` aur 1 `GR`, jaisa hand run ne paaya.

### Exchange argument, shabdon me

Koi bhi best plan lo. Maan lo wo greedy se kam behtar-tarah pairs hatata hai. Dono plans har block me theek `min(r, g)` pairs hatate hain, to best plan **zyada** buri-tarah pairs hatata hai. Tab uska total `k' · high + (m − k') · low` hai jahan `k' < k`, jo greedy ke `k · high + (m − k) · low` se zyada nahi, kyunki buri tarah se behtar tarah me le jaaya gaya har pair `high − low ≥ 0` kamaata hai. To greedy kabhi best plan se bura nahi, matlab wo khud ek best plan hai. Har exchange argument ka yahi shape hai: best plan ko greedy se compare karo, aur dikhao ki best plan ko greedy ki taraf badalna kabhi nuksaan nahi karta.

## Code likho

Code me plan:

1. `x`, `y` aur strip padho.
2. Tay karo ki kaunsa pair zyada deta hai. Strip par us pair ke liye `remove_pairs` chalao, phir bache hue par doosre pair ke liye.
3. 64 bits me `k1 · high + k2 · low` print karo.

Har language me kuch details zaroori hain:

- **Stack khud string ho sakta hai.** C rakhe gaye dots ko ek index `top` ke saath usi array me wapas likhta hai; C++ `string` ko stack ki tarah use karta hai; Java `StringBuilder`; Python aur JavaScript list.
- **Baaki rang push hote hain, skip nahi.** `Y` aur `B` ko push karna unhe walls ki tarah rakhta hai. Unhe skip karna un dots ko jod dega jo padosi nahi hain.
- **64-bit totals**: C aur C++ me `long long`, Java me `long`. JavaScript Numbers `2^53` tak exact hain, aur yahan sabse bada total `2.5 · 10^14` hai.
- **Ties `x == y`**: koi bhi order chalta hai; code pehle `RG` leta hai.
- **Strip padhna**: ye `5 · 10^5` letters tak ka ek token hai. C ise `scanf` me width limit ke saath padhta hai; Java poori line `BufferedReader` se padhta hai.

### Stack wali strip hi saaf strip kyun hai

Pass ke har pal stack theek wahi strip rakhta hai jo ab tak padhe dots se ek-ek karke pairs hatane par milti, har pair ko dikhte hi hata kar. Jab agla dot aata hai, wo stack ke top ke bagal me girta hai, kyunki unke beech ka sab saaf ho chuka hai. To "stack ka top" matlab "abhi ki strip me mere left wala dot", aur isi liye har dot par ek comparison kaafi hai.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rangoli-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- Sirf ek rang wali strip: `0`.
- Kisi bhi `x`, `y` ke saath `RG`: `x`. `GR`: `y`.
- `RGR`: ek pair; `x` aur `y` me jo behtar ho.
- `r` laal aur `g` hare wali strip, koi aur rang nahi: theek `min(r, g)` pairs, to answer `min(r, g) · low` aur `min(r, g) · high` ke beech hai.

### Doosra hand run: doosra sample

`x = 3`, `y = 7`, strip `RGRGRG`. Ab `GR` zyada deta hai, to pehla pass `GR` hatata hai:

| place | dot | stack before | action | stack after | GR count |
|---|---|---|---|---|---|
| 0 | R | | push | R | 0 |
| 1 | G | R | push | R G | 0 |
| 2 | R | R G | top G, dot R: pop | R | 1 |
| 3 | G | R | push | R G | 1 |
| 4 | R | R G | top G, dot R: pop | R | 2 |
| 5 | G | R | push | R G | 2 |

`R G` par doosra pass ek `RG` hatata hai. Total `2 · 7 + 1 · 3 = 17`. Strip me 3 laal aur 3 hare hain, to kisi bhi poore plan me 3 pairs hatte hain; greedy unme do ko mehengi tarah ka banata hai, aur koi plan teeno ko mehenga nahi bana sakta: aakhri `G` ke baad koi laal nahi, to wo sirf kisi `RG` pair ka hissa ban sakta hai.

### Code ko khud test karna

1. Dono samples chalao. Wo strip ke beech ki wall aur `GR` ke zyada dene wala case test karte hain.
2. Memoised brute force likho aur use apne stack code se 12 tak dots wali kuch sau random strips par compare karo, chaaron rangon ke saath, aur `x < y`, `x > y` aur `x == y` ke saath.
3. `RRRGGGRRR` jaisi strips use karo, jahan pehli tarah ka chunaav sabse zyada maayne rakhta hai.
4. `10^9` points ke saath `5 · 10^5` dots ki ek badi strip banao: ye speed aur 64-bit total ek saath check karti hai.

### Kitna fast kaafi hai?

| Method | Work for `5 · 10^5` dots | Time |
|---|---|---|
| hatane ka har order | anginat | kabhi nahi |
| baar-baar dhoondho aur erase | lagbhag `10^11` | minutes |
| do stack passes | `10^6` steps | kuch ms |

### Contest me clue padhna

Kahani letters, motiyon, brackets ya train coaches ki ho sakti hai. Jo sanket same rehte hain: **padosi pairs gayab hote hain**, **sequence sikud kar judta hai**, aur **alag values wale do tarah ke pairs** hain. Jab ye dikhein, socho "judne ke liye stack, chunaav ke liye pehle behtar tarah", aur phir exchange argument check karo: kya dono tarah hamesha positive hain, aur kya pairs ki kul ginti fixed rehti hai? Agar values negative ho sakti, to jaldi rukna faayde ka ho sakta, aur problem badal jaati.

### Time aur space

Time complexity **`O(n)`** hai: do passes, har ek har dot ko zyada se zyada ek baar push aur pop karta hai. Stack ke liye extra space **`O(n)`** hai.

Dhoondho-aur-erase simulation `O(n^2)` hai.

### Observations

- **Sikud kar judna ek stack hai.** Jab padosi gayab hon aur dono taraf judein, stack ka top hamesha abhi ka left padosi hai.
- **Walls problem ko baantti hain.** Kabhi na gayab hone wale letters strip ko independent blocks me kaatte hain, aur stack unhe bas rakh kar unka sammaan karta hai.
- **Jo nahi badal sakta use fix karo, jo badal sakta hai use optimise karo.** Har block me pairs ki ginti `min(r, g)` par fixed hai; sirf do tarahon ka bantwara badal sakta hai, to greedy behtar tarah ko maximise karta hai.
- **Bracket matching ek tarah ke sabse zyada pairs ginti hai.** Stack pass "ye letter, phir wo letter" ke liye standard maximum matching hai.
- **Greedy ko sabse chhoti strips par test karo.** `GRG` aur `RGR` teen letters lambe hain aur pehle hi dikha dete hain ki tarahon ka order sahi hai ya nahi. 6 letters tak ki saari strips par brute force aise cases ek second me dhoondh leta hai.

### Aam galtiyan

- **Hamesha pehle `RG` hatana**, jab `GR` zyada de tab bhi.
- Baaki rangon ko walls ki tarah stack par rakhne ki jagah **unhe skip karna**.
- **`int` totals**: `10^9` points ke `2.5 · 10^5` pairs `2^31` ko kai guna paar karte hain.
- Har removal ke baad **string dobara dhoondh kar pairs hatana**: `O(n^2)`.
- **Do letters ka order gadbad karna**: `RG` laal phir hara hai, "kisi bhi order me ek laal aur ek hara" nahi.
- Ek pass me **jo pair pehle aaye use hatana**: ye pairs ki sahi ginti hatata hai, par sahi mishran nahi.

### Test kiye gaye edge cases

- Ek dot; sirf ek rang; bina kisi pair ki strips.
- `x < y`, `x > y` aur `x == y`.
- `Y` aur `B` se kate blocks, aur `RYG` jaisi strips jahan wall faisla karti hai.
- `RRR...GGG...RRR` jaisi lambi runs, jahan do passes ka order total bahut badalta hai.
- `10^9` points ke saath `5 · 10^5` dots, jahan total `2^31` paar karta hai.

### Interview follow-ups

- **"Aakhir me bachi strip print karo."** Ye doosre pass ke baad ka stack hai: har block ek rang ya kuch nahi par khatam hota hai.
- **"Teen tarah ke pairs, `RG`, `GR` aur `RB`, har ek ki apni keemat."** Fixed-count argument toot jaata hai, kyunki ek tarah hatana doosri ko aur tareekon se rok sakta hai; greedy ko naya proof chahiye, aur wo fail ho sakta hai, to achha jawab pehle use brute force se test karta hai.
- **"Points negative ho sakte hain."** Tab jaldi rukna faayde ka ho sakta hai, aur order ka sawaal badalta hai: ek tarah negative ho to sirf positive tarah hatao.
- **"Strip ek circle hai."** Tab pehla aur aakhri dot bhi padosi hain. Agar koi wall ho to circle ko wahan kaato; bilkul wall na ho to counting argument ab bhi chalta hai (`min(r, g)` pairs), aur stack pass ko jod ke aas-paas ek aur round chahiye.
- **"Ek hi strip par bahut se `(x, y)` pairs ka jawab do."** Gintiyan sirf is par depend karti hain ki kaunsi tarah pehle jaati hai, to dono orders ek baar nikaalo; har query phir `O(1)` hai.

**Reflection: jab padosi pairs gayab hon aur strip sikud kar jude, judne ka kaam stack ko karne do; jab do tarah ke pairs alag points dein, pehle behtar tarah ke saare lo, kyunki pairs ki ginti fixed hai aur sirf unka mishran badal sakta hai.**
