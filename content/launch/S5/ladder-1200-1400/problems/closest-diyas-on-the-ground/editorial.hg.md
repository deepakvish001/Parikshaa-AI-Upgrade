## Samasya

**Ek grid par `n` points (diye) diye gaye hain; do alag points ke beech sabse chhoti squared doori `(x1 − x2)² + (y1 − y2)²` print karo. Ise `closestPair(pts)` ke roop me likho.**

```text
Input           Output
8               5
0 0  5 1  9 9  2 7  6 3  10 0  3 3  8 6
```

(Input me har line par ek point hai; yahan jagah bachane ke liye ek line me likhe hain.) Sabse paas ke diye `(5, 1)` aur `(6, 3)` hain: `1² + 2² = 5`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan poochho "doori chahiye ya squared doori?" (squared: ek exact integer, koi square root nahi) aur "kya do points ek jagah ho sakte hain?" (haan: tab jawab 0 hai).

Chalo statement ko uske **key hisson** me todte hain:

- Input integer coordinates wale `n` **points** hain.
- Hume **sabse paas ka joda** chahiye: saare jodon par sabse chhoti squared doori.
- Points **ek jagah** ho sakte hain; tab jawab **0** hai.
- `n` **40000** tak hai, to saare jode (lagbhag `8 · 10^8`) bahut zyada hain.
- Coordinates size me `10^6` tak hain: squared doori **`8 · 10^12`** tak jaati hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long closestPair(vector<pair<long long, long long>> pts) {
    // returns the smallest (x1 - x2)^2 + (y1 - y2)^2 over all pairs of different points
}
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki output ek number hai, aur ye jodon par minimum hai: kaam ye hai ki zyaadatar jodon ko dekhna hi na pade.

### Input ke baare me sawaal

- Kya points sorted hain? **Nahi.**
- Kya do points same ho sakte hain? **Haan.** Tab jawab 0 hai.
- Kya `n` 2 ho sakta hai? **Haan**: ek joda, uski squared doori print karo.
- Coordinates kitne bade hain? Absolute value me `10^6` tak, to fark `2 · 10^6` tak.
- Kya coordinates kabhi negative hote hain? **Haan**, `−10^6` tak. Farkon ke square kabhi negative nahi hote, to jab tak type kaafi chauda hai, signs se koi pareshani nahi.

### Output ke baare me sawaal

- Kya jawab integer hai? **Haan**: integers ke squares ka jod. Hum kabhi square root nahi lete, to koi rounding hai hi nahi.
- Kitna bada ho sakta hai? `(2 · 10^6)² + (2 · 10^6)² = 8 · 10^12`. Isko **64 bits** chahiye. `int` me to ek square `(46341)²` hi overflow kar jaata hai.

### Tareeke ke baare me sawaal

Ye do sawaal zor se poochhne layak hain, kyunki har ek ek lubhaane wale shortcut ko khatam karta hai:

- Kya "x me sabse paas wala padosi" kaafi hai? **Nahi.** x me ek doosre ke bagal ke do points y me bahut door ho sakte hain, aur sabse paas ke jode ke beech x kram me bahut se points ho sakte hain.
- Kya kisi point se doori ke hisaab se sort karna madad karta hai? **Nahi**, ek tay point se dooriyan do aur points ke beech ki doori ke baare me kam batati hain.

