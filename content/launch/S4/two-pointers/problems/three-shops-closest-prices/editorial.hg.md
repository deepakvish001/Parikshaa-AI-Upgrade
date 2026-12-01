## Samasya

**3 sorted price lists diye hain. Shop 1 se 1 price `x`, shop 2 se `y` aur shop 3 se `z` aise chuno ki gap `max(x, y, z) − min(x, y, z)` jitna ho sake utna chhota ho. Tie par sabse chhota total lo, phir sabse chhota `x`, phir sabse chhota `y`. Gap aur 3 prices print karo.**

```
Input:
3 3 3
30 80 150
60 100 200
90 120 140

Output:
20
80 100 90
```

Prices 80 (shop 1), 100 (shop 2) aur 90 (shop 3) sab 80 aur 100 ke beech hain, to gap `100 − 80 = 20` hai. Koi aur choice isse paas nahi: `80, 60, 90` ka gap 30 hai, aur `30, 60, 90` ka gap 60.

## Samasya samjho

Seedhe hal par mat koodo. Is problem me 3 lists hain, ek gap hai, aur 3 levels wala tie rule hai, aur har ek fisalne ki jagah hai. To pehle ise kholte hain.

- **Har shop se 1 price.** Theek 3 prices: 1 shop 1 se, 1 shop 2 se, 1 shop 3 se. Ek hi shop se 2 nahi.
- **Gap "sabse mehenga minus sabse sasta" hai.** `80, 100, 90` ke liye ye `100 − 80 = 20` hai. Beech wala price bilkul maayne nahi rakhta, jab tak wo baaki 2 ke beech hai.
- **Lists sorted hain,** saste se pehle, aur 1 list ke andar price repeat ho sakta hai.
- **Tie total se toot-ta hai, phir `x` se, phir `y` se.** To agar 2 choices dono ka gap sabse chhota hai, to sasti wali jeetti hai.
- **Hum prices print karte hain, unki positions nahi.** 1 shop me 2 barabar prices same output dete hain, to kabhi fark nahi padta ki kaunsi copy chuni.
- **Output ka order tay hai:** pehle shop 1 ka price, phir shop 2 ka, phir shop 3 ka. Sorted nahi.

> **Note:** Interview me shuru karne se pehle poochho "tie par kya hoga?". Jo problem "sabse achhi choice" maangta hai aur sirf value nahi, choice print karta hai, use tie rule chahiye. Agar interviewer ke paas koi nahi hai, to ek suggest karo aur likh lo, kyunki ye tumhare comparisons badal deta hai.

Idea pata hone se pehle program ka dhaancha:

```
read n, m, p and the 3 sorted lists a, b, c
find the triple (x, y, z) with the smallest gap, smallest total on a tie
print the gap
print x y z
```

Beech wali line abhi nahi pata, par ye pata hai ki kya andar jaata hai aur kya bahar aata hai.

### Input ke baare me sawaal

- Har shop me kitne prices? **1 se 10^5 tak.** Shop me sirf 1 price bhi ho sakta hai.
- Kya lists sorted hain? **Haan,** non-decreasing order me.
- Kya ek list me price repeat ho sakta hai? **Haan.**
- Kya same price 2 ya 3 shops me aa sakta hai? **Haan.** Tab gap 0 mumkin ho sakta hai.
- Price kitna bada? **1 se 10^9 tak.** Kabhi 0 nahi, kabhi negative nahi.
- Kya lists ki lambai alag ho sakti hai? **Haan,** jaise 1, 5 aur 2 prices.

> **Note:** Sawaal chhote hain par zaroori. "Sorted" wo property hai jis par poora hal tikega. "Shop me 1 price ho sakta hai" theek wo case hai jo laaparwah stopping rule tod deta hai. "Repeats allowed hain" batata hai ki tie rule ko kadi jaanch milegi.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Har shop me kam se kam 1 price hai, to kam se kam 1 triple hai.
- Gap kitna bada? **0 se 10^9 − 1 tak.** Ye 32-bit `int` me aata hai.
- Total kitna bada? `3 · 10^9` tak. **Ye `int` me nahi aata.** Agar kabhi totals compare karein, to 64-bit hone chahiye. (Hum dekhenge ki tez hal ko prices jodne ki zaroorat hi nahi padti.)
- Kya output unique hai? **Haan.** Tie rule prices ka theek 1 triple chunta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch cases haath se dekhte hain.

**Example 1:** shops `30 80 150`, `60 100 200`, `90 120 140` → gap `20`, prices `80 100 90`.

**Kyun ye example?** Ye Sample 1 hai: har shop me 3 prices, 27 triples, sochne layak chhota aur itna bada ki best triple lists ke beech me baitha hai, shuru ya ant me nahi. 3 lists overlap karti hain, to walk ko asli faisle lene padte hain.

