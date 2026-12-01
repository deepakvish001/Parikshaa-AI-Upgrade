## Samasya

**`n` rows aur `m` columns ka 0 se 9 tak ke levels wala map, aur `a` rows by `b` columns ka plot size diya hai; sabse chhote spread (sabse ooncha level minus sabse neecha level) wala plot dhoondho. Spread aur uske top-left square ki row aur column print karo, reading order me aisa pehla plot lekar. Map me `2 · 10^5` squares tak hain, aur plot lagbhag map jitna bada ho sakta hai.**

```text
Input              Output
4 5 2 3            1 1 1
34459
33468
12267
11229
```

Row 1, column 1 wale plot me `3 4 4` aur `3 3 4` hain: sabse ooncha 4, sabse neecha 3, spread 1. Koi plot poori tarah samtal nahi. Row 3, column 1 wale plot (`1 2 2` aur `1 1 2`) ka spread bhi 1 hai, par wo reading order me baad me aata hai. Map ka daayan hissa stage ke liye sabse buri jagah hai: column 5 ke 9 har us plot ko dhalaan wala bana dete hain jo unhe chhoota hai. Kuch laakh squares ke map par koi bhi plots ko ek-ek karke check nahi kar sakta, aur yahi hal karni wali samasya hai.

## Samasya samjho

Seedhe code par mat koodo. Grid samasya me list samasya se zyada tareeke hain dishaayen galat karne ke, to pehle unhe pakka karte hain.

> **Note:** Interview me kisi bhi grid samasya ke liye poochho: "kaunsa number rows hai aur kaunsa columns?", "kya shape ghumaya ja sakta hai?" aur "ties kaise tootte hain: pehle row se ya pehle column se?". Koi bhi loop likhne se pehle jawab input format ke paas likh lo.

Statement ko uske **key parts** me todte hain:

- Map `n` rows by `m` columns ka hai. Har square me **ek digit** hai, 0 se 9, aur ek row `m` digits ki string ki tarah bina spaces ke di jaati hai.
- Plot theek **`a` rows ooncha aur `b` columns chauda** hai. Use **ghumaya nahi ja sakta**: `a × b` plot `b × a` plot nahi hai.
- Plot ka **spread** uske squares ka `max − min` hai.
- Hume **sabse chhota spread** chahiye, aur jin plots ka wo hai unme **reading order me pehla**: sabse chhoti row, phir sabse chhota column.
- Rows aur columns **1 se** print hote hain.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def flattest_plot(h, a, b):
    # h: the map, a list of n rows, each a list of m digits
    # a, b: the plot is a rows tall and b columns wide
    # return: (spread, row, column) of the first plot in reading order with the smallest spread
    ...
```

### Input ke baare me sawaal

- Map kitna bada? **`n · m ≤ 2 · 10^5`.** Ye square ho sakta hai (lagbhag `447 × 447`), bahut chauda (`1 × 200000`) ya bahut ooncha (`200000 × 1`).
- Plot kitna bada? **`1 × 1` se poore map tak.**
- Kya levels? **Digits 0 se 9.** To har spread 0 aur 9 ke beech hai.

### Tareeke ke baare me sawaal

- Kitne plots? `(n − a + 1) · (m − b + 1)`. `b = 100000` ke saath `1 × 200000` map par lagbhag `10^5` plots, har ek me `10^5` squares.
- Kya har plot ka har square padh sakte hain? **Sahi hai, par dheema.** Us patle map par lagbhag `10^10` square reads.
- Kya 2D window 1D windows me toot jaati hai? **Haan**, aur yahi chaabi hai. Examples me dekhenge.
- Kya digits me kuch khaas hai? **Thoda.** Sirf das levels ke saath doosri tricks hain (ek ant me batayenge), par hume aisa tareeka chahiye jo kisi bhi levels ke liye chale, kyunki agla map centimetres me naapa ja sakta hai.

### Output ke baare me sawaal

- Ek line par teen numbers: `spread row col`.
- Kyunki `a ≤ n` aur `b ≤ m`, kam se kam ek plot hamesha fit hota hai, to jawab hamesha hai.
- Kahin overflow nahi: har value ek digit hai.

### Kaam ke order ke baare me sawaal

- Kya map ko ek-ek row process kar sakte hain? **Kuch had tak.** Plot `a` rows me faila hai, to plot ke jawab ko `a` rows ki jaankari chahiye. Pehle har row ka saar banayenge, phir columns ke neeche saar jodenge.
- Kya plots reading order me chahiye? **Sirf ant me**, tie ke niyam ke liye. Saar kisi bhi order me ban sakte hain, aur reading order me ek aakhri scan pehla best plot chun leta hai.

### Map padhna

Pehla sample, rows aur columns 1 se numbered, aur pehla plot (2 rows by 3 columns) marked:

```text
          col 1  2  3  4  5
