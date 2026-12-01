## Samasya

**Ek plot khaali (`.`) aur ruke hue (`#`) cells ka `n x m` grid hai. Poore cells ke woh rectangles gino, bhujaayein grid ke saath, jinme sirf khaali cells hain. Plot me `4 · 10^5` cells ho sakte hain, aur ginti lagbhag `8 · 10^10` tak ja sakti hai.**

```text
Input              Output
3 4                32
..#.
....
#...
```

32 khaali rectangles hain: unme se 4 ki bottom bhuja row 1 me hai, 14 ki row 2 me aur 14 ki row 3 me.

## Samasya samjho

Seedhe code par mat koodo. Pehle ek system se samasya samjhoge to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle sawaal poochho. Grid par ginti wali problem me poochho "theek kya alag gina jaata hai?", "har bhuja kitni badi ho sakti hai?" aur "ginti kitni badi ho sakti hai?". Pehla matlab tay karta hai, doosra kuch dheeme tareeke khaarij karta hai, aur teesra har counter ka type tay karta hai.

Statement ko uske **key hisson** me todte hain:

- Jagah **poore cells ka rectangle** hai, bhujaayein grid lines ke saath. Ghumana nahi, koi aur shakal nahi.
- Andar ka **har cell** khaali hona chahiye. Ek `#` poora rectangle bigaad deta hai.
- Hum jagahein **ginte** hain, ek chunte nahi. Har khaali rectangle ek baar ginta hai.
- Do jagahein **alag** hain jab unki koi bhi bhuja alag ho. 2 x 2 jagah ke andar ki 1 x 1 jagah alag jagah hai. To khaali 2 x 2 plot me chaar akele cells, do rows, do columns aur poora block nau alag jagahein hain, bhale hi woh overlap karein.
- Akela khaali cell ek jagah hai. Poore ruke plot me 0 jagahein hain.

Koi logic likhne se pehle, function ka dhaancha likhte hain jise hum bharenge:

```python
def count_sites(grid, n, m):
    # grid: n strings of length m, '.' free and '#' blocked
    # return: the number of all-free rectangles of whole cells
    ...
```

Andar kya hoga abhi nahi pata. Par jawab bahut bada ho sakta hai jabki grid sirf `4 · 10^5` cells ka hai. To hum rectangles ek-ek karke list nahi kar sakte. Hamein unhe **groups me** ginna hoga.

### Input ke baare me sawaal

- Grid kitna bada? **`n · m ≤ 4 · 10^5`.** Ye chaukor ho sakta hai (lagbhag 632 x 632), ek lambi row, ek lamba column, ya beech me kuch bhi.
- Kaunse characters? **Sirf `.` aur `#`**, har row me theek `m`.
- Kya har cell khaali ho sakta hai? **Haan.** Tab plot ka har rectangle ginta hai.
- Kya har cell ruka ho sakta hai? **Haan.** Tab jawab 0 hai.

> **Note:** Sawaal chhote hain, par har jawab hal badal sakta hai. "Sirf product `n · m` seemit hai" sabse zaroori hai. Jo tareeka 632 x 632 grid par theek hai woh 10 x 40000 grid par bekaar ho sakta hai, aur hamare tests me dono hain.

### Tareeke ke baare me sawaal

- Kya har rectangle aazma sakte hain? **Sahi hai, par bahut zyada.** Rectangle do rows aur do columns hai, lagbhag `n^2 · m^2 / 4` chunaav.
- Kya koi jaana-pehchaana one-dimensional auzaar hai? **Haan, do.** Lesson ka histogram: bars ki ek row ke liye stack har bar ko batata hai ki sabse paas neecha bar kahan hai. Aur lesson ka subarray minimums ka jod, jo ek row ke saare stretches par ek saath kuch ginta hai. Grid rows ka dher hai; shayad har row ek histogram deti hai, aur shayad row ki ginti aisa hi jod hai.
- Kya rectangles khud chahiye? **Nahi**, sirf kitne hain. Ye contribution wali soch ka mazboot ishaara hai: har rectangle ko ek "maalik" do aur maalik ke hisaab se gino.

### Kaam ke kram ke baare me sawaal

- Kya plot ek-ek row, upar se, padh sakte hain? **Haan.** Har rectangle ko hum tab ginenge jab uski **bottom** row par pahunchenge.
- Kya har rectangle ko ek khaas cell par gin sakte hain? **Haan**: uske bottom-right cell par. Har rectangle ka theek ek hota hai, to "har bottom-right cell ke rectangles" ginna har rectangle ko theek ek baar ginta hai.
- Kya rows ki jagah columns se gin sakte hain? **Haan, symmetry se**: right column fix karo, har row me "left jaate khaali cells" banao, aur wahi tareeka rows ke neeche chalao. Jawab wahi hai. Hum rows chunte hain kyunki input row-dar-row aata hai.

### Output ke baare me sawaal

