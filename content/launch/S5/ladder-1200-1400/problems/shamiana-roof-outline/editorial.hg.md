## Samasya

**`n` seedhi chhatein `l r h` ki tarah di gayi hain: har position `x` par jisme `l ≤ x < r`, oonchai `h`. Sabse oonchi chhaton ki outline key points `x h` ki tarah print karo, wo positions jahan outline ki oonchai badalti hai, left se right, oonchai 0 par khatam.**

```text
Input          Output
4              6
1 5 3          1 3
2 4 6          2 6
6 8 2          4 3
7 9 2          5 0
               6 2
               9 0
```

Outline position 1 se 3 hai, 2 se 6, 4 se phir 3, 5 se zameen, 6 se 2, aur 9 se zameen. 7 aur 8 par chhatein shuru aur khatam hoti hain, par oonchai 2 hi rehti hai, to wo key points nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye chhupe topic wali ladder problem hai. Do clues: "sadak ke stretches par chhatein" (intervals, to sort karke **sweep**) aur "har point par sabse oonchi" (badalte set ka maximum, to **max-heap**). Chhatein khatam hone par set se nikalti hain, aur binary heap beech se nahi hata sakta, to teesra hissa **lazy deletion** hai: khatam hui chhat sirf tab hatao jab wo top par aaye. Yahi teen ki jodi tum "mele ka sabse chhota show" me mil chuke ho, heap ke ulte kram ke saath.

Chalo statement ko uske **key hisson** me todte hain:

- Chhat `l ≤ x < r` dhakti hai: shuruaat dhaki hai, ant **nahi**. Ye half-open interval hai.
- Har position par outline uske upar ki **sabse oonchi** chhat ki oonchai hai, ya 0.
- Hum sirf wo positions print karte hain jahan oonchai **badalti** hai.
- Aakhri key point hamesha 0 par giravat hai, aakhri chhat ke right ant par.
- `100000` tak chhatein, `10^9` tak positions aur oonchaiyan.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
vector<pair<long long, long long>> roofOutline(vector<Tent> tents);  // key points (x, height)
```

### Input ke baare me sawaal

- Kya chhatein sorted hain? **Nahi.**
- Kya chhatein chhoo sakti hain? **Haan.** 5 par khatam hone wali chhat aur 5 se shuru hone wali koi point share nahi karti, kyunki pehli 5 ko nahi dhakti.
- Kya same oonchai ki chhatein overlap kar sakti hain? **Haan.** Tab jahan ek doosre ke andar shuru ya khatam ho, outline nahi badalti.
- Kya positions `10^9` ho sakti hain? **Haan.** To har position ke liye ek cell wala array nahi.

### Output ke baare me sawaal

- Kitne key points ho sakte hain? Zyada se zyada `2n`, har shuru ya khatam position par ek.
- Kya pehla key point sabse left chhat ki shuruaat par hona chahiye? **Haan**: usse pehle outline 0 hai, aur us shuruaat par uthti hai.
- Kya hum wo points print karte hain jahan oonchai same rehti hai? **Nahi.**

### Speed ke baare me sawaal

- Kya har shuru ya khatam position ke liye har chhat dekh sakte hain? Ye `2n · n = 2 · 10^10` hai. **Nahi.**
- To hume `O(n log n)` chahiye: ek sort aur ek heap.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
roofs: 1 5 3, 2 4 6, 6 8 2, 7 9 2   ->  (1,3) (2,6) (4,3) (5,0) (6,2) (9,0)
```

**Kyun ye example?** Ye pehla sample hai. Oonchi chhat neechi chhat par baithi hai, to jab oonchi khatam hoti hai, outline neechi par girti hai, zameen par nahi. Baad me oonchai 2 ki do chhatein overlap karti hain: ek 7 par shuru hoti hai aur doosri 8 par khatam, aur dono key point nahi.

```text
roofs: 0 10 1, 2 8 2, 4 6 3   ->  (0,1) (2,2) (4,3) (6,2) (8,1) (10,0)
```

**Kyun ye example?** Ye doosra sample hai, seedhi wala piramid. Jab sabse upar ki chhat 6 par khatam hoti hai, to outline ko **agli** sabse oonchi chhat dhoondhni hai jo ab bhi 6 ko dhakti ho. Galat heap kram, ya pehle ki chhatein bhoolne wala code, ise galat karta hai.

```text
roofs: 0 5 3, 5 9 3   ->  (0,3) (9,0)
```