**Example 2:** shops `1 4`, `2 5`, `3 6` → gap `2`, prices `1 2 3`.

**Kyun ye example?** Ye tie wala example hai. 4 alag triples ka gap 2 hai: `1 2 3`, `4 2 3`, `4 5 3` aur `4 5 6`, totals 6, 9, 12 aur 15 ke saath. Tie rule ko `1 2 3` chunna hai.

**Example 3:** shops `50`, `10 20 30 40 60`, `45 55` → gap `10`, prices `50 40 45`.

**Kyun ye example?** Shop 1 me sirf ek price hai. Shops 2 aur 3 ko us tak chadhna padta hai, aur jawab tab milta hai jab shop 1 kab ka "apne aakhri price par" hai. Isme tie bhi hai: `50 60 55` ka gap bhi 10 hai, bade total ke saath.

**Example 4:** shops `7 7 7`, `7 7 7`, `7 7 7` → gap `0`, prices `7 7 7`.

**Kyun ye example?** Har triple same hai. Gap 0 sabse chhota mumkin hai, aur repeats se walk ko confuse nahi hona chahiye.

**Example 5:** shops `1 2`, `50 60`, `100 200` → gap `98`, prices `2 50 100`.

**Kyun ye example?** Shops bilkul overlap nahi karti: shop 1 sasti, shop 2 beech ki, shop 3 mehengi. Best triple shop 1 ka sabse mehenga aur shop 3 ka sabse sasta leta hai. Ye check karta hai ki bada gap bhi baaki jaisa hi sambhla jaaye.

Chalo index 0 se shuru karte hain aur Example 2 ko haath se, seedhe tareeke se karte hain: har triple, list order me.

- `1, 2, 3`: gap `3 − 1 = 2`, total 6.
- `1, 2, 6`: gap `6 − 1 = 5`, total 9.
- `1, 5, 3`: gap `5 − 1 = 4`, total 9.
- `1, 5, 6`: gap `6 − 1 = 5`, total 12.
- `4, 2, 3`: gap `4 − 2 = 2`, total 9.
- `4, 2, 6`: gap `6 − 2 = 4`, total 12.
- `4, 5, 3`: gap `5 − 3 = 2`, total 12.
- `4, 5, 6`: gap `6 − 4 = 2`, total 15.

Sabse chhota gap 2 hai, 4 baar aata hai. Unme sabse chhota total 6 hai, to jawab `1 2 3` hai.

Observations:

- **3 me se sirf sabse sasta aur sabse mehenga maayne rakhte hain.** `4, 5, 3` ka gap `5 − 3` hai; beech wala 4, 3 aur 5 ke beech kuch bhi ho sakta tha.
- **Lists sorted hain.** List me right jaana us shop ka price sirf badha sakta hai.
- **Gap chhota karna hai to sabse sasta badhao.** Sabse mehenga badhao to gap badhta hai. Beech wala badhao to gap wahi rehta hai ya badhta hai. Sirf sabse saste ko badhana 3 ko paas la sakta hai.
- **Tie rule saste triples pasand karta hai.** Example 2 ka best triple list order me sabse pehla hai. Ye ek ishaara hai jis par hum laut kar aayenge.

### Brute force

Jo haath se kiya wahi likho: 3 loops, aur ek key jisme poora rule hai.

```
best = none
for x in a:
    for y in b:
        for z in c:
            key = (max(x, y, z) - min(x, y, z), x + y + z, x, y)
            if best is none or key < best:
                best = key, and remember (x, y, z)
print the gap and (x, y, z)
```

Keys ko tuples ki tarah compare karna rule ko order me lagata hai: pehle gap, phir total, phir `x`, phir `y`. Jab gap, total, `x` aur `y` tay ho gaye, to `z` bhi tay hai, to key sab kuch tay karti hai. Total 64-bit hona chahiye.

Ye kitna slow hai? `n · m · p` triples. Limits par ye `10^5 · 10^5 · 10^5 = 10^15` hai. Hamara wo test bhi, jisme 1 shop me 10^5 prices aur baaki dono me 2 · 10^4 hain, `4 · 10^13` triples rakhta hai: ghante, second nahi. Chhote tests ke liye ye phir bhi hamara checker hai.

> **Note:** Poori comparison key wala brute force likhna faayde ka hai, chahe wo bahut slow ho. Ye problem ko theek-theek, har tie rule ke saath, 5 lines me kehta hai. Har tez idea ko hazaaron chhote random inputs par isse compare kiya jaata hai.

### Better