row 1        [3  4  4] 5  9
row 2        [3  3  4] 6  8
row 3         1  2  2  6  7
row 4         1  1  2  2  9
```

`(4 − 2 + 1) · (5 − 3 + 1) = 3 · 3 = 9` plots hain. Plot ka top-left kona rows 1 se 3 aur columns 1 se 3 me ho sakta hai. Marked wala jawab hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 1 1 1
7
-> 0 1 1
```

**Kyun ye example?** Sabse chhota map. Ek square ke plot ka spread 0 hai.

```text
2 3 1 2
019
555
-> 0 2 1     (row 2: 5 5)
```

**Kyun ye example?** Plot 1 row ooncha aur 2 columns chauda hai. Row 1 ke plots `0 1` (spread 1) aur `1 9` (spread 8) hain; row 2 me dono `5 5` (spread 0) hain. Agar plot ghumaya jaata (2 rows by 1 column), to columns `0 5`, `1 5`, `9 5` dete: spreads 5, 4, 4, aur jawab `4 1 2` hota. Disha maayne rakhti hai.

```text
3 3 2 2
111
111
111
-> 0 1 1
```

**Kyun ye example?** Chaaron plots ka spread 0 hai. Jawab reading order me pehla hai, row 1 column 1. Jo solution barabar spread par jawab badalta hai wo `0 2 2` print karta hai.

```text
2 3 2 2
091
111
-> 8 1 2
```

**Kyun ye example?** Do plots: columns 1 se 2 me `0 9 1 1` (spread 9), columns 2 se 3 me `9 1 1 1` (spread 8). Ye maasoom dikhta hai, par tez tareeke ki ek kharaab galti pakadta hai, jaise dekhenge: agar plot ka sabse neecha level galat table se liya jaaye, to dono plots ka spread 8 aata hai, aur jawab `8 1 1` ban jaata hai.

```text
2 2 2 2      highest of the plot: max(row 1: 0 9, row 2: 9 0) = max(9, 9) = 9
09           lowest of the plot:  min(row 1: 0 9, row 2: 9 0) = min(0, 0) = 0
90           -> 9 1 1
```

**Kyun ye example?** Ye hal ka idea sabse chhote paimaane par dikhata hai. Ek block ka sabse ooncha level **row highs** me sabse ooncha hai, aur sabse neecha **row lows** me sabse neecha.

Jo dikha use likh lete hain:

- `a × b` plot ka max = uski `a` rows par, us row ke `b` padosi squares ke max ka max. Min ke liye bhi wahi. 2D window max **1D window maxima ka 1D window max** hai.
- Ek fixed row ke liye, har shuruaati column ka "`b` padosiyon ka max" row ke saath ek **sliding window maximum** hai.
- Un row maxima ke ek fixed column ke liye, neeche jaate `a` padosiyon ka max phir ek **sliding window maximum** hai, is baar column ke neeche.
- Har sliding window maximum lesson ke deque ke saath `O(length)` leta hai.

### Brute force

Har top-left kone ke liye poora plot padho.

```python
def flattest_plot(h, a, b):
    n, m = len(h), len(h[0])
    best = None
    for r in range(n - a + 1):
        for c in range(m - b + 1):
            cells = [h[i][j] for i in range(r, r + a) for j in range(c, c + b)]
            spread = max(cells) - min(cells)
            if best is None or spread < best[0]:
                best = (spread, r + 1, c + 1)
    return best
```

Ye **`O((n − a + 1)(m − b + 1) · a · b)`** hai. Jab plot har disha me map ka lagbhag aadha ho, dono factors `n · m` ke lagbhag chauthai hain: `2 · 10^5` squares ke square map par ye lagbhag `(5 · 10^4)^2 = 2.5 · 10^9` reads hai, aur `b = 100000` ke saath `1 × 200000` map par `10^10`. Bahut dheema. Dhyaan do ki update `<` use karta hai, to ties reading order me pehla plot rakhte hain, kyunki loops row-dar-row, column-dar-column chalte hain.

**Ek behtar par phir bhi dheema idea.** Observation use karo, par har row ke window maxima `b` squares scan karke nikalo, aur har column ke `a` row maxima scan karke. Iski keemat pehle pass ke liye `O(n · m · b)` aur doosre ke liye `O(n · m · a)` hai. Aadhe size ke plots wale square map par ye lagbhag `2 · 10^5 · 224 · 2` hai, mote taur par `10^8`, kaafi tez. Par patle map par pehla pass phir se `(m − b + 1) · b = 10^5 · 10^5 = 10^10` hai. Bantwaara tabhi madad karta hai jab har 1D window tez ho, uski chaudaai kuch bhi ho.

