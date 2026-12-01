## Samasya

**Rassi `i` baayein khambe `i` ko daayein khambe `p[i]` se jodti hai, jahan `p` `1..n` ka permutation hai. Cross karti rassiyon ke pairs ki ginti print karo, phir `q` orders "rassi `x` aur `y` ke daayein sire badlo" chalao aur har order ke baad ginti print karo. `n` `10^5` tak aur `q` `10^4` tak ho sakta hai.**

```text
Input          Output
5 3            1
1 3 2 4 5      8
1 5            9
2 4            6
1 3
```

Shuru me sirf rassi 2 aur 3 cross karti hain. Teen orders ke baad ginti 8, phir 9, phir 6 hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhenge, to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan hal ko shakal dene wale sawaal hain "kitne orders?", "`x` aur `y` kitni door ho sakte hain?" aur "ginti kitni badi ho sakti hai?". Pehle do tay karte hain ki kya har order ke baad sab dobara gin sakte hain; teesra har counter ka type tay karta hai.

Statement ko uske **key hisson** me todte hain:

- Rassiyan `i < j` **theek tab cross karti hain jab `p[i] > p[j]`**. Baayein sire kram me hain, to do rassiyan tab cross karti hain jab unke daayein sire ulte kram me hon. Crossing pairs ki ginti `p` ke **inversions** ki ginti hai.
- Pehle hum **shuruaati ginti** print karte hain.
- Har order values `p[x]` aur `p[y]` ko **badalta** hai. Badlaav agle orders ke liye bana rehta hai.
- `x` `y` ke barabar ho sakta hai (koi badlaav nahi), aur `x` `y` se **bada** ho sakta hai.
- Har order ke baad hum **nayi ginti** print karte hain: kul `q + 1` lines.

"Cross" aur "`p[i] > p[j]`" ek kyun hain? Nadi banao, baayaan kinara left me aur daayaan right me, khamba 1 upar. Yahan rassi 1 daayein khambe 2 par jaati hai aur rassi 2 daayein khambe 1 par:

```text
left bank                right bank
pole 1 ------\     /------ pole 1
              \   /
               \ /
                X
               / \
              /   \
pole 2 ------/     \------ pole 2
```

Left me `i < j` se do seedhi rassiyan right me `p[i]` aur `p[j]` par jaati hain. Agar `p[i] < p[j]`, to rassi `i` poore raaste rassi `j` ke upar rehti hai, aur wo kabhi nahi milti. Agar `p[i] > p[j]`, to rassi `i` upar shuru hoti hai aur neeche khatam, to nadi me kahin use rassi `j` ko theek ek baar cross karna hi padega. To crossings ginna galat kram wale pairs ginna hai: inversions.

Koi bhi logic se pehle, un functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
long long sortCount(vector<int>& a, int lo, int hi) {
    // merge sort a[lo..hi], return its inversions
}

long long countCrossings(vector<int> p) {
    // the first count: sortCount on a copy
}

long long swapDelta(const vector<int>& p, int x, int y) {
    // how much the count changes if p[x] and p[y] are swapped
    // look only at the pair (x, y) and the ropes between x and y
}
```

Abhi har line nahi pata. Par plan ke do saaf hisse hain: shuru me ek badi ginti, is chapter ke auzaar se, aur phir kai **chhote updates**. Samasya ka dilchasp hissa update hai: do daayein sire badalne par theek kya badalta hai?

### Input ke baare me sawaal

- Kitni rassiyan? **`10^5` tak.**
- Kya `p` permutation hai? **Haan.** Har daayein khambe par theek ek rassi hai, to saari values alag hain. Proof me ye kaam aayega: kisi do rassiyon ka daayaan sira same nahi.
- Kitne orders? **`10^4` tak.**
- Kya `x = y` ho sakta hai? **Haan.** Kuch nahi badalta.
- Kya `x > y` ho sakta hai? **Haan.** "Rassi 4 aur 1 ke sire badlo" wahi hai jo "rassi 1 aur 4 ke sire badlo".
- `x` aur `y` kitni door ho sakte hain? **Kitni bhi**, par saare orders par `|x − y|` ka jod **zyada se zyada `10^7`** hai. Ye us tareeke ke kul kaam ka vaada hai jo `x` aur `y` ke beech ki rassiyan dekhta hai.

### Tareeke ke baare me sawaal

- Kya pehli ginti merge sort se hi karni hai? **Haan**, statement yahi maangta hai, aur ye `O(n log n)` hai.
- Kya har order ke baad sab dobara gin sakte hain? **Sahi hai par bahut dheema**: hum ise naapenge.
- Kya hum koi data structure jaante hain jo "positions ki ek range me kitni values do numbers ke beech hain" jaldi bataye? **Abhi nahi.** Wo baad ka chapter hai. Yahan hum sirf `x` aur `y` ke beech ki rassiyan dekhte hain, aur `Σ|x − y|` ka vaada ise kaafi tez banata hai.

### Kaam ke kram ke baare me sawaal

- Kya badlaav nikaalne ke liye order se **pehle** ke sire chahiye? **Haan.** Badlaav purani haalat ko nayi se milata hai, aur nayi haalat purani aur `x`, `y` se poori pata hai. To pehle nikaalo, phir swap karo.
- Kya queries ka kram zaroori hai? **Haan.** Har order pichhle orders ke chhode siron par kaam karta hai, to unhe ek ke baad ek lagana padta hai; unka kram nahi badal sakte, na sab ek saath jawab de sakte hain.
- Kya baayein kinare par kuch badalta hai? **Nahi.** Baayaan khamba `i` hamesha rassi `i` rakhta hai. Sirf daayein sire hilte hain.

### Output ke baare me sawaal

- Ginti kitni badi? Zyada se zyada `n(n − 1) / 2`. `n = 10^5` par ye **`4999950000`** hai, `2147483647` ke do guna se zyada. To ginti aur usme har badlaav ko **64 bits** chahiye.
- Kya ginti ghat sakti hai? **Haan.** Order crossings hata sakta hai. Ye kabhi 0 se neeche nahi jaati.

> **Note:** Yahan vaada "`|x − y|` ka jod zyada se zyada `10^7` hai" sajaawat nahi hai. Statement ki seemaayein soche gaye tareeke ke ishaare hain. **Dooriyon ke jod** par seema ka matlab: doori ke anupaat me kaam chalega, har order par `n` ke anupaat me kaam nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 3, p = [3, 2, 1], order 1 3
before: pairs (1,2), (1,3), (2,3) all cross      count 3
after:  p = [1, 2, 3], nothing crosses           count 0
```