Complexity ke dabbe: O(N log N) ka matlab aksar sorting ya binary search; O(N) ka matlab 1 pass, har kadam O(1). Yahan lists pehle se sorted hain, to binary search muft me use kar sakte hain. Chalo kuch dhoondhne layak cheez dhoondhte hain.

**Pehle ek galat raasta.** "Shop 1 ke har price `x` ke liye shop 2 me `x` ke sabse paas wala price dhoondho, aur shop 3 me bhi." Ye natural lagta hai: hume paas-paas ke prices chahiye, to `x` ke padosi le lo. Example 3 par `x = 50` ke saath aazmao: shop 2 me sabse paas 40 ya 60 hai (dono 10 door), shop 3 me 45 ya 55 (dono 5 door). 60 aur 45 lene par `50, 60, 45` milta hai, gap 15. **Lekin ye galat jawab hai!** Jawab 10 hai, `50, 40, 45` ke saath. `x` ke paas hona lakshya nahi: 3 prices ko aapas me paas hona hai, aur `x` ka beech me hona zaroori nahi. **Seekh: jab lakshya minimum aur maximum par tika ho, to unme se ek ko fix karo, kisi bhi element ko nahi.**

To chalo sabse sasta price fix karte hain. Maan lo hume pehle se pata hai ki best triple ka sabse sasta price `v` hai, aur wo shop 1 se hai. Shops 2 aur 3 ko kya dena chahiye? Har ek ko **kam se kam `v`** ka price dena hai (`v` sabse sasta hai), aur gap chhota rakhne ke liye jitna ho sake utna chhota. Wo har shop me "`v` se bada ya barabar pehla price" hai, ek lower bound, jo har shop me 1 binary search se milta hai.

**Ye kaafi kyun hai?** Koi bhi best triple lo, aur `v` uska sabse sasta price ho, kisi bhi shop se. Baaki 2 prices me se har ek ko uski shop ke pehle price ≥ `v` se badlo. Har naya price kam se kam `v` hai (to `v` ab bhi sabse sasta hai) aur zyada se zyada purana price (kyunki purana price bhi ≥ `v` tha, aur humne pehla liya). To sabse mehenga price sirf neeche ja sakta hai: gap nahi badhta. Aur total bhi nahi badhta. To **koi na koi best triple hamesha "ek price `v`, plus har doosri shop me pehla price ≥ `v`" hota hai**.

Isse ek sahi algorithm milta hai: har shop ke har price `v` ke liye, baaki 2 shops me `v` ke lower bounds lo (agar kisi shop me koi price ≥ `v` nahi to `v` chhod do), gap aur total nikaalo, aur best key rakho. Pseudocode me, shop 1 ke `v` ke liye:

```
for v in a:
    j = first index in b with b[j] >= v   (binary search)
    k = first index in c with c[k] >= v   (binary search)
    if j and k exist:
        try the key (max(b[j], c[k]) - v, v + b[j] + c[k], v, b[j])
```

aur yahi shop 2 ke `v` ke saath (shops 1 aur 3 me dhoondh kar) aur shop 3 wale ke saath (shops 1 aur 2 me dhoondh kar). Ye `n + m + p` candidates hain aur har ek ke liye 2 binary searches: O(N log N), jahan `N = n + m + p`.

Example 1 par, shop 1 ka `v = 80` lower bounds 100 (shop 2) aur 90 (shop 3) deta hai: `80, 100, 90`, gap 20. Shop 2 ka `v = 60` 80 aur 90 deta hai: gap 30. `v = 30` 60 aur 90 deta hai: gap 60. Baaki har `v` bura karta hai ya kisi shop me uska lower bound nahi (`v = 150` ka shop 3 me koi nahi). Best 20 hai.

Hamari limits ke liye ye kaafi tez hai. Par dekho jab `v` 1 list me badhta hai to lower bounds kaise chalte hain: sirf right. Ye 2 pointers ki khushboo hai. Chalo binary searches ko aise pointers me badalte hain jo kabhi peeche nahi jaate.

### Optimal

**3 pointers: hamesha sabse saste ko hilao.** `i`, `j`, `k` ko 3 lists ki shuruaat par rakho. Dohraao:

1. Triple `a[i], b[j], c[k]` dekho. `lo` (3 me sabse chhota), `hi` (sabse bada) aur gap `hi − lo` nikaalo. Agar gap ab tak ke best se **strictly chhota** hai, use aur 3 prices yaad rakho.
2. Jo pointer `lo` par hai use 1 kadam right le jao.
3. Agar us shop me agla price nahi, to ruko.

