## Samasya

**`k` shops hain, aur shop `j` ke paas prices ki ek sorted list hai. Band `[lo, hi]` good hai agar har shop ka koi price uske andar ho. Sabse patla good band (barabari par sabse chhota `lo`) print karo aur kitne alag good bands ki width yahi sabse chhoti hai.**

```text
Input              Output
1                  8 10 2
3
4 3 8 14 20
3 6 9 21
4 1 10 16 22
```

Band `[8, 10]` shop 1 se 8, shop 2 se 9 aur shop 3 se 10 leta hai, to uski width 2 hai. Band `[20, 22]` 20, 21 aur 22 leta hai, width bhi 2. Isse patla kuch kaam nahi karta: koi price teeno shops nahi bechti, aur width 1 ka koi band, jaise `[8, 9]` ya `[9, 10]`, teeno ko nahi pakadta. To jawab `8 10` hai, aur 2 sabse patle bands hain.

## Samasya samjho

Turant code par mat koodo. Statement teen numbers maangta hai, aur har ek ka apna jaal hai: band, tie ka niyam aur ginti. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me kuch bhi ginne se pehle poochho ki "alag" ka matlab kya hai. Yahan do bands alag hain jab unke `lo` alag hon. Do barabar prices se pahuncha band phir bhi ek band hai. Wahi ek vaakya code ki ek poori line tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- `k` shops hain; har ek ke paas **kam se kam ek** price hai, aur uske prices **sorted** hain (non-decreasing, repeat allowed).
- Band `[lo, hi]` **good** hai agar **har** shop ke paas ek price `p` ho jiska `lo ≤ p ≤ hi`.
- Hume **sabse chhoti width** `hi − lo` chahiye.
- Sabse patle bands me **sabse chhote `lo`** wala print karo.
- Saath me print karo ki **kitne** alag sabse patle bands hain, unke `lo` se gine.
- `t` festivals, har ek alag.

Ek baat bhi tay kar lete hain jiska statement ishara karta hai: **sabse patla band asli prices par shuru aur khatam hota hai.** Agar `lo` koi price na hota, to band ka sabse chhota chuna price `lo` se upar hota, aur `lo` ko usi tak upar le jaane se ek patla good band milta. Yahi `hi` ke liye bhi sach hai. To har sabse patla band `[some price, some price]` hai, aur ye ginti me seemit hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def narrowest_band(shops):
    # shops[j]: the sorted prices of shop j, at least one each
    # return: (lo, hi, count)
    #   [lo, hi] = the narrowest good band, the smallest lo on ties
    #   count    = how many different lo give that same narrowest width
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye sorted lists ki list leta hai aur teen numbers lautata hai.

### Input ke baare me sawaal

- Kitni shops? **1 se `10^5`.** Ek shop allowed hai.
- Kul kitne prices? Poori file me **`10^5` tak**.
- Kya kisi shop ka ek hi price ho sakta hai? **Haan.** Tab har good band me wo price hona chahiye.
- Kya shop ke andar prices repeat ho sakte hain? **Haan**, aur shops ke beech bhi.
- Prices kitne bade hain? **0 se `10^9`.** Fark 32 bits me aata hai, par har language me surakshit rehne ke liye hum 64-bit integers lete hain.

### Bands ke baare me sawaal

- Kya width 0 ho sakti hai? **Haan**, jab ek price har shop bechti ho.
- Ek shop ke saath jawab kya hai? Har price akela width 0 ka good band hai. To `lo = hi =` sabse chhota price, aur ginti **alag** prices ki ginti hai.
- Kya sabse patla band unique hai? **Nahi**, pehle sample me do hain. Isiliye tie ka niyam aur ginti hain.

### Tareeke ke baare me sawaal

- Kya bands dekhne ka koi natural kram hai? **Haan, `lo` se.** Har mumkin `lo` ke liye ek sabse achha `hi` hai: `lo` se shuru hone wala sabse patla good band.
- Diye `lo` ke liye wo sabse achha `hi` kya hai? Har shop ka **kam se kam `lo` wala sabse sasta price** lo. Band ko inme sabse bade tak pahunchna hoga. Agar kisi shop ke paas kam se kam `lo` ka price nahi, to `lo` se koi good band shuru nahi hota.
- Kya ginne ke liye bands kisi khaas kram me chahiye? `lo` se ginna sabse aasan hai agar `lo` ke candidates sorted kram me aayein, taaki barabar `lo` values ek ke baad ek aayein.

### Repeat prices ke baare me sawaal