- Jawab kitna bada? `L` cells ki ek khaali row ke liye `L(L + 1) / 2`; `L = 4 · 10^5` par ye lagbhag **`8 · 10^10`** hai, `2147483647` se kahin paar. Khaali 632 x 632 plot me `(632 · 633 / 2)^2`, lagbhag `4 · 10^10`. Har jagah **64-bit**.
- Ye `2^53` se neeche hai, to JavaScript numbers ise exact rakhte hain.
- Kya har cell ki ginti badi hoti hai? **Nahi**: `ends[c]` zyada se zyada `c + 1` heights ka jod hai, har ek zyada se zyada `n`, to ye zyada se zyada `n · m = 4 · 10^5` hai. Sirf **total** bahut bada hota hai. Phir bhi `ends` ko 64-bit rakhne me kuch kharcha nahi, aur tab product `h[c] · (c − p)` par dobara sochna nahi padta.
- Ek number, ek line me. Chunne ko kuch nahi aur todne ko koi barabari nahi: har khaali rectangle bas ek baar ginta hai, theek ek baar.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 5
.....
answer 15 = 5 + 4 + 3 + 2 + 1
```

**Kyun ye example?** Ek khaali row. Har jodi `left ≤ right` ek jagah deti hai, to `5 · 6 / 2 = 15` hain. Ye yaad dilata hai ki ginti lambai ke **square** ki tarah badhti hai.

```text
2 2
..
..
answer 9 = 4 (1 x 1) + 2 (1 x 2) + 2 (2 x 1) + 1 (2 x 2)
```

**Kyun ye example?** Ek khaali square. Uske andar har shakal ke rectangles ginte hain, aur total `(2 · 3 / 2) · (2 · 3 / 2) = 9` hai: do rows chuno, phir do columns.

```text
3 3
.#.
...
.#.
answer 16
```

**Kyun ye example?** Ye doosra sample hai, do ruke cells wala plus ka nishaan. Saat akele cells, beech ki row ke teen tukde, do bahari columns ke chhah tukde, aur koi 2 x 2 block nahi, kyunki har ek kisi `#` ko chhoota hai. Ye jaanchta hai ki ek ruka cell apne aar-paar ka har rectangle bigaad deta hai.

```text
3 4
..#.
....
#...
answer 32
```

**Kyun ye example?** Ye pehla sample hai. Row-dar-row haath se ginne layak chhota hai, aur iske upar aur neeche ruke cells hain, to columns ki heights upar-neeche hoti hain.

Ek aur chhota example dikhata hai ki ek ruka cell kitna hataata hai. Khaali 3 x 3 plot me `6 · 6 = 36` jagahein hain. Beech ka cell rok do. Kaunsi jagahein marti hain? Theek woh jinme beech ka cell hai: unki top row 1 ya 2, bottom row 2 ya 3, left column 1 ya 2 aur right column 2 ya 3, to `2 · 2 · 2 · 2 = 16`. Jawab `36 − 16 = 20` hai. "Sab gino, kharab cell wale ghatao" ka ye idea ek `#` ke liye chalta hai, par kai `#` cells ke saath overlaps haath se nikal jaate hain. Hamein aisa tareeka chahiye jo har row me kisi `#` ko ek baar se zyada na dekhe.

Jo dikha use likh lete hain:

- `n x m` ke khaali plot me `(n(n + 1) / 2) · (m(m + 1) / 2)` jagahein hain. Uske size ke liye ye sabse badi mumkin ginti hai. Kyun? Rectangle apni top aur bottom rows (`n(n + 1) / 2` tareeke, top = bottom milakar) aur left aur right columns (`m(m + 1) / 2` tareeke) chunne se tay hota hai, aur khaali plot me har chunaav chalta hai.
- Har jagah ka theek ek **bottom-right cell** hai. Agar har cell ke liye pata ho ki kitni jagahein wahan khatam hoti hain, to jawab jod hai.
- Fixed bottom row `r` ke liye jagah apne left edge, right edge aur height se tay hoti hai. Uski height 1 se lekar uske columns ki sabse chhoti "khaali height" tak kuch bhi ho sakti hai.

### Brute force

Har rectangle aazmao, aur ruke cells ke 2D prefix sums se jaancho. `P[r][c]` plot ke top-left `r x c` block me `#` ki ginti hai. Rows `t..b`, columns `l..rr` (0-based) me `#` ki ginti hai

```text
P[b+1][rr+1] - P[t][rr+1] - P[b+1][l] + P[t][l]
```

aur ye 0 ho to rectangle ek jagah hai. Kyun? `P[b+1][rr+1]` row `b` aur column `rr` par khatam hone wala poora top-left block ginta hai. `P[t][rr+1]` ghataane se `t` ke upar ki rows hat-ti hain, `P[b+1][l]` ghataane se `l` ke left ke columns, aur `t` ke upar aur `l` ke left wala kona do baar hata, to `P[t][l]` wapas jodte hain.