Sabse sasta kyun hilaayein? Maan lo shop 1 ke paas `lo = a[i]` hai. Har triple jo abhi bhi `a[i]` ko `j` aur `k` par ya unke baad ke prices ke saath use karta hai, uska sabse mehenga price kam se kam `hi` hai (lists sorted hain, to wo prices ≥ `b[j]` aur ≥ `c[k]` hain) aur sabse sasta zyada se zyada `a[i]`. Uska gap kam se kam `hi − a[i]` hai, jo gap humne abhi dekha. To `a[i]` ke paas dene ko kuch behtar nahi bacha: hum use hamesha ke liye chhod sakte hain. Koi aur pointer hilaana sirf `hi` badhata aur `lo` ko wahin rakhta.

Jab sabse sasti shop khatam ho to kyun rukein? Agar shop 1 ke paas `lo` hai aur `a[i]` uska aakhri price hai, to har ansdekha triple `a[i]` use karta hai (shop 1 me aur kuch bacha nahi) aur shops 2 aur 3 ke baad ke prices. Usi argument se, un sab ka gap kam se kam abhi wala hai. Aage kuch behtar nahi.

Chalo Example 1 par chalte hain:

| step | a[i] | b[j] | c[k] | gap | best | move |
|---|---|---|---|---|---|---|
| 1 | 30 | 60 | 90 | 60 | 60 | i (30 sabse sasta) |
| 2 | 80 | 60 | 90 | 30 | 30 | j (60) |
| 3 | 80 | 100 | 90 | 20 | 20 | i (80) |
| 4 | 150 | 100 | 90 | 60 | 20 | k (90) |
| 5 | 150 | 100 | 120 | 50 | 20 | j (100) |
| 6 | 150 | 200 | 120 | 80 | 20 | k (120) |
| 7 | 150 | 200 | 140 | 60 | 20 | k (140): shop 3 me agla price nahi, ruko |

Jawab 20 hai, `80, 100, 90` ke saath. 27 me se 7 triples dekhe.

Aur Example 5, jo shops overlap nahi karti, `1 2`, `50 60`, `100 200`:

- `1, 50, 100`: gap 99, best 99. Sabse sasta 1 hai (shop 1): `i` hilao.
- `2, 50, 100`: gap 98, best 98. Sabse sasta 2 hai (shop 1), aur ye shop 1 ka aakhri price hai: ruko.

2 kadam, aur jawab `98`, `2 50 100` ke saath. Walk ne 60 ya 200 ko kabhi chhua nahi, aur zaroorat bhi nahi thi: unke saath har triple aur chauda hai. Jab 1 shop baaki se bahut sasti ho to chhota walk aam baat hai.

**Ek tasveer jo madad karti hai.** Saare prices ko 1 number line par rakho aur shop ke hisaab se rang do: shop 1 laal, shop 2 hara, shop 3 neela. Triple 1 laal, 1 hara aur 1 neela point hai, aur uska gap line ke us sabse chhote tukde ki lambai hai jisme saare 3 hain. To sawaal ban jaata hai: **number line ka sabse chhota tukda kaunsa hai jisme har rang ka kam se kam 1 point ho?** Hamara walk us tukde ke left sire ko line par sabse saste price se upar ki taraf khiskaata hai. Har pal left sira current sabse sasta price `lo` hai, aur right sira wo sabse chhoti jagah jo ab bhi har rang ke 1 point tak pahunchti hai, yaani `hi`. Sabse saste pointer ko hilaana left sire ko 1 point aage le jaana hai. Ye nazariya samjhaata hai ki jawab sirf prices ke merged order par kyun tika hai, repeats nuksaan kyun nahi karte, aur yahi idea kitni bhi shops ke liye kyun chalta hai: ye merged list par ek sliding window hai.

**Ek galat raasta: sabse mehenga hilao.** "Gap bada hai kyunki upar bahut ooncha hai, to upar wala hilao." Example 1 par: `30, 60, 90` (gap 60), sabse mehenga shop 3 ka 90 hai, use hilao: `30, 60, 120` (gap 90), phir `30, 60, 140` (gap 110), phir shop 3 khatam. Ye 60 print karta hai. **Lekin ye galat jawab hai!** Sorted list me right jaana price ko bada karta hai, kabhi chhota nahi. Sabse mehenge pointer ko hilaana upar ko aur ooncha karta hai. **Seekh: sorted list me pointer sirf 1 disha me chalta hai, to poochho kaunsa move madad kar bhi sakta hai. Yahan sirf neeche wale ko uthana kar sakta hai.**

