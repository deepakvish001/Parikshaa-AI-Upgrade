## Samasya

**Band sadak ke register me order se teen tarah ki lines aati hain: `C l r` `[l, r)` band karti hai, `O l r` `[l, r)` kholti hai, aur `Q p` poochhti hai ki point `p` kis band stretch me hai. Jo band sadak overlap karti ya chhooti hai wo ek stretch banati hai. Har `C` aur `O` ke baad band stretches ki ginti aur kul band lambai print karo; har `Q` ke liye stretch `a b` ya `-1` print karo. `2 · 10^4` tak lines, points `10^9` tak.**

```text
Input       Output
8           1 10
C 10 20     2 20
C 30 40     10 20
Q 15        1 30
C 20 30     2 26
O 18 22     -1
Q 20        22 40
Q 22        0 0
O 0 100
```

`[10, 20)` aur `[30, 40)` do stretches hain. Point 15 `[10, 20)` me hai. `[20, 30)` band karna dono ko chhoota hai, to teeno `[10, 40)` ban jaate hain. `[18, 22)` kholna beech me ek ched kaat-ta hai: `[10, 18)` aur `[22, 40)`, 26 metre. Point 20 ab ched me hai, to `-1`; point 22 `[22, 40)` ka pehla point hai, to wo stretch print hota hai. Aakhir me `O 0 100` sab khol deta hai, to register khaali khatam hota hai: koi stretch nahi, koi band sadak nahi.

## Samasya samjho

Seedhe code par mat koodo. Lesson ne ek baar list merge ki thi aur dikhaya tha ki saaf list me kaise daalte aur usse kaise hataate hain. Yahan dono baar-baar hote hain, sawaalon ke saath mile-jule, aur register har ek line ke baad sahi hona chahiye.

> **Note:** Interview me "ranges jude aur hatein, aur intervals ka set rakho" wali kisi bhi samasya me pehle chaar cheezen poochho: "kya chhoone wali ranges judti hain?", "kya hataana ek range ko do me tod sakta hai?", "end point par sawaal kya lautata hai?" aur "kya har operation ke baad jawab dena hai?". Yahan: haan, haan, wahan shuru hone wala stretch (aur end par `-1`), aur haan.

Statement ko uske **key parts** me todte hain:

- Har range **half-open** hai, `[l, r)`: point `l` andar, point `r` nahi.
- **`C l r`** band set me sadak **jodti** hai. Uske andar ya use chhoone wali purani bandiyaan ek stretch me nigal li jaati hain.
- **`O l r`** band set se sadak **hataati** hai. Koi stretch apna beech kho kar **do me toot** sakta hai, ya ek sira kho kar chhota ho sakta hai, ya gayab ho sakta hai.
- Jo band sadak overlap karti ya **chhooti** hai wo ek stretch hai. Kisi bhi operation ke baad koi do stretches nahi chhoote.
- **`Q p`** `a ≤ p < b` wala stretch maangta hai. Stretch ke bilkul end ka point (`p = b`) khula hai, jab tak wahan doosra stretch shuru na ho, jo ho nahi sakta kyunki chhoone wale stretches jude hote hain.
- Hum **har** operation ki ek line print karte hain.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def closure_register(ops):
    # ops: list of ("C", l, r), ("O", l, r) or ("Q", p), in the order they are written
    # return: one string per operation
    #   after C or O: "count total"  (number of closed stretches, total closed length)
    #   after Q:      "a b" for the closed stretch [a, b) with a <= p < b, or "-1"
    ...