```python
def count_sites(grid, n, m):
    P = [[0] * (m + 1) for _ in range(n + 1)]
    for r in range(n):
        for c in range(m):
            P[r + 1][c + 1] = P[r][c + 1] + P[r + 1][c] - P[r][c] + (grid[r][c] == "#")
    total = 0
    for t in range(n):
        for l in range(m):
            for b in range(t, n):
                for rr in range(l, m):
                    if P[b + 1][rr + 1] - P[t][rr + 1] - P[b + 1][l] + P[t][l] == 0:
                        total += 1
    return total
```

Ye **`O(n^2 · m^2)`** hai: 632 x 632 plot par lagbhag `4 · 10^10` rectangles. Ye 7 x 7 tak ke plots ka hamara checker hai, aur kuch nahi.

**Ek behtar tareeka: bottom row fix karo.** Har row `r` ke liye column heights `h[c]` nikaalo: column `c` me row `r` se upar bina toote khaali cells ki ginti. Ye upar wali row se ek pass me update hoti hain: khaali cell 1 jodta hai, `#` 0 kar deta hai.

Ab bottom-right cell `(r, c)` aur ek left edge `l ≤ c` fix karo. In teen bhujaaon wali jagah tabhi khaali hai jab uski height har `h[l..c]` se zyada na ho. To uski height `1, 2, ..., min(h[l..c])` ho sakti hai: yaani `min(h[l..c])` jagahein. `l` par jodne se:

```text
ends(r, c) = sum over l = 0..c of min(h[l..c])
answer     = sum over all cells (r, c) of ends(r, c)
```

Seedha tareeka `c` se left chalta hai aur chalta minimum rakhta hai:

```python
for r in range(n):
    for c in range(m):
        h[c] = h[c] + 1 if grid[r][c] == "." else 0
    for c in range(m):
        low = big
        for l in range(c, -1, -1):
            if h[l] == 0:
                break
            low = min(low, h[l])
            total += low
```

Ye worst case me **`O(n · m^2)`** hai. Khaali 632 x 632 plot par lagbhag `1.3 · 10^8` kadam, theek. Khaali 10 x 40000 plot par lagbhag `8 · 10^9` kadam: bahut dheema. Hamare anti tests chaude khaali plots hain.

Isse tez kya ho sakta hai? Hamein har column `c` ke liye `c` par khatam hone wale saare stretches `l..c` ke minimums ka jod chahiye. Ye ek row me "subarray minimums ka jod" wala sawaal hai, aur lesson ka stack aise sawaalon ka jawab har row `O(m)` me deta hai. Isse kul **`O(n · m)`** milta hai.

> **Note:** Abhi tay mat karo kaunsa observation kaam aayega; sab likh lo. Yahan "har jagah ko uske bottom-right cell par gino" ne rectangles ki ginti ko cells par jod me badla, aur "bottom row fix karo" ne grid ko histograms me. Do chhoti chaalein, aur problem lesson ki problem ban gayi.

**Galat raasta 1: sirf maximal rectangles gino.** "Largest rectangle" wala stack seedha dobara use karna lubhaata hai: har pop hua bar ek maximal khaali rectangle batata hai, to unke baare me kuch jod kyun na dein? Par maximal rectangle me kai chhoti jagahein hoti hain, aur alag maximal rectangles ki chhoti jagahein overlap karti hain. "Har maximal rectangle ke andar ki jagahein" jodne se overlap baar-baar ginta hai. Doosre sample, plus ke nishaan, me maximal rectangles beech ki row (1 x 3) aur do bahari columns (har ek 3 x 1) hain. Har ek me `3 · 4 / 2 = 6` jagahein, to jod 18, par sahi jawab 16: jahan beech ki row columns se milti hai woh cells do baar gine gaye. **Seekh: ginte waqt har cheez ko theek ek maalik do. Bottom-right cell saaf maalik hai; maximal rectangle nahi.**

### Optimal

Hamein har row me, har column ke liye `ends[c] = sum over l ≤ c of min(h[l..c])` chahiye, poori row ke liye `O(m)` me.

Maan lo `p`, `c` ke left ka sabse paas column hai jisme `h[p] < h[c]` (strictly neecha), ya koi na ho to `p = −1`. Left edges `l` ko do groups me baanto.

- **`p` ke baad ke `l`** (`p < l ≤ c`): `l..c` ke har column ki height kam se kam `h[c]` hai (`p` sabse paas neecha tha), to `min(h[l..c]) = h[c]`. Aise `c − p` `l` hain, jo `h[c] · (c − p)` dete hain.
- **`p` par ya pehle ke `l`** (`l ≤ p`): stretch `l..c` me `p` hai, aur `p` ke baad `c` tak ke columns sab kam se kam `h[c] > h[p]` hain. To `min(h[l..c]) = min(h[l..p])`. In `l` par jodne se theek `ends[p]` milta hai.

To:

```text
ends[c] = h[c] * (c - p) + ends[p]        (ends[-1] = 0)
```

Aur `p`, pichhla strictly neecha column, lesson ka "previous smaller element" hai: columns par left se stack ke saath chalo, `h[top] ≥ h[c]` tak pop karo, aur jo top bacha woh `p` hai. Phir `c` push karo.

Grid se pehle, recurrence ko ek histogram par dekhte hain, kyunki tasveer use samjhaati hai. Heights `3 1 2 2 4` lo. Har column `c` ke liye `l = 0..c` par `min(h[l..c])` likho:

```text
c  h[c]  min(h[l..c]) for l = 0..c   sum = ends[c]   p    h[c]*(c-p) + ends[p]
0  3     3                           3               -1   3*1 + 0 = 3
1  1     1 1                         2               -1   1*2 + 0 = 2
2  2     1 1 2                       4               1    2*1 + 2 = 4
3  2     1 1 2 2                     6               1    2*2 + 2 = 6
4  4     1 1 2 2 4                   10              3    4*1 + 6 = 10
```

Har list ko right se padho (`l = c` se left jaate hue): minimum `h[c]` se shuru hota hai aur `l` left jaane par sirf wahi rehta ya girta hai. Ye **neeche jaati seedhi** hai. Pehli giraavat theek `p` par hoti hai, sabse paas neecha column. `p` ke right ka sab ek sapaat seedhi hai, height `h[c]` aur lambai `c − p`; `p` se left ka sab theek column `p` ki seedhi hai, jo `ends[p]` me pehle se judi hai. `c = 4` ke liye: seedhi `4` ki lambai 1 hai, aur baaki, `1 1 2 2`, column 3 ki list hai, jiska jod 6 hai. To `ends[4] = 4 + 6 = 10`.

Stack theek current seedhi ke kone rakhta hai: woh columns jahan left chalne par minimum girta hai. Isiliye "previous smaller element" aur "minimums ka jod" itne swabhavik roop se saath chalte hain.

Ye raha poora pehla sample, row-dar-row (0-based columns; `p = −1` matlab "koi neecha column nahi"):

```text
row 0: h = 1 1 0 1
  c=0: p=-1, ends = 1*1 + 0          = 1
  c=1: p=-1, ends = 1*2 + 0          = 2      (col 0 has the same height: popped)
  c=2: p=-1, ends = 0*3 + 0          = 0      (a blocked cell ends no site)
  c=3: p=2,  ends = 1*1 + ends[2]=0  = 1
  row sum 4
row 1: h = 2 2 1 2
  c=0: p=-1, ends = 2*1              = 2
  c=1: p=-1, ends = 2*2              = 4
  c=2: p=-1, ends = 1*3              = 3
  c=3: p=2,  ends = 2*1 + ends[2]=3  = 5
  row sum 14
row 2: h = 0 3 2 3
  c=0: p=-1, ends = 0                = 0
  c=1: p=0,  ends = 3*1 + ends[0]=0  = 3
  c=2: p=0,  ends = 2*2 + ends[0]=0  = 4
  c=3: p=2,  ends = 3*1 + ends[2]=4  = 7
  row sum 14
answer 4 + 14 + 14 = 32
```

Do chhote shuruaati examples bhi sahi aate hain. Khaali row `.....` par har height 1 hai, har `p` `−1` hai (barabar heights pop hoti hain), aur `ends` `1 2 3 4 5` hai: column `c` ka cell un `c + 1` jagahon ko khatam karta hai jo column 1 se column `c + 1` tak kahin bhi shuru hoti hain. Jod 15 hai. Khaali 2 x 2 plot par row 0 ki heights `1 1` aur `ends = 1 2`; row 1 ki heights `2 2` aur `ends = 2 4`. Jod `3 + 6 = 9`, `3 · 3` jitna.

Ek number haath se jaanchte hain. Row 1 me column 3 ka `ends = 5` hai. Bottom-right cell `(row 1, col 3)` wali jagahein: left edge 3, heights 1 aur 2 (do jagahein); left edge 2, sirf height 1 (column 2 ki height 1 hai); left edge 1, height 1; left edge 0, height 1. Yaani `2 + 1 + 1 + 1 = 5`. Formula ne `p = 2` ke baad wale left edge ke liye `2 · 1` kaha, plus left edges 0, 1, 2 ke liye `ends[2] = 3`, jo column 2 jaisi hi seema (height 1) dekhte hain. Dono milte hain.

Aur doosra sample, plus ka nishaan:

```text
row 0: h = 1 0 1   p = -1 -1 1   ends = 1 0 1    row sum 2
row 1: h = 2 1 2   p = -1 -1 1   ends = 2 2 4    row sum 8
row 2: h = 3 0 3   p = -1 -1 1   ends = 3 0 3    row sum 6
answer 2 + 8 + 6 = 16
```