- Kya ek shop ek price do baar likh sakti hai? **Haan.** Band ke liye isse kuch nahi badalta: shop ka koi price band me hai ya nahi. Merge ke liye iska matlab hai ki ek hi price ek se zyada baar pop ho sakta hai.
- Kya do shops ek price share kar sakti hain? **Haan**, aur agar har shop ke paas wo price hai, to jawab width 0 ka band hai.
- Kya repeat price ginti me ek band jodta hai? **Nahi.** Ginti alag `lo` par hai, to 5 ki teen copies se pahuncha `[5, 5]` ek band hai.
- Kya repeats hamare tareeke ko dheema karenge? **Nahi.** Har copy ek push aur ek pop hai, to cost prices ki ginti ke anupaat me rehti hai.

### Output ke baare me sawaal

- Har festival ke teen numbers: `lo`, `hi`, aur 1 se alag prices ki ginti tak ka count.
- Ginti kam se kam 1 hai: sabse patla band hamesha hota hai, kyunki poore festival ke sabse chhote se sabse bade price tak ka band good hai.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar bands `lo` ki jagah chune prices ke `(lo, hi)` pairs se gine jaate, to ginti bilkul alag number hoti.

Ab input aur output samajh aa gaye. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain.

```text
one shop: 5 5 7                    ->  5 5 2
```

**Kyun ye example?** Ye sabse aasan case hai. Ek shop ke saath har alag price width 0 ka band hai: `[5, 5]` aur `[7, 7]`. Ginti 2 hai, 3 nahi, kyunki do 5 ek hi band dete hain.

```text
shops: (1 4) (4 4 9)               ->  4 4 1
```

**Kyun ye example?** Dono shops 4 par bechti hain, to `[4, 4]` good hai aur width 0 hai. Width 0 ko koi nahi hara sakta. Doosri shop me 4 do baar hai, par wo bhi ek hi band hai.

```text
shops: (1 5 9) (3 7 11)            ->  1 3 5
```

**Kyun ye example?** Kai bands barabar hain: `[1, 3]`, `[3, 5]`, `[5, 7]`, `[7, 9]` aur `[9, 11]` sabki width 2 hai. Jawab pehla print karta hai, aur ginti 5 hai. Jo program aakhri mila band rakhta hai, ya galat ginta hai, wo yahan fail hota hai.

```text
shops: (50) (1 2 3 4) (96 97 98 99)  ->  4 96 1
```

**Kyun ye example?** Ek shop ka beech me sirf ek price 50 hai, aur ek shop usse bahut upar hai. Band ko shop 2 se shop 3 tak khinchna padta hai, aur sabse achha `[4, 96]` hai: shop 2 ka sabse bada price aur shop 3 ka sabse chhota. Ek-price wali shop ka matlab ye bhi hai ki khoj jaldi rukni chahiye: 50 paar karne ke baad koi band use nahi rakh sakta.

Haath se chalane ke liye hum pehla sample lenge: usme alag lambaai ki teen shops hain, beech me sabse achha band, bilkul ant me doosra sabse achha band, aur ek shop khatam hone se rukna.

Kuch observations:

- Good band **har shop ke ek chune price** se tay hota hai: band `[smallest chosen, largest chosen]` hai.
- Tay `lo` ke liye har shop me sabse achha chunaav uska **`≥ lo` wala sabse sasta price** hai. Koi bhi mehnga chunaav sirf `hi` ko upar dhakelta hai.
- Jaise `lo` badhta hai, har shop ka "`≥ lo` wala sabse sasta price" apni sorted list me **sirf aage badhta** hai. Kabhi peeche nahi jaata.
- To agar hum `lo` values badhte kram me aazmaayein, har shop ko sirf **ek pointer** chahiye jo aage badhe. Ye sorted lists ke merge jaisa lagta hai.

### Brute force

Sabse bhola idea har shop se har mumkin tareeke se ek price chunta hai aur har band naapta hai. Pehle sample me `4 · 3 · 4 = 48` tareeke hain; 20 prices wali 5000 shops ke saath ye `20^5000` tareeke hote, 6000 se zyada digits ka number. Brute force ke liye bhi hume kuch samajhdaar chahiye.

Chalo index 0 se shuru karte hain, jaise koi dhyaan se kaagaz par karega. Sabse simple sahi idea: har price ko `lo` maan kar aazmao. Har `lo` ke liye har shop me binary search se uska `≥ lo` wala sabse sasta price dhoondho. Band inme sabse bade par khatam hota hai. Sabse patla band rakho, barabari par pehla, aur barabari gino.

```python
best = None
for lo in sorted(set(p for s in shops for p in s)):
    hi = -1
    for s in shops:
        i = bisect_left(s, lo)
        if i == len(s):
            hi = None
            break
        hi = max(hi, s[i])
    if hi is None:
        continue
    if best is None or hi - lo < best[0]:
        best = [hi - lo, lo, hi, 1]
    elif hi - lo == best[0]:
        best[3] += 1
```