**Kyun ye example?** Ek swap ne **teen** crossings hata di. To ek order ginti ko 1 se zyada badal sakta hai. Jo bhi niyam milega, use 3 samjhaana hoga.

```text
n = 5, p = [2, 1, 4, 3, 5], order 3 4 (neighbours)
before: count 2   ((1,2) and (3,4) cross)
after:  p = [2, 1, 3, 4, 5], count 1
```

**Kyun ye example?** Jab `x` aur `y` padosi hain, unke beech koi rassi nahi, aur ginti **theek 1** se badalti hai: sirf pair `(x, y)` khud palatta hai. Ye sabse chhota mumkin badlaav hai.

```text
n = 4, p = [4, 3, 2, 1], order 1 1   ->  count stays 6
```

**Kyun ye example?** `x = y` ko kuch nahi badalna chahiye. Jo formula sirf "kya `p[x] < p[y]`?" dekhta hai, wo yahan `false` dekhega aur galti se ginti badal dega.

Pehle sample ko apna main example chunte hain: `p = [1, 3, 2, 4, 5]` aur orders `1 5`, `2 4`, `1 3`. Pehle order me `x` aur `y` ke beech teen rassiyan hain, doosre me beech ki ek rassi jiska sira do values ki range ke bahar hai, teesra ginti ghataata hai. Ye itna chhota hai ki har pair haath se jaancha ja sake.

Rassiyon ko waise banate hain jaise code dekhta hai, index 0 se:

```text
rope (index):   0   1   2   3   4
right end p:    1   3   2   4   5
```

`p[i] > p[j]` wale pairs `i < j`: sirf `(1, 2)`, kyunki `3 > 2`. Pehli ginti 1 hai.

Order `1 5` (indexes 0 aur 4) ke baad sire `[5, 3, 2, 4, 1]` hain. Cross karte pairs index 0 se likhte hain:

```text
i = 0 (5):  crosses 3, 2, 4, 1      4 pairs
i = 1 (3):  crosses 2, 1            2 pairs
i = 2 (2):  crosses 1               1 pair
i = 3 (4):  crosses 1               1 pair
count = 8
```

Ginti 1 se 8 hui: 7 ka badlaav. Kuch observations:

- **Jin pairs me na `x` hai na `y`, wo nahi badal sakte.** Unke daayein sire nahi hile.
- **To sirf `x` ya `y` wale pairs badal sakte hain**: pair `(x, y)`, aur `x` ya `y` ke har doosri rassi ke saath pairs. Ye zyada se zyada `2n − 3` pairs hain, saare `n(n − 1) / 2` nahi.
- **Badlaav 7 odd hai**, aur upar ke badlaav 3 aur 1 bhi. Ye ishaara hai ki pair `(x, y)` odd 1 deta hai aur baaki sab do-do me aata hai.

### Brute force

Sabse aasan sahi tareeka: order lagao, phir saari crossings dobara gino.

```python
for each order (x, y):
    p[x], p[y] = p[y], p[x]
    total = count_crossings(p)       # merge sort on a copy
    print(total)
```

Double loop se ek ginti `n = 10^5` par `n(n − 1) / 2 ≈ 5 · 10^9` jaanch hai: akela ek order hi bahut dheema hai. Merge sort se ek ginti lagbhag `n log2 n ≈ 1.7 · 10^6` kadam hai, aur `10^4` orders `1.7 · 10^{10}` kadam banate hain. C++ me bhi ye lagbhag ek minute hai.

