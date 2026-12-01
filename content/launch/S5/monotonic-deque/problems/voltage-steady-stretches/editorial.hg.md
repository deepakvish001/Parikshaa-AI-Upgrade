## Samasya

**`n` voltage readings `v[1..n]` aur ek limit `d` di gayi hai. Lagataar readings ke un stretches `l..r` ko gino jinki sabse oonchi aur sabse neechi reading me zyada se zyada `d` ka fark ho. `10^5` readings tak ho sakti hain, to ginti `5 · 10^9` paar kar sakti hai.**

```text
Input                          Output
6 2                            10
230 232 231 234 233 228
```

6 akeli readings steady hain. Waise hi pairs `230 232`, `232 231` aur `234 233`, aur triple `230 232 231` (sabse ooncha 232, sabse neecha 230). Baaki koi nahi: jaise `231 234` me 3 ka fark hai. Kul 10. 234 ki chhalaang readings ko do hisson me kaat deti hai, usse pehle ka shaant hissa aur 234 se shuru hone wala hissa, aur koi steady stretch us kaat ke aar-paar nahi jaata.

## Samasya samjho

Seedhe code par mat koodo. Ginti wali samasyaen dhundhli definition ko baaki sab se zyada saza deti hain, kyunki ek stretch do baar gina ya ek baar chhoota to jawab badal jaata hai.

> **Note:** Interview me kuch bhi ginne se pehle poochho "main theek kis cheez ko ek item ginta hoon?" Yahan ek item positions ka ek joda `l ≤ r` hai. Alag minutes par same readings wale do stretches do items hain. Ek akeli reading bhi ek item hai.

Statement ko uske **key parts** me todte hain:

- Stretch **lagataar** hai: `l..r` jahan `l ≤ r`. Koi reading chhod nahi sakte.
- Stretch tab **steady** hai jab `max − min ≤ d`. Limit **shaamil** hai.
- Ek **akeli reading** ka `max − min = 0` hai, to wo hamesha steady hai.
- Hum ek **ginti** print karte hain, aur wo bahut badi ho sakti hai.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def count_steady(v, d):
    # v: the readings in time order
    # d: the largest allowed difference between the highest and the lowest reading
    # return: the number of pairs l <= r with max(v[l..r]) - min(v[l..r]) <= d
    ...
```

### Input ke baare me sawaal

- Kitni readings? **1 se `10^5` tak.**
- Kya values? **0 se 1000 volts.** Wo bahut dohrati hain.
- `d` kya hai? **0 se 1000.** `d = 0` par steady stretch ki saari readings barabar hoti hain; `d = 1000` par har stretch steady hai.

### Tareeke ke baare me sawaal

- Kya saare stretches check kar sakte hain? Wo `n(n + 1) / 2` hain, `n = 10^5` par lagbhag **`5 · 10^9`**. List karna bhi bahut zyada.
- Kya readings sort kar sakte hain? **Nahi.** Stretches time me lagataar hain; sorting unhe tod deti hai.
- Kya steady stretches me koi pattern hai? **Haan**, aur wahi samasya ki chaabi hai. Examples me use dhoondhenge.

### Output ke baare me sawaal

- Ginti kitni badi ho sakti hai? Jab har stretch steady ho, to `n = 10^5` par ye `n(n + 1) / 2 = 5000050000` hai. Ye **`2147483647` se zyada** hai, to ginti ke liye **64-bit integer** chahiye (C++ aur C me `long long`, Java me `long`).
- Kya ginti chhoti ho sakti hai? Ye **kam se kam `n`** hai, kyunki har akeli reading ginti hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
v = 5, d = 0
stretches: [5]           count 1
```

**Kyun ye example?** Sabse chhota input. Ye yaad dilata hai ki `d = 0` par bhi akeli reading ginti hai.

```text
v = 7 7 7 7, d = 0
every stretch has all readings equal: 4 + 3 + 2 + 1 = 10
```