**Doosra galat raasta: jab koi bhi shop ant par ho to ruko.** Loop ko "jab tak har shop me agla price hai" likhna safe lagta hai. Example 3 me shop 1 me sirf `50` hai, to wo loop `50, 10, 45` (gap 40) dekhta hai aur turant ruk jaata hai. **Lekin ye galat jawab hai!** Jis pointer ko hilna hai wo shop 2 ka hai, 10 par, aur shop 2 me bahut kuch bacha hai. Asli walk aage chalta hai: `50, 20, 45` (gap 30), `50, 30, 45` (gap 20), `50, 40, 45` (gap 10), `50, 60, 45` (gap 15), `50, 60, 55` (gap 10, strictly behtar nahi), aur phir shop 1 apne aakhri price par sabse sasta hai, to wo rukta hai. **Seekh: tabhi ruko jab jis pointer ko hilaana hai wo hil na sake. Aakhri price par baithi shop tab tak theek hai jab tak wo sabse sasti nahi.**

**Barabar sabse saste prices.** Agar 2 shops ka `lo` same hai, to kaunsa pointer hile? Koi bhi. Maan lo `a[i] = b[j] = lo`. `a[i]` ko chhodne ka argument ab bhi chalta hai: `a[i]` wale har bache triple ka gap kam se kam abhi wala hai. Hamara code pehle shop 1, phir shop 2, phir shop 3 hilaata hai, par koi bhi tay choice same jawab deti hai. Example 4, sab 7: pehle triple `7, 7, 7` ka gap 0 hai, walk shop 1 ko teen baar hilaata hai, aur shop 1 khatam hone par rukta hai. Gap 0, prices `7 7 7`.

**Tie rule muft me milta hai.** Ab dilchasp hissa. Rule kehta hai: sabse chhota gap, phir sabse chhota total, phir sabse chhota `x`, phir sabse chhota `y`. Hamara loop sirf gaps compare karta hai, strict `<` ke saath. Wo sahi triple kyun chunta hai?

Example 2 dekho. Walk:

| step | a[i] | b[j] | c[k] | gap | kept? | move |
|---|---|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 2 | haan, best = 2 | i |
| 2 | 4 | 2 | 3 | 2 | nahi, 2 < 2 nahi | j |
| 3 | 4 | 5 | 3 | 2 | nahi | k |
| 4 | 4 | 5 | 6 | 2 | nahi | i: shop 1 khatam, ruko |

Gap 2 wala pehla triple `1 2 3` hai, sabse sasta. Ye kismat nahi hai.

**Fact 1: har pointer sirf aage badhta hai, to har price sirf badhta hai.** Walk ke dekhe kinhi 2 triples ko compare karo, ek pehle wala aur ek baad wala. Shop dar shop, baad wala price kam se kam pehle wale jitna hai. To baad wale triple ka total kam se kam pehle wale jitna hai, aur agar totals barabar hain to 3 prices bhi barabar hain. Doosre shabdon me, walk ke dekhe triples me "pehle" ka matlab "sasta ya same" hai.

**Fact 2: walk best triple dekhta hai.** Maan lo `T` wo triple hai jo tie rule chahta hai, aur `v` uska sabse sasta price. "Better" wale argument se, `T` ke baaki 2 prices apni shops me pehle price ≥ `v` hain (warna unhe badalne se same gap ke saath chhota total milta). Aur `v` khud apni shop me, value ke roop me, pehla price ≥ `v` hai. To `T` "har shop me pehla price ≥ `v`" hai. Ab walk dekho. Jab tak current triple ka sabse sasta `v` se neeche hai, walk `v` se neeche wale price se pointer hataata hai. To koi pointer kabhi ≥ `v` wale price ko laanghta nahi, aur koi pointer khatam nahi hota (har shop me `T` wala price aage hai). Jis pehle pal sabse sasta price ≥ `v` hota hai, har pointer ≥ `v` wale price par hai bina kisi ko laanghe, yaani theek pehle price ≥ `v` par. Wo triple `T` hai, aur walk use dekhta hai.

In 2 facts ko jodo. Walk `T` dekhta hai. `T` se pehle dekha gaya same sabse chhote gap wala koi bhi triple har shop me `T` jitna ya usse sasta hota, to uska total zyada se zyada `T` ka hota, aur kyunki best-gap triples me `T` ka total sabse chhota hai, wo `T` ke barabar hota. To **sabse chhote gap wala pehla triple `T` hai**, aur strict `<` pehla rakhta hai.

Chalo Example 3 par Fact 2 jaanchte hain. Wahan `T` `50, 40, 45` hai, aur uska sabse sasta price `v = 40` hai, shop 2 se. Pehla price ≥ 40 shop 1 me 50, shop 2 me 40 aur shop 3 me 45 hai: bilkul `T`. Walk me sabse sasta price 10, phir 20, phir 30 hai, sab 40 se neeche, aur har baar walk shop 2 ka pointer hilaata hai, jo 40 se neeche wale price par hai. Shop 1 ka 50 aur shop 3 ka 45 kabhi laanghe nahi jaate. Jab shop 2 40 par pahunchti hai, `50, 40, 45` ka sabse sasta 40 hai, aur walk step 4 par `T` dekh raha hai. Baad wale triple `50, 60, 55` ka gap same hai, par wo shops 2 aur 3 me mehenga hai, jaisa Fact 1 vaada karta hai.