> **Note:** **Squared** dooriyan milana dooriyan milane jaisa hi hai, kyunki `d ≥ 0` ke liye `d → d²` badhta hai. To hum poori samasya exact integers me kar sakte hain. Ye aadat har geometry samasya me rakhne layak hai: `sqrt` ko bilkul ant tak taalo, aur yahan to uski zaroorat hi nahi. Yahi trick strip ke test ko bhi exact rakhti hai: `|x − midx| < sqrt(best)` ki jagah hum `(x − midx)² < best` jaanchte hain, aur `|dy| < sqrt(best)` ki jagah `dy² < best`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
(3, 4), (0, 0)   ->   9 + 16 = 25
```

**Kyun ye example?** Sabse chhota input: ek joda. Jawab 25 = 5² hai, aur hum 25 print karte hain, 5 nahi: statement squared doori maangta hai.

```text
(0, 0), (1, 1000), (2, 0), (3, 1000)   ->   (0, 0) and (2, 0): 4
```

**Kyun ye example?** x se sort karne par kram `0, 1, 2, 3` hai, aur us kram me har padosi lagbhag 1000 door hai. Sabse paas ka joda `(0, 0)`, `(2, 0)` x kram me bagal-bagal **nahi** hai. Har "sirf padosi jaancho" wala idea yahan fail hota hai.

```text
(7, 7), (7, 7), (1, 2)   ->   0
```

**Kyun ye example?** Ek hi jagah par do diye. Jawab 0 hai, aur code ko same coordinates wale jodon ko chhodna nahi chahiye.

Haath se chalane ke liye hum pehla sample, aath diye, lenge: iska sabse paas ka joda beech ke aar-paar hai, jo dilchasp case hai. Iske aath points ek poora binary split bhi banate hain, 8 se 4 aur 4, phir jodon me, to har kism ka step dikhta hai.

Kuch observations:

- Beech wale x se ek khadi line kheencho, taaki aadhe points baayen aur aadhe daayen hon. Sabse paas ka joda ya to **baayen aadhe ke andar** hai, ya **daayen aadhe ke andar**, ya **line ke aar-paar** (har taraf ek point).
- Pehle do case aadhe points par wahi samasya hain: **recursion**.
- Teesre case ke liye, `best` ko dono aadhon ke jawab me behtar maano. Aar-paar ka joda `best` ko tabhi hara sakta hai jab uske dono points line se (horizontally) `sqrt(best)` ke andar hon. To hume line ke aas-paas sirf ek patli **strip** dekhni hai.
- Strip ke andar, agar hum points ko **y kram** me dekhein, to ek point ko sirf apne theek upar ke un points se milana hai jinka y fark ab bhi `sqrt(best)` se chhota hai. Hum dekhenge ki aise sirf kuch hi hain.

### Kaunsa tool aur kyun

"Saare jodon par minimum", `n` saare jodon ke liye bahut bada, aur points jinhe ek line se aadhon me baanta ja sake: ye **divide and conquer** hai, wahi tool jo merge sort se inversions ginta hai. Baanto, aadhon ko recursively hal karo, aur "split ke aar-paar ke jode" linear time me karo. Merge sort wali ginti me aar-paar ke jode merge ke dauraan gine jaate hain; yahan wo strip me jaanche jaate hain, aur y se merge hume strip pehle se sorted deta hai. Recursion ki depth sirf lagbhag `log2(40000) ≈ 16` hai, to stack ki kabhi chinta nahi.

### Brute force

Har joda jaancho:

```python
best = None
for i in range(n):
    for j in range(i + 1, n):
        d = (x[i] - x[j]) ** 2 + (y[i] - y[j]) ** 2
        best = d if best is None else min(best, d)