Kya tez ho sakta hai? Aam dibbe dekhte hain:

- **2D prefix sums**: block ke **sum** ke liye badhiya, max aur min ke liye bekaar, kyunki max ko "ghata kar nikala" nahi ja sakta.
- Ek **2D sparse table**: kisi bhi block ka max `O(1)` me batati hai, par lagbhag `n · m · log n · log m` numbers ki memory chahiye, yahan ke aam tool ke liye bahut zyada, aur likhne me jatil.
- **1D deque ke do pass**: har pass `O(n · m)` hai, aur aise chaar hain (max aur min, rows aur columns). Yahi tareeka hai.

> **Note:** Bantwaara isliye chalta hai kyunki max (aur min) **associative** hai: block ka max kisi bhi grouping me nikal sakta hai, pehle row-dar-row ya pehle column-dar-column, aur nateeja same rehta hai. Is gun wala koi bhi operation (gcd, bitwise and, bitwise or) isi tarah bant-ta hai. Sum bhi bant-ta hai, par sums ke liye prefix sums saral hain.

**Bantwaare ko kareeb se dekho.** Ek chhota map aur `2 × 2` plot lo, aur har plot ka max dono orders me nikalo:

```text
map         rows first (width 2)     then columns (height 2)
5 1 7       max(5,1)=5  max(1,7)=7   rows 1-2: max(5,4)=5  max(7,8)=8
4 2 8       max(4,2)=4  max(2,8)=8   rows 2-3: max(4,9)=9  max(8,6)=8
9 3 6       max(9,3)=9  max(3,6)=6

            columns first (height 2) then rows (width 2)
            rows 1-2: 5 2 8          max(5,2)=5  max(2,8)=8
            rows 2-3: 9 3 8          max(9,3)=9  max(3,8)=8
```

Dono orders wahi chaar plot maxima dete hain, `5 8 / 9 8`, aur har ek plot ko seedhe padhne se milta hai (top-left plot me `5 1 4 2` hain, max 5). Pehla pass har row ko `m` values se `m − b + 1` "row highs" tak chhota karta hai; doosra un ke har column ko `n` se `n − a + 1` tak. Kuch nahi khota, kyunki block ka high uske row highs ka high hai.

**Galat mod.** "To har row ke liye `b` squares ki har window ka spread nikalo, aur `a` rows ka **sabse bada row spread** plot ka spread maano." Ye sahaj lagta hai: har row batati hai ki wo kitni oobad-khaabad hai. `2 × 2` plot ke saath map `11 / 99` try karo. Row 1 ka spread 0, row 2 ka spread 0, to sabse bada row spread 0. Par plot me ek 1 aur ek 9 hai: spread 8. Plot ka max aur min **alag rows** se aa sakte hain, aur row spreads ye kabhi nahi dekhte. **Seekh: max aur min ko dono passes me alag-alag le chalo, aur ghatao sirf bilkul ant me.**

**Doosra galat mod.** Max aur min alag le chalne par doosre pass me ek galti bahut aasaan hai: tum max ka column pass row maxima ki table par likhte ho, phir min ke liye copy karte ho aur table badalna bhool jaate ho. Tab min pass **row maxima** padhta hai aur unki sabse chhoti value leta hai. `2 × 2` plot ke saath `091 / 111` par: row maxima `9 9` (row 1) aur `1 1` (row 2) hain; dono plots ke liye unka column minimum 1 hai, jabki pehle plot ka asli sabse neecha level 0 hai. Pehle plot ka spread 9 ki jagah `9 − 1 = 8` aata hai, wo doosre se tie karta hai, aur jawab column 1 par khisak jaata hai. **Seekh: ek jaisi dikhne wali do pipelines galti se ek table share na karein. Unhe saaf naam do (`rmax`, `rmin`) aur check karo ki har pass kaunsi padhta hai.**

### Optimal

Hum chaar tables banate hain. Indices 0 se, aur `cols = m − b + 1`, `rows = n − a + 1`:

1. **Row maxima** `rmax[r][c]` = `h[r][c .. c + b − 1]` ka max, har row `r` aur har `c < cols` ke liye. Har row par width `b` ka ek deque pass.
2. **Row minima** `rmin[r][c]` = unhi squares ka min. Har row par ek aur deque pass, comparisons ulte.
3. **Plot maxima** `pmax[r][c]` = `rmax[r .. r + a − 1][c]` ka max, har `r < rows` aur `c < cols` ke liye. `rmax` ke har column ke neeche height `a` ka ek deque pass.
4. **Plot minima** `pmin[r][c]` = `rmin[r .. r + a − 1][c]` ka min, `rmin` ke har column ke neeche.

