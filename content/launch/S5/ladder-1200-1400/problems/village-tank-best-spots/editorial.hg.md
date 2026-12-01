## Samasya

**Ghar `i` `(x[i], y[i])` par hai. Tank ek poore-number point `(X, Y)` par jaata hai, aur ghar `i` ka pipe `|x[i] − X| + |y[i] − Y|` lamba hai. Sabse chhoti kul pipe lambai print karo, aur un points `(X, Y)` ki ginti jo use dete hain. `5 · 10^4` ghar tak, coordinates `10^6` tak bade.**

```text
Input      Output
4          13 9
1 1
5 2
2 6
4 4
```

East-west axis par ghar `1 5 2 4` par hain. 2 se 4 tak koi bhi `X` sabse kam total, 6, deta hai: `X = 3` ke liye ye `2 + 2 + 1 + 1` hai. North-south axis par ghar `1 2 6 4` par hain, aur 2 se 4 tak koi bhi `Y` 7 deta hai. To best total `6 + 7 = 13` hai, aur `3 · 3 = 9` best points hain.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai, to pehle pata lagate hain ki ye kis tarah ki problem hai. Kahani grid aur tank ki hai, par formula absolute differences ka sum hai. Do baatein ise ek jaani-pehchaani problem bana deti hain: cost ek `x` hisse aur ek `y` hisse me **bant jaati** hai, aur "`|value − point|` ka sum kam se kam karo" **median** ka classic kaam hai. Bina sort kiye median dhoondhna **quickselect** ka kaam hai.

> **Note:** Interview me har "best meeting point" wale sawaal par pehle poochho: "distance Manhattan hai ya seedhi line?", "kya point gharon me se ek hona chahiye, ya kahin bhi?" aur "point chahiye, cost, ya kitne points tie karte hain?". Yahan: Manhattan, poore numbers par kahin bhi, aur cost plus ties ki ginti.

Statement ko uske **key parts** me todte hain:

- Distance **Manhattan** hai: `|x − X| + |y − Y|`.
- Tank **kisi bhi poore-number point** par ho sakta hai, ghar par ya nahi.
- Hum **sabse kam total** aur **best points ki ginti** print karte hain.
- Ghar ek point share kar sakte hain. Har ek sum me phir bhi ek baar ginta hai.
- Total `5 · 10^4 · 4 · 10^6 = 2 · 10^11` tak ja sakta hai, aur ginti `(2 · 10^6 + 1)^2 ≈ 4 · 10^12` tak: dono ke liye **64 bits**.

Koi bhi logic se pehle, un functions ka shape likhte hain jinhe hum bharenge:

```python
def kth_smallest(a, k):
    # the k-th smallest value of a, k from 0
    ...

def best_on_line(a):
    # a: coordinates of the houses on one axis
    # return (cost, ways): the least sum of |a[i] - P| over whole numbers P,
    # and how many whole numbers P give it
    ...
```

Andar kya jaayega, abhi nahi pata. Par input, output aur size pata hai. Ye bhi pata hai ki doosra function pehle ko do baar bulayega, har beech wali rank ke liye ek baar.

### Input ke baare me sawaal

- Kitne ghar? **1 se `5 · 10^4`.**
- Coordinates kitne bade? **`−10^6` se `10^6` tak.** Negative ho sakte hain.
- Kya do ghar ek point par ho sakte hain? **Haan.**
- Kya ghar sorted hain? **Nahi.**

### Method ke baare me sawaal

- Kya `X` aur `Y` ko alag sambhal sakte hain? **Haan.** Total `Σ |x[i] − X| + Σ |y[i] − Y|` hai. Pehla sum sirf `X` par depend karta hai, doosra sirf `Y` par. To best `X` aur best `Y` alag-alag chune ja sakte hain, aur best points ek best `X` aur ek best `Y` ke saare pairs hain.
- Ek axis par best `X` kahan hai? **`x` values ke ek median par.** Neeche har taraf ke ghar gin kar ise saabit karenge.
- Kya har ghar ke `x` ko `X` maan kar try kar sakte hain? **Sahi hai, par slow**: `n` candidates, har ek `O(n)` sum ke saath, har axis par `2.5 · 10^9` steps.
- Kya values sorted chahiye? **Nahi.** Hume sirf ek ya do **beech wali** values chahiye. Quickselect di gayi rank ko expected `O(n)` me, bina sort kiye, dhoondhta hai.