```

Ye sahi hai aur yahi hamara `brute.py` hai. Par `n = 40000` ke saath `40000 · 39999 / 2 ≈ 8 · 10^8` jode hain. Python me ye kai minute hai; C++ me bhi lagbhag ek second, input padhna jodne ke baad 1-second limit ke liye bahut dheema. Aur kuch samasyaon ki tarah jahan brute force "lagbhag kaafi tez" hota hai, yahan use bachane ki koi trick nahi: har joda sach me dekhna padta hai, kyunki brute force ke paas ye jaanne ka koi tareeka nahi ki kaunse jode bekaar hain.

### Optimal

Points ko ek baar x se sort karo. Phir `closest(pts)`, x se sorted list ke liye, do cheezein lautata hai: `pts` ke andar sabse achhi squared doori, **aur** y se sorted `pts` (strip me hume y kram chahiye hoga).

1. **Base case:** zyada se zyada 3 points. Saare jode seedhe jaancho, in kuch points ko y se sort karo, lautao.
2. **Baanto:** `mid = n // 2`, aur line `midx = pts[mid].x` hai. `pts[:mid]` aur `pts[mid:]` par recurse karo, `bl`, `br` aur do y-sorted lists pao.
3. **Jodo:** `best = min(bl, br)`. Dono y-sorted lists ko ek me merge karo (bilkul merge sort ka merge).
4. **Strip:** `(x − midx)² < best` wale points rakho, y kram me. Har strip point ko agle strip points se milao **jab tak** `dy² < best`; `best` update karo.
5. `best` aur merged list lautao.

Har level par strip sort karne ki jagah y-sorted list kyun lautayein? Strip ko seedha sort karna bhi chalta hai aur likhna aasan hai: strip me zyada se zyada `n` points hain, to jodne wala step `O(n log n)` ban jaata hai, aur kul `O(n log² n)`. `n = 40000` ke liye C++ me ye phir bhi tez hai. Par merge ka koi extra kharcha nahi, kyunki dono aadhe pehle se y se sorted lautte hain: ek linear merge, merge sort jaisa, aur strip apne aap y kram me nikalti hai. Ye saaf design hai, aur recurrence ko `O(n log n)` par rakhta hai.

Base case 3 points par kyun rukta hai, 1 par kyun nahi? 1 point me koi joda nahi aur `best` "anant" hota, jo theek hai, par tab 2 ya 3 ka group 1 ke group me batta, aur jodne wala step saara kaam strip se karta. 3 par rukna aasan hai: wo kuch jode seedhe jaanche jaate hain, aur split kabhi aisa group nahi chhodta jisme dono taraf koi joda hi na ho.

```python
def closest(pts):                  # pts sorted by x
    if len(pts) <= 3:
        check all pairs; return best, pts sorted by y
    mid = len(pts) // 2
    midx = pts[mid][0]
    bl, left = closest(pts[:mid])
    br, right = closest(pts[mid:])
    best = min(bl, br)
    merged = merge left and right by y
    strip = [p for p in merged if (p[0] - midx) ** 2 < best]
    for a in range(len(strip)):
        for b in range(a + 1, len(strip)):
            dy = strip[b][1] - strip[a][1]
            if dy * dy >= best:
                break
            best = min(best, (strip[b][0] - strip[a][0]) ** 2 + dy * dy)
    return best, merged
```

Chalo ise pehle sample par haath se chalate hain. x se sorted: `(0,0) (2,7) (3,3) (5,1) | (6,3) (8,6) (9,9) (10,0)`. Line `midx = 6` hai.

```text
closest(all 8), midx = 6
  closest(left 4: (0,0) (2,7) (3,3) (5,1)), midx = 3
    closest((0,0) (2,7)): base, 4 + 49 = 53
    closest((3,3) (5,1)): base, 4 + 4 = 8
    best = 8; strip: (x - 3)^2 < 8, so x in 1..5: (5,1) (3,3) (2,7) by y
      (5,1)-(3,3): dy^2 = 4 < 8, d = 4 + 4 = 8
      (5,1)-(2,7): dy^2 = 36 >= 8, stop
      (3,3)-(2,7): dy^2 = 16 >= 8, stop
    left returns 8
  closest(right 4: (6,3) (8,6) (9,9) (10,0)), midx = 9
    closest((6,3) (8,6)): base, 4 + 9 = 13
    closest((9,9) (10,0)): base, 1 + 81 = 82
    best = 13; strip: (x - 9)^2 < 13, so x in 6..12: (10,0) (6,3) (8,6) (9,9) by y
      (10,0)-(6,3): d = 16 + 9 = 25;  (10,0)-(8,6): dy^2 = 36, stop
      (6,3)-(8,6): d = 4 + 9 = 13;    (6,3)-(9,9): dy^2 = 36, stop
      (8,6)-(9,9): d = 1 + 9 = 10, best = 10
    right returns 10
  best = min(8, 10) = 8; strip: (x - 6)^2 < 8, so x in 4..8:
    by y: (5,1) (6,3) (8,6)
    (5,1)-(6,3): dy^2 = 4 < 8, d = 1 + 4 = 5, best = 5
    (5,1)-(8,6): dy^2 = 25 >= 5, stop
    (6,3)-(8,6): dy^2 = 9 >= 5, stop
  returns 5
```