Dabbe dekhte hain. Ek order ko kam se kam kitna kaam chahiye?

- **`O(n log n)` har order**: merge sort se dobara gino. Bahut dheema.
- **`O(n)` har order**: `x` ya `y` wala har pair dekho, lagbhag `2n` pairs. Ye `10^4 · 2 · 10^5 = 2 · 10^9` jaanch hai: phir bhi dheema, aur `Σ|x − y|` ke vaade ko andekha karta hai.
- **`O(|x − y|)` har order**: sirf `x` aur `y` ke **beech** ki rassiyan dekho. `Σ|x − y| ≤ 10^7` ke saath saare orders milkar zyada se zyada `10^7` kadam. Ye dabba seemaon me theek baithta hai.

To sawaal ban jaata hai: **kya hum saabit kar sakte hain ki `x..y` ke bahar ki rassiyan `x` aur `y` ke saath apni crossings kabhi nahi badalti?** Agar haan, to `O(|x − y|)` dabba hamara hai.

### Optimal

**Hissa 1: pehli ginti.** Ye lesson ka inversion count hai. `p` ki copy ko merge sort karo; merge me jab right item pehle jaata hai, left me intezaar karta har item bada hai, to `mid − i + 1` jodo. `p = [1, 3, 2, 4, 5]` me sirf `[1, 3]` aur `[2]` ke merge me jod hota hai: jab 2 pehle jaata hai, intezaar me left item 3 hai, to 1 jodte hain. Pehli ginti 1 hai. Hum **copy** sort karte hain, kyunki orders ko asli `p` chahiye.

Wahi merge sort ginti stack frames me, taaki calls neeche jaati aur ginti upar aati dikhe:

```text
sortCount(0..4)    waits for sortCount(0..2)
  sortCount(0..2)    waits for sortCount(0..1)
    sortCount(0..1)    merges [1] and [3]: no right item goes first     returns 0
  sortCount(0..2)    merges [1, 3] and [2]: 2 goes first, 3 waits      returns 0 + 1 = 1
  sortCount(3..4)    merges [4] and [5]: nothing                       returns 0
sortCount(0..4)    merges [1, 2, 3] and [4, 5]: nothing              returns 1 + 0 = 1
```

Update ka niyam kaise dhoondhein? Formula andaaze se nahi, balki `x` aur `y` ki doori ek-ek kadam badha kar.

- **Doori 1 (padosi).** Beech me koi rassi nahi. Dono ke left wali rassi wahi do sire dekhti hai, bas badli hui rassiyon par; dono ke right wali bhi. Sirf pair khud palatta hai: badlaav `±1` hai.
- **Doori 2 (beech me ek rassi).** `[1, 2, 3]` par order `1 3` aazmao: result `[3, 2, 1]` me 3 crossings hain, to badlaav `+3`. `[1, 3, 2]` par wahi order aazmao: result `[2, 3, 1]` me 2 crossings hain, 1 se, to badlaav `+1`. Fark sirf beech ke sire ka hai: 2 badli gayi values 1 aur 3 ke beech hai, jabki 3 1 aur 2 ke strictly beech nahi.
- **Andaaza.** Pair `±1` deta hai, aur beech ki rassi `±2` theek tab deti hai jab uska sira do badli values ke beech ho.

Do examples se bana andaaza sirf andaaza hai. Neeche ka proof use niyam banata hai.

**Hissa 2: ek order kya badalta hai.** Maan lo `x < y` (zaroorat ho to badal do), aur `u = p[x]` aur `v = p[y]` order se pehle ke do sire hain. Order ke baad `p[x] = v` aur `p[y] = u`. Baaki har sira wahi rehta hai.

Rassiyon ke saare pairs ko kismon me baantte hain.

**Kism A: jin pairs me na `x` hai na `y`.** Dono sire nahi badle, to pair order ke baad theek tab cross karta hai jab pehle karta tha. **Badlaav 0.**

**Kism B: pair `(x, y)` khud.** Pehle ye tab cross karta hai jab `u > v`. Baad me sire `v` aur `u` hain, to ye tab cross karta hai jab `v > u`. Kyunki `u ≠ v` (permutation), inme se theek ek sach hai. To:

- agar `u < v`, to pair cross karna shuru karta hai: **badlaav +1**;
- agar `u > v`, to pair cross karna band karta hai: **badlaav −1**.

`s = +1` likho agar `u < v` aur `s = −1` agar `u > v`. Kism B hamesha theek `s` se badalta hai.

**Kism C: ek teesri rassi `z` ke `x` aur `y` ke saath pairs.** Maan lo `w = p[z]`; `w` `u` aur `v` se alag hai, aur nahi hilta. Rassi `z` ke do pairs maayne rakhte hain, ek `x` ke saath aur ek `y` ke saath. Unka jod dekho, yaani in do pairs me se kitne cross karte hain, pehle aur baad me. `z` ki teen jagah ho sakti hain.

**C1: `z < x` (dono ke left).** Dono pairs me rassi `z` pehle aati hai, to pair tab cross karta hai jab `w` doosre sire se bada ho.