### Output ke baare me sawaal

- Kitni best `X` values hain? **`n` odd ho to ek** (beech wali value), aur **`n` even ho to do beech wali values ke beech ka har poora number**.
- To best points ki ginti `waysX · waysY` hai. Ye lagbhag `4 · 10^12` ho sakti hai, `2^31` se aage.
- Kya sabse kam total 0 ho sakta hai? **Haan**, jab har ghar ek hi point par ho; tab akela best point wahi point hai, aur ginti 1 hai.

### Kaunsa tool aur kyun

Clue tha "absolute differences ka sum kam se kam karo", har axis par `5 · 10^4` tak values ke saath. Iska jawab hamesha "median" hai, aur median jaldi dhoondhne ka tool **quickselect** hai: ek pivot chuno, values ko chhoti, barabar aur badi me baanto, aur sirf wo hissa rakho jisme chahi gayi rank hai. Sorting bhi `O(n log n)` me chalti, aur wo achha backup hai, khaaskar contest me jahan har minute maayne rakhta hai; quickselect ise expected `O(n)` me karta hai aur yahi tool ye problem sikhata hai. Heap ya stack ki zaroorat nahi: waqt ke saath kuch nahi badalta, hume har axis par sirf do order statistics chahiye.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
houses (0, 0), (0, 0), (0, 0), (9, 0)    ->  9 1
```

**Kyun ye example?** `x` values ka **average** `2.25` hai, jo 2 par round hota hai. `X = 2` ke saath `x` hissa `2 + 2 + 2 + 7 = 13` ka hai. `X = 0` (median) ke saath `0 + 0 + 0 + 9 = 9`. Ek door ka ghar average ko kheenchta hai, median ko nahi. Average distances ke **squares** ka sum kam karta hai, distances ka nahi.

```text
houses (1, 1), (5, 2), (2, 6), (4, 4)    ->  13 9
```

**Kyun ye example?** Ye pehla sample hai. `n` even hai. Har axis par do beech wali values 2 aur 4 hain, aur 2 se 4 tak har poora number best hai: 3 values. Jo solution `4 − 2 + 1 = 3` ki jagah `4 − 2 = 2` ginta hai, wo `13 4` print karta hai.

```text
houses (-4, 2), (6, -3), (1, 1)          ->  15 1
```

**Kyun ye example?** Ye doosra sample hai. `n` odd hai, to har axis par ek beech wali value (dono axes par 1) aur ek best point, `(1, 1)`, hai, jo sanyog se ek ghar hai. Negative coordinates bhi waise hi chalte hain.

```text
25000 houses near (-10^6, -10^6), 25000 near (10^6, 10^6)   ->  count about 4 · 10^12
```

**Kyun ye example?** Har axis par do beech wali values lagbhag `2 · 10^6` door hain, to har axis par lagbhag `2 · 10^6` best values hain, aur product lagbhag `4 · 10^12`. 32-bit arithmetic me ye ghoom jaata hai.

Jo dikha wo likh lete hain:

- Cost bant jaati hai: `total(X, Y) = fx(X) + fy(Y)`. To `min total = min fx + min fy`, aur best points ki ginti `(number of best X) · (number of best Y)` hai.
- Ek axis par values ko (sirf dimaag me) sort karo: `v0 ≤ v1 ≤ ... ≤ v(n−1)`. Point `P` ko ek step right le jao, `P` se `P + 1`. `≤ P` wali har value 1 door hoti hai, `≥ P + 1` wali har value 1 paas. To `f(P + 1) − f(P) = (count ≤ P) − (count ≥ P + 1)`.
- Jab tak aadhe se kam values `≤ P` hain, right jaana madad karta hai. Jaise hi aadhe se zyada `≤ P` hon, right jaana nuksaan karta hai. Mod ka point sorted list ka beech hai.
- Agar `n` odd hai, to badlaav beech wali value `v((n−1)/2)` se pehle negative aur uske baad positive hai: **ek** best point.
- Agar `n` even hai, to `v(n/2 − 1)` se `v(n/2) − 1` tak har `P` par badlaav theek 0 hai: har taraf aadhi values. To `v(n/2 − 1)` se `v(n/2)` tak **har** poora number best hai.

Dono formule ek line me: `lo = v((n − 1) / 2)`, `hi = v(n / 2)` (integer division), best values `lo, lo + 1, ..., hi` hain, aur unki ginti `hi − lo + 1` hai. Odd `n` ke liye `lo == hi` aur ginti 1 hai.

### Brute force

Pehla sahi idea har point try karta hai. Ek axis par best point hamesha kisi ghar ke coordinate par (ya do ke beech) hota hai, to har ghar ke coordinate ko candidate maan kar try karna sabse kam cost dhoondhne ke liye kaafi hai:

```python
def best_on_line(a):
    best, lo, hi = None, None, None
    for c in a:                                 # every house's coordinate as a candidate
        s = sum(abs(v - c) for v in a)
        if best is None or s < best:
            best, lo, hi = s, c, c
        elif s == best:
            lo, hi = min(lo, c), max(hi, c)
    return best, hi - lo + 1