Jawab 5 hai, sabse upar wali strip me mila: `(5, 1)` baayen aadhe me hai aur `(6, 3)` daayen me, to koi bhi aadha akele is jode ko nahi dekh sakta tha. Ye bhi dekho ki strips ko kitne kam comparisons chahiye the: `dy² ≥ best` par `break` har andar ke loop ko lagbhag turant rok deta hai.

Calls ek tree banati hain, bilkul merge sort jaisa:

```text
                 closest(8)            strip around x = 6
               /            \
       closest(4)           closest(4)  strips around x = 3 and x = 9
        /     \              /     \
  base(2)  base(2)     base(2)  base(2)
```

Chaar base cases aur teen jodne wale steps: kul saat frames, jo neeche ka dry run dikhata hai.

Ab hamare edge tests ka do-column wala example, jahan strip ka kram sab tay karta hai. `x = 0` par `y = 0, 100, ..., 700` par aath diye, aur `x = 1` par `y = 1, 150, 250, ..., 750` par aath. Split `x = 0` wala column baayen aur `x = 1` wala daayen rakhta hai, `midx = 1` ke saath. Har column ke andar sabse paas ka joda y me 100 ya zyada door hai, to aadhon ke baad `best = 10000`. Strip me saare 16 diye hain. **y kram** me wo `(0, 0), (1, 1), (0, 100), (1, 150), ...` se shuru hoti hai, aur sabse pehla comparison, `(0, 0)` aur `(1, 1)`, `1 + 1 = 2` deta hai. Uske baad `best = 2`, aur har baad wala andar ka loop turant rukta hai kyunki har y fark kam se kam 49 hai. Sahi jawab, 2, mutthi bhar comparisons me milta hai.

### Strip ko sirf kuch comparisons kyun chahiye

Ye tareeke ka dil hai. Ek strip point `P` lo. Uske upar ke kaunse strip points `Q` ka `dy² < best` ho sakta hai aur phir bhi jaanche jaate hain? Wo sab `2 · sqrt(best)` chaudai (strip) aur `sqrt(best)` oonchai (`P` ke upar) ke ek rectangle me hain. Us rectangle ko `sqrt(best) / 2` side ke 8 squares me baanto: line ke baayen 4, daayen 4. **Ek hi aadhe** ke koi bhi do points kam se kam `sqrt(best)` door hain, kyunki `best` har aadhe ke andar ke sabse achhe jawab se zyada nahi. Ek chhote square ke do points zyada se zyada `sqrt(best) / sqrt(2)` door honge, jo kam hai. To har chhote square me zyada se zyada ek point hai (ek jagah wale points ek apvaad hain, aur wo turant jawab 0 dete hain, jo `best = 0` bana deta hai aur us ke baad strip khaali). To rectangle me zyada se zyada 8 points hain, `P` samet: har strip point zyada se zyada 7 doosron se milaya jaata hai.

Ye rahi tasveer, `δ = sqrt(best)` ke saath:

```text
            line x = midx
                 |
   +----+----+---+----+----+     height δ (above P)
   |    |    |   |    |    |
   +----+----+---+----+----+
   |    |  P |   |    |    |
   +----+----+---+----+----+
   <------ δ ----><---- δ --->
   left half      right half
   4 squares of side δ/2 on each side: at most one point each
```