Do baatein dekho. Hum **alag** prices (`set`) par loop karte hain, to har `lo` ek baar aazmaya jaata hai, jisse ginti sahi hoti hai. Aur hum unhe badhte kram me strict `<` ke saath aazmaate hain, to pehla sabse patla band rehta hai.

Chalo ise pehle sample par index 0 se chalate hain. Alag prices hain 1, 3, 6, 8, 9, 10, 14, 16, 20, 21 aur 22.

```text
lo   shop 1 (3 8 14 20)  shop 2 (6 9 21)  shop 3 (1 10 16 22)   hi   width
1        3                   6                1                  6     5
3        3                   6               10                 10     7
6        8                   6               10                 10     4
8        8                   9               10                 10     2   best
9       14                   9               10                 14     5
10      14                  21               10                 21    11
14      14                  21               16                 21     7
16      20                  21               16                 21     5
20      20                  21               22                 22     2   tie
21       -                                                      stop
```

`lo = 21` par shop 1 ke paas `≥ 21` ka koi price nahi, to wahan ya baad me koi good band shuru nahi hota. Sabse patli width 2 hai, pehli baar `lo = 8` par, aur phir `lo = 20` par. Jawab `8 10 2` milta hai.

Ye hamara `solutions/brute.py` hai. Iski cost: `lo` ke roop me `N` tak alag prices, guna `k` binary searches, har ek `O(log m)`, to `O(N · k · log m)`. har ek me 20 prices wali 5000 shops me `10^5` prices ke saath ye lagbhag `10^5 · 5000 · 5 = 2.5 · 10^9` kadam hai. Hamare anti tests theek isi shakal ke hain, aur iska C++ version time se bahar ho jaata hai.

Chalo **complexity ke dabbe** dekhte hain:

- `O(N log N)`: saare prices ek saath sort karna, ya ek heap jisme har price par ek push aur ek pop.
- `O(N log k)`: `k` size ka heap, har price par ek push aur ek pop.
- `O(N · k)`: har `lo` par har shop ka ek scan, jo hamare paas hai (upar se ek log).

Observation "har shop ka pointer sirf aage badhta hai" kehta hai ki har `lo` ke liye har shop dobara nahi khojni chahiye. Pointers ko **aage badhana** chahiye.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. Yahan do observations ek saath fit hote hain: "`lo` badhte kram me aazmao" aur "har shop ka pointer sirf aage badhta hai" milkar ek merge batate hain.

### Optimal

Chalo har shop me uske pehle price par ek pointer rakhte hain. Pointers ke neeche ke prices ko **heads** kaho. Heads har shop se ek price rakhte hain, to `[smallest head, largest head]` hamesha good band hai.

Ab, kaunsa pointer aage badhe?

- Agar hum aisa pointer badhayein jo sabse chhote head par **nahi** hai, to sabse chhota head wahi rehta hai, aur sabse bada head sirf badh sakta hai ya wahi rehta hai. Band patla nahi ho sakta. Bekaar.
- Agar hum **sabse chhote** head ka pointer badhayein, to sabse chhota head badh sakta hai, aur band patla ho sakta hai. Sirf yahi chaal madad kar sakti hai.

To niyam hai: **band `[smallest head, largest head]` likho, phir sabse chhote head ka pointer uski shop ke agle price par le jao.** Jab us shop me agla price na ho, **ruko**.

Rukna surakshit kyun hai? Sabse chhota head `v` us shop ka tha jiska aakhri price `v` hai. `v` se upar shuru hone wale kisi band me us shop ka koi price nahi. To baaki saare good bands `v` ya neeche shuru hote hain, aur wo hum dekh chuke.

Hum har `lo` ka sabse achha band kyun dekhte hain? Jab sabse chhota head `v` hai aur wo pehli baar pop hota hai, har shop ka pointer uske `≥ v` wale sabse saste price par hai. Kyun: pointer sirf un prices se aage gaya jo pehle sabse chhote head ke roop me pop hue, aur wo sab `v` se chhote the (ya `v` ke barabar, jise hum ginti me sambhaalenge). Har aage na guzra price ek head hai ya kisi head ke baad, aur har head `≥ v` hai. To sabse bada head theek `lo = v` ka sabse achha `hi` hai, wahi number jo brute force ne binary searches se nikala.

Hume do cheezein jaldi chahiye:

1. **Sabse chhota head**, baar-baar, jabki heads badalte hain: `(price, shop, index)` ka **min-heap**.
2. **Sabse bada head**: ye sirf badhta hai (heads sirf aage badhte hain), to har push par update hone wala **ek variable** `cur_max` kaafi hai. Doosra heap nahi chahiye.