```text
before: [w > u] + [w > v]
after:  [w > v] + [w > u]      (x now has v, y now has u)
```

Dono jodon me wahi do terms hain, bas kram alag. **Badlaav 0.**

**C3: `z > y` (dono ke right).** Ab dono pairs me rassi `z` doosri aati hai, to pair tab cross karta hai jab doosra sira `w` se bada ho.

```text
before: [u > w] + [v > w]
after:  [v > w] + [u > w]
```

Phir wahi do terms. **Badlaav 0.**

To `x..y` ke bahar ki har rassi `x` aur `y` ke saath apni crossings **jod ke roop me** rakhti hai. `x` ke saath uski crossing badal sakti hai, par tab `y` ke saath ulti taraf badalti hai. Isse wo observation saabit hota hai jo hume chahiye tha.

Yahi daleel shabdon me, dono badli rassiyon ke upar wali rassi `z` ke liye. Order se pehle wo rassi `x` ko cross karti hai agar uska sira `u` se neeche ho, aur rassi `y` ko agar `v` se neeche ho. Order ke baad rassi `x` `v` par aur rassi `y` `u` par khatam hoti hai, to `z` rassi `x` ko cross karti hai agar uska sira `v` se neeche ho, aur rassi `y` ko agar `u` se neeche. Dono sawaal "`u` se neeche?" aur "`v` se neeche?" ab bhi poochhe jaate hain, bas doosri rassi ke baare me. Jod badal nahi sakta. Dono badli rassiyon ne bas `z` ke saath apni crossings aapas me badal li.

**C2: `x < z < y` (dono ke beech).** Ab `z` `x` ke baad aur `y` se pehle aati hai. Pair `(x, z)` tab cross karta hai jab `p[x] > w`; pair `(z, y)` tab jab `w > p[y]`.

```text
before: [u > w] + [w > v]
after:  [v > w] + [w > u]
```

Ye alag terms hain, to cases jaanchte hain. Pehle `u < v` lo:

```text
w < u < v:   before 1 + 0 = 1    after 1 + 0 = 1    change  0
u < w < v:   before 0 + 0 = 0    after 1 + 1 = 2    change +2
u < v < w:   before 0 + 1 = 1    after 0 + 1 = 1    change  0
```

Aur `u > v`:

```text
w < v < u:   before 1 + 0 = 1    after 1 + 0 = 1    change  0
v < w < u:   before 1 + 1 = 2    after 0 + 0 = 0    change -2
v < u < w:   before 0 + 1 = 1    after 0 + 1 = 1    change  0
```

To `x` aur `y` ke beech ki rassi ginti **sirf tab badalti hai jab uska sira `w` `u` aur `v` ke strictly beech ho**, aur tab **`2s`** se: `u < v` par `+2`, `u > v` par `−2`. Agar `w` dono se neeche ya dono se upar hai, kuch nahi badalta.

Kismon ko jodne se niyam milta hai.

**Niyam.** Rassiyon `x < y` par order ke liye, sire `u = p[x]`, `v = p[y]` ke saath, `s = +1` lo agar `u < v` warna `s = −1`, aur `c` un rassiyon `z` ki ginti ho jinme `x < z < y` aur `min(u, v) < p[z] < max(u, v)`. Tab ginti itni badalti hai:

```text
delta = s * (1 + 2c)
```

`1` pair `(x, y)` hai; `2c` beech ki wo rassiyan hain jinke sire do values ke beech hain. Baaki har pair waisa hi rehta hai.

Teen shuruaati examples par niyam jaanchte hain:

- `[3, 2, 1]`, order `1 3`: `u = 3`, `v = 1`, to `s = −1`. Beech me sira 2 hai, jo 1 aur 3 ke beech hai: `c = 1`. `delta = −1 · 3 = −3`. 3 se 0. Sahi.
- `[2, 1, 4, 3, 5]`, order `3 4`: padosi, `c = 0`, `u = 4 > v = 3`, `delta = −1`. 2 se 1. Sahi.
- `x = y`: koi pair nahi badalta. Niyam ko `x < y` chahiye, to `x = y` niyam se **pehle** sambhaala jaata hai: `delta = 0`.

Ab poore pehle sample par niyam haath se chalate hain, index 0 se:

```text
start:    p = [1, 3, 2, 4, 5]                          count 1   (merge sort)

order 1 5 (x = 0, y = 4):  u = 1, v = 5, s = +1
    between: p[1] = 3 yes, p[2] = 2 yes, p[3] = 4 yes   (all in (1, 5))   c = 3
    delta = +1 * (1 + 6) = 7                           count 8
    p = [5, 3, 2, 4, 1]

order 2 4 (x = 1, y = 3):  u = 3, v = 4, s = +1
    between: p[2] = 2 no                                c = 0
    delta = +1 * (1 + 0) = 1                           count 9
    p = [5, 4, 2, 3, 1]

order 1 3 (x = 0, y = 2):  u = 5, v = 2, s = -1
    between: p[1] = 4 yes                               c = 1
    delta = -1 * (1 + 2) = -3                          count 6
    p = [2, 4, 5, 3, 1]
```

