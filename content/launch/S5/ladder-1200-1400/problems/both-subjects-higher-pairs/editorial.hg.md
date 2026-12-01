## Samasya

**Har student ka ek maths mark aur ek science mark hai. Student `B` student `A` ko harata hai jab `B` dono me strictly upar ho. Wo jode `(A, B)` gino jahan `B`, `A` ko harata hai. Ise `higherPairs(marks)` ke roop me likho.**

```text
Input       Output
4           5
10 10
20 20
20 20
30 30
```

Dono `(20, 20)` students `(10, 10)` ko harate hain: 2 jode. `(30, 30)` baaki teeno ko harata hai: 3 jode. Dono `(20, 20)` students barabar hain, to koi doosre ko nahi harata. Kul 5.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do zaroori sawaal hain "kya ek subject me barabari ginti hai?" (nahi, dono strictly upar hone chahiye) aur "jawab kitna bada ho sakta hai?" (`int` se bada).

Chalo statement ko uske **key hisson** me todte hain:

- Har student **marks ki ek jodi** `(m, s)` hai.
- `B`, `A` ko harata hai jab `m[B] > m[A]` **aur** `s[B] > s[A]`, dono **strict**.
- Hum **jode** `(A, B)` ginte hain; har joda ek baar gina jaata hai, us disha me jahan `B`, `A` ko harata hai (dono taraf nahi ho sakta).
- `n` **70000** tak hai.
- Jawab lagbhag **`2.4 · 10^9`** ho sakta hai: isko 64 bits chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long higherPairs(vector<pair<int, int>> marks) {
    // returns the number of pairs (A, B) with B strictly higher than A in both subjects
}
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye jodon par ek ginti lautata hai, aur 70000 students ke saath hum har joda nahi dekh sakte.

### Input ke baare me sawaal

- Kya list kisi tarah sorted hai? **Nahi.**
- Kya do students ke bilkul same marks ho sakte hain? **Haan.** Tab koi doosre ko nahi harata.
- Kya do students ka maths mark same aur science alag ho sakta hai? **Haan.** Wo phir bhi ek doosre ko nahi harate: maths strictly upar nahi hai.
- Marks kitne bade hain? **1 se 99999.**

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan**, jaise ek hi student, ya aise marks jahan har oonche maths ka science neecha ho.
- Sabse bada jawab kya hai? Jab har student apne neeche ke har student ko harata hai, ginti `n(n − 1) / 2` hai. `n = 70000` ke liye ye `2449965000` hai, jo `2147483647` paar karta hai. To ginti `long long` / `long` honi chahiye.

### Jodon ke baare me sawaal

- Kya `(A, B)` wahi joda hai jo `(B, A)`? Ye alag kram hain, par zyada se zyada ek hi gin sakta hai, kyunki `B`, `A` se upar aur `A`, `B` se upar ek saath nahi ho sakte.
- Kya student khud ko harata hai? **Nahi**: koi cheez khud se strictly upar nahi.
- Hum jode ginte hain ya students? **Jode.** Jo student 5 ko harata hai wo 5 jodta hai.

### Tareeke ke baare me sawaal

- Kya "harana" ek ranking hai, jahan bas sort karke gin sakein? **Nahi.** Do students ek doosre se tulna ke bahar ho sakte hain: `(70, 40)` aur `(60, 80)` har ek ek subject jeetta hai. To ye ek kram nahi; ek saath do kram hain.
- Kya ek subject se sort karna madad karta hai? **Haan, bahut.** Maths se sort karne ke baad "maths me upar" ban jaata hai "list me baad me", aur sirf science ki shart bachti hai. Isse 2D sawaal ek list ke baare me 1D sawaal ban jaata hai.

Students ko points ki tarah banana madad karta hai: maths horizontal axis par, science vertical par. Tab `B`, `A` ko theek tab harata hai jab `B`, `A` se strictly **upar aur daayen** ho. Pehle sample ke liye:

```text
science
  90 |                 D(70,90)
  80 |           C(60,80)        F(80,80)
  70 |   E(40,70)
  60 |       A(50,60)
  40 |                 B(70,40)
     +----------------------------------- maths
        40   50   60   70   80
```

`D`, `A`, `C` aur `E` ke upar-daayen hai. `F`, `A`, `B` aur `E` ke upar-daayen hai, par `C` ke nahi (barabar oonchai) aur `D` ke nahi (neeche). `C`, `A` aur `E` ke upar-daayen hai. Aur koi kisi ke upar-daayen nahi. Ye 8 jode hain, aankh se gine. Algorithm har joda dekhe bina yahi karta hai: maths se sort karna tasveer ko baayen se daayen padhta hai, aur merge sort har point ke liye pehle ke wo points ginta hai jo strictly neeche hain.

> **Note:** "Dono me strictly upar" kehna aasan hai aur code me galat karna bhi aasan, kyunki ties **do** jagah se ghus sakti hain: barabar maths aur barabar science. Sahi hal ko dono ko jaan-boojh kar sambhalna chahiye, aur hamare tests me dono kism ki ties hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
(50, 60), (60, 80), (70, 40)   ->   1
```

**Kyun ye example?** Ye tulna ke bahar ka joda dikhata hai: `(70, 40)` maths me dono se upar par science me dono se neeche hai, to wo kisi ko nahi harata, aur use bhi koi nahi harata. Sirf `(60, 80)`, `(50, 60)` ko harata hai.

```text
(70, 10), (70, 20), (70, 30), (70, 40)   ->   0
```

**Kyun ye example?** Sabka maths mark same hai. Agar hum maths se sort karke "list me baad me badhta science" ginein, to in students ko **nahi** ginna chahiye, chahe unke science marks badh rahe hon.

```text
(1, 1), (2, 2), (3, 3), (4, 4), (5, 5)   ->   10
```

**Kyun ye example?** Poori chain: har joda ginta hai, to jawab `5 · 4 / 2 = 10` hai, 5 students ke liye sabse bada. Ise 70000 students tak badhao to jawab `int` ki seema paar kar jaata hai.

Haath se chalane ke liye hum pehla sample (chhah students) lenge: isme maths me tie, science me tie aur tulna ke bahar ke jode hain.

Kuch observations:

- Students ko maths se sort karo. Tab list me `A` pehle aur `B` baad wale jode ke liye "B ka maths upar" apne aap sach hai **agar** unke maths marks alag hain.
- To jawab sorted list me `i < j` aur `s[i] < s[j]` wale jodon ki ginti hai, barabar maths wale jodon **ko chhod kar**.
- Barabar-maths wale jodon ko khatam karne ke liye barabar maths marks ko science **descending** se sort karo. Tab barabar maths ke group me science baayen se daayen kabhi nahi badhta, to group ke andar koi joda `s[i] < s[j]` nahi rakhta. Apvaad apne aap gayab.
- `i < j` aur `s[i] < s[j]` wale jode ginna inversions (`s[i] > s[j]`) ginne ka mirror hai, jo merge sort `O(n log n)` me karta hai.

### Kaunsa tool aur kyun

"Kisi kram ki shart wale `i < j` jode gino, `n` lagbhag `10^5`": clue map se ye **divide and conquer** hai, merge sort se ginti. Bas ek extra step pehla sort hai, jo do sharton ko ek bana deta hai. "Pehli key se sort, doosri key par gino" wala ye kadam 2D me hawi jode ginne ka standard tareeka hai, aur tie ka niyam (barabar pehli keys par doosri key descending) ise sateek banata hai. Size ka clue bhi yahi kehta hai: 70000 students `n²` ko mana karte hain, aur "kram ki shart wale jode gino" theek wahi kaam hai jiske liye is stage me merge sort counting bana tha.

### Brute force

Har ordered joda jaancho:

```python
total = 0
for i in range(n):
    for j in range(n):
        if m[i] < m[j] and s[i] < s[j]:
            total += 1