Ye lesson ka **k-way merge** hai: `(value, list, index)` ka wahi heap jo `k` sorted lists merge karta hai, saath me ek chalta maximum. Merge prices ko badhte kram me pop karta hai, jo theek "`lo` badhte kram me aazmao" hai.

**Galat raasta #1: sabse bada head ek baar nikaalna.** `cur_max` ko pehle prices se nikaal kar bhool jaana lubhaata hai. Ise shops `(1 2 100)` aur `(50)` par chalao. Shuru me heads 1 aur 50 hain, to `cur_max = 50`, aur band `[1, 50]` ki width 49 hai. 1 pop, 2 push: band `[2, 50]`, width 48. 2 pop, 100 push. Ab 50 pop: purane `cur_max` ke saath band `[50, 50]` hota, width 0!

**Lekin ye galat jawab hai!** Shop 1 ka head ab 100 hai, to `lo = 50` par asli band `[50, 100]` hai, width 50. Sabse achha `[2, 50]` hai, width 48. Auzaar ke thaile ke liye seekh: **chalta maximum har baar update hona chahiye jab set me kuch aaye**, sirf shuru me ek baar nahi.

**Galat raasta #2: shop khatam hone ke baad bhi merge chalaate raho.** Sorted lists ka merge aam taur par **har** list khaali hone tak chalta hai. Yahan ye galat hai. Ise shops `(1 50)` aur `(2)` par chalao. 1 pop: band `[1, 2]`, width 1. 50 push. 2 pop: band `[2, 50]`, width 48, aur shop 2 ab khaali hai. Agar aage chalein, to 50 pop karke width 0 ka "band" `[50, 50]` likhte hain. **Lekin ye galat jawab hai!** Us band me shop 2 ka koi price nahi. Seekh: **"har list se ek" wale merge me, pehli khatam hone wali list khoj khatam karti hai.**

Ab **tie ka niyam** aur **ginti**.

- Tie ka niyam sabse chhota `lo` maangta hai. Merge `lo` ko badhte kram me aazmata hai, to hum best ko sirf **strictly** chhoti width par update karte hain. Tab pehla sabse patla band rehta hai.
- Ginti best width wale alag `lo` ki ginti maangti hai. Ek price kai baar pop ho sakta hai: shop 1 ka 5 aur shop 2 ka 5 `v = 5` ke do pops hain. Unme **pehla** pop `lo = 5` ka sabse achha `hi` dekhta hai (upar dikhaya). Usi `v` ke baad ke pops aage badhe heads dekhte hain, to unka `hi` wahi ya bada hota hai, kabhi chhota nahi. To hum `v` ko tabhi ginte hain jab uske band ki width best ho **aur** `v` pichhle gine `lo` se alag ho. Kyunki pops badhte kram me aate hain, barabar `v` ek ke baad ek hote hain, aur ek variable `last` kaafi hai.

**Galat raasta #3: har pop ginna.** Agar hum best width wala har pop ginein, to sample 2 ka teesra festival, shops `(5 5)` aur `(5)`, band `[5, 5]` ko do ya teen baar ginta hai: 5 ka pehla pop width 0 deta hai, aur 5 ka agla pop bhi width 0. **Lekin ye galat jawab hai!** Ye ek band hai. Seekh: **jawab ginte waqt tay karo ki do jawab alag kab hain, aur code wahi compare kare.**

Tareeke ka **recap**:

1. Har shop ka pehla price min-heap me `(price, shop, 0)` ke roop me push karo; `cur_max` = sabse bada pehla price.
2. Dohraao: sabse chhota `(v, j, i)` pop karo. Band `[v, cur_max]` `lo = v` ka sabse achha band hai.
3. Agar uski width best se **chhoti** hai, wo best banta hai, aur ginti `last = v` ke saath 1 se phir shuru hoti hai. Agar **barabar** hai aur `v ≠ last`, ginti badhti hai aur `last = v`.
4. Agar shop `j` me index `i` ke baad price nahi, ruko. Warna `(shops[j][i + 1], j, i + 1)` push karo aur `cur_max` update karo.

Ye raha pseudocode:

```text
heap = {(shops[j][0], j, 0) for every shop j}
cur_max = max of the first prices
best = none, count = 0, last = none
loop:
    (v, j, i) = pop the smallest from heap
    width = cur_max - v
    if best is none or width < best:
        best = width, lo = v, hi = cur_max, count = 1, last = v
    else if width == best and v != last:
        count = count + 1, last = v
    if i + 1 == length of shop j:
        stop
    push (shops[j][i + 1], j, i + 1)
    cur_max = max(cur_max, shops[j][i + 1])
return lo, hi, count
```

Chalo ise pehle sample par shuru se haath se chalate hain. Shops: 1 = `(3 8 14 20)`, 2 = `(6 9 21)`, 3 = `(1 10 16 22)`.