Tab `pmax[r][c] − pmin[r][c]` top-left kone `(r, c)` wale plot ka spread hai. Reading order me ek aakhri scan pehla sabse chhota spread rakhta hai.

`pmax[r][c]` plot ka max kyun hai? Plot rows `r .. r + a − 1` aur columns `c .. c + b − 1` hai. Uska max un rows par "us row ke hisse ka max" ka max hai, aur wo hissa theek `h[i][c .. c + b − 1]` hai, jiska max `rmax[i][c]` hai. To plot max `max(rmax[r][c], ..., rmax[r + a − 1][c])` hai, `rmax` ke column `c` ke neeche height `a` ki window. Wahi `pmax[r][c]` hai. Min ke saath wahi tark `pmin` deta hai.

Har pass lesson ka window maximum (ya minimum) hai positions ke deque ke saath: back se wo positions pop karo jinki value nayi se behtar nahi, nayi push karo, front se window se nikli position pop karo, window bharne par front padho. Hum ise ek baar likhte hain, ek function ki tarah jo **step** ke saath sequence par chalta hai, taaki wahi code flat array ki ek row (step 1) aur ek column (step `cols`) par chale.

Pehla sample chalate hain, `a = 2`, `b = 3`.

Row passes, width 3 (har row me 3 windows):

```text
row       squares       rmax          rmin
1         3 4 4 5 9     4  5  9       3  4  4
2         3 3 4 6 8     4  6  8       3  3  4
3         1 2 2 6 7     2  6  7       1  2  2
4         1 1 2 2 9     2  2  9       1  1  2
```

Column passes, height 2, `rmax` aur `rmin` par (har column me 3 windows):

```text
plot (row, col)   pmax = max of two rmax   pmin = min of two rmin   spread
(1, 1)            max(4, 4) = 4            min(3, 3) = 3            1
(1, 2)            max(5, 6) = 6            min(4, 3) = 3            3
(1, 3)            max(9, 8) = 9            min(4, 4) = 4            5
(2, 1)            max(4, 2) = 4            min(3, 1) = 1            3
(2, 2)            max(6, 6) = 6            min(3, 2) = 2            4
(2, 3)            max(8, 7) = 8            min(4, 2) = 2            6
(3, 1)            max(2, 2) = 2            min(1, 1) = 1            1
(3, 2)            max(6, 2) = 6            min(2, 1) = 1            5
(3, 3)            max(7, 9) = 9            min(2, 2) = 2            7
```

Sabse chhota spread 1 hai, `(1, 1)` aur `(3, 1)` par. Reading order `(1, 1)` chunta hai. Output `1 1 1` hai.

Ek deque pass ko detail me bhi dekhte hain, row 1 ka row max, `3 4 4 5 9`, width 3. Deque positions rakhta hai, values brackets me, front se back:

```text
pos  value  pop back          push   pop front (pos <= i - 3)   window full?   output
0    3      -                 0      -                          no
1    4      0 (3 <= 4)        1      -                          no
2    4      1 (4 <= 4)        2      -                          yes            4
3    5      2 (4 <= 5)        3      -                          yes            5
4    9      3 (5 <= 9)        4      -                          yes            9
```

Yahan values sirf badhti hain, to har naya square pichhle ko pop karta hai aur deque me kabhi ek se zyada position nahi hoti. `9 8 7 6` jaisi girti row me back se kuch pop nahi hota, aur positions sirf front se nikalti hain jab window se bahar hoti hain.

Aur ek column pass detail me: `rmax` ke column 1 me `4 4 2 2` hai (rows 1 se 4), height 2.

```text
pos  value  pop back        push   pop front (pos <= i - 2)   window full?   output (pmax)
0    4      -               0      -                          no
1    4      0 (4 <= 4)      1      -                          yes            4   plot (1, 1)
2    2      -               2      -                          yes            4   plot (2, 1)
3    2      2 (2 <= 2)      3      1 (1 <= 1)                 yes            2   plot (3, 1)
```

Position 3 par dono sire ek step me kaam karte hain: position 2 ka 2 back se pop hota hai (naya 2 utna hi ooncha aur naya hai), aur position 1 ka 4 front se nikalta hai, kyunki window ab sirf rows 3 aur 4 dhakti hai. Outputs `4 4 2` column 1 ke teen plots ki `pmax` values hain, upar ki table jaisi.