```

Ye sahi aur seedha hai, aur yahi hamara `brute.py` hai. 70000 students ke saath ye `70000² ≈ 4.9 · 10^9` checks karta hai: Python me minute, aur C++ me bhi kai second. Hume lagbhag `n log n` chahiye.

Ek doosra lubhaane wala idea: marks integers hain, to ek table `cnt[m][s]` banao ki har marks jodi wale kitne students hain, 2D prefix sums lo, aur har student ke liye padho ki kitne strictly upar-daayen hain. 99999 tak marks ke saath table me lagbhag `10^10` cells honge: memory me namumkin. Ye idea sirf tab chalta hai jab marks chhote hon (jaise 100 me se), aur ye samasya isliye aisi banayi gayi hai ki wo na chale.

### Optimal

1. Students ko maths ascending se sort karo; barabar maths par science **descending** se.
2. Us kram me science marks lo: ek array `s`.
3. Merge sort se `i < j` aur `s[i] < s[j]` wale jode gino.

Merge sort ginti aise kaam karti hai. `countPairs(s, lo, hi)` `s[lo..hi)` ko ascending sort karta hai aur uske andar ke jode lautata hai. Ye `mid` par baantta hai, har aadhe ke andar recursively ginta hai (har aadha sorted lautta hai), aur phir merge ke dauraan `i` left aadhe me aur `j` right aadhe me wale jode ginta hai:

- Do pointers chalao, `i` left aadhe me aur `j` right aadhe me.
- Agar `s[i] < s[j]` (strictly), to `s[i]` rakho aur `i` aage badhao.
- Warna `s[j] ≤ s[i]`: `s[j]` rakho. **Ab tak** rakha har left score, `s[lo..i−1]`, `s[j]` se strictly chhota hai (neeche saabit karenge). `i − lo` jodo.
- Jab left aadha khatam ho, to har bacha right score saare left scores se bada hai: har ek ke liye `mid − lo` jodo.

```python
def count_pairs(s, tmp, lo, hi):
    if hi - lo <= 1:
        return 0
    mid = (lo + hi) // 2
    total = count_pairs(s, tmp, lo, mid) + count_pairs(s, tmp, mid, hi)
    i, j, k = lo, mid, lo
    while i < mid and j < hi:
        if s[i] < s[j]:
            tmp[k] = s[i]; i += 1
        else:
            total += i - lo
            tmp[k] = s[j]; j += 1
        k += 1
    copy the rest of the left half
    for each remaining right score: total += mid - lo, copy it
    s[lo:hi] = tmp[lo:hi]
    return total