Bonus: in 2 facts se ye bhi dikhta hai ki rule ke aakhri 2 levels kabhi kuch tay nahi karte. Sabse chhote total wala har best-gap triple ek "pehla price ≥ `v`" triple hai ("Better" wale argument se), to walk use dekhta hai (Fact 2). Aur walk ke dekhe barabar totals wale 2 triples barabar hain (Fact 1). To aisa sirf 1 triple hai, aur "sabse chhota total" hi use chun leta hai. Statement me "phir `x`, phir `y`" humne isliye rakha ki rule kaagaz par poora ho.

**Teesra galat raasta: `<` ki jagah `<=`.** 1 character badlo, `gap <= best`, aur Example 2 ka walk jawab badalta rehta hai: `1 2 3`, phir `4 2 3`, phir `4 5 3`, phir `4 5 6`. Ye `4 5 6` print karta hai. **Lekin ye galat jawab hai!** Fact 1 se, aakhri best-gap triple sabse mehenga hai. **Seekh: jab walk candidates ko ek jaane-pehchaane order me dekhta hai, to `<` ya `<=` soch kar chuno: `<` pehla rakhta hai, `<=` aakhri.**

> **Note:** Yahi chunaav har jagah aata hai: "maximum ka pehla index" ke liye `>` chahiye, "maximum ka aakhri index" ke liye `>=`. Comparison type karne se pehle zor se bolo ki barabar candidates me se tumhe kaunsa chahiye, aur loop pehle kisse milta hai.

**Complexity.** Har kadam 1 pointer ko 1 kadam right le jaata hai, aur 1 list khatam hone se pehle 3 pointers milkar zyada se zyada `n + m + p − 3` baar hil sakte hain. To walk zyada se zyada `n + m + p − 2` triples dekhta hai, har ek par O(1) kaam: O(n + m + p). Ye har list ek baar padhta hai aur lists ke alawa koi extra memory nahi chahiye. Isse behtar nahi ho sakta, kyunki input to padhna hi hai.

## Code likho

Agar Example 1 ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya saare 3 pointers 0 se shuru hote hain?
- Kya gap `hi − lo` hai, `lo` aur `hi` saare 3 current prices par liye gaye?
- Kya jawab tabhi update hota hai jab gap **strictly** chhota ho (ya bilkul pehle triple par)?
- Kya loop `lo` wala pointer hilaata hai, aur sirf wahi?
- Kya wo tabhi rukta hai jab hila hua pointer apni list ke ant se aage chala jaaye, tab nahi jab koi list apne aakhri price par ho?
- Kya 3 prices shop order me print hote hain, `x y z`, sorted nahi?
- Kya 1 price wali shop theek hai? (Uska pointer sirf ek baar hil sakta hai, aur sirf jab wo sabse sasta ho, jo walk khatam karta hai.)

**C++.**

```cpp
int i = 0, j = 0, k = 0;
long long best = -1;   // -1 means none yet
long long pa = 0, pb = 0, pc = 0;
while (true) {
    long long lo = min({a[i], b[j], c[k]});
    long long hi = max({a[i], b[j], c[k]});
    long long gap = hi - lo;
    if (best < 0 || gap < best) {
        best = gap;
        pa = a[i], pb = b[j], pc = c[k];
    }
    if (a[i] == lo) {
        if (++i == n) break;
    } else if (b[j] == lo) {
        if (++j == m) break;
    } else {
        if (++k == p) break;
    }
}
cout << best << '\n' << pa << ' ' << pb << ' ' << pc << '\n';
```

`min({...})` aur `max({...})` initializer list lete hain, to 3 values ko nesting nahi chahiye. Pointers `++i == n` se hilte hain: pehle hilao, phir dekho list khatam hui ya nahi, jo theek "us shop me agla price nahi" hai. Order zaroori hai: jo version `i` hilaata hai aur agle round me bina check kiye `a[i]` padhta hai, wo vector ke ant se 1 aage padhega, jo C++ me undefined behaviour hai aur crash ki jagah kachra print kar sakta hai. Gap `int` me aata hai, par har jagah `long long` ka koi kharcha nahi aur sochne ki 1 cheez kam ho jaati hai.

**Java.**