Output `1, 8, 9, 6` hai, jaisa chahiye. Pehle order ke liye humne upar saari 8 crossings haath se likhi thi, to wo do baar jaancha gaya. Aakhri haalat bhi jaancho: `[2, 4, 5, 3, 1]` me crossings `(2,1)`, `(4,3)`, `(4,1)`, `(5,3)`, `(5,1)`, `(3,1)` hain: 6. Sahi.

Doosra order dekho. Index 2 wali rassi `x` aur `y` ke beech hai, par uska sira 2 dono 3 aur 4 se neeche hai, to wo kuch nahi badalti. Order se pehle wo rassi `x` (sira 3) ko cross karti thi aur rassi `y` (sira 4) ko nahi; baad me rassi `x` (sira 4) ko cross karti hai aur rassi `y` (sira 3) ko nahi. Pehle ek crossing, baad me ek: table ka theek `w < u < v` wala case.

Ab doosra sample, `p = [4, 3, 2, 1]` aur orders `1 1`, `4 1`, `2 3`:

```text
start:    p = [4, 3, 2, 1]            count 6   (every pair crosses)
order 1 1:  x = y                     delta 0,  count 6
order 4 1:  x = 0, y = 3 after the swap of x and y
            u = 4, v = 1, s = -1
            between: 3 yes, 2 yes     c = 2
            delta = -1 * (1 + 4) = -5,   count 1
            p = [1, 3, 2, 4]
order 2 3:  x = 1, y = 2, u = 3, v = 2, s = -1, c = 0
            delta = -1,   count 0
            p = [1, 2, 3, 4]
```

**Kyun ye example?** Ye ek saath do aasaani se bhoolne wale case jaanchta hai: `x = y`, aur `x > y` (order `4 1`). Dono niyam lagane se pehle sambhaale jaate hain.

Ek run aur, hamare edge tests se, jahan doori badi hai par badlaav chhota: `p = [4, 7, 1, 6, 2, 5, 3]`, jisme 12 crossings hain.

```text
order 1 7 (x = 0, y = 6):  u = 4, v = 3, s = -1
    between: 7, 1, 6, 2, 5 - none lies strictly between 3 and 4     c = 0
    delta = -1,  count 11,  p = [3, 7, 1, 6, 2, 5, 4]
order 3 5 (x = 2, y = 4):  u = 1, v = 2, s = +1
    between: 6 - not between 1 and 2                                 c = 0
    delta = +1,  count 12,  p = [3, 7, 2, 6, 1, 5, 4]
order 7 1 (x = 0, y = 6):  u = 3, v = 4, s = +1
    between: 7, 2, 6, 1, 5 - none between 3 and 4                   c = 0
    delta = +1,  count 13,  p = [4, 7, 2, 6, 1, 5, 3]
```

**Kyun ye example?** Pehla order do sabse bahari rassiyon ko badalta hai, sabse lamba mumkin scan, aur phir bhi ginti sirf 1 se badalti hai, kyunki badli values 3 aur 4 numbers ke roop me padosi hain: koi sira unke beech nahi aa sakta. Badlaav ka size is par tika hai ki **values** kitni door hain aur unke beech kya hai, is par nahi ki rassiyan kitni door hain. Scan ki lambai rassiyon par tiki hai; badlaav values par.

Ab tak ka recap:

1. Pehli ginti inversion count hai: merge sort, `O(n log n)`.
2. Order sirf pair `(x, y)` (`s` se) aur `x` aur `y` ke beech ki rassiyon ke pairs badalta hai (har ek `2s` se, agar uska sira `u` aur `v` ke beech ho). `x..y` ke bahar ki rassiyan ek crossing paati hain aur ek khoti hain, ya kuch nahi.
3. To ek order `O(|x − y|)` ka hai: `x` aur `y` ke beech ki rassiyan dekho, `c` gino, `s · (1 + 2c)` jodo, phir swap karo.

Proof ki do chhoti baatein ek shabd ki hakdaar hain.

**Strict ya nahi?** Humne strict chinhon ke saath `min(u, v) < p[z] < max(u, v)` likha. Kyunki `p` permutation hai, `z ≠ x, y` ke liye `p[z]` kabhi `u` ya `v` ke barabar nahi ho sakta, to yahan `<` aur `<=` ek hi jawab dete hain. Phir bhi strict roop likhna achha hai: proof theek yahi kehta hai, to code aur proof saath-saath padhe ja sakte hain.

**Parity.** `1 + 2c` hamesha odd hai, to **`x ≠ y` wala har order ginti ki parity badalta hai**. Ye purani baat hai ki ek swap permutation ki parity badalta hai. Ye ek muft jaanch deti hai: asli swaps ki odd ginti ke baad ginti ki parity palat jaani chahiye. Jo program `1` bhool jaata hai, wo parity hamesha same rakhta hai aur ye jaanch turant fail karta hai.

Ab galat raaste.