**Kyun ye example?** Same oonchai ki do chhatein 5 par chhooti hain. Pehli 5 ko nahi dhakti, doosri dhakti hai, to outline dono taraf 3 hai: 5 par koi key point nahi. Har event par point print karne wala code yahan ek extra `5 3` print karta hai.

### Kaunsa auzaar, aur kyun

Outline sirf shuruaat ya ant par badal sakti hai, to hum un positions ko left se right **sweep** karte hain, S5 ka interval auzaar. Har position par hume dhakne wali chhaton me sabse oonchi chahiye: jo shuru ho chuki aur khatam nahi hui. Wo set shuruaaton par badhta hai aur anton par ghatta hai, aur hume hamesha uska **maximum** chahiye: **max-heap**. Heap ke beech se khatam hui chhat hatana sasta nahi, par zaroori bhi nahi: khatam hui chhat sirf top par ho tabhi maayne rakhti hai, to hum use tab hatate hain. Ye **lazy deletion** hai, aur ye surakshit hai kyunki sweep sirf aage badhta hai, to khatam hui chhat kabhi wapas nahi aati.

### Brute force

Har shuru ya khatam position par har chhat dekho:

```text
xs = sorted set of all l and r
prev = 0
for x in xs:
    cur = max(h of roofs with l <= x < r), or 0
    if cur != prev: print (x, cur); prev = cur
```

`xs` ki do padosi positions ke beech outline sthir hai (beech me koi chhat shuru ya khatam nahi hoti), to har position par check karna kaafi hai. Ye hamara `brute.py` hai. Iski keemat `2n · n` checks hai. `40000` chhaton wale hamare anti tests par ye lagbhag `3 · 10^9` hai, aur C++ version 10 second se zyada chalta hai.

### Optimal

**Step 1: dekhne wali positions.** Har `l` aur har `r` ikattha karo, sort karo, aur duplicates hatao. Do padosi positions ke beech dhakne wali chhaton ka set nahi badalta, to wahan outline seedhi hai. Har key point inme se kisi position par hai.

**Step 2: chhatein shuruaat ke kram me judti hain.** Chhaton ko `l` se sort karo aur ek pointer `k` rakho. Position `x` par `l ≤ x` wali har chhat ko max-heap par push karo, pair `(height, end)` ki tarah.

**Step 3: khatam hui chhatein top se nikalti hain.** `end ≤ x` wali chhat `x` ko nahi dhakti (half-open), aur kisi baad ki position ko bhi nahi dhakegi. Top padhne se pehle, jab tak top ka `end ≤ x` hai pop karo. Heap me gehre padi khatam hui chhatein rehti hain; jab tak wo top par na aayein nuksaan nahi karti, aur tab pop ho jaati hain.

**Step 4: oonchai padho aur badlav par print karo.** Pops ke baad top wo chhat hai jo `x` ko dhakti hai: wo shuru ho chuki (`l ≤ x`) aur khatam nahi hui (`end > x`). Kya wo sabse oonchi dhakne wali chhat hai? Har dhakne wali chhat shuru ho chuki, to push hui; khatam nahi hui, to pop nahi hui; to wo heap me hai, aur top kam se kam utna ooncha hai. To top ki oonchai `x` par outline hai, ya heap khaali ho to 0. Agar ye pichhli oonchai se alag hai to `(x, height)` print karo.

```text
xs = sorted distinct l and r values
sort roofs by l; k = 0; heap = empty max-heap of (h, r); prev = 0
for x in xs:
    while k < n and roofs[k].l <= x: push (roofs[k].h, roofs[k].r); k += 1
    while heap not empty and top.r <= x: pop
    cur = top.h if heap not empty else 0
    if cur != prev: print (x, cur); prev = cur
```

**Step 5: aakhri point 0 par giravat hai.** `xs` ki sabse badi position sabse bada `r` hai. Wahan har chhat khatam ho chuki, pops ke baad heap khaali hai, aur oonchai 0 hai. Kyunki theek pehle wali position ko kisi chhat ne dhaka tha, pichhli oonchai 0 se upar thi, to key point `(max r, 0)` hamesha print hota hai. Ye statement ke "aakhri key point ki oonchai 0 hai" se milta hai.

### Pehle sample ka haath se run

Shuruaat se sorted chhatein: `(1,5,3), (2,4,6), (6,8,2), (7,9,2)`. Positions: `1 2 4 5 6 7 8 9`. Heap `(height, end)` dikhata hai.