```

Jab hum `s[j]` rakhte hain to har rakha left score `s[j]` se strictly chhota kyun hai? Left score `s[i']` isliye rakha gaya tha kyunki us pal intezaar kar rahe right score `s[j']` ke liye `s[i'] < s[j']` tha. Right aadha sorted hai aur `j' ≤ j`, to `s[j'] ≤ s[j]`. Isliye `s[i'] < s[j]`. Aur abhi intezaar kar raha left score, `s[i]`, `≥ s[j]` hai (isiliye humne `s[j]` rakha), aur sorted left aadhe me uske baad wala sab bhi. To ginti `i − lo` theek un left scores ki ginti hai jo `s[j]` se strictly neeche hain.

Chalo ise pehle sample par haath se chalate hain. Students maths se sorted, barabari par science ooncha pehle:

```text
maths:    40  50  60  70  70  80
science:  70  60  80  90  40  80      <- this is s
```

Dekho `(70, 90)`, `(70, 40)` se pehle aata hai. Ab merge sort se `i < j` aur `s[i] < s[j]` wale jode gino (indexes 0 se):

```text
count(0..6): split at 3
  count(0..3): split at 1
    count(0..1): one element, 0
    count(1..3): split at 2
      [60] and [80]: 60 < 80, place 60; left empty, place 80: +1        total 1
      sorted: 60 80
    merge [70] with [60 80]:
      70 vs 60: 60 <= 70, place 60, +0 (no left placed yet)
      70 vs 80: 70 < 80, place 70
      left empty, place 80: +1                                          total 1 + 1 = 2
      sorted: 60 70 80
  count(3..6): split at 4
    count(3..4): one element, 0
    count(4..6): [40] and [80]: place 40; left empty, place 80: +1       total 1
    merge [90] with [40 80]:
      90 vs 40: place 40, +0
      90 vs 80: place 80, +0
      left has 90, right empty: no more right scores                     total 1
      sorted: 40 80 90
  merge [60 70 80] with [40 80 90]:
    60 vs 40: place 40, +0
    60 vs 80: place 60
    70 vs 80: place 70
    80 vs 80: equal, so place the right 80, +2 (60 and 70 are below it)
    80 vs 90: place 80
    left empty, place 90: +3                                            cross 5
  total = 2 + 1 + 5 = 8
```

Jawab 8 hai, expected output. Ye teen hisson me aaya: left aadhe ke andar 2 jode (maths 40, 50, 60 wale students), right aadhe ke andar 1 joda (maths 70, 70, 80), aur 5 jode jo split ke aar-paar hain. Aar-paar wale jode wo hain jo top level par merge ginta hai; andar wale jode recursive calls ne usi tarah, ek level neeche, gine. Step `80 vs 80` dekho: right 80 (student `(80, 80)`) ko 60 aur 70 ke liye `+2` milta hai, par left 80 (student `(60, 80)`) ke liye **nahi**, kyunki barabar science nahi ginta. Bilkul yahi niyam hai.

Ab doosra sample, `(10, 10), (20, 20), (20, 20), (30, 30)`. Barabari descending ke saath sorted (dono `(20, 20)` waise bhi barabar hain), `s = 10 20 20 30`. `i < j` aur `s[i] < s[j]` wale jode: `10 < 20`, `10 < 20`, `10 < 30`, `20 < 30`, `20 < 30`: 5. Dono 20 wala joda **nahi** gina jaata kyunki `20 < 20` jhooth hai. Jawab 5. Top level par merge ise aise dekhta hai, left aadha `10 20` aur right aadha `20 30` (dono pehle se sorted, dono ke andar 1 joda):

```text
10 vs 20: 10 < 20, place 10
20 vs 20: equal, place the right 20, +1 (only 10 is below it)
20 vs 30: place the left 20
left empty, place 30: +2 (10 and 20 are below it)
cross = 3; inside = 1 + 1; total = 5
```

Barabar joda doosri line me tay hota hai: right 20 left 20 se **pehle** rakha jaata hai, to wo us 20 ko chhota nahi dekhta.

> **Note:** Tie ke do niyam do alag jagah rehte hain. Barabar **maths** pehla sort sambhalta hai (maths group ke andar science descending). Barabar **science** merge ka strict `<` sambhalta hai. Kisi ek ko badlo aur koi test toot jaata hai.

Ye raha ek group par tie ka niyam, edge test `(1, 3), (1, 2), (2, 2), (2, 3), (3, 1), (3, 4)`. Maths se sorted, har maths group me science ooncha pehle:

```text
maths:    1  1  2  2  3  3
science:  3  2  3  2  4  1
```

`i < j` aur `s[i] < s[j]` wale jode: `(1,3)` → `(3,4)`; `(1,2)` → `(2,3)` aur `(3,4)`; `(2,3)` → `(3,4)`; `(2,2)` → `(3,4)`. Ye 5 hain. Har maths group ke andar science marks neeche jaate hain (3 phir 2, 3 phir 2, 4 phir 1), to group ke andar koi joda nahi gina jaata. Agar groups science ascending se sorted hote (`2 3 | 2 3 | 1 4`), to pehle do groups me `2 → 3` aur aakhri me `1 → 4` wale jode ghus aate: 3 extra, aur jawab 8 galat hota.

### Sort wali trick bilkul sahi kyun hai

Koi bhi do students `A` aur `B` lo jahan hamare sorted kram me `A`, `B` se pehle hai.

- Agar `m[A] < m[B]`: `B`, `A` ko theek tab harata hai jab `s[A] < s[B]`, aur hum yahi ginte hain. Sahi.
- Agar `m[A] = m[B]`: `B`, `A` ko nahi harata. Hamare kram me `s[A] ≥ s[B]` (group ke andar science descending), to `s[A] < s[B]` jhooth hai aur joda nahi gina jaata. Sahi.
- `m[A] > m[B]` ho hi nahi sakta, kyunki list maths se sorted hai.

Aur jis jode me `A`, `B` ko harata hai (doosri disha), wo list me "B pehle A" ki tarah dikhta hai, to usi kram me ek baar gina jaata hai. Har joda list ke kram me ek baar dekha jaata hai, aur theek tab gina jaata hai jab baad wala student pehle wale ko harata hai.

Ek galat mod jo dekhne layak hai: `(maths, science)` dono ascending se sort karo, "swabhavik" sort. `(70, 10), (70, 20), (70, 30), (70, 40)` par science list `10 20 30 40` hai, aur merge 6 jode ginta hai, par jawab 0 hai: maths me koi upar nahi. **Seekh: jab do sharton ko sort karke ek banao, to jaan-boojh kar tay karo ki sort pehli key ki ties ke saath kya karta hai.**

Doosra galat mod: merge me left score ko tab pehle rakho jab `s[i] <= s[j]`. Ye aam "stable" merge hai, aur sort ke liye sahi hai, par ye `i − lo` me `s[j]` ke **barabar** left scores bhi gin leta hai. Doosre sample par ye dono `(20, 20)` students ko joda ginta hai aur 6 print karta hai. **Seekh: merge ka comparison tay karta hai ki kaunse jode gine jaate hain; strict shart ke liye ye strict hona chahiye.**

Teesra galat mod type hai: `int total`. Lagbhag 65536 se kam students ki chain wala har test fit hota hai, to chhote tests paas hote hain. 70000 students ki poori chain me `2449965000` jode hain, aur `int` ghoom kar negative number ban jaata hai. **Seekh: type chunne se pehle sabse bade jawab ka andaaza lagao; jodon ki ginti `n²` ki tarah badhti hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya sort maths ascending, phir science **descending** hai? Haan.
- Kya merge ka comparison **strict** hai (`s[i] < s[j]` left wala rakhta hai)? Haan.
- Kya hum `i − lo` (ab tak rakhe left scores) jodte hain, `i` nahi? Haan; `i`, `lo` se shuru hota hai, 0 se nahi.
- Jab left aadha khatam ho, kya har bache right score ke liye `mid − lo` jodte hain? Haan.
- Kya total **64-bit** integer hai? Haan.
- Kya recursion ki depth surakshit hai? Haan, lagbhag `log2(70000) ≈ 17`.
- Kya merge `tmp` me likh kar wapas copy karta hai, taaki dono aadhe padhte waqt kabhi overwrite na hon? Haan.

[[code-tabs]]

Languages ke notes:

- **C++:** `sort` ka custom comparator barabar maths par `a.second > b.second` lautata hai. Comparator strict weak order hona chahiye: barabar elements par kabhi `true` mat lautao, to `>` use karo, `>=` nahi.
- **Java:** `int[][]` par lambda ke saath `Arrays.sort`; `Integer.compare(b[1], a[1])` science descending deta hai. Aam taur par comparator ke roop me `b[1] − a[1]` se bacho: bade values par ye overflow kar sakta hai (yahan marks chhote hain, par aadat maayne rakhti hai).
- **C:** overflow se bachne ke liye `(x > y) − (x < y)` se bana comparator ke saath `qsort`.
- **JavaScript:** `marks.sort((a, b) => a[0] − b[0] || b[1] − a[1])`. Ginti `2^53` se neeche rehti hai, to `Number` sateek hai.
- **Python:** `sorted(marks, key=lambda p: (p[0], −p[1]))`. Science mark ko negate karne se maths group ke andar descending kram milta hai.

Paancho versions har call ke ant me merge hui range ko `tmp` se wapas `s` me copy karte hain. Wahi copy caller ko sorted aadha dikhati hai; use bhoolne se aadhe unsorted rehte hain, merge galat jode ginta hai, aur bug sirf kuch se zyada students wale inputs par dikhta hai.

### Ek aur tareeka: Fenwick tree

Wahi sort karne ke baad list ko baayen se daayen chalo aur science mark se indexed ek Fenwick tree (binary indexed tree) rakho. Har student ke liye, strictly chhote science mark wale pehle ke students ki ginti `s − 1` tak ka prefix sum hai; use jawab me jodo, phir jagah `s` par 1 jodo.

```python
fen = [0] * (MAXS + 1)
total = 0
for m, s in order:                 # sorted by maths, science descending on ties
    total += prefix_sum(fen, s - 1)
    add(fen, s, 1)
```

Ye bhi `O(n log n)` hai, isko bhi wahi tie ka niyam chahiye, aur strict "chhota" prefix sum ka `s − 1` ban jaata hai. Dono tareeke jaanne layak hain; merge sort wale ko koi extra structure nahi chahiye aur yahi tool ye ladder practice karwaati hai.

Jo bhi tareeka chuno, hal ka dhaancha wahi teen steps hai: sahi tie niyam ke saath pehli key se sort karo, har student ko uski doosri key tak ghatao, aur `O(n log n)` me badhte jode gino. Merge sort aur Fenwick tree ke beech sirf aakhri step badalta hai, aur is samasya ke bugs pehle do steps me rehte hain.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame merge ka wo pal hai jab ek right score rakha jaata hai aur uske neeche ke left scores ginti me jode jaate hain.

[[visual:both-subjects-dry-run]]

### Time complexity kya hai?

Pehla sort `O(n log n)` hai. Merge sort ke lagbhag `log2 n` levels hain, har ek merges aur ginti ke liye `O(n)` kaam karta hai. To Time complexity `O(n log n)` hai: lagbhag `70000 · 17 ≈ 1.2` million merge steps.

### Space complexity kya hai?

Science array aur scratch array `tmp`: `O(n)`. Recursion ki depth `O(log n)` hai.

### Dilchasp observations

- `s[i] < s[j]` wale jode ginna aur inversions (`s[i] > s[j]`) ginna ek hi algorithm hai, bas merge ka comparison ulta. `i < j` wale jodon ki ginti hamesha `n(n − 1) / 2 = (increasing pairs) + (inversions) + (equal pairs)` hai.
- Jawab 2D me "hawi jodon" ki ginti hai. Ye theek tab 0 hai jab students ek antichain banate hain: maths se sort karne ke baad science kabhi strictly nahi badhta.
- Science marks par Fenwick tree (binary indexed tree) ek aur `O(n log n)` hal deta hai: sorted list se guzro aur har student ke liye chhote science mark wale pehle ke students gino. 99999 tak ke marks us size ke tree me aate hain. Isko bhi wahi tie niyam chahiye.
- Poori chain maximum hai: har joda ginta hai. Hamara boundary test theek wahi hai, 70000 students aur jawab `2449965000` ke saath.
- Random marks par ek student lagbhag ek chauthaai doosron ko harata hai: ek random point ke liye, doosra random point uske upar-daayen hone ka sambhav lagbhag `1/4` hai. To 70000 students wale random test ka jawab `70000² / 4 ≈ 1.2 · 10^9` ke paas hai. Hamara pehla bada random test `1226372734` print karta hai, theek us andaaze par.
- Pehle sample par pehchaan jaancho: `s = 70 60 80 90 40 80` me 15 jode `i < j` hain; 8 badhte hain, 1 barabar hai (dono 80), to 6 inversions hone chahiye. Seedhe gino: `70 > 60`, `70 > 40`, `60 > 40`, `80 > 40`, `90 > 40`, `90 > 80`: chhah. Teeno numbers ka jod 15 hai.

### Aam galtiyan

- Maths ki ties ko science ascending se sort karna.
- Merge me `<=`.
- Ginti ke liye `int`.
- `i − lo` ki jagah `i` jodna.
- "Left aadha khatam" wala loop bhoolna, jise har bache right score ke liye phir bhi `mid − lo` jodna hai.
- Pehle maths se sort karne ki jagah input ka asli kram use karna.
- Pehle science se sort karke maths par ginna, par maths wala tie niyam rakhna: dono keys ki bhoomika saath me badalni chahiye.

### Ek jaldi stress test

Bahut chhoti range (1 se 5) ke marks ke saath 1 se 20 students ki random lists banao, taaki dono subjects me har jagah ties hon, aur `brute.py` se milao. Phir shakalein jodo: sab barabar, sabka ek maths mark, sabka ek science mark, poori chain, aur ek antichain. Chhoti range zaroori hai: 99999 tak ke marks ke saath random students lagbhag kabhi tie nahi karte, aur tie ke bugs chhup jaate.

### Tests har galat hal ko kaise pakadte hain

- **Ties ascending:** pehla sample (maths 70 wale do students), "sabka same maths" wala edge test, tie se bhare random tests aur "same maths" wale bade tests.
- **Merge me `<=`:** doosra sample, "same science" aur "sab barabar" wale edge tests, aur tie se bhare tests.
- **`int` ginti:** 70000 students ki chain, jiska jawab `2^31` se upar hai.
- **Saare jode:** sahi, par har bade test par lagbhag `4.9 · 10^9` checks.

### Hamare tests ke edge cases

Ek student; do students; sab barabar; sabka barabar maths; sabka barabar science; poori chain; ek antichain; extreme marks 1 aur 99999; dono subjects me mili-juli ties; 70000 random students; har subject me sirf chaar alag marks wale 70000 students; aur 70000 students jahan lagbhag sabka maths mark same hai.

### Interview ke follow-up sawaal

- "Wo jode gino jahan `B` dono me kam se kam barabar aur ek me strictly behtar hai." Tie niyam badlo: barabar maths groups science ascending se sorted, aur merge me `<=`, phir dono me barabar wale jode ghatao.
- "Teen subjects." Ab ye 3D dominance ginti hai: pehle subject se sort, doosre par divide and conquer, aur merge step ke andar teesre par Fenwick tree (CDQ technique). `O(n log² n)`.
- "Har student ke liye, kitne students use harate hain?" Wahi merge, par har score ke saath asli index le chalo aur us student ke liye ginti jodo; ya upar se ek Fenwick tree.
- "Online: students ek-ek karke aate hain, ab tak ki ginti print karo." Ek 2D structure (sorted lists ka Fenwick tree, ya agar saari aamad pata ho to offline CDQ).
- "Wo jode jahan `B` maths me kam se kam `k` se upar aur science me upar hai." Maths se sort karo aur two pointers se student ko sirf kam se kam `k` neeche wale "dikhao"; Fenwick version har student ko tree me tabhi daalta hai jab maths ka fark ijaazat de.

**Seekh: do keys par shart aksar ek key se sort karne ke baad ek key ki shart ban jaati hai. Keemat ties hain: tay karo ki sort barabar pehli keys ke saath kya karta hai, aur ginti ka comparison utna hi strict rakho jitna statement. Phir merge sort baaki ko `n log n` me ginta hai.**