```

Andar kya hoga ye abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitni lines? **1 se `2 · 10^4` tak**, `C`, `O` aur `Q` ka koi bhi mel.
- Kaunse points? **0 se `10^9` tak.** Har metre ka ek cell rakhne ke liye bahut zyada.
- Kya `O` pehle se khuli sadak khol sakta hai? **Haan.** Tab wahan kuch nahi badalta.
- Kya `C` pehle se band sadak band kar sakta hai? **Haan.** Tab wahan bhi kuch nahi badalta, par stretch apni doosri taraf phir bhi badh sakta hai.
- Kya operations kisi tarah sorted hain? **Nahi.** Wo time ke order me aate hain, aur jawab usi order par tike hain.

### Tareeke ke baare me sawaal

- Kya har line ke baad stretches ki poori list dobara bana sakte hain? **Sahi, par dheema**: `2 · 10^4` tak stretches guna `2 · 10^4` lines.
- Kya saare operations pehle padh kar offline kaam kar sakte hain? **Is samasya ke liye siddhaant me haan**, par zaroorat nahi, aur neeche ka tareeka tab bhi kaam karta hai jab lines live aayein.
- Lines ke beech kya yaad rakhna hai? **Sirf abhi ke band stretches**, sorted list ki tarah. Wo kaise bane (kin `C` aur `O` lines ne banaye) ye phir kabhi maayne nahi rakhta.

### Output ke baare me sawaal

- Ginti kitni badi ho sakti hai? Har operation **zyada se zyada ek** stretch jodta hai (`C` ek jodta hai, stretch todne wala `O` ek jodta hai), to ginti zyada se zyada lines ki ginti hai.
- Kul kitna bada ho sakta hai? **Zyada se zyada `10^9`**, poori sadak. Ye 32-bit `int` me aata hai, par hamare references surakshit rehne ke liye ise 64 bits me rakhte hain.
- Sawaal kya print karta hai? **Do numbers ya `-1`**, kabhi ginti nahi.

### Kaam ke order ke baare me sawaal

- Kya `C` ya `O` `[l, r)` se door ke stretches badalta hai? **Nahi.** `C` sirf un stretches ko badalta hai jo `[l, r)` ko overlap karte ya chhoote hain. `O` sirf unhe jo use sach me overlap karte hain.
- Operation ke baad kya uske chhooye stretches jaldi mil sakte hain? **Haan, agar stretches sorted hain**: wo sorted list me ek lagaataar run banate hain.
- To kya har line ki keemat "ek search plus jo stretches wo badalti hai" ho sakti hai? **Haan**, aur yahi poora plan hai.

### Kahani ko numbers me badlo

Pehle sample ki har line ke baad ka register banate hain. Daayan column dikhata hai ki kya print hota hai:

```text
line       closed stretches after it        printed
C 10 20    [10,20)                          1 10
C 30 40    [10,20) [30,40)                  2 20
Q 15       (no change)                      10 20
C 20 30    [10,40)                          1 30
O 18 22    [10,18) [22,40)                  2 26
Q 20       (no change)                      -1
Q 22       (no change)                      22 40
O 0 100    (none)                           0 0
```

Dekho har tarah ki line kya karti hai. `C 20 30` do stretches hataati hai aur ek bada wapas rakhti hai. `O 18 22` ek stretch hataati hai aur do chhote wapas rakhti hai, wo hisse jo dono taraf bahar nikalte hain. `O 0 100` sab hataati hai aur kuch wapas nahi rakhti, kyunki kuch bahar nahi nikalta. Sawaal kabhi kuch nahi badalte. Har badalne wali line ka ek hi shape hai: **padosi stretches ki ek run kaato, zyada se zyada do wapas rakho**.

Bas har metre ka ek cell rakh kar band ya khula mark karke kyun na gine? Do kaaran. Sadak me `10^9` tak metres hain, to akela array gigabytes maangta. Aur chhoti sadak par bhi har `C` ya `O` apni range ka har metre chhoota, aur har ginti poori sadak chalti. Stretches usi sadak ki **compressed** tasveer hain: wo sirf ye rakhte hain ki band sadak kahan shuru aur khatam hoti hai, aur lamba stretch chhote jitna hi sasta hai.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
C 0 5, C 5 9                         ->  1 5, then 1 9
```

**Kyun ye example?** Doosri bandi pehli ko sirf chhooti hai. Unhe judna chahiye: ek stretch `[0, 9)`. Jo solution sirf asli overlaps jodta hai wo `2 9` print karta hai.

```text
C 0 100, O 40 60                     ->  1 100, then 2 80
```

**Kyun ye example?** Khuli sadak ek stretch ke andar hai, jo `[0, 40)` aur `[60, 100)` me toot-ta hai. Jo solution sirf baayan hissa rakhta hai wo `1 40` print karta hai.

```text
C 0 10, C 20 30, O 5 25              ->  1 10, 2 20, 2 10
```

**Kyun ye example?** Khuli sadak har stretch ke sirf **kuch hisse** ke andar hai. Dono ko chhaantna chahiye: `[0, 5)` aur `[25, 30)`. Jo solution sirf poori tarah `[l, r)` ke andar ke stretches hataata hai wo kuch nahi badalta aur `2 20` print karta hai.

```text
C 10 20, Q 10, Q 19, Q 20            ->  1 10, 10 20, 10 20, -1
```

**Kyun ye example?** Kinaaron par sawaal. Point 10 pehla band point hai, 19 aakhri, aur 20 khula hai. Jo solution `p` se **sakhti se pehle** shuru hone wala stretch dhoondhta hai wo `p = 10` wala stretch chhod deta hai aur `-1` print karta hai.

```text
C 0 10, O 10 20, O 20 30             ->  1 10, 1 10, 1 10
```

**Kyun ye example?** Jo sadak kholna stretch ko sirf chhoota hai, ya chhoota bhi nahi, kuch nahi badalta. Chhoone ko overlap maanne wala laaparwaah kaat ek khaali tukda `[10, 10)` bana sakta hai aur ginti 2 print kar sakta hai.

```text
C 0 100, O 40 60, O 60 70, C 40 70   ->  1 100, 2 80, 2 70, 1 100
```

**Kyun ye example?** Ye doosra sample hai, uske aakhri sawaal ke bina. Doosra `O` theek wahan shuru hota hai jahan pehla ched khatam hota hai, to wo sirf `[60, 100)` kaat-ta hai aur ched `[40, 70)` tak badhta hai. Phir `C 40 70` ched ko bilkul bhar deta hai, dono taraf chhoote hue, aur sab phir jud jaata hai.