Asal me andar ka loop zyaadatar ek ya do steps ke baad ruk jaata hai, kyunki `best` aam taur par points ke phailaav se bahut chhota hota hai.

Yahi seema batati hai ki strip har level par `O(n)` leti hai, `O(n²)` nahi. Ye **sirf isliye** sach hai kyunki strip y kram me hai: y kram me `P` ke theek baad ke points hi us rectangle ke andar hain. x kram me aisi koi seema nahi.

### Recursion tez kyun hai

Recursion ke har level par recursive calls ke bahar ka kaam hai: ek merge (`O(n)`), strip banane ka ek pass (`O(n)`), aur strip checks (upar ki seema se `O(n)`). To chalne ka samay is niyam se chalta hai

```text
T(n) = 2 · T(n / 2) + O(n)
```

jo merge sort ka recurrence hai: `T(n) = O(n log n)`. Pehla x wala sort ek aur `O(n log n)` jodta hai. `n = 40000` ke saath ye har level par das lakh se kam basic steps, 16 levels: har language me tez.

Ek galat mod jo dekhne layak hai: "x se sort karo aur har point ko us kram me uske padosi se milao". `(0, 0), (1, 1000), (2, 0), (3, 1000)` par har x-padosi joda lagbhag 1000 door hai, aur jawab `4` kabhi nahi dikhta. **Seekh: ek coordinate me nazdeeki plane me nazdeeki ke baare me kuch nahi batati. Sahi tareeke ko samjhaana chahiye ki wo kabhi koi joda kyun nahi chhodta.**

Doosra galat mod baareek hai: strip ko **x kram** me rakho (y wala merge chhod do) aur har strip point ko agle 7 se milao. "Zyada se zyada 7" wali baat y kram ke liye saabit hui thi. x kram me line ke ek taraf points ka poora column paas ke jode ke do points ke beech baith sakta hai. Hamare edge test me line `x = 0` par 8 points hain (y me 100 door) aur joda `(0, 0)`, `(1, 1)`: x kram me wo do 8 jagah door hain, 7 ki window kabhi nahi pahunchti, aur code 2 ki jagah 2501 jawab deta hai. **Seekh: jab koi seema kisi maanyata (y kram) ke tahat saabit ho, to code ko wo maanyata banani chahiye, sirf ummeed nahi karni.**

Teesra galat mod type hai. `int dx = 2000000` ke saath `dx * dx` `4 · 10^12` hai, `2^31 − 1` se bahut upar. Guna ghoom jaata hai, kabhi chhote ya negative number tak, aur door ka joda sabse paas wala lagta hai. Doosra sample, do ulte kone, ise turant pakadta hai. **Seekh: input `int` me aata hai; squares nahi.**

Chautha galat mod khud baantne ke baare me hai: "`midx` par baanto, `x < midx` wala har point baayen aur baaki daayen". Agar bahut se points ki x value `midx` hai, to ek taraf lagbhag sab chale jaate hain, aadhe chhote hona band kar dete hain, aur barabar x wale column par recursion hamesha chal bhi sakti hai. x-sorted list me **index** se baantna (`pts[:mid]` aur `pts[mid:]`) hamesha lagbhag barabar size ke do aadhe banata hai, aur `midx` ke barabar x wale points dono taraf ho sakte hain. Strip ka test `(x − midx)² < best` un sabko shaamil karta hai, to kuch nahi chhootta. **Seekh: divide and conquer me ginti se baanto, value se nahi, taaki aadhe sach me aadhe hon.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call se **pehle** list x se sorted hai? Haan.
- Kya base case 2 aur 3 points sambhalta hai, aur unhe **y se sorted** lautata hai? Haan.
- Kya `midx` recursive calls ke aadhon ka kram badalne se **pehle** padha gaya? Haan: C++, Java aur C me recursion array ko usi jagah y se sort karti hai, to `midx` pehle save karna zaroori hai.
- Kya strip test `(x − midx)² < best` strict `<` ke saath hai? Haan; theek `sqrt(best)` doori wala point `best` ko behtar nahi kar sakta.
- Kya andar ka loop `dy² ≥ best` par `break` karta hai? Haan, aur loop ke dauraan `best` ghat sakta hai, jo use bas aur jaldi rokta hai.
- Kya saare squares **64-bit** me hain? Haan.