```text
x = 1: push (3,5)                  top (3,5)   height 3  -> point (1,3)
x = 2: push (6,4)                  top (6,4)   height 6  -> point (2,6)
x = 4: top (6,4): 4 <= 4, pop      top (3,5)   height 3  -> point (4,3)
x = 5: top (3,5): 5 <= 5, pop      empty       height 0  -> point (5,0)
x = 6: push (2,8)                  top (2,8)   height 2  -> point (6,2)
x = 7: push (2,9)                  top (2,8)   height 2     no change
x = 8: top (2,8): 8 <= 8, pop      top (2,9)   height 2     no change
x = 9: top (2,9): 9 <= 9, pop      empty       height 0  -> point (9,0)
6 key points
```

### Doosre sample ka haath se run

Chhatein: `(0,10,1), (2,8,2), (4,6,3)`. Positions: `0 2 4 6 8 10`.

```text
x = 0:  push (1,10)                 height 1   -> (0,1)
x = 2:  push (2,8)                  height 2   -> (2,2)
x = 4:  push (3,6)                  height 3   -> (4,3)
x = 6:  pop (3,6)   top (2,8)       height 2   -> (6,2)
x = 8:  pop (2,8)   top (1,10)      height 1   -> (8,1)
x = 10: pop (1,10)  empty           height 0   -> (10,0)
```

Jab sabse upar ki chhat khatam hoti hai, heap me pehle se agli sabse oonchi chhat hai jo abhi khadi hai. Koi khoj nahi chahiye: heap ka kram hi ye karta hai.

### Chhooti chhaton ka haath se run

Chhatein `(0,5,3)` aur `(5,9,3)`, phir wahi doosri chhat oonchai 4 par. Positions: `0 5 9`.

```text
equal heights:
x = 0: push (3,5)                         height 3 -> (0,3)
x = 5: push (3,9); pop (3,5): 5 <= 5      height 3    no change
x = 9: pop (3,9)                          height 0 -> (9,0)

different heights:
x = 0: push (3,5)                         height 3 -> (0,3)
x = 5: push (4,9); top is (4,9)           height 4 -> (5,4)
x = 9: pop (4,9); pop (3,5) too           height 0 -> (9,0)
```

Doosre case me `x = 5` par khatam hui chhat `(3,5)` top par nahi, to wo heap me rehti hai. Wo aakhir me `x = 9` par pop hoti hai, jab `(4,9)` ke jaane ke baad top par aati hai. Ye lazy deletion kaam me hai: wo bina nuksaan ke tab tak ruki jab tak maayne na rakhe.

### Outline ek tasveer ki tarah

Pehle sample ko banana ye dekhne me madad karta hai ki sirf shuruaat aur ant kyun maayne rakhte hain:

```text
height
  6        ####
  5        ####
  4        ####
  3      ########
  2      ########  ######
  1      ########  ######
       0 1 2 3 4 5 6 7 8 9
```

Har `##` column sadak ki ek unit hai, `x` se `x + 1`. Outline tasveer ka upar ka kinaara hai. Ye sirf 1, 2, 4, 5, 6 aur 9 par hilti hai. Un positions ke beech wo seedhi hai, to sirf chhaton ki shuruaat aur ant dekhne se kuch nahi khota.

### Wrong turns

**Wrong turn 1: ant position dhaki maanna.** Pop test ko `r < x` likhna chhat ko uske apne ant position par zinda rakhta hai. Pehle sample me 3 par giravat tab 4 ki jagah 5 par aati hai, 5 aur 6 ke beech ki zameen gayab ho jaati hai, aur 9 par chhat `(2,9)` ab bhi ginti hai, to aakhri 0 par giravat kabhi print nahi hoti. Half-open intervals ko `r <= x` chahiye.

**Wrong turn 2: har event par point.** Har shuruaat aur ant par `(x, height)` print karna aise extra points deta hai jahan oonchai nahi badalti, jaise pehle sample me `7 2` aur `8 2`. Statement sirf badlav maangta hai, to pichhli oonchai se compare karo.

**Wrong turn 3: min-heap.** C++ me `greater<>` wala `priority_queue` **sabse chhota** top par deta hai. Outline ke liye hume sabse ooncha chahiye. (Mela problem me hume sabse chhota show chahiye tha, to wahan min-heap sahi tha. Wahi auzaar, ulta kram.) Java me default `PriorityQueue` min-heap hai, to comparator ulta karna padta hai.