Jo dikha, use likh lete hain:

- Har line ke baad stretches **disjoint** hain, start se **sorted** hain, aur **koi do chhoote nahi**. Ise register ka niyam kehte hain.
- Register ke niyam ki wajah se **ends bhi sorted** hain.
- `C l r` theek un stretches ko jodta hai jinka **`start ≤ r` aur `end ≥ l`** (chhoona ginta hai). Wo ek lagaataar run banate hain. Juda stretch `[min(l, first start), max(r, last end))` hai.
- `O l r` theek un stretches ko kaat-ta hai jinka **`start < r` aur `end > l`** (chhoona nahi ginta). Wo bhi ek lagaataar run banate hain. Zyada se zyada do tukde bachte hain: `[first start, l)` agar pehla stretch baayen bahar nikalta hai, aur `[r, last end)` agar aakhri stretch daayen bahar nikalta hai.
- `Q p` **`start ≤ p` wale aakhri stretch** ko dekhta hai. Sirf wahi stretch `p` rakh sakta hai, kyunki har baad wala stretch `p` ke baad shuru hota hai, aur har pehle wala us stretch ke shuru hone se pehle khatam hota hai. Wo `p` ko theek tab rakhta hai jab uska end `> p` ho.

Dono runs lagaataar kyun hain? Dono ke liye tark ek hi hai. Run me do stretches `A` aur `C` lo aur unke beech ek stretch `B`. `B` `C` se pehle shuru hota hai, to agar `C` ka start "start" test paas karta hai, to `B` ka bhi karta hai. `B` `A` ke baad khatam hota hai, to agar `A` ka end "end" test paas karta hai, to `B` ka bhi karta hai. To `B` run me hai. Koi chhed nahi.

`O` zyada se zyada do tukde kyun chhodta hai? Dekho run ka har stretch kahan hai. Run ke pehle stretch ka `end > l` hai, aur har baad wala stretch pehle ke khatam hone ke baad shuru hota hai, to wo `l` ke baad shuru hota hai. Run ke aakhri stretch ka `start < r` hai, aur har pehle wala stretch aakhri ke shuru hone se pehle khatam hota hai, to wo `r` se pehle khatam hota hai. To run ka har stretch, shayad pehle ko chhod kar, `l` par ya baad me shuru hota hai, aur har stretch, shayad aakhri ko chhod kar, `r` par ya pehle khatam hota hai. Sirf pehla baayen bahar nikal sakta hai aur sirf aakhri daayen. Agar run me ek hi stretch hai, to wo dono taraf nikal sakta hai: yahi todna hai.

Kya `O` register ka niyam rakhta hai? Baayan tukda `[first start, l)` `l` par khatam hota hai, aur uske theek baad ki sadak, `l` se, ab khuli hai, to daayen se use kuch nahi chhoota. Baayen taraf wo wahan shuru hota hai jahan pehla stretch shuru hua tha, jiske pehle pehle se asli gap tha. Daayen tukde ke liye ulta karke yahi sach hai. To `O` ke baad koi do stretches nahi chhoote. `C` ke liye merge wala tark hai: jo stretches nahi jude wo `l` se sakhti se pehle khatam ya `r` ke sakhti se baad shuru hote hain, aur judi run se bhi pehle ya baad, to gaps asli gaps rehte hain.

Aur sawaal sirf ek stretch kyun dekh sakta hai? Maano `p` kisi stretch `S` me hai. Tab `S` `p` par ya pehle shuru hota hai. List me `S` ke baad ka koi bhi stretch `S` ke khatam hone ke baad, yaani `p` ke baad, shuru hota hai; wo "start `≤ p` wala aakhri stretch" nahi hai jab tak wo `S` na ho. `S` se pehle ka koi bhi stretch `S` ke shuru hone se pehle, yaani `p` se pehle, khatam hota hai; wo `p` nahi rakh sakta. To agar `p` band hai, to start `≤ p` wala aakhri stretch hi use rakhta hai, aur agar wo stretch `p` nahi rakhta, to koi nahi rakhta.

### Brute force

Pehla sahi idea stretches ko list me rakhta hai aur har `C` ya `O` ke liye saare stretches chal kar ek poori nayi list banata hai:

```python
def closure_register(ops):
    blocks, out = [], []
    for op in ops:
        if op[0] == "Q":
            p = op[1]
            hit = [f"{a} {b}" for a, b in blocks if a <= p < b]
            out.append(hit[0] if hit else "-1")
            continue
        kind, l, r = op
        nb = []
        if kind == "C":
            placed = False
            for a, b in blocks:
                if b < l:                      # ends before: keep
                    nb.append((a, b))
                elif a > r:                    # starts after: keep, after the new one
                    if not placed:
                        nb.append((l, r)); placed = True
                    nb.append((a, b))
                else:                          # overlaps or touches: swallow
                    l, r = min(l, a), max(r, b)
            if not placed:
                nb.append((l, r))
        else:
            for a, b in blocks:
                if b <= l or a >= r:           # no real overlap: keep
                    nb.append((a, b))
                else:                          # keep only what sticks out
                    if a < l: nb.append((a, l))
                    if b > r: nb.append((r, b))
        blocks = nb
        out.append(f"{len(blocks)} {sum(b - a for a, b in blocks)}")
    return out
```