Doosra sample bhes badla column problem hai: `a = 3`, `b = 1`, to har row pass ki width 1 hai (`rmax = rmin = h`), aur har plot ek poora column hai. Column passes spreads `9 − 1 = 8`, `0`, `0`, `0` dete hain; pehla 0 column 2 hai, to output `0 1 2` hai.

**Har pass par bharosa kyun kar sakte hain?** Har pass wahi chhoti machine hai, to ek baar bharosa karna kaafi hai. Position `i` padhne ke baad uska vaada lesson wala hai: deque window ke andar ki positions order me rakhta hai, values front se back tak girti hain (max ke liye), aur window ki har position jo deque me nahi, use ek naye position ne pop kiya jiski value kam se kam utni oonchi hai, jo abhi window me hai. To window ki sabse oonchi value front par hai. Chaaron passes ke beech sirf ye badalta hai ki sequence memory me kahan hai (`start`, `step`), window kitni lambi hai (`a` ya `b`), aur "behtar" ka matlab ooncha hai ya neecha. Isiliye code me chaar copies ki jagah parameters wala ek window function hai: chaar copies doosre galat mod wali galti ke chaar mauke hain.

**Tie ka niyam.** Hum plots ko row-dar-row, aur row ke andar column-dar-column scan karte hain, aur jawab sirf **strictly chhote** spread par badalte hain. To us order me sabse chhote spread wala pehla plot rehta hai. Agar `≤` use karte, to aakhri wala rehta.

**Outputs ke shape ka kya?** Tables ke size ka hisaab kho dena aasaan hai, to pehle sample ke liye unhe likh lete hain: `h` `4 × 5` hai; row passes ke baad `rmax` aur `rmin` `4 × 3` hain (table saari 4 rows rakhti hai, par har row me ab sirf 3 window starts hain); column passes ke baad `pmax` aur `pmin` `3 × 3` hain, har plot ki ek value. Aam taur par: `n × m`, phir `n × (m − b + 1)`, phir `(n − a + 1) × (m − b + 1)`. Agar tumhare code ki kisi table ka size alag hai, to kahin index ek se khiska hai.

**Kinare wale shapes.** Jab `b = 1`, row pass ek copy hai (`rmax = rmin = h`); jab `b = m`, har row me ek window hai aur row pass har poori row ka max aur min deta hai. Column pass me `a` ke liye bhi wahi. Hamara window function bina khaas cases ke inhe sambhalta hai, kyunki width 1 ki window har value output karti hai aur poori lambai ki window ant me ek value. Phir bhi inhe test karna laayak hai, kyunki khaas cases me hi index formulas toot-te hain: tests me ek-row maps, ek-column maps, ek-square plots aur poore-map plots hain.

**Kitne steps?** Pass 1 aur pass 2 har row par ek baar chalte hain: har ek `O(n · m)`. Pass 3 aur 4 `n` rows aur `cols` columns wali table ke har column par chalte hain: har ek `O(n · cols) ≤ O(n · m)`. Aakhri scan `O(rows · cols)` hai. Har pass ke andar har position deque me ek baar aati aur zyada se zyada ek baar jaati hai. To kul **`O(n · m)`** hai, `2 · 10^5` squares ke liye kuch million saral steps, map ka shape aur plot ka size kuch bhi ho.

Pseudocode:

```text
window(seq, w, better):        # better is "<=" for max, ">=" for min
    deque = empty, out = []
    for i, x in seq:
        while deque not empty and seq[back] better-or-equal-loses-to x: pop back
        push i
        if front <= i - w: pop front
        if i >= w - 1: out.append(seq[front])
    return out

rmax[r] = window(row r of h, b, max); rmin[r] = window(row r of h, b, min)
pmax[.][c] = window(column c of rmax, a, max); pmin[.][c] = window(column c of rmin, a, min)
scan r, c in reading order: keep the first smallest pmax - pmin
```

Front check `if` use karta hai, `while` nahi: fixed ginti ki positions wali window me har step theek ek position nikal sakti hai, lesson ki tarah.

## Code likho

Likhne se pehle kuch sanity checks:

- Kya row pass width `b` aur column pass height `a` use karta hai? Haan. Inhe ulatna plot ko ghuma deta hai.
- Kya min column pass `rmin` padhta hai, `rmax` nahi? Haan.
- Kya plot columns ki ginti `m − b + 1` aur plot rows ki `n − a + 1` hai? Haan; jab `b = m` to ek plot column hai.
- Kya outputs sirf window bharne ke baad bante hain (`i ≥ w − 1`)? Haan; ek pass ke output me `length − w + 1` values hain.
- Kya jawab sirf strictly chhote spread par badalta hai, bahari loop me rows scan karte hue? Haan.
- Kya row aur column 1 se print hote hain? Haan.