**Wrong turn 4: beech se khatam chhatein hatana.** "Jab chhat khatam ho, use heap me dhoondho aur hatao." Binary heap ye jaldi nahi kar sakta. Lazy deletion samasya se bachta hai: khatam hui chhat sirf top par ho tabhi samasya hai.

**Wrong turn 5: positions par array.** "0 se `10^9` tak positions ke liye oonchaiyon ka array banao, aur har chhat usme rang do." Ye `10^9` cells hain, bahut zyada memory, aur rangna `O(n · width)` hai. Sirf shuru aur ant positions maayne rakhti hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya positions sorted aur bina duplicates ke hain? Haan.
- Kya chhatein `l <= x` par push hoti hain? Haan, shuruaat ki position dhaki hai.
- Kya pop test `r <= x` hai? Haan, ant ki position dhaki nahi.
- Kya heap oonchai ka **max**-heap hai? Haan.
- Kya point sirf oonchai badalne par print hota hai? Haan.

Languages par kuch baatein:

- **C++**: `priority_queue<pair<long long, long long>>` pehli value, oonchai, par max-heap hai.
- **Java**: `PriorityQueue` min-heap hai, to comparator `(a, b) -> Long.compare(b[0], a[0])` use karo.
- **Python**: `heapq` min-heap hai, to `(-h, r)` push karo aur padhte waqt minus hatao.
- **C**: `push` aur `pop` ke saath ek chhota array heap jo sabse badi oonchai top par rakhe; positions aur chhaton ke liye `qsort`.
- **JavaScript**: yahan bhi chhota array heap; saari values `2^53` se neeche rehti hain.

[[code-tabs]]

Code "mele ka sabse chhota show" jaisa hi sweep hai: sorted shuruaatein, sorted positions, ummeedwaaron ka heap, aur top par lazy deletion. Sirf heap ka kram aur output ka niyam alag hai.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: khatam hui chhatein heap ke top se hatati hui, aur wahan key points print hote hue jahan sabse oonchi chhat ki oonchai badalti hai.

[[visual:shamiana-outline-dry-run]]

### Time complexity kya hai?

`2n` positions aur `n` chhatein sort karna `O(n log n)` hai. Har chhat ek baar push aur zyada se zyada ek baar pop hoti hai, har ek `O(log n)` me. Har position top ek baar padhti hai. To **time complexity** `O(n log n)` hai: `n = 100000` par kuch million steps, brute force ke `2 · 10^10` ke against.

### Space complexity kya hai?

Positions, heap aur output ke liye `O(n)`. Lazy deletion ki wajah se heap khatam ho chuki chhatein rakh sakta hai, par kul `n` chhaton se zyada kabhi nahi, kyunki har chhat sirf ek baar push hoti hai.

### Yahan lazy deletion surakshit kyun hai

Position `r` par khatam hui chhat `r` ya uske baad ki kisi cheez ko nahi dhakti. Sweep sirf badi positions ki taraf jaata hai. To khatam hui chhat kabhi phir kaam ki nahi ho sakti, aur use top par aane tak heap me rakhna thodi memory ke alawa kuch nahi leta. Jab wo top par aati hai, to pop test kisi ke padhne se pehle use hata deta hai. Ye S5 ki har lazy-deletion problem wala tark hai: agar "hataya gaya" hamesha ke liye hai, to hatana ruk sakta hai.

### Code ko ek baar phir padho

Har position par do `while` loops ek tay kram me aate hain: pehle yahan shuru hone wali chhatein push karo, phir khatam hui pop karo. Push pehle aana chahiye kyunki `x` par shuru hone wali chhat `x` ko dhakti hai aur wahan dikhni chahiye. Pops ka kram utna maayne nahi rakhta, kyunki chhat kabhi ek hi position par shuru aur khatam nahi hoti (`l < r`), par pops ko pushes ke baad karne se ek saada niyam milta hai: "dono loops ke baad top `x` ko dhakta hai".

Output `prev`, aakhri print hui oonchai, rakhta hai, 0 se shuru. Yahi un points ko rokta hai jahan oonchai nahi badalti, aur yahi pehla point laata hai: pehli position par koi chhat shuru hoti hai, to oonchai 0 se upar hai, jo `prev = 0` se alag hai.

### Dheema idea sach me dheema kyun hai

Hamare anti tests me `40000` chhatein hain, to `80000` positions, aur har ek ke liye brute force har chhat check karta hai: `3.2 · 10^9` checks, har ek me do compares. C++ me isme 10 second se zyada lage. Limits par, `100000` chhatein, ye `2 · 10^10` hota. Sweep `80000` position steps aur `40000` push aur pop karta hai, plus do sorts.