```text
heads 3, 6, 1         cur_max 6
pop 1  (shop 3)   band [1, 6]    width 5    best 5, lo 1, count 1
       push 10    cur_max 10
pop 3  (shop 1)   band [3, 10]   width 7
       push 8     cur_max 10
pop 6  (shop 2)   band [6, 10]   width 4    best 4, lo 6, count 1
       push 9     cur_max 10
pop 8  (shop 1)   band [8, 10]   width 2    best 2, lo 8, count 1
       push 14    cur_max 14
pop 9  (shop 2)   band [9, 14]   width 5
       push 21    cur_max 21
pop 10 (shop 3)   band [10, 21]  width 11
       push 16    cur_max 21
pop 14 (shop 1)   band [14, 21]  width 7
       push 20    cur_max 21
pop 16 (shop 3)   band [16, 21]  width 5
       push 22    cur_max 22
pop 20 (shop 1)   band [20, 22]  width 2    equal, new lo: count 2
       shop 1 has no price after 20: stop
answer 8 10 2
```

Har row brute-force table ki ek row se milti hai, usi kram me. Dekho best kaise badla: `lo = 1` par width 5, phir `lo = 6` par 4, phir `lo = 8` par 2, aur baad me `lo = 20` par sirf barabar width. 9, 10, 14 aur 16 ke pops ne chaude bands diye aur kuch nahi badla; phir bhi wo zaroori hain, kyunki merge pehle se nahi jaan sakta ki kaunsa `lo` jeetega. Heap ne ek pop aur ek push se wo kiya jo brute force ne teen binary searches se kiya.

Chalo sample 2 ka teesra festival bhi chalate hain, shops `(5 5)` aur `(5)`, ginti dekhne ke liye:

```text
heads 5, 5            cur_max 5
pop 5  (shop 1)   band [5, 5]    width 0    best 0, lo 5, count 1, last 5
       push 5     cur_max 5
pop 5  (shop 1)   band [5, 5]    width 0    equal, but v == last: not counted
       shop 1 has no price after index 1: stop
answer 5 5 1
```

Aur teesra example, shops `(1 5 9)` aur `(3 7 11)`, jahan paanch bands barabar hain:

```text
heads 1, 3            cur_max 3
pop 1  (shop 1)   band [1, 3]    width 2    best 2, lo 1, count 1
       push 5     cur_max 5
pop 3  (shop 2)   band [3, 5]    width 2    equal, new lo: count 2
       push 7     cur_max 7
pop 5  (shop 1)   band [5, 7]    width 2    equal, new lo: count 3
       push 9     cur_max 9
pop 7  (shop 2)   band [7, 9]    width 2    equal, new lo: count 4
       push 11    cur_max 11
pop 9  (shop 1)   band [9, 11]   width 2    equal, new lo: count 5
       shop 1 has no price after 9: stop
answer 1 3 5
```

Best ek baar, pehle pop par, set hua aur kabhi nahi badla, kyunki har baad ki width barabar thi, chhoti nahi. Ye strict `<` ka kaam hai: pehla band jawab rehta hai, aur barabar wale sirf ginti me judte hain.

Aakhir me chautha example, shops `(50)`, `(1 2 3 4)` aur `(96 97 98 99)`, jahan ek shop khoj khatam karti hai:

```text
heads 50, 1, 96       cur_max 96
pop 1  (shop 2)   band [1, 96]   width 95   best 95, lo 1, count 1
       push 2     cur_max 96
pop 2  (shop 2)   band [2, 96]   width 94   best 94, lo 2, count 1
       push 3     cur_max 96
pop 3  (shop 2)   band [3, 96]   width 93   best 93, lo 3, count 1
       push 4     cur_max 96
pop 4  (shop 2)   band [4, 96]   width 92   best 92, lo 4, count 1
       shop 2 has no price after 4: stop
answer 4 96 1
```

Merge 50 pop karne se pehle hi ruk gaya: shop 2 ke 4 par khatam hote hi, upar shuru hone wala har band shop 2 ko miss karta hai. Ek-price wali shop ko hi khoj rokni zaroori nahi thi; koi bhi shop khatam ho, kaafi hai.

Pehle kaunsa 5 pop hota hai, maayne nahi rakhta: barabar prices par heap shop number compare karta hai, par koi bhi kram wahi jawab deta hai, kyunki 5 ka pehla pop hamesha har head ko 5 par dekhta hai.

### Merge kabhi koi band kyun nahi chhodta

Chalo argument ko ek baar poori tarah dhyaan se karte hain, kyunki poora tareeka isi par tika hai. Hamara daava: **jab price `v` pehli baar pop hota hai, har shop ka pointer us shop ke `≥ v` wale sabse saste price par khada hai.**