**Kyun ye example?** Har stretch steady hai. Ginti `n(n + 1) / 2` hai. `n = 10^5` par ye formula `5000050000` deta hai, isiliye 64 bits chahiye.

```text
v = 1 4 1 4 1, d = 2
every pair differs by 3: only the 5 singles
v = 1 4 1 4 1, d = 3
every stretch is steady: 15
```

**Kyun ye example?** Wahi readings, aur `d` ko ek se badalne par jawab sabse chhote sambhav (`n`) se sabse bade sambhav (`n(n + 1) / 2`) tak chala jaata hai.

```text
v = 230 232 231 234 233 228, d = 2
ending at 230: [230]                                       1
ending at 232: [232], [230 232]                            2
ending at 231: [231], [232 231], [230 232 231]             3
ending at 234: [234]   ([231 234] differs by 3)            1
ending at 233: [233], [234 233]                            2
ending at 228: [228]                                       1
total 10
```

**Kyun ye example?** Ye pehla sample hai, **right end ke hisaab se** likha. Ek reading par khatam hone wale steady stretches dekho: wo hamesha "aakhri kuch readings" hain, ek block jo right end se peeche kisi jagah tak jaata hai aur ruk jaata hai.

Jo dikha use likh lete hain:

- Agar ek stretch steady hai, to uske **andar ka har chhota stretch** bhi steady hai: readings hatane se max sirf neeche ya min sirf upar ja sakta hai.
- To ek fixed right end `r` ke liye, `r` par khatam hone wale steady stretches theek `left..r, left+1..r, ..., r..r` hain, kisi sabse chhote `left` ke liye. Ye **`r − left + 1`** hain.
- Jab `r` ek step daayen jaata hai, `left` **kabhi peeche nahi jaata**. Agar kisi chhote `left` ke liye `left..r+1` steady hota, to uske andar `left..r` bhi steady hota, jo `r` ke `left` ke chunaav ke khilaaf hai.

Pehli baat sample par dekhte hain. Triple `230 232 231` steady hai (spread 2). Uske andar `230 232` (spread 2), `232 231` (spread 1), aur teen singles (spread 0) hain: sab steady. Ek reading hatane se max hat sakta hai, tab naya max neecha hai; ya min hat sakta hai, tab naya min ooncha hai; dono tarah spread sirf **ghat** sakta hai. Ulti disha sach nahi: reading jodne se spread badh sakta hai, jo theek 234 karta hai.

Aur doosri baat, usi sample par. `r = 2` (reading 231) ke liye sabse chhota achha left end 0 hai. `r = 3` (reading 234) ke liye 3 hai. `r = 4` ke liye ab bhi 3, aur `r = 5` ke liye 5. Left ends `0, 0, 0, 3, 3, 5` chalte hain: kabhi peeche nahi. Agar jaate, maan lo `r = 4` ka sabse chhota achha left end 1 hota, to stretch `1..4` steady hota, aur uske andar `1..3` bhi; par `1..3` `232 231 234` hai spread 3 ke saath, shaky. Yahi virodh poora saboot hai.

**Bina list banaye ginti.** Ye do baatein hume steady stretches ko ek-ek dekhe bina ginne deti hain. Hum `5 · 10^9` stretches ki list kabhi nahi banate; har right end ke liye sirf ye jaante hain ki achhe left ends ka block kahan shuru hota hai, aur block ka size ek ghatana hai. Ye chaal, "members ki jagah poora block ek saath gino", ginti wali samasyaon ko tez banati hai, aur baar-baar aati hai: zyada se zyada `S` sum wale subarrays, zyada se zyada `K` alag values wale, ya saari values ek range me wale subarrays ginne me.

To poora jawab `r − left + 1` ka sum hai, aur `left` sirf aage jaata hai. Ye **two pointers** pattern hai. Jo bacha hai wo `left..r` ka max aur min jaldi jaanne ka tareeka hai.

### Brute force