[[code-tabs]]

Languages ke notes:

- **C++** poore array ko ek baar x se sort karta hai, phir recursion har range ko usi jagah y se sort karti hai: base case apne 2 ya 3 points sort karta hai, aur jodne wala step `std::merge` se ek scratch array me merge karke wapas copy karta hai. `n` size ka ek scratch array ek baar banta hai aur saare levels baant kar use karte hain, kyunki ek level ki do calls kabhi ek range nahi chhooti. Strip har level par bana ek chhota vector hai.
- **Java** coordinates ko do saath-saath `long[]` arrays, `xs` aur `ys`, plus do scratch arrays me rakhta hai, to recursion me kabhi objects nahi banata. Base case y se ek chhota insertion sort use karta hai.
- **C** structs ke array ke saath wahi karta hai aur pehle sort ke liye `qsort`; uska comparator overflow se bachne ke liye `(a > b) − (a < b)` lautata hai.
- **Python** aur **JavaScript** har level par slicing se nayi lists banate hain. Isse kul `O(n log n)` extra copying hoti hai, jo 40000 points ke liye theek hai.
- **JavaScript** numbers `2^53 ≈ 9 · 10^15` tak exact hain, aur hamare squares `10^13` se neeche rehte hain, to yahan saada `Number` surakshit hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ya to seedha jaancha gaya chhota group hai ya jodne wala step jo do aadhe merge karke line ke aas-paas ki strip khojta hai.

[[visual:closest-diyas-dry-run]]

### Time complexity kya hai?

Pehla sort `O(n log n)` hai. Recursion ke lagbhag `log2 n` levels hain; har level kul `O(n)` kaam karta hai (merges, strips, aur har strip point par zyada se zyada 7 comparisons). To Time complexity `O(n log n)` hai.

### Space complexity kya hai?

Merge ko `n` points ka ek scratch array chahiye, aur strip ko zyada se zyada `n` aur: `O(n)`. Recursion ki depth `O(log n)` hai, yahan lagbhag 16.

### Dilchasp observations

- Tareeka hai "merge sort plus ek strip". y se merge apne liye sort karne ke liye nahi hai; wahi strip ko sasta banata hai.
- Agar do points ek jagah hain, to recursion ke neeche hi `best` 0 ho jaata hai, har strip khaali hoti hai (`(x − midx)² < 0` kabhi sach nahi), aur baaki bas merging hai.
- Jawab kisi bhi chune hue jode ki squared doori se zyada nahi, jaise x kram ke pehle do points. Kuch hal `best` ko anant ki jagah usi value se shuru karte hain; kuch nahi badalta.
- Pigeonhole poore tests ke liye ek upari seema deta hai. `2 · 10^6` side ke box ko `199 · 199 = 39601` barabar squares me baanto, 40000 se kam. Do diyon ko ek square baantna hi padega, to jawab side ke square ke double se zyada nahi, lagbhag `2 · 10050² ≈ 2 · 10^8`. Ye strip wala tark ulta use kiya gaya hai: kam jagah me bahut points ek chhota jawab majboor karte hain.
- Ek mashhoor sweep-line hal bhi hai: points ko x kram me dekho aur pichhle `sqrt(best)` chaude band ko y se ordered ek balanced tree me rakho. Uska bhi `O(n log n)` time hai, par use ek ordered set chahiye, jo Python me built-in nahi. Divide and conquer ko sirf arrays chahiye.

### Aam galtiyan