Koi bhi shop `s` lo. Uska pointer kuch prices se aage gaya hai; unme har ek pehle pop hua tha. Merge non-decreasing kram me pop karta hai, aur ye `v` ka **pehla** pop hai, to pehle pop hua har price `v` se **chhota** hai. To pointer jin prices se aage gaya wo sab `< v` hain. Doosri taraf, pointer ke neeche ka price heap me hai, aur heap ki sabse chhoti entry `v` hai, to pointer ke neeche ka price `≥ v` hai. List sorted hai, to pointer ke neeche ka price pehla `≥ v` price hai: theek `≥ v` wala sabse sasta price.

To `v` ke pehle pop par `cur_max` saari shops ke `≥ v` wale saste prices me sabse bada hai: `lo = v` ka sabse achha `hi`. Aur har good band kisi price par shuru hota hai (ye humne shuru me saabit kiya), aur merge rukne se pehle har price pop hota hai, jab tak merge kisi shop ke khatam hone se pehle na ruke, aur us case me us price se koi good band shuru hi nahi hota. To har candidate `lo` apne sabse achhe `hi` ke saath dikhta hai. Kuch nahi chhootta.

### Saare prices bas sort kyun nahi karte?

Achha sawaal: merge saare prices sorted kram me pop karta hai, to saare `N` prices ek baar sort karke unpar kyun na chalein? Kyunki har `lo` ke liye hume **sabse bada head** bhi chahiye, aur heads is par nirbhar hain ki har price kis shop se aaya. Akela sort `lo` ka kram deta hai, band nahi. Heap dono ek saath deta hai: `lo` ka kram (pop se) aur har shop ka abhi ka head (abhi pop hui shop ka agla price push karke). Neeche ka two-pointer tareeka sorted list se heads wapas paane ka doosra raasta hai: wo har shop ki ginti rakhta hai.

### Usi jawab tak ek alag raasta

Ek aur `O(N log N)` tareeka jaanne layak hai, kyunki ye samasya ko nayi taraf se dikhata hai. Saare prices ek list me `(price, shop)` ke roop me daalo aur sort karo. Ab good band is sorted list ki ek **window** hai jisme har shop kam se kam ek baar ho. Do pointers sarkao: right end ko tab tak badhao jab tak window me har shop na aa jaaye, phir left end ko jitna ho sake badhao jab tak wo phir bhi har shop rakhe. Har baar window `[left price, right price]` ek candidate hai. Ye "sabhi rangon wali sabse chhoti window" pattern hai, har shop ki ginti ke saath.

Chalo ise pehle sample par chalate hain. Merge hui list, har price ki shop ke saath:

```text
price  1  3  6  8  9  10  14  16  20  21  22
shop   3  1  2  1  2   3   1   3   1   2   3
```

Right end 6 tak jaata hai (shops 3, 1 aur 2 sab andar): window `[1, 6]`, width 5. Left end chalta hai: 1 chhodne se shop 3 chali jaati, to wo rukta hai. Right end 8, 9, 10 tak (shop 3 phir se): 1 chhodo, ab `[3, 10]`; 3 chhodo (shop 1 ke paas abhi 8 hai): `[6, 10]`, width 4; 6 chhodo (shop 2 ke paas abhi 9 hai): `[8, 10]`, width 2; 8 chhodne se shop 1 chali jaati, to left end rukta hai, aur aise hi aage. Mili windows wahi bands hain jo heap ne paaye. Ye bas heads ki jagah ginti se wahan pahunchta hai.

Ye sahi hai aur utna hi tez. Heap version ke yahan do chhote fayde hain: merge list ke `O(N)` ki jagah `O(k)` memory leta hai, aur **jaldi rukta** hai, jaise hi ek shop khatam ho. Two-pointer version ka ek fayda hai: use heap bilkul nahi chahiye. Interview me dono batana aur ek chunne ka kaaran dena mazboot chaal hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya heap **har shop ki ek entry** rakhta hai, `(price, shop, index)` ke roop me? Haan. Pehle price aur phir shop compare karna barabari par kram tay rakhta hai.
- Kya `cur_max` **har push par** update hota hai? Haan.
- Kya pop hui shop me agla price na ho to push se pehle **rukte** hain? Haan.
- Kya best sirf **strictly** chhoti width par update hota hai? Haan, to sabse chhota `lo` jeetta hai.
- Kya ginti sirf **naye** `v` (`v != last`) par badhti hai? Haan.
- Kya heap, `cur_max`, best, ginti aur `last` **har festival** ke liye reset hote hain? Haan: ye function ke andar rehte hain.
- Java me comparator `Long.compare` use karta hai, kabhi `a[0] - b[0]` nahi. C aur JavaScript me heap haath se likha hai.