Har start `l` se stretch ko ek-ek reading badhao, running max aur min ke saath. Jaise hi wo shaky ho, ruk jao: `l` se har lamba stretch use apne andar rakhta hai, to wo bhi shaky hai.

```python
def count_steady(v, d):
    total = 0
    for l in range(len(v)):
        hi = lo = v[l]
        for r in range(l, len(v)):
            hi = max(hi, v[r])
            lo = min(lo, v[r])
            if hi - lo > d:
                break
            total += 1
    return total
```

`break` ise shaky data par tez bana deta hai, par jab zyadatar stretches steady hon (shaant supply, ya bada `d`) tab bhi lagbhag `n^2 / 2` steps hote hain: **`O(n^2)`**, `n = 10^5` par lagbhag `5 · 10^9`. Hamare anti tests aisi hi shaant supplies hain.

Kya tez ho sakta hai? Aam dibbe dekhte hain:

- **Sorting**: allowed nahi, order maayne rakhta hai.
- Har `r` ke liye left end par **binary search**, ek sparse table ke saath jo "`l..r` ka max aur min" `O(1)` me batati hai: chalta hai, table ke liye `O(n log n)` time aur memory.
- Ek structure ke saath **two pointers** jo current stretch ka max aur min deta hai jab wo daayen badhta aur baayen sikudta hai: ek **max-deque** aur ek **min-deque**, `O(n)`.

> **Note:** "Agar stretch achha hai, to uske andar ka har stretch achha hai" two pointers ka signal hai. Two pointers use karne se pehle har baar ise check karo. Yahan ye sach hai kyunki stretch sikudne par max aur min sirf "behtar" hote hain. Negative numbers ke saath "sum ≥ K" jaisi shart me ye fail hota hai, aur saath me two pointers bhi.

**Galat mod.** Ek seedha idea: stretch `left..r` ke liye do saade variables `hi` aur `lo` rakho. Jab `r` badhe, unhe nayi reading se update karo. Jab `left` khiske, `v[left]` hatana hai. Agar `v[left]` hi max tha, to naya max kya hai? Ek variable nahi bata sakta; stretch dobara scan karna padega. **Seekh: max ya min ko "un-add" nahi kar sakte. Jab readings baayen se niklein, max (aur min) ke candidates deques me rakho, taaki agla taiyaar ho.**

**Doosra galat mod.** Deques lagne ke baad bhi kai learners har right end par sirf **ek** stretch ginte hain: "`r` par khatam hone wala sabse lamba steady stretch `left..r` hai, to 1 jodo". Ye `left..r` ginta hai par uske andar ke chhote `left+1..r` wagairah nahi. Pehle sample par ye 10 ki jagah 6 print karta hai. **Seekh: jab `r` ka achha set left ends ka poora block ho, to uska size ginti hai, 1 nahi.**

### Optimal

Hum **indices** ke do deques rakhte hain, dono current stretch `left..r` ko dhakte hain:

- `hi`: values front se back tak **girti** hain, to `v[hi.front]` `left..r` ka max hai;
- `lo`: values front se back tak **badhti** hain, to `v[lo.front]` `left..r` ka min hai.

Har naye right end `r` ke liye:

1. **`r` ko dono deques me push karo.** `hi` me pehle back se har wo index pop karo jiski value `≤ v[r]` hai; `lo` me har wo jiski value `≥ v[r]` hai. Wo purani readings `r` ke stretch me rehte hue kabhi dobara max (ya min) nahi ban sakti, aur `r` unke baad nikalta hai.
2. **Jab tak shaky, sikodo.** Jab tak `v[hi.front] − v[lo.front] > d`, `left` ko ek step daayen karo. Har step ke baad, agar `hi` ka front ab `< left` hai, use pop karo; `lo` ke liye bhi wahi.
3. **Gino.** `r − left + 1` jodo.

Step 2 hamesha khatam kyun hota hai? Jab `left = r`, dono deques ke front par `r` hai (har purana index `< left` hai aur pop ho chuka), to spread 0 hai aur loop rukta hai. To `left` kabhi `r` ke paar nahi jaata, aur padhte waqt deques kabhi khaali nahi hote.