Row 1 me column 2 ka `ends = 4` hai: left edge 2 ke saath heights 1 aur 2 (column rows 0 aur 1 me khaali hai), aur left edges 1 aur 0 ke saath sirf height 1, kyunki column 1 row 0 me ruka hai. Row 2 me beech ka ruka cell column 1 reset karta hai, to usse koi paar nahi jaata, aur bahari columns har ek 3 jagahein khatam karte hain: unki poori height, har top row ke liye ek.

`h[j] ≥ h[c]` wale column `j` ko pop karna surakshit kyun hai? Baad ka column `k` apna sabse paas `< h[k]` height wala column dhoondhta hai. Agar `h[j] < h[k]`, to `h[c] ≤ h[j] < h[k]` bhi, aur `c`, `k` ke zyada paas hai. To `j` kabhi kisi ka `p` nahi ban sakta. Ye har monotonic stack wala tark hai: door aur behtar nahi matlab hamesha ke liye bekaar.

**Barabar heights ka kya?** Hum `≥` par pop karte hain, to `p` pichhla **strictly** neecha column hai. Kya sirf `>` par pop karna (taaki `p` barabar column ho sake) galat hoga? Jaanchte hain: agar `h[p] = h[c]`, to `p` ke baad ke left edges ab bhi minimum `h[c]` dekhte hain, aur `p` par ya pehle ke left edges `min(h[l..p])` dekhte hain, kyunki `h[p] = h[c]` aur beech ke columns kam se kam utne hain. To barabar `p` ke liye bhi `ends[c] = h[c] · (c − p) + ends[p]` sach hai. Dono pop niyam wahi ginti dete hain. Ye lesson ki contribution problems jaisa nahi, jahan subarray ka maalik barabar elements me ek hi hona chahiye tha: yahan maalik bottom-right **cell** hai, jo apne aap ek hai, aur `p` sirf jod nikaalne ka shortcut hai. Kisi doosri problem se barabari ka niyam copy karne ki jagah aisi cheezein jaanchna achha hai.

**Isi ginti ko dekhne ka doosra tareeka.** Bottom row `r` fix karo aur ek pal ke liye bottom-right cells bhool jao. Bottom row `r` wali har jagah columns ka ek stretch `a..b` hai, 1 se `min(h[a..b])` tak ki height ke saath. To bottom row `r` wali jagahon ki ginti hai

```text
sum over all stretches a..b of min(h[a..b])
```

jo theek row `r` ke histogram ke liye lesson ka **subarray minimums ka jod** hai. Lesson ne ise contribution technique se hal kiya: har column `i` `(i − left[i]) · (right[i] − i)` stretches ka minimum hai, jahan ek taraf neeche-ya-barabar column par rukti hai aur doosri sirf strictly neeche par (barabari ka niyam, taaki do barabar minimums wala stretch ek baar gine). Pehle sample ki row 1 par, `h = 2 2 1 2`:

```text
i  h[i]  left (prev <=)  right (next <)  stretches   contribution
0  2     -1              2               1 * 2 = 2   4
1  2     0               2               1 * 1 = 1   2
2  1     -1              4               3 * 2 = 6   6
3  2     2               4               1 * 1 = 1   2
sum 4 + 2 + 6 + 2 = 14
```

`ends` tareeke wala hi 14. Dono tareeke har row `O(m)` hain. `ends` recurrence ko ek stack walk chahiye aur koi barabari niyam nahi; contribution tareeke ko do walks aur dhyan se barabari niyam chahiye. Hum `ends` use karte hain, par ye jaanna ki dono milte hain ek mazboot check hai, aur ye problem ko seedha lesson se jodta hai.

**Galat raasta 2: carry bhool jaana.** `h[c] · (c − p)` wala hissa aasaani se dikhta hai; `+ ends[p]` wala aasaani se bhoolta hai. Iske bina har cell sirf woh jagahein ginta hai jinka left edge sabse paas neeche column ke baad hai, aur har chaudi jagah, jo neeche column ke neeche se guzarti hai, kho jaati hai. Pehle sample par ye 32 ki jagah 25 print karta hai: row 1 me column 3 ko 5 ki jagah 2 milta hai, aur aise hi. **Seekh: jab jod "naya hissa" aur "pehle jaisa" me bante, to "pehle jaisa" hissa ek value hai jo aap nikaal chuke ho: use aage le jao.**

**Galat raasta 3: 32-bit counters.** Har `ends[c]` chhota hai (zyada se zyada `n · m`), par total nahi: khaali 632 x 632 plot me lagbhag `4 · 10^10` jagahein hain, aur `4 · 10^5` cells ki ek khaali row me lagbhag `8 · 10^10`. Java ya C++ me `int` total ke saath ye overflow hote hain. **Seekh: counter ka size sabse bade mumkin jawab, `(n(n + 1) / 2) · (m(m + 1) / 2)`, se tay karo, input ke size se nahi.**

Pseudocode:

```text
h = [0] * m; ends = [0] * m; total = 0
for r in 0 .. n - 1:
    for c in 0 .. m - 1:
        h[c] = h[c] + 1 if grid[r][c] == '.' else 0
    stack = empty
    for c in 0 .. m - 1:
        while stack not empty and h[top] >= h[c]:
            pop
        p = top if stack not empty else -1
        ends[c] = h[c] * (c - p) + (ends[p] if p >= 0 else 0)
        total += ends[c]
        push c
return total
```

Har row me har column zyada se zyada ek baar push aur pop hota hai, to har row `O(m)` hai aur plot **`O(n · m)`**.

"Zyada se zyada ek baar" kyun? Andar ka `while` loop ek `c` ke liye kai columns pop kar sakta hai, jo mehenga lagta hai. Par pop hua column baaki row ke liye chala gaya; us row me woh dobara push nahi hota. Poori row me `m` pushes hain, to kul milakar zyada se zyada `m` pops ho sakte hain, chahe jaise baante hon. Yahi "har pop ki keemat pehle wale push se chukao" tark har monotonic stack ko linear banata hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya stack walk se **pehle** poori row ki heights update hoti hain? Haan; `ends[c]` ko nayi heights chahiye.
- Kya har row ki shuruaat me stack saaf hota hai? Haan.
- Kya `ends[p]` **isi** row se padha jaata hai? Haan: `p < c`, to `ends[p]` isi row me abhi likha gaya. Hum saari rows ke liye ek array dobara use karte hain, aur pichhli row ki values padhe jaane se pehle left se right overwrite ho jaati hain.
- Kya ruka cell sambhla hai? Haan: `h[c] = 0`, to `ends[c] = 0 · (c − p) + ends[p]`. Aur `h[c] = 0` ke saath stack sab pop karta hai (saari heights `≥ 0` hain), to `p = −1` aur `ends[c] = 0`. Ruka cell koi jagah khatam nahi karta.
- Kya `ends`, product `h[c] · (c − p)` aur `total` sab 64-bit hain? Haan; C++, Java aur C me guna se pehle `h[c]` ko 64-bit type me cast karte hain.
- Kya poora ruka plot 0 deta hai? Haan, har `ends[c]` 0 hai.

Grid padhna: har row `.` aur `#` ka ek shabd hai, `4 · 10^5` characters tak. C ise `scanf("%s", ...)` se `m + 2` ke buffer me padhta hai; Java `BufferedReader.readLine()` se; Python aur JavaScript poora input whitespace par todte hain.

[[code-tabs]]

Aakhri code lesson ke largest-rectangle code se thoda chhota hai: sentinel nahi hai, kyunki column pop hone par kuch naapa nahi jaata. Saara kaam column **push** hone par hota hai, jis pal hamein uska `p` pata hai.

Ek array `ends` har row ke kaam aata hai. Row `r` ke column `c` par cells `ends[0..c−1]` me is row ki values hain, aur `ends[c..m−1]` me abhi pichhli row ki values, jo hum kabhi nahi padhte. Kyunki `p < c`, `ends[p]` ka padhna hamesha is row ko dekhta hai. Agar memory bachane se zyada saafai pasand ho, to har row ke liye naya array lo; keemat wahi `O(m)` hai.

> **Note:** Wahi `ends` recurrence, ek dimension me, har index par khatam hone wale saare subarrays ke minimums ka jod ginta hai. Use saare indices par jodne se lesson ka "subarray minimums ka jod" doosre tareeke se milta hai, bina kisi barabari niyam ke. Ek hi jod ke do alag dikhne wale tareeke samajh ka achha test hain: saabit karne ki koshish karo ki woh milte hain.

## Jaancho aur seekho

Pehle sample par code ko chalta dekho: har cell ke liye sabse paas neecha column, wahan khatam hone wali jagahon ki ginti, aur chalta total.

[[visual:plot-sites-dry-run]]

### Time complexity kya hai?

Har row heights ke liye `O(m)` aur stack walk ke liye `O(m)` leti hai. `n` rows par Time complexity **`O(n · m)`** hai, sabse bade plot par lagbhag `10^6` saade kadam.

```text
method                          632 x 632 free     10 x 40000 free
every rectangle                 about 4 * 10^10    about 4 * 10^10
walk left from every cell       about 1.3 * 10^8   about 8 * 10^9
histogram + stack per row       about 10^6         about 10^6
```

Beech wala tareeka chaukor plot par theek aur chaude par bekaar hai. `n · m` wala constraint dono shakal allow karta hai, to sirf stack wala tareeka har test paas karta hai.

Python bhi ise achhe se sambhaalta hai: do andar ke loops har cell par kuch hi operations karte hain, to `4 · 10^5` cells ek second ke chhote hisse me ho jaate hain. JavaScript `h` aur stack ke liye typed arrays use karta hai, aur `ends` ke liye `Float64Array`, jiski values `2^53` se neeche rehti hain aur isliye exact hain.