Ye sahi hai: har niyam theek wahi hai jo humne likha. Par har line poori list chalti hai. `2 · 10^4` lines aur hazaaron stretches lambi bani rehne wali list ke saath ye lagbhag `2 · 10^8` steps hai, jo Python me kai seconds leta hai aur har language me barbaadi hai. (Hamara `brute.py` aur bhi saada aur dheema hai: wo har line ke liye shuru se har operation cell-dar-cell dobara chalata hai. Wo sirf chhote tests ke liye hai, baaki ko check karne ke liye.)

Kya barbaad ho raha hai? `C` ya `O` padosi stretches ki ek run badalta hai, aam taur par chhoti. Rebuild baaki har stretch ko bina badle copy karta hai, aur kul ko shuru se nikaalta hai, hazaaron aisi lambaiyan jodte hue jo badli hi nahi. Sawaal ek stretch dhoondhne ke liye list shuru se chalta hai, jabki list sorted hai aur binary search kaafi hai.

### Optimal

Stretches ko start se keyed sorted structure me rakho: C++ me `std::map<int, int>`, Java me `TreeMap<Integer, Integer>`, ya Python, C aur JavaScript me do parallel sorted lists `starts` aur `ends`. Ginti aur kul ko running numbers ki tarah rakho, aur unhe sirf utna badlo jitna har line badalti hai.

```text
C l r:
    hi = number of stretches with start <= r                  # upper bound
    lo = hi; while lo > 0 and ends[lo - 1] >= l: lo -= 1       # the run that overlaps or touches
    if lo < hi: l = min(l, starts[lo]); r = max(r, ends[hi - 1])
    total -= lengths of stretches lo .. hi - 1
    replace stretches lo .. hi - 1 by [l, r); total += r - l

O l r:
    hi = number of stretches with start < r                   # lower bound
    lo = hi; while lo > 0 and ends[lo - 1] > l: lo -= 1        # the run that really overlaps
    pieces = []
    if lo < hi and starts[lo] < l:   pieces += [starts[lo], l)   # sticks out on the left
    if lo < hi and ends[hi - 1] > r: pieces += [r, ends[hi - 1]) # sticks out on the right
    total -= lengths of stretches lo .. hi - 1; total += lengths of pieces
    replace stretches lo .. hi - 1 by pieces

Q p:
    i = (number of stretches with start <= p) - 1
    if i >= 0 and ends[i] > p: print starts[i], ends[i]  else print -1
```

Dono searches ki tulna karo. `C` starts **`≤ r`** ginta hai aur jab tak ends **`≥ l`** hain chalta hai, to chhoone wale stretches judte hain. `O` starts **`< r`** ginta hai aur jab tak ends **`> l`** hain chalta hai, to khuli sadak ko sirf chhoone wala stretch chhod diya jaata hai. Ye chaar comparisons hi dono operations ke beech, aur kinaaron par sahi aur galat jawabon ke beech, poora fark hain.

Ye tez kyun hai? Stretches ka paida hona aur marna gino. `C` ek stretch banata hai. `O` zyada se zyada do banata hai, aur jab bhi kuch banata hai to kam se kam ek hataata hai; savdhaan rehne ke liye maan lo wo zyada se zyada do banata hai. To `q` lines me zyada se zyada `2q` stretches kabhi bante hain. Walk ka har kadam ek stretch hataata hai, aur stretch banne ke baad sirf ek baar hat sakta hai. To saare walks milkar zyada se zyada `2q` kadam lete hain, lines chahe jaisi hon. Ye **amortized** counting hai: ek line mehengi ho sakti hai (poori sadak par `O` sab hataata hai), par wo sirf un stretches ko hata kar mehengi ho sakti hai jinke liye pehle ki lines ne keemat chukaayi.

Ise pehle sample par gin lete hain. Lines aise stretches banati hain: `C 10 20` ek, `C 30 40` ek, `C 20 30` ek, `O 18 22` do, `O 0 100` koi nahi. Kul paanch stretches bane. Hataav ye hain: `C 20 30` do, `O 18 22` ek, `O 0 100` do. Ye paanch hataav hain, bane hue paanch se kabhi zyada nahi. Sawaal na kuch banate na hataate. Lines chahe jaise rakhi jaayein, hataav kabhi banne se aage nahi nikal sakte, aur har line zyada se zyada do banati hai.