Front par **indices** compare kyun, values kyun nahi? Kyunki deque barabar values me se sirf sabse nayi rakhta hai. Maan lo readings `5 5 3 0` hain aur `d = 4`. `hi` me pehla 5 doosre 5 ne pop kiya (`5 ≤ 5`), to `hi` me index 1 hai, index 0 nahi. Jab `left` index 0 ke aage jaata hai, nikalne wali reading 5 hai, aur kehna lalchaata hai "max 5 nikla, `hi` ka front pop karo". Par front wala 5 index 1 hai, jo abhi andar hai. **Front index ko `left` se** compare karna hamesha sahi hai; values compare karna nahi.

Pehla sample chalate hain, `d = 2`. Indices 0 se. Har deque front se back tak `index(value)` me likha hai.

```text
r  v[r]  hi after push         lo after push          shaky?               left  add  total
0  230   0(230)                0(230)                 no                   0     1    1
1  232   1(232)                0(230) 1(232)          232-230=2 no         0     2    3
2  231   1(232) 2(231)         0(230) 2(231)          232-230=2 no         0     3    6
3  234   3(234)                0(230) 2(231) 3(234)   234-230=4 yes
         left=1: lo front 0 < 1, pop  -> lo 2(231) 3(234)   234-231=3 yes
         left=2: nothing to pop                            234-231=3 yes
         left=3: lo front 2 < 3, pop  -> lo 3(234)          234-234=0 no  3     1    7
4  233   3(234) 4(233)         4(233)                 234-233=1 no         3     2    9
5  228   3(234) 4(233) 5(228)  5(228)                 234-228=6 yes
         left=4: hi front 3 < 4, pop  -> hi 4(233) 5(228)   233-228=5 yes
         left=5: hi front 4 < 5, pop  -> hi 5(228)          0 no          5     1    10
```

Total 10 hai, expected jawab. `r = 3` dekho: `left` ek round me teen steps chalta hai, kyunki 234 ki chhalaang 230, 232 aur 231 teeno se shuru hone wale stretch ko shaky bana deti hai. `while` ki jagah `if` use sirf ek baar khiskaata, `left = 1` chhodta, aur 1 ki jagah 3 jodta.

Ab doosra sample, `230 230 231 230 230` aur `d = 0`:

```text
r  v[r]  max  min  left  add  total
0  230   230  230  0     1    1
1  230   230  230  0     2    3
2  231   231  231  2     1    4     (231 - 230 > 0: left moves to 2)
3  230   231  230  ->3   1    5     (shaky with 231, left moves to 3)
4  230   230  230  3     2    7
```

Total 7 hai. `d = 0` par steady stretches barabar readings ke runs hain, aur lambai `L` ka har run `L(L + 1) / 2` stretches deta hai: `3 + 1 + 3 = 7`.

Ek aur haath se run, kyunki ye achaanak chhalaang ko poori taakat se dikhata hai. `v = 0 1 2 3 10 9 8 7` aur `d = 3` lo.

```text
r  v[r]  stretch after shrinking   max  min  add  total
0  0     0..0                      0    0    1    1
1  1     0..1                      1    0    2    3
2  2     0..2                      2    0    3    6
3  3     0..3                      3    0    4    10
4  10    4..4  (left 0 -> 4)       10   10   1    11
5  9     4..5                      10   9    2    13
6  8     4..6                      10   8    3    16
7  7     4..7                      10   7    4    20
```

`r = 4` par reading 10 har us stretch ko shaky bana deti hai jo `0 1 2 3` me peeche jaata hai, aur `left` ek round me chaar steps chalta hai. Un chaar steps me min-deque har baar apna front pop karta hai (0, phir 1, phir 2, phir 3), jabki max-deque kuch pop nahi karta: uska front pehle se index 4 hai. Uske baad `10 9 8 7` ki utraai 3 ke andar rehti hai, to har nayi reading pichhli se ek zyada stretch jodti hai. Jawab 20 hai. `while` ki jagah `if` ke saath `left` 1 par ruk jaata, aur stretch `1 2 3 10` (spread 9) gin liya jaata.