Samay asal me kahan jaata hai? Har row me do loops, dono har cell ko average me constant baar chhoote hain. Koi chhupi keemat nahi: na sorting, na searching, na saare pairs ki table. Ek row se agli tak jaane wala akela data array `h` hai; stack aur `ends` har row me dobara bante hain.

### Space complexity kya hai?

Grid ke alawa `O(m)`: `h`, `ends` aur stack, har ek `m` cells ka.

### Dilchasp observations

- **Bottom-right cell** se ginna hi ginti ko exact banata hai. Har rectangle ka ek aisa cell hai, to na kuch do baar gina jaata, na kuch khota. Koi bhi fixed kona chalta; bottom-right hamare padhne ke kram me baithta hai, kyunki jab hum kisi cell par pahunchte hain, uske upar aur left ka sab dekh chuke hote hain.
- Histogram do dimensions ko ek me badal deta hai. `r` ke upar ki rows sirf har column ke ek number, height, ke zariye maayne rakhti hain.
- `ends[c]` **minimums ka chalta jod** hai. Stack `p` deta hai, aur carry `ends[p]` kaam dobara use karta hai, to har cell average me `O(1)` ka hai.
- Lesson ki contribution counts ke ulat, is tareeke ko farak nahi padta ki `p` strictly neecha hai ya neecha-ya-barabar. Har rectangle ka maalik ek cell hai, jo pehle se ek hai.
- Khaali `n x m` plot jawab ke size ka worst case hai, `(n(n + 1) / 2) · (m(m + 1) / 2)`. Kisi bhi output par jaldi ka check: ye usse bada kabhi nahi ho sakta, aur koi `#` na ho to theek utna hai.
- Plot ko transpose karne se jawab nahi badalta: rectangles wahi hain, bagal se padhe. Ye testing me kaam ka muft doosra check deta hai.
- Ruka cell sirf koi jagah khatam na karne se zyada karta hai: woh apne column ki height reset karta hai, to baad ki rows me uske upar ki har jagah uske upar hi rukni chahiye. Khaali plot ke beech ek `#` use dhakne wale saare rectangles hata deta hai, jo bahut hain; ek ruke cell wala edge test dikhata hai kitne.
- Tareeka kabhi rectangle banata nahi. Ye unhe thok me ginta hai: ek `ends` value ek saath `4 · 10^5` tak rectangles ka pratinidhi hai. Bina list kiye ginna hi contribution jaise tareekon ka poora matlab hai.
- Akeli ek row ka jawab khaali cells ki har run ke andar jodiyon `left ≤ right` ki ginti hai. `n = 1` ke saath poora tareeka theek isi par aata hai, kyunki har height 0 ya 1 hai.

### Aam galtiyan

- `+ ends[p]` carry bhool jaana: sirf patli jagahein ginti hain (pehle sample par 32 ki jagah 25).
- 32-bit counters: khaali 632 x 632 plot me lagbhag `4 · 10^10` jagahein hain.
- `#` par height 0 na karna: heights ruke cells ke aar-paar badhti hain, aur unke aar-paar ki jagahein gin li jaati hain.
- Har maximal rectangle ke andar ki jagahein ginna: overlap wali jagahein kai baar gini jaati hain.
- Pichhli row ka `ends[p]` use karna: agar do arrays rakho, to current row wala use karo.
- Har cell se left chalna: sahi, par chaude plots par `O(n · m^2)`.

Kitna bharosa kar sakte hain? Brute force ke khilaaf **stress test**: 0% se 50% ruke cells ke saath 7 x 7 tak ke hazaaron random plots, aur poore khaali aur poore ruke plots bhi. Carry wala bug lagbhag har us plot par fail hota hai jiske beech me neecha column ho. Doosra check: plot aur uske transpose ka jawab milao. Teesre check ko kisi doosre program ki zaroorat nahi: poore khaali plot par jawab theek `(n(n + 1) / 2) · (m(m + 1) / 2)` hona chahiye, aur top-left cell me ek `#` rakhne se theek woh `n · m` rectangles hatne chahiye jinme woh cell hai, kyunki aisa rectangle row 1 aur column 1 se shuru hona chahiye, aur uska bottom-right cell `n · m` cells me se koi bhi ho sakta hai. Aise chhote closed forms formula ki chook jaldi pakadte hain.

Jawab ke size ka andaaza banane ka ek tareeka. Aise random plot me jahan har cell 20% sambhavna se ruka hai, lamba patla rectangle jaldi kisi `#` se takraata hai, to zyaadatar jagahein chhoti hain: 1 se 5 rows ki heights chhaai rehti hain. Lambe khaali columns wale plot me (hamare "columns" tests), heights badi hoti hain aur stack lambi seedhiyan rakhta hai. Dono tarah ke plots tests me hain, aur tareeke ko farak nahi padta ki use kaunsa milta hai.