**Map padhna.** Har row `m` digits ka ek token hai. C++ aur Java me hum use string ki tarah padhte hain aur har character ko `ch − '0'` se number banate hain; C me `scanf("%s")` se `m + 2` size ke buffer me; Python me raw bytes padh kar 48 ghataate hain (`'0'` ka code); JavaScript me `charCodeAt(c) − 48`. Digits ko ek-ek number ki tarah padhna fail hoga, kyunki unke beech spaces nahi.

**Ek flat array.** C++, Java, C aur JavaScript har table ko ek flat array me rakhte hain, `h[r * m + c]`, `rmax[r * cols + c]`, wagairah. Window function ek `start`, ek `step` aur ek `length` leta hai: `h` ki row `start = r * m`, `step = 1`, `length = m` hai; `rmax` ka column `start = c`, `step = cols`, `length = n` hai. Ek function chaaron passes ka kaam karta hai. Python me reference lists of lists use karta hai aur pass se pehle `rmax` ka har column ek nayi list ki tarah banata hai; ye padhne me saral aur kaafi tez hai. Uske do window functions, `window_max` aur `window_min`, sirf ek comparison me alag hain; unhe alag rakha hai taaki har ek lesson ke code jaisa padhe. Python reference plot tables ko column ke hisaab se bhi rakhta hai (`colmax[c][r]`), kyunki column pass unhe isi order me banata hai, aur aakhri scan me unhe `colmax[c][r]` ki tarah wapas padhta hai, jo tie ke niyam ke liye bahari loop me ab bhi row-dar-row chalta hai.

**Asal me kitna tez?** `447 × 447` map ke liye har pass lagbhag `2 · 10^5` values ko kuch operations ke saath chhoota hai, to poora run kuch million saral steps hai: C++ me kuch milliseconds aur Python me ek second se kaafi kam. Map ka shape maayne nahi rakhta: `1 × 200000` map me ek lamba row pass aur `10^5` chhote column passes hain, aur `200000 × 1` map me ulta, aur dono ki keemat lagbhag barabar hai.

[[code-tabs]]

Ye raha pehle sample ka index hisaab, jahan `m = 5`, `b = 3`, to `cols = 3`:

```text
table   size          element (r, c) lives at   a row is              a column is
h       4 x 5         r * 5 + c                 start r * 5, step 1   start c, step 5
rmax    4 x 3         r * 3 + c                 start r * 3, step 1   start c, step 3
pmax    3 x 3         r * 3 + c                 -                     -
```

Column pass `rmax` ko `start = c` aur `step = 3` se padhta hai: positions `c, c + 3, c + 6, c + 9`, jo column `c` ki rows 1 se 4 hain. Ye apne outputs `pmax` me `r * 3 + c` par likhta hai. Java me row pass har row ka output `System.arraycopy` se `rmax` me copy karta hai; JavaScript me C-jaisa window function seedhe `rmax` ke ek `subarray` view me likhta hai, to copy ki zaroorat nahi.

> **Note:** `step` wala flat array C-jaisi languages me 2D samasyaon ki aam trick hai. Ye `vector<vector<int>>` (kai chhote allocations) se bachata hai aur ek loop ko rows aur columns dono par chalne deta hai. Keemat ye hai ki har index haath se nikalta hai, to formula `r * width + c` ek jagah likho aur dobara use karo.

## Jaancho aur seekho

Pehle sample ka aakhri scan dekhte hain: har plot apne sabse oonche aur sabse neeche level aur spread ke saath, aur wo pal jab naya sabse samtal plot milta hai.

[[visual:fest-plot-dry-run]]

### Time complexity kya hai?

Zyada se zyada `n · m` values wali tables par chaar deque passes, plus plots ka ek scan: Time complexity **`O(n · m)`** hai, `a` aur `b` se aazaad.

```text
method                           1 x 200000 map, b = 100000     447 x 447 map, a = b = 224
read every plot                  about 10^10 reads              about 2.5 * 10^9 reads
1D windows by scanning           about 10^10 reads              about 10^8 reads
1D windows with deques           about 10^6 steps               about 10^6 steps
```

### Space complexity kya hai?

Map aur chaar tables ke liye `O(n · m)`. Hum column-dar-column plot spread nikal kar aur sirf best jawab rakh kar memory bacha sakte the, par poori tables ke saath reading order wala scan saral hai, aur har table ki `2 · 10^5` values chhoti hain.

### Dilchasp baatein