### Heap me barabariyaan

Same oonchai aur alag ant wali do chhatein heap me saath baith sakti hain. C++ me pairs `(height, end)` pehle oonchai se, phir ant se compare hote hain, to der se khatam hone wali top par hai; hamare Python version me, `(-height, end)` ke saath, **pehle** khatam hone wali top par hai. Kya ye maayne rakhta hai? Nahi. Jo bhi top par ho, padhi gayi oonchai same hai. Agar top khatam ho chuka, to wo pop hota hai, aur doosri, same oonchai wali, uski jagah leti hai. Sahi hone ke liye bas itna maayne rakhta hai ki khatam hui chhat kabhi **padhi** na jaaye, aur pop loop iski guarantee deta hai, barabariyon me kram kuch bhi ho.

### Dilchasp observations

- Output me `2n` tak points ho sakte hain: alag oonchaiyon par bagal-bagal patli chhaton ke saath har shuruaat aur har ant oonchai badalta hai.
- Do padosi key points ki oonchai kabhi same nahi hoti, banawat se. Ye kisi bhi output par muft ka check hai.
- Key point ki oonchai hamesha kisi chhat ki oonchai ya 0 hai.
- Jo chhat poori tarah ek oonchi chhat ke neeche chhupi hai wo output me kuch nahi jodti, par phir bhi ek push aur ek pop leti hai. Lazy deletion chhupi chhaton ko muft me sambhaalta hai: wo oonchi wali ke neeche heap me ruki rehti hain aur apne ant ke baad top par aakar pop hoti hain.
- Key points ki ginti zyada se zyada `2n` hai, aur aam taur par bahut kam: oonchi overlap karti chhaton wale random inputs par hamare tests `40000` chhaton ke liye sirf kuch sau points print karte hain.
- Outline input me chhaton ke kram par nirbhar nahi, sirf set par. Input shuffle karne se same output aana chahiye.
- Agar saari chhatein same oonchai ki hon, to outline bas unke intervals ka union hai: har mile hue block ki shuruaat par uthaan aur ant par giravat. Ye intervals chapter ki "merge intervals" problem hai, bagal se dekhi hui.

### Wahi sweep, do problems

Is problem ko isi ladder ke "mele ka sabse chhota show" ke bagal me rakhna faayde ka hai, kyunki dono codes lagbhag ek jaise hain.

```text
                    mela shows                      shamiana roofs
questions at        visitor minutes (given)         every start and end (we choose)
heap holds          started shows                   started roofs
heap order          shortest first (min-heap)       tallest first (max-heap)
ended means         end < t (end minute counts)     end <= x (end not covered)
answer              top length, or -1               top height, or 0, printed on change
```

Dhaancha bilkul same hai: sort, sweep, shuru hua push karo, khatam hua top se pop karo, top padho. Sirf teen chhoti choices badalti hain: sawaal kahan se aate hain, heap kaunsa kram use karta hai, aur ant point interval ka hai ya nahi. In teen ko sahi karna hi sahi aur galat jawab ka poora farak hai, to code karne se pehle inhe likh lo.

### Output ka size

Output bada ho sakta hai: `2n` tak key points, har ek ek line. `100000` chhaton ke liye ye `200000` tak lines hain. Poora output ek string (C++), `StringBuilder` (Java) ya joined list (Python, JavaScript) me banakar ek baar print karna har line par flush ke saath print karne se bahut tez hai. Hamare tests output 1 MB se kam rakhte hain, par asli judges par aadat maayne rakhti hai.

### Kisi bhi jawab ke tez checks

- Key points ki positions strictly badhti hain.
- Padosi key points ki oonchaiyan alag hain.
- Pehle key point ki oonchai 0 se upar hai, aur aakhri ki theek 0.
- Har key point kisi chhat ke `l` ya `r` par hai.
- Pehli line ka number baad ki lines ki ginti ke barabar hai.
- Kisi oonchi chhat ke poori tarah neeche ki chhat jodne se output bilkul nahi badalna chahiye.
- Chhote tests par brute force se compare karo.

### Hamare anti tests kaise bane hain

- `10^6` tak positions par **40000 random chhatein**: brute force lagbhag `3 · 10^9` checks karta hai.
- **Kai neechi chhaton par kuch chaudi oonchi chhatein**: kam key points, par brute force phir bhi har position ke liye har chhat check karta hai.
- **Kai patli chhatein**: `2n` tak key points, output galtiyon ke against.
- **Barabar oonchai ki chhooti chhatein**: har event par point ke against aur ant ko dhaka maanne ke against.