```java
int i = 0, j = 0, k = 0;
long best = -1;   // -1 means none yet
long pa = 0, pb = 0, pc = 0;
while (true) {
    long lo = Math.min(a[i], Math.min(b[j], c[k]));
    long hi = Math.max(a[i], Math.max(b[j], c[k]));
    long gap = hi - lo;
    if (best < 0 || gap < best) {
        best = gap;
        pa = a[i]; pb = b[j]; pc = c[k];
    }
    if (a[i] == lo) {
        if (++i == n) break;
    } else if (b[j] == lo) {
        if (++j == m) break;
    } else {
        if (++k == p) break;
    }
}
System.out.print(best + "\n" + pa + " " + pb + " " + pc + "\n");
```

`Math.min` 2 arguments leta hai, to 3 values ke liye 2 calls chahiye. `-1` ki shuruaati value chalti hai kyunki har asli gap kam se kam 0 hai; `Long.MAX_VALUE` bhi chalta. `long` values par `a[i] == lo` seedha number comparison hai. (`Long` objects par `==` references compare karta aur bade values ke liye fail hota. Prices `long[]` me rakho.)

**Code kabhi prices kyun nahi jodta.** Tie rule totals ki baat karta hai, aur total `3 · 10^9` tak pahunch sakta hai, `int` ke paar. Jo hal totals compare karta hai use 64-bit chahiye. Hamara hal totals compare hi nahi karta: Fact 1 aur Fact 2 poore rule ko "pehla best gap rakho" me badal dete hain. Kam operations, overflow ke chhupne ki kam jagah.

**Brute force ke saath test karo.** Tie rule par bharosa paane ka sabse achha tareeka stress loop hai. Har shop me 8 tak prices aur 10 tak ke prices wale random inputs banao (taaki repeats aur ties har jagah hon), walk aur poori key wala brute force chalao, compare karo, aur kuch hazaar baar dohrao. Sabse mehenga hilaana, koi bhi shop ant par ho to rukna, aur `<=`, sab kuch hi koshishon me fail hote hain, aise inputs par jo haath se jaanchne layak chhote hain. Jab humne ye problem banaya, aise loop ne proof likhne se pehle laakhon inputs par Fact 2 ki pushti bhi ki.

[[code-tabs]]

C++ aur Java code kadam-kadam match karte hain: 3 lists padho, 3 pointers ke saath chalo, 2 lines print karo. C version 3 numbers ke minimum aur maximum ke liye 2 chhote helpers use karta hai. JavaScript version 3 arguments ke saath `Math.min` aur `Math.max` use karta hai; `10^9` tak ke prices JavaScript numbers me exact hain. Saare versions poora input ek saath padhte hain, kyunki sabse bade tests lagbhag 900 KB ke hain.

> **Note:** Loop 15 lines ka hai. Asli kaam usse pehle tha: ye dekhna ki sirf sabse sasta price hilaane layak hai, rukne ka niyam chunna, aur saabit karna ki "pehla" hi "sabse sasta" hai. Jab sochna ho jaaye to code chhota hissa hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur 3 pointers aur best gap ko dekhte hain.

[[visual:three-shops-dry-run]]

Walk 7 triples dekhta hai. Best gap pehle 3 kadmon me 60 se 30 se 20 tak girta hai; baaki 4 triples sab bure hain, aur walk tab rukta hai jab shop 3 sabse sasti hai aur uska agla price nahi.

**Time complexity:** O(n + m + p). Har kadam O(1) kaam karta hai aur 1 pointer aage le jaata hai, to zyada se zyada `n + m + p − 2` kadam hain. Brute force ko `n · m · p` kadam chahiye, `10^15` tak.

**Space complexity:** padhi gayi 3 lists ke liye O(n + m + p). Walk ko khud sirf 3 pointers aur best triple chahiye.

Dilchasp observations:

- **Sirf sabse sasta kaam ka move kar sakta hai.** Sorted lists pointer ko sirf 1 taraf chalne deti hain, aur sirf neeche wale ko uthana gap chhota kar sakta hai.
- **Har move ek price ko hamesha ke liye retire karta hai.** Isiliye walk linear hai: har price sabse saste ke roop me zyada se zyada ek baar dekha jaata hai.
- **Monotone walks tie rules ko aasan banate hain.** Jab har dekha gaya triple pichhlon jitna ya usse mehenga ho, to "pehla best" hi "sabse sasta best" hai. Strict `<` tie rule kar deta hai.
- **Minimum fix karo, lower bounds lo.** "Better" wala idea ek aam auzaar hai: jab lakshya minimum aur maximum par tika ho, minimum fix karo aur baaki sab ko jitna allowed ho utna chhota rakho.
- **Rukne ka niyam hilne ke niyam se match hona chahiye.** Hum tab rukte hain jab jis pointer ko hilaana hai wo hil na sake, tab nahi jab koi aur pointer ant par ho.