Balanced tree ke saath har search, insert aur remove `O(log q)` leta hai, to poora register `O(q log q)` leta hai. Sorted lists ke saath searches bhi `O(log q)` hain, par list ke beech me daalna ya mitana uske baad ke elements khiskaata hai, har line par `O(q)` tak. `2 · 10^4` lines ke liye ye zyada se zyada lagbhag `4 · 10^8` element moves hain, tez block copies se (C me `memmove`, Python me slice assignment `starts[lo:hi] = ...`, JavaScript me `splice`). Asal me ye second ka chhota hissa leta hai. Complexity section me hum ye imaandaari se kehte hain.

Ise pehle sample par haath se chalate hain, index 0 se. Har line ke baad dono lists dikhate hain:

```text
line       search                           run      put back            starts / ends after          printed
C 10 20    hi = 0                           none     [10,20)             [10] / [20]                  1 10
C 30 40    hi = 1; 20 >= 30? no             none     [30,40)             [10,30] / [20,40]            2 20
Q 15       start <= 15: index 0; 20 > 15    -        -                   same                         10 20
C 20 30    hi = 2; 40 >= 20, 20 >= 20       0 .. 1   [10,40)             [10] / [40]                  1 30
O 18 22    hi = 1 (10 < 22); 40 > 18        0        [10,18) [22,40)     [10,22] / [18,40]            2 26
Q 20       start <= 20: index 0; 18 > 20?   -        -                   same                         -1
Q 22       start <= 22: index 1; 40 > 22    -        -                   same                         22 40
O 0 100    hi = 2; 40 > 0, 18 > 0           0 .. 1   nothing             [] / []                      0 0
```

Teen pal dhyaan se dekhne laayak hain.

`C 20 30` par run `start ≤ 30` se milti hai, jisme `[30, 40)` aata hai kyunki uska start theek 30 hai, aur `end ≥ 20` se, jisme `[10, 20)` aata hai kyunki uska end theek 20 hai. Dono stretches nayi bandi ko sirf chhoote hain, aur dono judte hain.

`O 18 22` par run akela stretch `[10, 40)` hai. Wo dono taraf bahar nikalta hai: baayen `10 < 18`, to `[10, 18)` bachta hai; daayen `40 > 22`, to `[22, 40)` bachta hai. Ek stretch bahar, do andar: ginti 1 se 2 hoti hai, aur kul 30 se `8 + 18 = 26`.

`Q 20` par `start ≤ 20` wala aakhri stretch `[10, 18)` hai, aur uska end 18 `> 20` nahi. To point 20 khula hai: `-1`. `Q 22` par `start ≤ 22` wala aakhri stretch `[22, 40)` hai, jo theek 22 par shuru hota hai. Upper bound (`≤`) use dhoondh leta hai; lower bound (`<`) `[10, 18)` dhoondhta aur galti se `-1` print karta.

Ab doosra sample:

```text
line       run                 put back              stretches after         printed
C 0 100    none                [0,100)               [0,100)                 1 100
O 40 60    [0,100)             [0,40) [60,100)       [0,40) [60,100)         2 80
O 60 70    [60,100) only       [70,100)              [0,40) [70,100)         2 70
C 40 70    [0,40) [70,100)     [0,100)               [0,100)                 1 100
Q 100      -                   -                     same                    -1
```

`O 60 70` par stretch `[0, 40)` 40 par khatam hota hai, aur walk poochhta hai `40 > 60`: nahi, to wo rukta hai; sirf `[60, 100)` kat-ta hai, aur sirf baayen se, to `[70, 100)` bachta hai. `C 40 70` par nayi bandi `[0, 40)` ko 40 par aur `[70, 100)` ko 70 par chhooti hai, aur teeno judte hain. `Q 100` par stretch `[0, 100)` 100 par khatam hota hai, to point 100 khula hai.

Ek **galat mod** dekhne laayak hai: `O` likhte waqt aam tasveer sochna swabhaavik hai, stretch ke kinaare ke **aar-paar** khula ched, aur "baayan hissa" rakhna. Wo code kai tests paas karta hai. Wo theek tab fail hota hai jab ched ek stretch ke **beech** me ho, jahan do hisse bachte hain. Seekh: har kaat ke liye poochho "kitne tukde bach sakte hain?", aur interval minus interval ka jawab zero, ek ya do hai.

Doosra galat mod `O` ko filter ki tarah lena hai: "`[l, r)` ke andar ka har stretch hatao". Ye poori tarah dhake stretches sambhaalta hai, aur chupchaap kuch hisse dhake stretches ko anadekha karta hai, jo apni poori lambai rakhte hain. Register theek dikhta hai aur theek us sadak se galat hai jo kinaaron par khulni chahiye thi. Upar ka teesra example ise pakadta hai.

Teesra galat mod lesson ke sweep se aata hai. `C l r` ko `[l, r)` par `+1` aur `O l r` ko `[l, r)` par `−1` maanna, aur sum positive hone par point ko band kehna lalchata hai. Par band karna ginna nahi hai. Sadak ko do baar band aur ek baar kholna use **khula** chhodna chahiye, kyunki ek `O` use pehle chahe kuch bhi hua ho khol deta hai; `+1 +1 −1` ke saath sum phir bhi 1 hai, aur point band dikhta hai. Aur kabhi band na hui sadak kholna sum ko zero se neeche dhakelta, to baad ka `C` use 0 par, "khula", chhodta, jabki use band hona chahiye. Register band points ka **set** hai, bandiyon ki ginti nahi. Isiliye hum stretches rakhte aur kaat-te hain, jodne-ghataane ki jagah.