**Ek aur tareeka: binary search.** Ek fixed `r` ke liye, `r` par khatam hone wale steady stretches left ends ka ek block hain, to sabse chhota achha `left` **binary search** se bhi mil sakta hai, agar "`l..r` ka max aur min" jaldi bata sakein. Ek **sparse table** `O(n log n)` taiyaari ke baad har sawaal `O(1)` me batati hai: wo har us block ka max (aur min) rakhti hai jiski lambai do ki power hai, aur koi bhi range do overlap karte blocks se dhak jaati hai. Tab har `r` ki keemat `O(log n)` hai, aur poori ginti `O(n log n)`. Ye jaanne layak tool hai, aur tab bhi chalta hai jab left ends ek disha me nahi chalte. Par yahan chalte hain, to two pointers wahi raasta bina search aur bina table ke chal lete hain.

**Jawab sahi kyun hai?** Har `r` ke liye, step 2 ke baad, `left` wo sabse chhota index hai jiske saath `left..r` steady hai. Ye chhota nahi, kyunki `left` sirf tab khiska jab (purane `left` ke liye) `left..r` shaky tha, aur shaky stretch ko andar rakhne wala har stretch shaky hai. Ye zaroorat se bada nahi, kyunki stretch steady hote hi humne khiskana rok diya. Aur `r` par khatam hone wala har steady stretch `left..r` me kahin shuru hota hai, jaise upar dikhaya. To `r − left + 1` theek `r` par khatam hone wale steady stretches ginta hai, aur saare `r` par jod har steady stretch ko theek ek baar ginta hai (uske right end se).

**Deques sahi max aur min kyun dete hain?** Wahi tark jo lesson me hai. Back se pop hua index stretch me maujood kisi naye index se purana aur behtar nahi tha, to jab tak wo andar hota, naya bhi andar hai aur kam se kam utna achha. Front se pop hua index stretch se nikal chuka hai. To `hi` ka front `left..r` ka max hai, aur `lo` ka front min.

**Kitne steps?** `r` `n` positions par chalta hai. `left` poore run me kul zyada se zyada `n` baar khiskta hai, har `r` ke liye nahi. Har index har deque me ek baar push aur zyada se zyada ek baar pop hota hai. To kul kaam **`O(n)`** hai, bhale hi step 2 ka ek round lamba ho.

Pseudocode:

```text
left = 0, total = 0
for r = 0 .. n - 1:
    while hi not empty and v[hi.back] <= v[r]: pop hi.back
    push r into hi
    while lo not empty and v[lo.back] >= v[r]: pop lo.back
    push r into lo
    while v[hi.front] - v[lo.front] > d:
        left = left + 1
        if hi.front < left: pop hi.front
        if lo.front < left: pop lo.front
    total = total + (r - left + 1)
return total
```

Sikodne wale loop ke andar har deque `left` ke har step par **zyada se zyada ek** index pop karta hai, kyunki `left` ek se khiskta hai aur deque ke indices alag hain. Isiliye wahan `if` kaafi hai, jabki sikodna khud `while` hai.

## Code likho

Likhne se pehle kuch sanity checks:

- Kya `total` 64-bit integer hai? Haan. JavaScript me `Number` `2^53` tak exact hai, `5 · 10^9` se bahut upar.
- Kya sikodne wala loop `while` use karta hai? Haan.
- Kya fronts **index** se pop hote hain (`front < left`), value se nahi? Haan.
- Kya `r` sikodne wale loop se pehle **dono** deques me push hota hai? Haan. Warna stretch ka max ya min nayi reading ko miss karega.
- Kya loop ke andar `left` front checks se **pehle** khiskta hai? Haan: pehle `left++`, phir "kya front ab bahar hai?".
- Kya har `r` ke liye sikodne wale loop ke baad ek baar `r − left + 1` jodte hain? Haan.