Humne ise kaise test kiya:

- Poori key wale brute force ne har chhota test jaancha.
- 10 ke grid par prices wali lists, aur values share karti lists, same sabse chhote gap wale kai triples banati hain, jo `<=` ko pakadta hai.
- 1 oonche price wali shop jiske paas baaki dheere-dheere chadhti hain, best triple ko us shop ke aakhri price par pahunchne ke baad rakhti hai, jo koi bhi list ant par ho to rukna pakadta hai.
- Overlap na karti shops (sasti, beech, mehengi) aur saare 1s ke saamne saare `10^9`s wali shops sabse bade gaps deti hain.
- 10^5 tak prices wali lists teen loops wala hal pakadti hain.
- Samples aur random tests sabse mehenge pointer ko hilaana pakadte hain.

Aam galtiyan:

- Sabse mehenge price wala pointer hilaana, ya kisi tay shop ka.
- Koi bhi list apne aakhri price par pahunche to ruk jaana.
- `<=` se update karna, jo barabar gap wale triples me sabse mehenga rakhta hai.
- `int` me totals compare karna: totals `3 · 10^9` tak jaate hain.
- 3 prices ko shop order ki jagah sorted print karna.
- List ke ant ke aage padhna, hile hue pointer ko use karne ke baad ant check karke, pehle nahi.

Is chapter ke related problems: `smallest-gap-two-lists` (2 lists ke saath yahi walk, jahan gap sirf `|x − y|` hai), `common-in-two-sorted` (2 sorted lists par 2 pointers, chhote wale ko hilaate hue), `count-pairs-in-range-sum` (1 sorted list par opposite-end pointers) aur `three-sum-zero-unique` (1 element fix karo, phir baaki par 2 pointers).

Interview follow-ups:

- **Agar 3 ki jagah `K` shops hon?** Har shop ka 1 pointer price ke hisaab se min-heap me rakho, aur sabse bada current price track karo. Sabse sasta nikaalo, gap jaancho, us shop ka agla price daalo, koi shop khatam ho to ruko. Kul `N` prices ke liye ye O(N log K) hai. Ye classic "har list se 1 element dhakne wali sabse chhoti range" hai.
- **Agar lists sorted na hon?** Pehle har ek ko sort karo: O(N log N), phir wahi walk.
- **Kya tum ise 3 vaakyon me saabit kar sakte ho?** Sabse saste pointer ko hilaana safe hai, kyunki us price wale har bache triple ka gap kam se kam abhi wala hai. Sabse sasti shop khatam hone par rukna safe hai, usi wajah se. Har pointer sirf aage badhta hai, to best gap wala pehla triple hi sabse sasta hai.
- **Agar `|x − y| + |y − z| + |z − x|` minimise karna ho?** 3 numbers ke liye ye sum hamesha `2 · (max − min)` hai, to ye wahi problem hai. 3 numbers ko order me likho to dikhta hai: beech wala kat jaata hai.
- **Agar prices ki jagah positions chahiye?** Best record me `i`, `j` aur `k` rakho. Repeats ke saath interviewer se tay karo ki kaunsi copy batani hai; walk naturally har price ki pehli position deta hai.
- **Agar total ko budget B ke andar bhi rehna ho?** Fact 2 kisi bhi value `v` ke liye chalta hai, sirf best ke liye nahi: har us price `v` ke liye jiske barabar ya usse bada price har shop me ho, walk triple "har shop me pehla price ≥ `v`" dekhta hai. Us triple ka gap bhi aur total bhi un triples me sabse chhota hai jinka sabse sasta price `v` hai. To wahi walk rakho aur triple tabhi maano jab uska total zyada se zyada B ho (64-bit me). Agar `v` wala triple budget se upar hai, to sabse saste price `v` wala har triple bhi hai.
- **Sabse chhote gap wale kitne triples hain?** Walk nahi bata sakta, kyunki wo zyaadatar triples chhod deta hai. Phir se sabse sasta price `v` fix karo, aur har doosri shop me `[v, v + gap]` ke prices 2 binary searches se gino. Guna karo, aur dhyaan rakho ki jis triple ka sabse sasta price 2 shops me ho wo do baar na gina jaaye.

**Revision card:** 3 pointers 0 par; triple dekho, gap strictly chhota ho to rakho; sabse chhote price wala pointer hilao; wo list khatam ho to ruko. O(n + m + p). `<` pehla best triple rakhta hai, aur kyunki prices sirf badhte hain, wahi sabse sasta hai.

**Jab har candidate sirf 1 taraf se sudhar sakta ho, wahi taraf hilao aur kuch nahi; jab walk monotone ho, "pehla best" hi "sabse chhota best" hai.**