Ek **offline** tareeka bhi hai, agar saari lines pehle se pata hon: har aane wale `l`, `r` aur `p` par sadak kaato, aur un cells par "band karo" aur "kholo" range updates wala segment tree rakho, har node me stretches ki ginti aur band lambai (aur kya uske baayen aur daayen sire band hain, padosiyon ko jodne ke liye) rakhte hue. Ye bhaari tool hai, `O(q log q)` hi, aur agar sawaal kathin ho jaayein, jaise "`[x, y)` ke andar kitni band sadak hai?", to sahi choice hai. Hamare sawaalon ke liye stretches ki sorted list kaafi hai.

## Code likho

Agar examples aur pseudocode taiyaar hain, to code chhota hai. Likhne se pehle kuch sanity checks:

- Kya `C` **`start ≤ r`** aur **`end ≥ l`** use karta hai, taaki chhoone wale stretches judein? Haan.
- Kya `O` **`start < r`** aur **`end > l`** use karta hai, taaki chhoone wale stretches chhode jaayein? Haan.
- Kya `O` **dono** bahar nikle hisse rakhta hai, pehle stretch ka baayan aur aakhri stretch ka daayan? Haan.
- Kya `C` ka naya end `r` aur run ke aakhri end me **sabse bada** hai? Haan: bandi kisi stretch ke andar khatam ho sakti hai.
- Kya `Q` **`start ≤ p`** wala aakhri stretch leta hai aur phir **`end > p`** check karta hai? Haan.
- Kya kul har hataayi lambai ghata kar aur har nayi lambai jod kar badalta hai, kabhi shuru se nahi nikalta? Haan.
- Kya har operation ki theek ek line print hoti hai, kuch na badalne wale `O` ki bhi? Haan.

C++ me stretches ek `map<int, int>` me rehte hain. `closeRoad` `upper_bound(r)` se `prev(it)` ke saath baayen chalta hai, aur `openRoad` `lower_bound(r)` se baayen chalta hai; dono `erase` ka lautaya iterator use karte hain, jo agli dekhne ki surakshit jagah hai. `O` ke bache do tukde pehle yaad rakhe jaate hain aur walk ke baad daale jaate hain, taaki walk unse kabhi na mile. Java yahi `C` ke liye `floorEntry(r)` aur `O` ke liye `lowerEntry(r)` se karta hai, har hataav ke baad phir poochhte hue; sawaal `floorEntry(p)` use karta hai. Python aur JavaScript slice replacement wali do parallel lists use karte hain; C do arrays aur `memmove`.

Python me `starts[lo:hi] = [l]` ek hi kadam me run ko ek element se badal deta hai, aur `starts[lo:hi] = []` run mita deta hai; list baad ke elements khud khiskaati hai. Dono lists hamesha ek hi `lo` aur `hi` se badalni chahiye, warna starts aur ends mel khona chhod dete hain. Do slice assignments ek doosre ke bagal likhna, jaisa reference karta hai, ise check karna aasaan banata hai. JavaScript me `splice(lo, hi − lo, ...pieces)` yahi karta hai.

Map `{10: 40}` par `O 18 22` ke liye C++ walk bhi dekhte hain. `lower_bound(22)` map ka end hai, kyunki koi stretch 22 ya baad me shuru nahi hota. `prev(it)` stretch `10: 40` hai. Uska end 40 `> 18` hai, to wo kat-ta hai: uska start 10 `< 18` hai, to baayan tukda `[10, 18)` yaad rakha jaata hai; uska end 40 `> 22` hai, to daayan tukda `[22, 40)` yaad rakha jaata hai. Stretch mitaya jaata hai, aur walk map ki shuruaat par rukta hai. Phir dono tukde daale jaate hain. Agar daayan tukda walk aage chalne se pehle daala jaata, to agla `prev(it)` usse mil sakta tha.

[[code-tabs]]

> **Note:** C++ me jis cheez ko mitaya uska iterator kabhi use mat karo. `it = blocks.erase(p)` wo iterator leta hai jo `erase` lautata hai. Bache tukde walk ke **dauraan** bhi mat daalo: jaldi daala gaya tukda `[r, end)` agle `prev(it)` se phir milega aur phir kat jaayega. Tukde yaad rakho, walk khatam karo, phir daalo.

`main` hissa `q` padhta hai, phir har line ke liye ek akshar aur ek ya do numbers, saare operations ke saath function ek baar call karta hai, aur lautayi lines print karta hai. C me `main` har line seedhe padh kar jawab deta hai, `close_road` ya `open_road` call karke ginti aur kul print karta hai, ya ek binary search se sawaal ka jawab deta hai.