### Apna code kaise test karo

Brute force darjan bhar lines ka aur surakshit hai, kyunki wo heap use hi nahi karta: wo bas har position par har chhat se poochhta hai. 0 se 30 tak positions aur 1 se 5 tak oonchaiyon wale hazaaron random tests par compare karo. Chhoti oonchaiyan barabar oonchaiyan aam banati hain, aur chhoti positions chhooti chhatein aam banati hain: wo do jagahein jahan outline codes toot-te hain. Phir `40000` random chhaton wala ek test time karo.

### Aam galtiyan

Inme se zyaadatar intervals ke siron ke baare me hain.

- Ant position ko dhaka maanna.
- Har event par point print karna.
- Max-heap ki jagah min-heap, ya Java comparator ko uske default (sabse chhota pehle) kram me chhodna.
- Aakhri 0 par giravat print karna bhoolna, jaise sweep ko aakhri ant ki jagah aakhri shuruaat par rok dena.
- Chhat ko uski shuruaat position par top padhne ke baad hi push karna.
- Saari positions par array.
- Har position ke liye har chhat dekhna: sahi, par bahut dheema.
- Key points ko pehle ginti ki line ke bina print karna.

### Hamare tests ke edge cases

Ek patli chhat (sabse chhoti outline, 2 key points), same aur alag oonchai ki do chhooti chhatein, chhoti chhat chhupane wali sabse chaudi aur oonchi chhat, door wale sire par chhat, doosri ke andar same oonchai ki chhat, kram se bahar di gayi overlap karti barabar chhatein, chhooti barabar chhaton ki chain, do oonchi chhaton ke beech gaddha, zameen tak ka khaali hissa, ek hi stretch par teen chhatein, neechi chaudi par oonchi patli chhat, seedhi wala piramid, outlines jahan har position key point hai, aur ek oonchai ki andar-andar chhatein.

### Asli duniya me ye kahan dikhta hai

Overlap karte rectangles ki outline door se dekhe gaye shahar ki "skyline" hai, aur yahi sweep use maps aur games ke liye nikalta hai. Ye auction me "har pal sabse oonchi active boli", weights wale overlap karte jobs ka "har samay peak load", aur overlap karte price plans ki timeline par "laagu sabse mehnga tariff" ka bhi jawab deta hai.

Jodhpur ke decorator ke liye sweep ek notebook ke saath sadak par chalna hai. Har us jagah jahan shamiana shuru hota hai, wo uski oonchai aur wo kahan khatam hota hai ek sorted list par likhta hai, sabse ooncha pehle. Sabse ooncha padhne se pehle wo list ke top ka koi bhi shamiana kaat deta hai jo pehle hi khatam ho chuka. Agar sabse oonchi oonchai pichhli likhi oonchai se alag hai, to wo wahan lights ki ladi ke liye ek keel thokta hai.

### Interview follow-ups

- "Outline ke neeche ka kul area bhi print karo." Padosi key points ke beech oonchai sthir hai, to `height × (next x - x)` jodo. Pehle sample me ye `3·1 + 6·2 + 3·1 + 0·1 + 2·3 = 24` hai. 64 bits lo: `10^9` tak oonchaiyan aur chaudaiyan `10^18` tak ke products banati hain.
- "Chhatein online aati hain, aur har ek ke baad outline print karo." Har nayi chhat kai key points badal sakti hai; key points ka balanced tree, ya "max assign" updates ke saath compressed positions par segment tree, agla auzaar hai.
- "Sirf outline ka sabse ooncha point dhoondho." Wo bas sabse oonchi chhat hai; sweep ki zaroorat nahi.
- "Chhatein tirchhi hain, seedhi nahi." Tab outline line ke tukdon se banti hai, aur sweep ko numbers ki jagah lines compare karni padti hain: bahut mushkil geometry problem.
- "Wo positions (integer points) gino jahan outline ki oonchai par kam se kam do chhatein overlap karti hain." Heap me har oonchai ki ginti ke saath sweep, ya ek doosra pass, ise sambhaalta hai.

**Reflection: overlap karte intervals ki outline sirf unke siron par badalti hai, to siron ko kram me sweep karo. Max-heap shuru ho chuki chhatein rakhta hai, lazy deletion khatam hui chhaton ko top par aane par hatata hai, aur key point sirf tab print hota hai jab top ki oonchai badle.**