- x kram me sirf padosiyon ko milana.
- Tay window ke saath x kram ki strip.
- Squares ke liye `int`.
- `sqrt` lekar doubles milana: chhote numbers par kismat se sahi, par bekaar aur jokhim bhara.
- 3 points wale base case ke andar ke jode bhool jaana.
- Baayen recursion ke array ko y se dobara jamaa dene ke baad `midx` padhna.
- Index ki jagah x value se baantna: barabar x ka column kabhi chhota nahi hota.

### Ek jaldi stress test

Ek chhote box me (coordinates `−10` se `10`, taaki ek jagah wale points aur ties aam hon) 2 se 60 points ke random sets banao, aur `brute.py` se milao. Galat ideas todne wali shakalein jodo: ek khadi line par points, bagal-bagal do columns, hilaaya hua grid, aur ulte konon par do door ke cluster.

### Asli test par kaam ginna

`2 · 10^6` side ke box me 40000 diyon wale random test par jawab kuch sau hai, to recursion ke kuch level upar jaate hi `sqrt(best)` lagbhag 20 hai. Line ke aas-paas 40 chaudi strip us level ke mutthi bhar diye hi rakhti hai. To strips ka kharcha lagbhag kuch nahi, aur samay sort aur merge me jaata hai: lagbhag `40000 · 16` element moves, Python me bhi ek second se kaafi kam. Strip ke liye sabse bura case line ke paas bhara hua column hai (hamare "column" tests), aur tab bhi 7-padosi wali seema use har level par linear rakhti hai.

### Tests har galat hal ko kaise pakadte hain

- **`int` squares:** doosra sample (ulte kone) aur door ke points wala har test.
- **Sirf padosi:** `(0, 0), (1, 1000), (2, 0), (3, 1000)` wala edge test, do-column wala test, aur columns se bhare random tests.
- **x kram ki strip:** do-column wale tests, chhote aur bade, theek isi ke liye bane.
- **Saare jode:** sahi, par 40000 points wale tests ko lagbhag `8 · 10^8` jode jaanchne padte hain.

### Hamare tests ke edge cases

Do points; ek duplicate ke saath teen points; ek jagah par saare points; ek line par points; barabar faasle ki tirchhi line; chaaron konon me bade coordinates; do columns jahan paas ka joda x kram me door hai; 40000 random points; bahut lagbhag-barabar dooriyon wala hilaaya grid; bhare columns; aur do door ke cluster.

### Interview ke follow-up sawaal

- "Joda print karo, sirf doori nahi." `best` ke saath do points bhi le chalo.
- "3D me points." Wahi divide and conquer strip ki jagah slab ke saath chalta hai; constant (kitne padosi jaanchne hain) badhta hai, par constant hi rehta hai.
- "Bahut queries: har naye point ke baad abhi ki sabse chhoti doori print karo." Balanced tree ke saath sweep wala idea use karo, ya `sqrt(best)` side ke cells ka grid: naye point ko sirf apne aas-paas ke 9 cells jaanchne hain.
- "Expected linear time." Randomised grid tareeka: points ko shuffle karo, `sqrt(best)` cell size ka hash grid rakho, aur jab bhi `best` ghate use dobara banao. Ye expected `O(n)` me chalta hai.
- "Sirf ek nahi, `k` sabse paas ke jode." Chhote `k` ke liye wahi tareeka chalao par `k` sabse achhi dooriyan `k` size ke max-heap me rakho, aur `k`-vi sabse achhi ko strip ki chaudai banao. Packing wala tark phir bhi kaam ko baandhta hai, ek constant ke saath jo `k` ke saath badhta hai.

**Seekh: divide and conquer tab faayda deta hai jab samasya ka "aar-paar" wala hissa linear time me hal ho sake. Yahan ek packing tark dikhata hai ki y kram me sirf kuch padosi maayne rakhte hain, aur merge sort ka merge wo y kram muft me de deta hai.**