## Jaancho aur seekho

Pehla sample dekhte hain: har line aur wo kya print karti hai.

[[visual:closure-register-dry-run]]

### Time complexity kya hai?

Balanced tree ke saath har line ek ya do searches leti hai, `O(log q)`, plus har hataaye ya daale stretch ke liye `O(log q)`. Zyada se zyada `2q` stretches kabhi bante hain, to zyada se zyada `2q` kabhi hatte hain. Time complexity **`O(q log q)`** hai. Sorted lists ke saath searches wahi hain, par har line `O(q)` tak list elements khiskaa sakti hai, to sabse bura case `O(q^2)` element moves hai, tez block copies se.

```text
method                                q = 2 * 10^4
replay every line from the start      far more than 10^10 steps
rebuild the whole list every line     about 2 * 10^8 steps
ordered map, touch only the run       about 10^6 steps
```

### Space complexity kya hai?

`O(q)`: stretches kabhi lines se zyada nahi hote.

### Jawab haath se kaise jaanchein

Kisi bhi line ke baad sadak banao aur shuru se line-dar-line rang bharo: `C` ke liye bharo, `O` ke liye mitao. Phir baayen se daayen bhare runs padho, chhoone wale runs jodte hue. Isse stretches, unki ginti aur unka kul milta hai. Sawaal ke liye point `p` par drawing dekho: bhara matlab uska run print karo, khaali matlab `-1`, aur yaad rakho ki run ke end ka point `b` khaali hai. Do jaldi wale checks ko drawing nahi chahiye. `C` kabhi kul ghata nahi sakta, aur `O` kabhi badha nahi sakta. Aur ginti har line par zyada se zyada ek badh sakti hai: `C` ek stretch jodta hai, aur `O` ek stretch ko zyada se zyada do banata hai.

### Dilchasp baatein

- `C` aur `O` ek doosre ki parchhaai hain. `C` run ko ek stretch me jodta hai; `O` run ko zyada se zyada do tak kaat-ta hai. Dono run ek hi tarah dhoondhte hain, alag `<` aur `≤` ke saath.
- Kuch na badalne wala `O` bhi ek line print karta hai. Pehle se band sadak band karne wala `C` bhi: line ginti aur kul dohraati hai.
- Register ko kabhi nahi jaanna ki kis `C` ne kaunsi sadak band ki. Isiliye wo itihaas bhool kar sirf stretches rakh sakta hai, jo use chhota banata hai.
- Sawaal sabse sasti line hai: ek binary search aur ek comparison. Sirf sawaalon wala register bhi `O(q log q)` leta hai, aur wo lists kabhi nahi badalta, to sawaal baad ki lines ko kabhi dheema nahi kar sakte.
- Agar sadak dono sire shaamil wale poore metres me band hoti, `[l, r]`, to `C` me chhoona hota `start ≤ r + 1` aur `end ≥ l − 1`, aur `O` ke tukde hote `[first start, l − 1]` aur `[r + 1, last end]`. Har comparison ek se khisakta hai.
- Kisi bhi `C` se pehle ka sawaal bas `-1` print karta hai. Khaali list par binary search 0 lautata hai, to `i = −1`, aur code kabhi lists ke bahar nahi padhta. Phir bhi ise test karna laayak hai: khaali structures me hi index bugs chhupte hain.
- List version ka sabse bura case kai chhote stretches aur aage ke paas daalti rehne wali lines hain. Hamare tests me aise registers hain jo hazaaron stretches tak badhte hain aur phir lambe `O` lines se katte hain.
- Yahi structure "`p` par ya uske baad pehla khula point kya hai?" ka jawab deta hai: agar `p` stretch `[a, b)` me hai, to `b`; warna `p`. Kyunki chhoone wale stretches jude hain, `b` hamesha khula hai.
- Usi range ka `O` `C` ke baad hamesha `C` ko ulat nahi deta. Agar range ka koi hissa `C` se pehle band tha, to `O` use bhi khol deta hai. Register nateeja rakhta hai, itihaas nahi, to wo hisson me fark nahi kar sakta.
- Lines ka order beech ke aur aakhri jawabon ke liye maayne rakhta hai: `C 0 10` phir `O 0 10` sadak khuli chhodta hai, jabki `O 0 10` phir `C 0 10` band.

### Aam galtiyan

- `C` me sirf asli overlaps jodna, jisse chhoone wale stretches alag rehte hain.
- `O` me chhoone ko overlap maanna, jo khaali tukda `[x, x)` bana kar ginti bigaad sakta hai.
- `O` me sirf ek bahar nikla hissa rakhna, jisse stretch ke beech ka ched daayan hissa kho deta hai.
- `O` me sirf poori tarah `[l, r)` ke andar ke stretches hataana, jisse kuch hisse dhake stretches poori lambai rakhte hain.
- `C` jodte waqt sabse bade end ki jagah run ka pehla end lena, jisse lambe stretch ke andar ki bandi use chhota kar deti hai.
- `Q p` ka jawab `p` se **pehle** shuru hone wale aakhri stretch se dena, jisse theek `p` par shuru hone wala stretch chhoot jaata hai.
- C++ ya Java me walk ke dauraan `O` ke tukde daalna, jisse walk unhe dhoondh kar phir kaat-ta hai.
- Har line ke baad saare stretches se kul dobara nikaalna: sahi, par har line par `O(q)`.
- Set rakhne ki jagah bandiyon ko `+1` aur `−1` se ginna: band sadak par doosra `C` aur ek `O` sadak ko band dikhta chhod dete.
- Kuch na badalne wale `O` ke liye kuch print na karna, jisse baad ka har jawab galat line par print hota hai.