[[code-tabs]]

> **Note:** Heap entry me index kyun rakhein? Kyunki price pop hone par hume pata hona chahiye ki uski shop ka **agla** price kahan hai. Tuple `(price, shop, index)` loop ki har zaroorat le chalta hai, aur shop number barabari ko ek tay tareeke se todta hai, to har language usi kram me pop karti hai.

> **Note:** Dekho loop kitna chhota hai: pop, compare, shayad ruko, push, maximum update. Asli kaam ye argument tha ki sirf sabse chhota head aage badhe, aur ye faisla ki kya gina jaaye.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain. Har pop ek naya `lo` aazmata hai; heads ka maximum uska sabse achha `hi` deta hai; shop 1 khatam hone par merge rukta hai.

[[visual:price-band-dry-run]]

### Time complexity kya hai?

Har price heap me zyada se zyada ek baar push aur ek baar pop hota hai. Heap me kabhi `k` se zyada entries nahi hoti, to har kaam ki cost `O(log k)` hai. Time complexity `O(N log k)` hai, jahan `N` prices ki ginti hai. `N = 10^5` aur `k = 5000` ke saath ye lagbhag `10^5 · 13 ≈ 1.3 · 10^6` heap kadam hain, binary-search brute force ke lagbhag `2.5 · 10^9` ke saamne.

### Space complexity kya hai?

Heap `k` entries rakhta hai, aur shops khud `N` leti hain. To input ke alawa `O(k)` extra jagah.

Do charam shakalein formula jaanchne me madad karti hain. `k = 1` (ek shop) ke saath heap me ek entry hai, har kaam `O(1)` hai, aur loop shop par ek baar chalta hai: `O(N)`. `k = N` (har shop ka ek price) ke saath heap saare `N` prices se ek baar banta hai, pehla pop hi band `[smallest, largest]` deta hai, aur pehli shop turant khatam hoti hai: loop ek pop ke baad rukta hai. Dheeme case beech me hain, kai shops aur har ek me kai prices, jo theek hamare anti tests ki shakal hai.

### Dilchasp observations

- Saboot ki shakal jaani-pehchaani hai: "koi aur chaal sirf haalat bigaad sakti hai, to greedy chaal surakshit hai". Yahi shakal is chapter ki bus wali samasya (sabse bada guzra pump kabhi bura chunaav nahi) aur certificates wali samasya (sabse lamba course hatana kabhi nuksaan nahi karta) me dikhi. Shakal seekho, to naye problems me pehchaan loge.
- **Sirf sabse chhota head aage badhe.** Ye ek vaakya saare combinations (`m[1] · m[2] · ... · m[k]`) ki khoj ko ek pass me badal deta hai. Ye chhote saboot wala greedy kadam hai: koi aur head badhana sirf band chauda kar sakta hai.
- Heads ka maximum **kabhi neeche nahi jaata**, to use apna heap nahi chahiye. Jab band ka ek side sirf badhta hai, variable kaafi hai; heap sirf us side ko chahiye jo dono taraf hilta hai.
- Merge prices badhte kram me pop karta hai, jo hume tie ka niyam (strict `<`) aur ginti (barabar `v` padosi hain) muft me deta hai. Kaam ka kram chunna aksar hisaab-kitaab ko aasan bana deta hai.
- Pehli khaali shop par rukna "saari lists merge karo" aur "har list se ek chuno" ka fark hai. Wahi heap code dono patterns chalata hai, par rukne ka niyam alag hai.
- Ginti ko koi extra pass nahi chahiye tha. Kyunki merge `lo` values badhte kram me dekhta hai aur har band uske pehle pop par theek ek baar nikalta hai, repeats chhodne ke liye ek variable `last` kaafi tha. Jab bhi best jawab ginne hon, pehle poochho ki tumhara algorithm candidates kis kram me deta hai; sorted kram aksar ginti ko ek line ka badlaav bana deta hai.
- Jawab asli prices par shuru aur khatam hota hai. Aise chhote tathya jaldi saabit karna (do lines lagi) baad ke shakon ki poori kism hata deta hai, jaise "kya ho agar sabse achha `lo` do prices ke beech ho?".

### Aam galtiyan