Bade tests kaise bane hain? Dheeme walk ke liye chaude khaali plots (10 x 40000 aur 20 x 20000); 32-bit counters ke liye khaali 632 x 632 plot aur `4 · 10^5` cells ki ek khaali row; neeche se uthte random heights ke columns, taaki `p` door left tak kood jaaye aur carry bahut maayne rakhe.

> **Note:** Seekhne ke vigyan se: hal karne ke baad formula `ends[c] = h[c] · (c − p) + ends[p]` kisi ko zor se, shabdon me, bina symbols ke samjhao. Agar aap bata sako ki dono hisse kyun hain, to woh sirf padhne se kahin zyada der yaad rahega.

Ye bhi imaandari se maan lein ki tests kya nahi dekh sakte. Jawab ek number hai, to jo program kuch durlabh shakalon par thoda sa galat ho woh kamzor test set paas kar sakta hai. Isiliye chhote random plots `#` ki kai alag ghanaatayein use karte hain, kuch nahi se aadhe tak, aur kuch plots me seedhiyan aur random heights ke columns hain: ye shakalein `p` ko kai alag jagahon par girati hain, to recurrence ka har hissa use hota hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek khaali cell, ek ruka cell, do akele cells, ek khaali row, poora ruka plot, poora khaali plot, do khaali squares, saath-saath do blocks, right edge chhoota block, khaali plot me ek ruka cell, seedhi, neeche column ke dono taraf barabar heights, ek row me akele cells, khaali 632 x 632 plot, `4 · 10^5` cells ki akeli rows aur akele columns, random heights ke columns, aur chaude khaali plots jahan har cell se left chalne me time khatam ho jaata hai.

### Interview follow-ups

- "Sirf khaali **squares** gino." Square-size table use karo: khaali cell ke liye `s[r][c] = 1 + min(s[r − 1][c], s[r][c − 1], s[r − 1][c − 1])`. Bottom-right cell `(r, c)` wale khaali squares ki ginti theek `s[r][c]` hai, to jawab table ka jod hai. Stack ki zaroorat nahi.
- "Sabse bada khaali rectangle dhoondho." Phir lesson ka histogram stack, har row ek baar; har pop hua bar ek maximal rectangle naapta hai. Ginti aur maximum dono wahi histograms use karte hain, alag stack kaam ke saath.
- "Area kam se kam `K` wale khaali rectangles gino." Bahut mushkil: saada carry ab kaam nahi karta, kyunki har left edge `max(0, min(h) − ceil(K / width) + 1)` jodta hai, jo width par nirbhar hai. Ye kehne ki achhi jagah ki tareeke par dobara sochna hoga.
- "Diye gaye cell `(x, y)` wale khaali rectangles gino." Sab gino, phir woh ghatao jo poore row `x` ke upar, uske neeche, column `y` ke left ya uske right hain, aur overlaps wapas jodo (chaar bhujaaon par inclusion aur exclusion). Har hissa chhote plot par wahi ginti hai.
- "Har mumkin bottom row ki ginti alag se do." Ye bas woh row sums hain jo hum pehle se nikaalte hain (pehle sample par 4, 14 aur 14): jodne ki jagah unhe print karo. Kai follow-ups ka jawab woh number print karna hai jo tareeke ke paas pehle se hai.
- "`n · m` `10^7` tak wale plots ke liye ginti modulo `10^9 + 7` me do." Tareeka wahi hai, par `ends` aur `total` modulo me rakhe jaate hain. Tab input ko compressed format chahiye hoga.
- "Plot bahut bada hai par ruke cells kam hain, maan lo `k`." Tab zyaadatar rows ek jaisi runs hain, aur histograms sirf ruke cells ke paas badalte hain; khaali hisson ko laanghne wale tareeke `O(n · m)` se kahin tez ho sakte hain. Ye kehna dikhata hai ki aap dekhte ho keemat asal me kahan se aati hai.
- "Odd area wale khaali rectangles gino." Har ginti ko width aur height ki parity se baanto: rectangle ka area tabhi odd hai jab dono odd hon. Histogram tareeka har cell ke liye ye rakh sakta hai ki uski kitni jagahon ki width odd hai aur kitno ki height odd, par minimum ise naazuk banata hai. Jaldi ke badlaav ki jagah achha charcha ka sawaal.
- "Poore **ruke** rectangles gino." `.` aur `#` ki bhoomika badlo aur wahi code chalao. Sawaal me aise chhote badlaav jo sirf naam badalte hain, kisi nayi soch ki keemat nahi maangne chahiye.

**Reflection naye idea ko purane se jodta hai: lesson ne stack se subarrays ke minimums jode the, aur yahan bottom row fix karne se plot histograms ban jaata hai, har jagah ko uske bottom-right cell par ginne se ginti aise jodon me badal jaati hai, aur carry `ends[p]` har cell ko sabse paas neeche column ka kaam dobara use karne deta hai, to plot par ek pass arabon rectangles gin leta hai.**