Kitna pakka ho sakte hain? Ek **stress test**: hazaaron random registers jinme 20 se 40 lambi sadak par 10 tak lines, jahan zyada tar end points aur sawaal maujood stretches ke ends par nishaana lagaate hain, poora register dobara chalane wale brute force se line-dar-line milaao. Chhoone wala bug kuch registers me fail hota hai, aur daayan-hissa bug aur lower-bound bug kuch darjan me.

Random tests ko maujood ends par nishaana kyun? Kyunki `10^9` lambi sadak par random point lagbhag kabhi theek kisi stretch ke end par nahi girta, aur yahan sahi ko galat se alag karne wala har niyam theek ends par rehta hai: chhoone wali bandiyaan, wahan shuru hone wala ched jahan stretch shuru hota hai, pehle ya aakhri point par sawaal. Jo generator apne zyada tar numbers pehle use kiye ends se chunta hai wo un palon ko kam ki jagah aam bana deta hai. Hamara generator apne `edges` mode me yahi karta hai, aur doosre modes me lambe kaat, lambi bandiyaan aur kai chhote stretches milaata hai.

### Hamare tests kaunse edge cases check karte hain

Ek line; khaali register par `Q`; do bandiyaan jo chhooti hain; ek stretch ke beech kata ched; ek `O` jo andar se do stretches chhaant-ta hai; ek `O` jo stretch ko bina overlap kiye chhoota hai; ek `C` jo ched bilkul bharta hai; pehle point, aakhri point aur stretch ke end par sawaal; poori sadak `[0, 10^9)` band aur khuli; `2 · 10^4` lines jo hazaaron stretches banati aur phir kaat-ti hain, jahan har line par list dobara banana bahut dheema hai.

### Interview follow-ups

- "Har line ke baad sabse lamba band stretch bhi print karo." Map ke saath stretch lambaiyon ka multiset rakho; har hataav aur daalna use update karta hai, aur sabse bada uske end par hai.
- "`[x, y)` ke andar kitni band sadak hai?" Sorted list me `[x, y)` ko overlap karne wale stretches ki run dhoondho aur unki kati lambaiyan jodo; Fenwick tree me rakhe lambaiyon ke prefix sums ke saath ye `O(log q)` ban jaata hai.
- "Har bandi ka ek reason code hai, aur `O` sirf diye gaye reason se band sadak khol sakta hai." Tab alag reasons ki bandiyaan overlap kar sakti hain, aur har reason ko apna register chahiye; point band hai agar koi bhi register use band rakhe.
- "Bandiyaan `T` minute baad apne aap khatam hoti hain." Har bandi abhi ek `C` aur baad me ek `O` ban jaati hai; future `O` lines ko time se priority queue me rakho aur har nayi line se pehle due wali lagao. Par savdhaan: apne aap wala `O` sirf wahi sadak khole jo is bandi ne band ki aur kisi nayi bandi ne band nahi rakhi, jiske liye har point par bandiyaan ginni padti hain, stretches ka set nahi.
- "`10^6` lines hain." List version ko asli balanced tree par le jao (ya Python me sorted-list library); tree version waisa hi theek hai.
- "Aakhri line undo karo." Har line ke liye wo run aur daale stretches rakho jo usne hataaye; undo purani run wapas rakhta hai. Har undo utna hi leta hai jitna wo line jise wo ulat-ta hai.
- "Din ke end me band stretches khud print karo." Map ya lists ko order me chalo; wo pehle se sorted aur jude hain.
- "Sawaal `p` ke baayen sabse paas band point poochhte hain." Start `≤ p` wala aakhri stretch lo: agar wo `p` rakhta hai, jawab `p` hai; warna us stretch ka end minus ek metre, ya koi nahi agar aisa stretch nahi. Ek aur binary search, koi nayi structure nahi.

**Reflection naye idea ko purane se jodta hai: lesson ne saaf list me ek baar daala aur usse ek baar hataaya; yahan dono sorted map par baar-baar hote hain, aur ek hi tasveer dono ke kaam aati hai, padosi stretches ki ek run jo ek search aur ek chhote walk se milti hai, jahan band karne ke liye `≤` chhooti sadak jodta hai, kholne ke liye `<` use chhodta hai, aur amortized counting dikhaati hai ki saare walks milkar kabhi bane stretches se zyada keemat nahi lete.**