References do **heads aur tails wale `int[]` deques** use karte hain, `hi[hh .. ht − 1]` aur `lo[lh .. lt − 1]`. Har index har ek me zyada se zyada ek baar push hota hai, to size `n` ke arrays kaafi hain. Python reference do `collections.deque` objects use karta hai aur fronts ko `hi[0]` aur `lo[0]` se padhta hai. Java me dhyaan rakho ki method `long` lautaye aur `total += r − left + 1` ek `long` me jode: right side `int` hai, jo theek hai, kyunki ek step zyada se zyada `10^5` jodta hai. Sirf running total ko chauda type chahiye.

[[code-tabs]]

> **Note:** Values chhoti hain (zyada se zyada 1000), to fark `v[hi.front] − v[lo.front]` bhi chhota hai. Sirf ginti badi hoti hai. Ginti wali samasyaon ka yahi aam shape hai: jo cheezen compare karte ho wo chhoti rehti hain, aur jo jodte ho wo nahi.

## Jaancho aur seekho

Pehla sample dekhte hain: har right end ke liye dono deques ke fronts, left end, aur running total.

[[visual:steady-stretch-dry-run]]

### Time complexity kya hai?

Right end `n` baar khiskta hai, left end kul zyada se zyada `n` baar, aur har index har deque me zyada se zyada ek baar aata aur jaata hai. To Time complexity **`O(n)`** hai, `n = 10^5` par kuch laakh saral steps.

```text
method                         n = 10^5, calm supply
grow from every start          about 5 * 10^9 steps
binary search + sparse table   about 3.4 * 10^6 steps
two pointers + two deques      about 6 * 10^5 steps
```

### Space complexity kya hai?

Readings aur do deques ke liye `O(n)`.

### Dilchasp baatein

- Jawab right ends par sum hai; left ends par bhi sum kar sakte the. Har stretch ko "uske right end se" ginna hi har stretch ko ek baar ginwata hai.
- `d` ka jawab `d − 1` ke jawab se kabhi chhota nahi: badi limit sirf zyada stretches ko steady banati hai. `d = 0` par ye barabar values ke runs ginta hai; poori list ke `d = max − min` par ye `n(n + 1) / 2` hai.
- "`d` se **zyada** spread wale stretches gino" bas `n(n + 1) / 2` minus hamara jawab hai. Ulti ginti aksar mushkil shart ko aasaan bana deti hai.
- "**Theek** `d` spread wale stretches gino" `d` ke liye hamara jawab minus `d − 1` ke liye hamara jawab hai. Ek hi function ke do run.
- Dono deques aapas me baat nahi karte. Har ek sirf "`left..r` ka max (ya min)" batata hai. `left` kahan hai ye two pointers tay karte hain.
- Sikodne wale loop me `left` ke har step par zyada se zyada ek deque pop karta hai, aur aksar koi nahi: jab nikalne wali reading na max thi na min, to wo bahut pehle back se pop ho chuki thi.

### Aam galtiyan

- Ginti ko 32-bit `int` me rakhna: saari readings steady hon to ginti `5000050000` hai.
- Sikodte waqt `while` ki jagah `if`: achaanak chhalaang ke baad shaky stretch phir bhi gin liya jaata hai.
- Front ko isliye pop karna kyunki uski **value** nikalne wali reading ke barabar hai: front usi value wali baad ki reading ho sakti hai.
- `r − left + 1` ki jagah har right end par 1 jodna.
- `r` ko do me se ek deque me push karna bhool jaana. Tab test purana max ya min padhta hai aur shaky stretch rakh leta hai.
- Stretch phir steady hone par `left` ko peeche le jaana: `left` sirf aage jaana chahiye, warna run `O(n^2)` ban jaata hai aur stretches do baar bhi ginta hai.
- Har start se stretch badhana: sahi, par shaant supply par `O(n^2)`.