- Tareeka kabhi plot ko poora nahi dekhta. Har square ek constant baar chhua jaata hai, to bada plot chhote jitna hi kharch karta hai.
- Passes ka order ulatna (pehle height `a` ke saath columns, phir width `b` ke saath rows) wahi tables deta hai, kyunki max associative hai. Wo order chuno jo memory par sabse aaraam se chale; row-dar-row flat array ke liye pehle rows sahaj hai.
- Kyunki levels digits hain, ek bilkul alag tareeka bhi hai: 0 se 9 tak har level `v` ke liye ek 2D prefix count batata hai ki plot me `v` hai ya nahi; tab plot ka spread "sabse ooncha maujood level − sabse neecha maujood level" hai. Ye `O(10 · n · m)` hai, ye bhi tez. Ye levels ki chhoti range par nirbhar hai; deque wala tareeka nahi, aur `10^9` tak ke levels ke liye bina badle chalta hai.
- Jawab theek tab 0 hai jab koi plot poora ek level ka ho. Ek jaldi ka check: saade map (har jagah ek level) par jawab `0 1 1` hona chahiye.
- Yahi idea dimension me upar jaata hai: numbers ke 3D block me ek box ka max 1D deque ke teen pass hain, har axis par ek. Aam taur par `d` dimensions ko `d` pass chahiye, har ek data ke size me linear.
- Spread khud **nahi** bant-ta: plot ka spread row spreads ka spread nahi, na unka max, jaise pehle galat mod ne dikhaya. Max aur min bant-te hain; unka fark nahi. Jab bhi koi cheez saral cheezon se bani ho, check karo ki kaun si saral cheezon me "koi bhi grouping" wala gun hai, unhe le chalo, aur ant me jodo.
- Computer ke liye bhi pehle rows achha order hai: row pass `h` ko baayen se daayen padhta hai, memory me ek ke baad ek value. Column pass `rmax` ko har baar `cols` values ki chhalaang se padhta hai, jo bade maps par har value ke liye dheema hai, par tab tak table patli ho chuki hoti hai (`cols ≤ m`). `2 · 10^5` squares ke maps par fark chhota hai; `10^8` squares ke maps par ye tay karega ki kaunsa order chuna jaaye.
- Aakhri scan hi wo jagah hai jahan plots ka order maayne rakhta hai. Chaaron passes rows aur columns ke kisi bhi order me, parallel me bhi, tables badle bina chal sakte hain.
- `a = n` aur `b = m` par ek plot hai, aur uska spread poore map ka `max − min` hai.
- `a = b = 1` par har plot ek square hai, aur jawab hamesha `0 1 1` hai.
- Jab map random digits ka ho aur plot bada, to lagbhag har plot me 0 aur 9 dono hote hain, aur jawab `9 1 1` hai. Isliye hamare bade tests samtal patches lagate hain, smooth zameen ya sirf do levels use karte hain, taaki jawab har baar wahi boring number na ho.

### Aam galtiyan

- `a` aur `b` ulat dena: plot ghoom jaata hai, aur jab bhi `a ≠ b` jawab badal jaata hai.
- Sabse bade row spread ko plot spread maanna: max aur min alag rows se aa sakte hain.
- Min column pass ko row maxima dena.
- `≤` par jawab update karna: ties pehle ki jagah aakhri plot print karte hain.
- Rows aur columns 0 se print karna.
- Map ko spaces se alag numbers ki tarah padhna: rows digit strings hain.
- Window bharne se pehle output banana, jo har baad wala output ek se khiska deta hai.
- Fixed size ki window me front par `while` use karna: galat nahi, kyunki wo waise bhi zyada se zyada ek position pop karta hai, par ye baat chhupata hai ki har step theek ek position nikalti hai; is chapter ki time-window samasyaon me `while` zaroori hai, yahan `if` kaafi hai.
- `cols` aur `rows` nikalte waqt `n` aur `m` mila dena: square map par kuch nahi dikhta, patle map par program table ke bahar padhta hai.
- Har plot ka har square padhna: sahi, par patle map par `10^10` steps tak.

Random testing se pehle, haath se teen checks zyadatar galtiyan pakadte hain:

- Saada map `0 1 1` dena chahiye.
- `a = n`, `b = m` ko poore map ka `max − min`, `1 1` par, dena chahiye.
- 0s ke samundar me ek akele 9 wala map aur aisa plot jo usse bach na sake (jaise `000900` ke saath `1 6 1 4`) spread 9 dena chahiye; agar 0 de, to windows khiski hui hain.