- **Purana maximum.** Sabse bada head ek baar nikaalna aur kabhi update na karna. Tab bands asal se patle dikhte hain, aur jawab aisa band bhi ho sakta hai jo kisi shop ko miss kare. Hamara edge test `(1 2 100) (50)` ise pakadta hai.
- **Khaali shop ke baad merge.** Pehli khatam shop khoj khatam karti hai. Hamare `short` tests ek shop ko ek hi price dete hain.
- **Best update karte waqt `<=`.** Ye aakhri sabse patla band rakhta hai, pehla nahi. Hamare `steps` tests barabar widths se bhare hain.
- **Alag `lo` ki jagah pops ginna.** Shops ke beech barabar prices repeat pops banate hain. Hamare `dup` tests sirf teen alag prices use karte hain.
- **Chune prices ke `(lo, hi)` pairs ginna.** Statement bands ginta hai, jo width tay hone par `lo` se pehchaane jaate hain.
- **Java me ghatane wala comparator.** `int` me cast kiye `long` values par `a[0] - b[0]` overflow ho sakta hai; `Long.compare` lo.
- **Input galat padhna.** Har shop ki line uske count `m` se shuru hoti hai, phir prices. Count ko price padhne se sab khisak jaata hai.
- **Festivals ke beech reset na karna.** Heap, `cur_max`, best aur `last` sab ek festival ke hain.
- **Har `lo` ke liye har shop dobara khojna.** Sahi hai, par 5000 shops wale hamare anti tests ise bahut dheema bana dete hain.

### Tests kaise bane

Chhote random tests binary-search brute force se jaanche gaye, jo dheema hai par bharosa karne layak simple hai. Khaas shakalein har galti ko nishana banati hain: `dup` sirf teen alag prices use karta hai taaki repeat pops har jagah hon; `steps` har shop ko barabar doori wala run deta hai taaki kai bands barabar hon; `far` ek shop ko baaki se bahut upar rakhta hai; `short` ek shop ko ek price deta hai taaki merge jaldi ruke. Anti tests me 20 prices wali 5000 shops hain, jo brute force ko arabon kadam aur heap ko lagbhag ek million kadam deti hain.

> **Note:** Aisi samasya padhte waqt teen jaal (purana maximum, pehli khaali shop par ruko, alag `lo` gino) ek card par likho aur kuch din baad phir dekho. Aisa spaced, active recall ek hi baithak me hal do baar padhne se kahin behtar pattern yaad rakhta hai.

### Edge cases jo hamare tests jaanchte hain

Ek price wali ek shop, repeat price wali ek shop, paanch alag prices wali ek shop (width 0 ke paanch bands), do ek-price wali shops, 0 se `10^9` tak sabse chauda band, sabse upar ke price par width 0 ka band, teen barabar shops, ek line me paanch barabar-width bands, beech me ek-price wali shop, har jagah ek hi price, door-door do sabse patle bands, purane maximum ka jaal, gap ke paar khinchne wala band, aur ek file me `10^4` tak festivals.

### Interview follow-ups

- "Har shop ka chuna price print karo." Sabse achha band milne par us pal ke heads hi chune prices hain; unhe heap se copy karo (ya kadam yaad rakho aur dobara chalao).
- "Band ko saari nahi, `k` me se kam se kam `r` shops ke prices rakhne hain." Merge list par two-pointer version lo, ginti ke saath ki window kitni shops dhakti hai.
- "Din bhar shops naye prices jodti hain, aur committee baar-baar poochhti hai." Tab lists badalti hain; har shop par balanced tree aur ek samajhdaar structure chahiye, ya agar sawaal kam hon to har baar dobara banao.
- "Har shop ki list bahut badi hai aur stream me aati hai, ek-ek price, sorted kram me." Heap tareeka phir bhi chalta hai, kyunki use sirf abhi pop hui shop ka **agla** price chahiye; wo kabhi peeche nahi dekhta. Ye un tareekon par asli fayda hai jinhe saare prices ek saath memory me chahiye.
- "Prices sorted nahi hain." Pehle har shop sort karo: `O(N log N)`, aur baaki wahi.
- "Har width `w` ke liye gino ki theek `w` width ke kitne good bands hain." Merge har `lo` ka sabse achha band deta hai; usi `lo` aur chaude `hi` wale bands bhi good hain, to har `w` ki ginti me zyada dhyaan chahiye. Batao kya pata hai aur kya naya hai.
- "Sabse patle bands me sabse sasta, sabse chhote `hi` wala, print karo." Tay width ke saath sabse chhota `hi` sabse chhota `lo` hai, to jawab nahi badalta. Ye jaanchna ki naya niyam kuch nahi badalta, ye bhi jawab ka hissa hai.
- "Sirf do shops hain." Tab do sorted lists par do pointers kaafi hain; heap bilkul nahi. Tareeka samajhne ka achha sanket ye jaanna hai ki kab uski zaroorat nahi.

**Reflection se seekh purane idea se judti hai: lesson ka k-way merge sorted lists ko kram me pop karta hai; ek chalta maximum aur pehli khaali list par rukna jodo, aur wahi heap har list se ek item rakhne wala sabse patla band dhoondh leta hai.**