Formula se do checks kisi bhi random testing se pehle karne layak hain, kyunki unhe brute force bilkul nahi chahiye:

- `d = 1000` (ya poori list ke spread jitna koi bhi `d`) par jawab theek `n(n + 1) / 2` hona chahiye. `n = 10^5` par wo `5000050000` hai. Agar tumhara program negative number ya `705082704` print kare, to ginti 32 bits me ghoom gayi hai.
- `d = 0` par jawab barabar readings ke runs par `L(L + 1) / 2` ka sum hona chahiye. `230 230 231 230 230` me runs ki lambai 2, 1 aur 2 hai, to `3 + 1 + 3 = 7`, doosra sample.

Teesra, mota check: jawab hamesha `n` aur `n(n + 1) / 2` ke beech hai. Is range ke bahar ki ginti ka matlab ginti wali line me bug hai, deques me nahi.

Kitna pakka ho sakte hain? Brute force ke saath ek **stress test**: hazaaron random lists jinme 12 tak readings, values 0 se 3 tak (bahut ties, taaki pop-by-value bug dikhe) aur `d` 0 se 3 tak, saath me zigzags aur dheemi chadhaai. `if` bug, pop-by-value bug aur ek-ginne wala bug sab pehle sau tests me dikh jaate hain.

### Hamare tests kaunse edge cases check karte hain

Ek reading; `d = 0` aur `d = 1` ke saath do alag readings; sabse bada `d` aur reading; `d = 0` aur `n = 10^5` ke saath saari barabar readings (ginti `5000050000`); har stretch steady; sirf singles steady; `d` ke theek andar aur theek bahar zigzag; dheemi chadhaai; do shaant runs ke beech ek spike; ek dohrayi oonchi value ke baad giraavat; achaanak chhalaang jahan `left` ek saath kai steps chalta hai; `10^5` readings ki shaant supplies, jahan har start se badhane me time khatam ho jaata hai.

### Interview follow-ups

- "Ginti ki jagah sabse lamba steady stretch lautao." Wahi loop, sum ki jagah `max(r − left + 1)` rakho. Ye lesson ki calm-stretch samasya hai.
- "Aise stretches gino jahan max − min ≤ `d` **aur** lambai kam se kam `L` ho." Har `r` ke liye achhe left ends `left..r − L + 1` hain; `max(0, r − L + 1 − left + 1)` jodo.
- "Alag `d` wali kai queries." Ginti `d` ke saath sirf badhti hai. Kam alag `d` values ho to har value ke liye loop ek baar chalao; bahut hon to queries sort karo aur socho ki padosiyon ke beech kya badalta hai, ya upar wali "theek `d` ki ginti" trick lo.
- "Readings live aati hain, aur har ek ke baad ab tak ki ginti print karo." Hamara loop pehle se online chalta hai: `r` process karne ke baad `total` `0..r` ke andar ke steady stretches ki ginti hai.
- "Fark ki jagah ratio max / min ≤ 2 lo." Chaabi wala gun ab bhi sach hai (stretch sikodne se max aur min dono sirf behtar hote hain), to wahi two pointers aur deques alag test ke saath chalte hain.
- "Readings ek circle banati hain (logger din bhar chalta hai, aur aakhri minute pehle ke paas hai)." List do baar copy karo, wahi loop chalao, aur sirf wo stretches gino jinki lambai zyada se zyada `n` ho aur jo doosri copy me khatam hon; deques nahi badalte.
- "Zyada se zyada `S` sum wale stretches gino, values non-negative." Ye bhi two pointers, par deques ki jagah running sum, kyunki sum ko un-add kar sakte hain.

**Reflection naye idea ko purane se jodta hai: lesson ka calm stretch max − min ≤ d wali sabse lambi window rakhta tha, aur "sabse lambi" ko "kitni" me badalne me sirf ek badlaav lagta hai, max lene ki jagah r − left + 1 jodna, kyunki r par khatam hone wala har steady stretch usi sabse lambi window ke andar shuru hota hai.**