**Tests galat solutions par kaise nishaana lagate hain.** Dono dishaon me `a ≠ b` wale maps (`1 × 2` plots, `3 × 1` plots, `100 × 7` plots) ulte sizes pakadte hain. **plain** aur **stripes** maps, jahan kai plots tie karte hain, `≤` update pakadte hain. **patch** maps, random digits jinme samtal patches lagaye gaye hain, aise plots dete hain jinka sabse neecha level sabse oonche se alag row se aata hai, jo row maxima padhne wala min pass pakadta hai. Apni aadhi lambai ke plots wale patle maps (`1 × 200000` aur `200000 × 1`), aur aadhi bhuja ke plots wala square map, har plot padhne ka time khatam karte hain.

Dry run padhne ka ek achha tareeka: wo sirf aakhri scan dikhata hai, to dekhne se pehle upar ki tables se do-teen plots ka `pmax` aur `pmin` haath se nikalo aur unke spreads ka andaaza lagao. Phir check karo ki "ab tak ka sabse samtal" frame sirf ek baar, bilkul pehle plot par, aata hai, kyunki koi baad ka plot spread 1 se strictly zyada samtal nahi. Agar tumne row 3, column 1 par doosra "ab tak ka sabse samtal" frame socha tha, to tie ka niyam abhi samajh nahi aaya.

Kitna pakka ho sakte hain? Brute force ke saath ek **stress test**: `8 × 8` tak ke hazaaron random maps, har plot size, saare das digits aur sirf do digits wale levels (bahut ties), aur smooth maps jahan spreads dheere badalte hain. Upar ka har galat solution pehle sau maps me fail hota hai.

### Hamare tests kaunse edge cases check karte hain

Ek square; ek-square plots; plot poora map hai; `a ≠ b` jahan plot ghumane se jawab badalta hai; har plot tie; aisa plot jiska sabse neecha level sabse oonche se alag row me hai; beech me ek samtal gaddha; daayen kinare ko chhoota samtal plot; ek ooncha patla plot; do samtal rows jahan upar wali jeetti hai; ek akela column; ek akeli row jahan har plot me 9 hai; apni aadhi lambai ke plots wale `1 × 200000` aur `200000 × 1` maps; `224 × 224` plots wala `447 × 447` map; saada map jahan har plot ka spread 0 hai.

### Interview follow-ups

- "Kitne plots ka sabse chhota spread hai, print karo." Pehla rakhne ki jagah aakhri scan me gino.
- "Sabse samtal plot print karo jiska sabse neecha level kam se kam 5 ho (zameen itni oonchi ho ki paani na bhare)." Tables me pehle se `pmin` hai; aakhri scan me `pmin < 5` wale plots chhodo, aur koi na bache to `-1` print karo.
- "Stage ghumaya ja sakta hai." Tareeka do baar chalao, `(a, b)` aur `(b, a)` ke saath, aur behtar jawab lo, dono runs ke beech tie ke niyam ka dhyaan rakhte hue.
- "Spread zyada se zyada `d` wala sabse bada square plot dhoondho." Bhuja ki lambai par binary search: har lambai ke liye tareeka chalao aur check karo ki sabse chhota spread zyada se zyada `d` hai ya nahi. `O(n · m · log(min(n, m)))`.
- "Levels `10^9` tak jaate hain." Deque wala tareeka nahi badalta; sirf observations wala ginti tareeka kaam karna band karta hai.
- "Kai queries: same map par alag plot sizes." Har query ek naya `O(n · m)` run hai; bahut queries ho to memory ijaazat de to 2D sparse table pehle se bana lo.
- "Sabse achhe plot ka average level bhi batao." Averages ko sums chahiye, aur blocks ke sums 2D prefix sums se har ek `O(1)` me aate hain, to deque passes ke saath ek prefix-sum table jodo.
- "Ground staff ek ghante me ek square ko ek level neeche khod sakta hai: kisi plot ko uske sabse neeche level par poora samtal banane me kam se kam kitne ghante?" Ek plot ke liye ye uske squares par `(h − min)` ka sum hai, jo `sum − min · a · b` hai: deque min deta hai, prefix sums sum dete hain, aur jawab saare plots par sabse chhoti value hai.
- "Map ek torus hai (kinaaron par ghoom kar wapas aata hai)." Map ko copy karo taaki wo har disha me ek baar dohraye, tareeka chalao, aur sirf wo plots rakho jinka top-left kona asli map me hai.

**Reflection naye idea ko purane se jodta hai: lesson ka window maximum ek row ke saath khisakta tha, aur plot bas windows ki ek window hai, to wahi deque ke do pass, pehle rows ke saath aur phir columns ke neeche, har plot ka sabse ooncha aur sabse neecha level aise time me dhoondh lete hain jo plot ke size par bilkul nirbhar nahi.**