```

Ye sahi hai: best values ek range banaati hain jiske ends ghar ke coordinates hain, to sabse chhote aur sabse bade best candidates theek `lo` aur `hi` hain. Par ye har axis par `O(n^2)` hai: `5 · 10^4` gharon par `2.5 · 10^9` steps, aur do axes. Ghar ke coordinates candidates ke roop me kaafi kyun hain? Do padosi ghar coordinates ke beech cost `P` me ek seedhi line hai (koi ghar paar nahi hota, to har baar step same hai). Interval par seedhi line apne kisi ek end par sabse chhoti hoti hai, aur ends ghar ke coordinates hain. To do gharon ke beech ka koi point apne dono padosiyon se behtar nahi ho sakta; zyada se zyada unse tie karta hai, aur tab unke beech ka poora hissa tie hai, jise `hi − lo + 1` ginta hai.

Ye hamara **wrong turn** hai: humne har candidate try kiya kyunki hume nahi pata tha best kahan hai, par upar ka counting argument theek batata hai ki wo kahan hai. Seekh: jab absolute values ka sum kam karna ho, to dhoondho mat, seedhe median par jao.

### Optimal

Har axis ke liye:

1. `lo = kth_smallest(a, (n − 1) // 2)`, `hi = kth_smallest(a, n // 2)`.
2. `cost = Σ |a[i] − lo|`. (Koi bhi best value same cost deti hai; `lo` unme se ek hai.)
3. `ways = hi − lo + 1`.

Phir `total = costX + costY` aur `count = waysX · waysY`.

Quickselect `k`-vi sabse chhoti value (0 se) dhoondhta hai:

```text
kth_smallest(a, k):
    repeat:
        pivot = a random element of a
        less  = elements < pivot
        equal = count of elements == pivot
        more  = elements > pivot
        if k < len(less):                 a = less                       # the answer is among the smaller ones
        elif k < len(less) + equal:       return pivot                   # the answer is the pivot itself
        else:                             k -= len(less) + equal; a = more
```

Ye expected `O(n)` kyun hai? Random pivot list ko aise baantta hai ki, average me, rakha gaya hissa uske lagbhag teen-chauthai se zyada nahi hota. Tab kaam lagbhag `n + 3n/4 + 9n/16 + ...` hai, zyada se zyada `4n`. Worst case me (hamesha sabse bada pivot) ye `O(n^2)` hai, par random pivot ise bahut hi kam sambhav banata hai; isi liye references pivot random chunte hain. **Three-way** split bhi zaroori hai: bahut si barabar values ke saath two-way split har baar lagbhag poori list rakh sakta hai.

Pehla sample haath se chalaate hain, index 0 se. `x` values `1 5 2 4` (`n = 4`) hain, to hume ranks `(4 − 1) // 2 = 1` aur `4 // 2 = 2` chahiye.

- Rank 1. Maan lo pivot 4 hai: `less = [1, 2]`, `equal = 1`, `more = [5]`. `k = 1 < 2`, to `less = [1, 2]` rakho. Maan lo pivot 1 hai: `less = []`, `equal = 1`, `more = [2]`. `k = 1` `0 + 1` se aage hai, to `k = 0` aur `[2]` rakho. Pivot 2 hai, aur `k = 0` us par girta hai: `lo = 2`.
- Rank 2, isi tarah: `hi = 4`.
- `costX = |1 − 2| + |5 − 2| + |2 − 2| + |4 − 2| = 1 + 3 + 0 + 2 = 6`, `waysX = 4 − 2 + 1 = 3`.

`y` values `1 2 6 4` hain: `lo = 2`, `hi = 4`, `costY = 1 + 0 + 4 + 2 = 7`, `waysY = 3`. Output `13 9` hai.

### In-place quickselect: teen pointers

C, C++, Java aur JavaScript references nayi lists nahi banaate. Wo array ki current range `[lo, hi]` ko teen pointers se wahin baantte hain. Rank 1 dhoondhte hue, pivot 4 ke saath `1 5 2 4` ka ek split follow karte hain:

```text
start      [1 5 2 4]   lt = 0, i = 0, gt = 3
a[0] = 1   1 < 4: swap a[lt], a[i]; lt = 1, i = 1      [1 5 2 4]
a[1] = 5   5 > 4: swap a[i], a[gt]; gt = 2              [1 4 2 5]
a[1] = 4   4 == 4: i = 2                                [1 4 2 5]
a[2] = 2   2 < 4: swap a[lt], a[i]; lt = 2, i = 3       [1 2 4 5]
stop       i > gt
```

Ab `a[0..1] = 1 2` chhote hain, `a[2..2] = 4` barabar hai, `a[3..3] = 5` bada hai. Rank 1 chhote hisse ke andar hai (`1 < lt = 2`), to agla round sirf `[0, 1]` par kaam karta hai. Loop teen baatein sach rakhta hai: `lt` ke left sab chhota hai, `lt` se `i − 1` tak sab barabar hai, aur `gt` ke right sab bada hai. Jab `i` `gt` ko paar karta hai, har value ki apni jagah hai. Ye wahi split hai jo Dutch national flag problem me hai.

### Bura pivot kya karta hai

Maan lo hum hamesha **pehli** value ko pivot lete, aur values sorted aati: `1 2 3 ... n`. Beech ki rank dhoondhte hue pivot 1 ek value hatata hai, phir 2 ek aur, aur aise hi: `n` steps ke lagbhag `n / 2` rounds, `O(n^2)`. Judge ke tests fixed pivot niyam ke saath theek yahi karne ke liye banaaye ja sakte hain. Random pivot ko test pehle se nahi jaan sakta, to har input par expected kaam `O(n)` hai. Isi wajah se quick sort bhi apna pivot random chunta hai.

### Cost function, tasveer me

`x` values `1 5 2 4` ke liye, `P` 0 se 6 tak `f(P) = Σ |x[i] − P|` ye hai:

```text
P      0   1   2   3   4   5   6
f(P)  12   8   6   6   6   8  12
step     -4  -2   0   0  +2  +4
```

`P` se `P + 1` ka step `(count ≤ P) − (count ≥ P + 1)` hai: `P = 0` par `0 − 4 = −4`; `P = 1` par `1 − 3 = −2`; `P = 2` aur `P = 3` par `2 − 2 = 0`; `P = 4` par `3 − 1 = +2`. Sapaat tala 2 se 4 tak chalta hai, theek neechi beech wali value se oonchi beech wali value tak. Tasveer ek sapaat farsh wali ghaati hai, aur farsh wahi hai jahan tank ja sakta hai.

### Doosra wrong turn: range ka beech

Ek aur lalchaane wala andaza hai sabse chhote aur sabse bade ghar ke beech ka midpoint, `(min + max) / 2`. Ye nazar-andaaz karta hai ki kitne ghar kahan hain. `0 0 0 9` ke liye ye lagbhag 4 deta hai, cost `4 + 4 + 4 + 5 = 17` ke saath, jabki median 0 ki cost 9 hai. Seekh: best point har taraf ke gharon ki **ginti** par depend karta hai, sire tak ki doori par nahi.

### Teesra wrong turn: ek baar me ek axis "bahut simple" hai

Kuch log chinta karte hain ki `X` aur `Y` alag chunna sahi nahi ho sakta, kyunki point do numbers hain jo saath chune jaate hain. Par cost me koi term `X` aur `Y` ko milata nahi. `Y` jo bhi ho, best `X` wahi hai, aur ulta bhi. Theek tab do chunaav alag kiye ja sakte hain. Seedhi line ki distance, `sqrt((x − X)^2 + (y − Y)^2)`, me terms milte hain, aur problem bahut mushkil ho jaati hai (geometric median ka koi simple formula nahi).

## Code likho

Code me plan:

1. Gharon ko do lists me padho, `xs` aur `ys`.
2. `best_on_line(xs)` aur `best_on_line(ys)`, har ek me do quickselects, ek sum aur ek subtraction.
3. `costX + costY` aur `waysX · waysY` print karo.

Har language me kuch details zaroori hain:

- **64 bits**: cost aur ginti. JavaScript me dono yahan `2^53` se neeche rehte hain (ginti zyada se zyada lagbhag `4 · 10^12`), par reference phir bhi do gintiyon ko `BigInt` se guna karta hai, taaki limits badhne par bhi code sahi rahe.
- **Random pivots**: C++ `mt19937` use karta hai, Java `Random`, C ek chhota xorshift, JavaScript ek chhota linear generator, Python `random.Random`. Fixed seed runs ko dohraane laayak rakhta hai.
- C, C++, Java aur JavaScript me **in-place three-way partition**: `lt`, `i`, `gt` hisse `< pivot`, `== pivot` aur `> pivot` rakhte hain, to barabar values loop ko kabhi slow nahi karti.
- **Doosra quickselect** reorder hua array dobara use kar sakta hai: quickselect sirf values idhar-udhar karta hai, kabhi koi khota nahi.
- `cost` `lo` use karta hai, `hi` nahi; `n` even hone par dono same total dete hain, kyunki cost unke beech sapaat hai.

### Seedha sort kyun nahi?

Dono lists sort karke beech ki values padhna `O(n log n)` hai, har axis par lagbhag `5 · 10^4 · 16` steps. Yahan ye kaafi fast hai, aur contest me aksar sabse safe chunaav. Quickselect expected `O(n)` hai aur wo idea dikhata hai jo maayne rakhta hai: hume saari values ka order kabhi nahi chahiye tha, sirf do ranks. Interview me "sorting `O(n log n)` me chalti hai, aur quickselect ise expected `O(n)` tak le aata hai" kehna poora jawab hai.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tank-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- Ek ghar: tank usi par jaata hai. Cost `0`, ginti `1`.
- `(0, 0)` aur `(3, 4)` par do ghar: unke beech ke rectangle ka har point best hai. Cost `3 + 4 = 7`, ginti `4 · 5 = 20`.
- Saare ghar ek point par: cost `0`, ginti `1`.
- Ek row par ghar (`y` same): `y` hissa ek best value ke saath 0 ka hai, aur ginti `x` axis ki ginti hai.

### Doosra hand run: doosra sample

Ghar `(−4, 2)`, `(6, −3)`, `(1, 1)`. `n = 3`, to dono ranks `1` hain.

- `x` values `−4 6 1`: beech wali value `1`. `costX = 5 + 5 + 0 = 10`, `waysX = 1`.
- `y` values `2 −3 1`: beech wali value `1`. `costY = 1 + 4 + 0 = 5`, `waysY = 1`.

Output `15 1` hai: akela best point `(1, 1)` hai, khud teesra ghar.

### Code ko khud test karna

1. Dono samples chalao.
2. Grid brute force likho (bounding box ka har `(X, Y)` try karo) aur 7 tak gharon aur 6 tak bade coordinates wale, negative ko milakar, kuch sau random tests par compare karo.
3. Aise tests use karo jinme bahut se ghar kuch hi points par hon, taaki quickselect ko bahut si barabar values milein.
4. Ek bada test do door ke clusters ke saath banao, 64-bit ginti check karne ke liye, aur ek `5 · 10^4` random gharon ka speed ke liye.
5. Wahi bada test pivot ke alag random seeds ke saath do baar chalao. Answer nahi badalna chahiye; sirf time thoda badal sakta hai.

### Kitna fast kaafi hai?

| Method | Work for `n = 5 · 10^4` | Time |
|---|---|---|
| box ka har point | `(2 · 10^6)^2` points | kabhi nahi |
| har ghar candidate | lagbhag `5 · 10^9` | seconds |
| sort, beech padho | lagbhag `1.6 · 10^6` | kuch ms |
| quickselect | lagbhag `4 · 10^5` expected | kuch ms |

### Contest me clue padhna

Kahani dosto ke milne ki jagah, dukaanon ke liye godown, ya seedhi sadak par bus stop ki ho sakti hai. Jo clue nahi badalta wo hai kam karne ke liye **absolute differences ka sum**. Ek dimension me turant "median" socho. Manhattan distance wale grid me "har axis par median" socho. Agar sawaal ye bhi poochhe ki **kitne** best points hain, to gharon ki ginti even hone par do beech wali values ke beech ka sapaat farsh yaad rakho. Aur agar koi shart kahe ki point diye gaye sthaanon me se ek hona chahiye, to axes independent nahi rehte, aur alag method chahiye.

### Farsh par kahin bhi cost same kyun hai

Jab `n` even ho aur `P` do beech wali values ke beech ho, to theek aadhe ghar har taraf hain. `P` ko ek step right le jaane se `n / 2` ghar ek step paas aur `n / 2` ghar ek step door hote hain: total nahi badalta. Isi liye code `lo` par cost nikal kar bhi har best point ke liye sahi hai. Ye haath ke hisaab ki jaldi jaanch bhi hai: `lo` aur `hi` par cost nikaalo; agar alag ho, to kuch galat hai.

### Time aur space

Time complexity **expected `O(n)`** hai: chaar quickselects aur do sums. Quickselect ka worst case `O(n^2)` hai, par random pivots use lagbhag namumkin bana dete hain. Do coordinate lists ke liye extra space **`O(n)`** hai (Python ka list wala quickselect temporary lists bhi banata hai, jinka kul size expected `O(n)` hai).

Har ghar wala brute force `O(n^2)` hai.

### Observations

- **Manhattan distance axis ke hisaab se bantti hai.** Jab cost har axis ke ek term ka sum ho, har axis ko akele hal karo aur jodo.
- **Absolute differences ka sum median par sabse kam hota hai.** Proof ek line ka hai: point khiskaane se sum (peeche ke ghar) minus (aage ke ghar) se badalta hai.
- **Even ginti sapaat farsh deti hai.** Do beech wali values ke beech ka har poora number best hai, dono ends shaamil.
- **Order statistics ko poora sort nahi chahiye.** Quickselect sirf wo hissa rakhta hai jisme chahi gayi rank hai.
- **Gintiyan guna hoti hain.** Best points ek best `X` aur ek best `Y` ke saare pairs hain, to unki ginti ek product hai, aur products pehle overflow karte hain.
- **Random chunaav bane-banaaye tests se bachata hai.** Fixed pivot niyam ka ek bura input hai jo judge bana sakta hai; random pivot ka koi nahi, sirf badkismati, aur badkismati kam hoti hai.

### Aam galtiyan

- Median ki jagah **average use karna**.
- `hi − lo + 1` ki jagah **`hi − lo` ginna**.
- **`int` ginti**: jab beech wali values door hon to product `2^31` paar karta hai.
- **Two-way partition** jo bahut si barabar values par bahut slow hota hai.
- **Har ghar ko tank maan kar try karna**: sahi, par `O(n^2)`, yahan lagbhag `5 · 10^9` steps.

### Test kiye gaye edge cases

- `n = 1`; do ghar; saare ghar ek point par.
- Ek row par ghar, to ek axis par ek hi value.
- Odd aur even `n`, negative coordinates ke saath.
- Gharon ke do door ke clusters, jahan ginti lagbhag `4 · 10^12` hai.
- Kuch points par bahut se ghar (quickselect ke liye bahut si barabar values).

### Interview follow-ups

- **"Tank ghar par hi khada hona chahiye."** Tab axes independent nahi rehte, kyunki `(X, Y)` `n` points me se ek hona chahiye. `x` aur `y` ko alag sort karo, prefix sums se har ghar ki `x` cost aur `y` cost `O(log n)` me nikaalo, aur best ghar lo: `O(n log n)`.
- **"Har ghar me `w[i]` log hain, aur pipe ki keemat har vyakti ke hisaab se hai."** Tab best point ek **weighted** median hai: pehli value jahan running weight total ke aadhe tak pahunche.
- **"Galiyon ki jagah seedhe pipes."** Geometric median ka koi closed form nahi; iterative methods (jaise Weiszfeld ka) use approximate karte hain.
- **"Ghar judte rehte hain, aur har ek ke baad best cost print karni hai."** Har axis par beech par bante do heaps rakho, running median wali hi trick, plus har taraf ke sums; cost `(count below · median − sum below) + (sum above − count above · median)` hai, har ghar par `O(log n)` me update.
- **"Do tanks, har ghar paas wala use karta hai."** `x + y` ya ek axis se sort karke split points try karo; general me ye bahut mushkil clustering problem ban jaati hai, aur achha jawab ye pehle hi keh deta hai.

**Reflection: absolute differences ka sum median par sabse kam hota hai, Manhattan distance har axis ko akele hal karne deti hai, aur quickselect bina sort kiye ek ya do beech wali values dhoondh leta hai.**