Pehla: **pair khud ko bhoolna.** Learner `x` aur `y` ke beech ki rassiyan dekhta hai aur range wali har ek ke liye `2s` jodta hai, par bhool jaata hai ki `(x, y)` bhi ek pair hai. Sample ke doosre order par (`c = 0`) ye code kuch nahi jodta aur 9 ki jagah 8 print karta hai. Padosiyon par ye ginti kabhi nahi badalta, jabki padosiyon ka har swap use theek 1 se badalta hai. **Seekh: pairs ko kismon me baante waqt har kism ginao, us pair samet jo do badle items se khud bana hai.**

Doosra: **`x..y` ke bahar ki rassiyan ginna.** Learner ko yaad hai "jin rassiyon ka sira `u` aur `v` ke beech hai wo 2 se badalti hain" par "aur sirf `x` aur `y` ke beech" nahi, to loop saari rassiyon par chalta hai. `p = [3, 1, 5, 4, 2]` par order `2 4` ke saath: `u = 1`, `v = 4`, beech ki rassi ka sira 5 hai (range ke bahar), to sahi badlaav `+1` hai. Par index 0 (sira 3) aur index 4 (sira 2) wali rassiyan bahar hain, 1 aur 4 ke beech siron ke saath, aur ye code `+4` aur jod deta hai. C1 aur C3 ka proof theek batata hai ki wo rassiyan kyun nahi ginti: `x` ke saath unki crossing badalti hai, par `y` ke saath wapas badal jaati hai. **Seekh: ek hisse ke liye saabit niyam har hisse ka niyam nahi. Proof ki shartein code me rakho.**

Teesra: **`int` ginti.** `10^5` rassiyon ki ulti line me `4999950000` crossings hain. Java ya C++ me `int` ke saath merge sort ginti pehli line print hone se pehle hi ghoom jaati hai. **Seekh: ginti ka type sabse badi mumkin ginti, `n(n − 1) / 2`, ke peeche chalta hai, input numbers ke size ke nahi.**

Chautha: **`x = y` ya `x > y` na sambhaalna.** `x = y` par `u = v`, to `u < v` jhooth hai aur code `s = −1`, `c = 0` nikaal kar kuch na karne wale order par ginti `−1` se badal deta hai. `x > y` par loop `for z in x + 1 .. y − 1` khaali hai, aur code beech ki rassiyon ke bina `s` lautata hai. **Seekh: pehle input ko seedha karo (`x < y` ke liye swap, `x = y` par 0 lautao), phir niyam lagao.**

Paanchva: **badlaav nikaalne se pehle swap karna.** Agar code pehle `p[x]` aur `p[y]` badal deta hai aur phir `u = p[x]` padhta hai, to use **naye** sire milte hain, aur `s` ulte chinh ka nikalta hai. Niyam order se pehle ke siron par likha hai. **Seekh: badlaav purani haalat se nikaalo, phir haalat badlo.**

Recursion kitni gehri hai? Sirf pehli ginti recursion karti hai: `10^5` items par merge sort, lagbhag `log2(10^5) ≈ 17` levels, zyada se zyada 18 frames. Orders seedha loop hain.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pehli ginti `p` ki **copy** par hoti hai, taaki orders ke liye `p` rassi kram me rahe? Haan.
- Kya har ginti, `sortCount`, `countCrossings`, `swapDelta` aur `total`, 64-bit hai? Haan.
- `swapDelta` me: `x = y` par 0 lautao; `x > y` ho to `x` aur `y` badlo; phir `u = p[x]`, `v = p[y]`. Haan.
- Kya `u < v` par `s` `+1` hai? Padosiyon `[1, 2]` par jaancho: swap unhe cross karata hai, `+1`. Haan.
- Kya scan sirf `z = x + 1 .. y − 1` par chalta hai, `min(u, v) < p[z] < max(u, v)` ke saath? Haan.
- Kya badlaav `s · (1 + 2c)` hai, aur **tabhi** `p[x]` aur `p[y]` badle jaate hain? Haan.
- Kya input ke `x`, `y` 1-based se 0-based bane? Haan, `x − 1` aur `y − 1`.
- Kya output me `q + 1` lines hain, pehli kisi order se pehle? Haan.

[[code-tabs]]

Code chhota hai; kaam proof me tha. Dekho `swapDelta` kabhi `p` nahi badalta: sirf padhta hai. Bulane wala badlaav jodta hai aur phir swap karta hai. "Nikaalo" aur "badlo" ko alag rakhna paanchve galat raaste ko namumkin bana deta hai.

> **Note:** Python me `10^7` rassiyon par seedha `for` loop dheema hai, lagbhag ek second ya zyada. Reference `x` aur `y` ke beech ki rassiyan `sum(1 for w in p[x + 1:y] if lo < w < hi)` se ginta hai, jo loop Python ke apne C code ke andar chalata hai aur kai guna tez hai. Isiliye statement `Σ|x − y|` ko `10^7` tak seemit karta hai: har reference, Python samet, apni time limit ke andar aaraam se khatam hota hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: merge sort se pehli ginti, phir har order ke liye do sire, beech ki maayne rakhne wali rassiyan, badlaav, aur nayi ginti.

[[visual:crossing-ropes-dry-run]]

### Time complexity kya hai?

Pehli ginti merge sort hai: `O(n log n)`, `n = 10^5` par lagbhag `1.7 · 10^6` kadam. Har order `|x − y| − 1` rassiyan dekhta hai, to saare orders milkar `O(q + Σ|x − y|)` lete hain, zyada se zyada lagbhag `10^7` kadam. Kul milakar time complexity **`O(n log n + q + Σ|x − y|)`** hai.

```text
method                         one order            all 10^4 orders
recount with double loop       about 5 * 10^9       hopeless
recount with merge sort        about 1.7 * 10^6     about 1.7 * 10^10
look at all pairs with x, y    about 2 * 10^5       about 2 * 10^9
delta rule (between only)      |x - y|              at most 10^7 in total
```

Kya `10^7` sach me itna sasta hai? Scan ka har kadam ek array read aur do comparisons hai. C++, C aur Java me `10^7` kadam second ke kuch sauve hisse hain. JavaScript me bhi lagbhag utna hi. Python me `sum(...)` ke andar scan C ki speed se chalta hai, `10^7` rassiyon ke liye lagbhag 0.5 se 1 second, phir bhi 3 seconds ke andar aaraam se. `anti` test 1000 doori ke `10^4` orders ke saath poora `10^7` chhoota hai, aur har language ka reference use time me khatam karta hai, jabki har order ke baad dobara ginti nahi kar paati.

### Space complexity kya hai?

`O(n)`: array `p`, pehli ginti ke liye uski copy, aur merge buffer, plus merge sort ke `O(log n)` stack frames.

### Dilchasp observations

- Merge sort sirf ek baar chahiye tha. Uske baad samasya is baare me hai ki **kya badalta hai**, shuru se ginne ke baare me nahi. Kai update samasyaayein aise hi kaam karti hain: ek baar gino, phir antar jodo.
- Proof pairs ko is hisaab se kismon me baantta hai ki **teesri rassi kahan khadi hai**: dono ke left, beech me, dono ke right. Dono ke left ya right wali rassiyon ko swap dikhta hi nahi, kyunki ek rassi ke saath jo paati hain wo doosri ke saath kho deti hain.
- Har asli swap ginti ko odd number, `1 + 2c`, se badalta hai. Ginti ki parity permutation ki parity hai, aur har swap use palat deta hai.
- Padosiyon par (`|x − y| = 1`) badlaav hamesha theek `±1` hai. Isiliye bubble sort, jo sirf padosi badalta hai, ko theek utne swaps chahiye jitne inversions hain.
- Sabse bada mumkin badlaav tab hai jab `x` aur `y` ke beech har rassi ka sira `u` aur `v` ke beech ho: tab `|delta| = 2|x − y| − 1`. Ulti line ki bahari rassiyon ko badalna, jaise shuruaati `[3, 2, 1]` me, ise chhoota hai.
- Update ko merge sort dobara nahi chahiye, par merge sort ka jawab chahiye. Ek baar sahi ginti, plus saabit badlaav niyam, ise hamesha sahi rakhte hain. Agar kisi bhi hisse me bug hai, to har agli line galat hai, isiliye hamare tests pehli line ko alag se bhi jaanchte hain (ek test me `x = y` wala akela order hai).
- Niyam array padhta hai par kabhi sort nahi karta. Orders rassiyon par unke baayein kinare ke kram me kaam karte hain, to array `p` ko usi kram me rehna chahiye; sirf merge sort ko di gayi copy sort hoti hai.
- Seema `Σ|x − y| ≤ 10^7` tareeka tay karti hai. Iske bina ek order `n` kadam le sakta hai aur `q` orders `10^9`. Baad ke chapter ka data structure "positions `x..y` me kitni values `u` aur `v` ke beech hain" tez batata hai, aur tab seema ki zaroorat nahi.

Niyam par kitna pakka ho sakte hain? Proof har case dhakta hai, par mashini jaanch sasti hai aur proof ya code ki chook pakadti hai. `n = 6` ke har permutation (720) aur har pair `x < y` (15) ke liye badlaav niyam se aur do poori gintiyon se nikaalo, pehle aur baad. Ye 10800 jaanch hain, pal bhar me, aur sab milti hain. Aisi jaanch proof ki jagah nahi leti; wo pakka karti hai ki code wahi kehta hai jo proof.

`1 + 2c` ko dekhne ka ek teesra tareeka bhi hai. Order ke baad rassi `x` ke paas sira `v` aur rassi `y` ke paas sira `u` hai. Beech ki wo `c` rassiyan socho jinke sire `u` aur `v` ke beech hain. Agar `u < v`, to order se pehle unme se koi rassi `x` ya rassi `y` ko cross nahi karti thi, kyunki sab do badli rassiyon ke "andar" chalti thi. Order ke baad do rassiyan ek doosre ko cross karti hain, aur `c` me se har rassi ab dono ko cross karti hai. Ye `1 + 2c` nayi crossings hain, aur kuch aur nahi hila. Agar `u > v` to tasveer ulti chalti hai: wo crossings hat jaati hain.

### Aam galtiyan

- Pair `(x, y)` bhoolna: har jawab khisakta hai, aur padosi swap ginti kabhi nahi badalte.
- Sirf `x` aur `y` ke beech ki jagah saari rassiyan dekhna.
- `int` ginti: ulti line pehli line par hi `2^31` paar kar jaati hai.
- `x = y` na sambhaalna (code ginti `−1` se badalta hai) ya `x > y` (scan khaali hai).
- Pehle swap karna aur baad me badlaav nikaalna: chinh galat aata hai.
- Pehli ginti ke liye `p` ko khud sort karna, aur phir orders sorted array par chalana.
- Har order ke baad dobara ginna: sahi, par sabse bade tests par lagbhag ek minute.
- Input 1-based hone par `x` aur `y` ko 0-based padhna: har order galat rassiyan badalta hai, aur jawab theek dikhte hain par galat hote hain.
- Niyam `<=` ke saath lagana aur upar se `x = y` ko kharab sambhaalna: khud se swap me `u = v` hai, aur laaparwah chinh niyam use `±1` bana deta hai.

Achha **stress test**: chhote random permutations (`n` 10 tak), random orders `x = y` aur `x > y` samet, aur har order ke baad chalti ginti ko maujooda `p` ki double-loop ginti se milao. Brute force teen lines ka hai. Chinh, pair khud, ya scan ki range ki koi bhi chook kuch hi orders me dikh jaati hai. Ek doosri jaanch jodo ki `x ≠ y` wale har order par ginti ki parity palatti hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek rassi, do rassiyan aage-peeche badalti hui, sirf `x = y`, `x > y`, padosi swaps (badlaav theek 1), bahari rassiyan badalna aur wapas, `x..y` ke andar ki rassiyan jinke sire `u` aur `v` ki range ke andar aur bahar dono hain, `x..y` ke bahar ki rassiyan jinke sire `u` aur `v` ke beech hain (jo nahi ginni chahiye), bahar se andar seedhi ki gayi ulti line, `4999950000` crossings wali `10^5` rassiyon ki ulti line, `Σ|x − y| = 10^7` wale `10^4` orders, aur aise inputs jahan har order ke baad dobara ginne ka time khatam ho jaata hai.

### Interview follow-ups

- "Saare daayein sire kram me laane ke liye kam se kam kitne padosi swaps?" Theek inversion count: har padosi swap use 1 se badalta hai, aur jab tak array sorted nahi, ek padosi pair galat kram me hamesha hota hai.
- "Har order tez jawab do, `|x − y|` par koi seema nahi?" Tab aisa structure chahiye jo positions `x + 1..y − 1` me `u` aur `v` ke beech ki values gine aur do point badlaav jhel sake. Ek aasan tareeka: array ko lagbhag `√n` rassiyon ke blocks me baanto aur har block ki sorted copy rakho. Poore blocks binary search se, do toote sire scan se, aur ek swap do sorted blocks theek karta hai: har order lagbhag `O(√n log n)`. Tez structures baad ke chapters me aate hain.
- "Do ki jagah rassiyon `x..y` ke sire ulat do?" Ek rassi andar aur ek bahar wale pairs apni ginti rakhte hain (C1 aur C3 jaisi hi daleel, jod se), aur andar ke pairs palatte hain: agar segment ki `m` rassiyon me `I` inversions the, to ab `m(m − 1) / 2 − I` hain.
- "Agar do rassiyan ek daayaan khamba baant sakein to?" Tab barabar siron wali do rassiyan cross nahi karti (wo sirf khambe par milti hain), aur C2 ki table ko do aur rows chahiye, `w = u` aur `w = v` ke liye. Inme se har ek ginti ko `2s` nahi, `s` se badalti hai, aur `u = v` wala swap kuch nahi badalta. Un rows ko upar ki tarah nikaalna achhi practice hai.
- "Ek rassi `z` ki kitni crossings hain?" Uske left ki badi siron wali rassiyan plus uske right ki chhote siron wali rassiyan. Saari rassiyon ke liye ek saath, aisa merge sort jo har item ke liye gine ki kitne items uske upar se koode, saare jawab `O(n log n)` me deta hai.
- "Saare orders ke baad ginti even hai ya odd?" Parity niyam use karo: pehli ginti ki parity se shuru karo aur `x ≠ y` wale har order par palto. Ginti ki zaroorat nahi.

**Reflection naye idea ko purane se jodta hai: merge sort ne hume ek baar inversions diye, aur yeh dhyaan se dekhna ki ek swap kaunse pairs chhoo sakta hai, har agle order ko ek chhota scan bana deta hai, kyunki do badli rassiyon ke bahar ki rassi ek ke saath jo khoti hai wahi doosri ke saath paati hai, aur sirf beech ki wo rassiyan sach me badalti hain jinke sire do values ke beech hain.**
