## Samasya

**Har order ko printer par `a[i]` minute aur phir packing table par `b[i]` minute chahiye. Har station ek waqt me ek order sambhaalta hai, aur dono orders ko ek hi kram me sambhaalte hain. Wo kram aisa chuno ki aakhri order jitna jaldi ho sake pack ho, aur wo minute print karo.**

```text
Input      Output
1          21
4
5 9
4 1
8 5
1 2
```

Orders ko is kram me bhejo: `(1, 2)`, `(5, 9)`, `(8, 5)`, `(4, 1)`. Printer unhe minute 1, 6, 14 aur 18 par khatam karta hai. Table unhe 3, 15, 20 aur 21 par khatam karti hai. Koi kram 21 se behtar nahi; sabse chhota print pehle karne se 24 par khatam hota hai.

## Samasya samjho

Seedhe code par mat koodo. Har order ke do numbers hon to unme se kisi ek se, ya unke farak se, sort karke ummeed karne ka mann karta hai. Ye wahi classic case hai jahan ek ke siva har seedhi key fail hoti hai, aur wo ek key dhyaan se kiye swap se aati hai. Agar pehle ek system se problem samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me poochho: "kya doosra station orders ko pehle se alag kram me le sakta hai?" Yahan jawab nahi hai: ek dher, ek kram. (Pata chalta hai ki allow karne se bhi madad nahi hoti, par poochhna dikhata hai ki tum do stations dekh rahe ho.)

Statement ko uske **key parts** me todte hain:

- **Line me** do stations: pehle **printer**, phir **table**.
- Order `i` ko **`a[i]`** minute printing aur phir **`b[i]`** minute packing chahiye.
- Har station **ek waqt me ek order** karta hai, bina todhe.
- Order **print hone ke baad hi** pack ho sakta hai.
- **Dono stations ek hi kram** use karte hain, jo hum chunte hain.
- Hume **wo sabse pehla minute chahiye jab table aakhri order khatam kare**.
- `t` fests, har ek alag.

Kisi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```python
def fastest_finish(print_time, pack_time):
    # print_time[i]: minutes order i needs at the printer
    # pack_time[i]:  minutes order i needs at the packing table
    # return:        the earliest minute at which every order is packed
    ...
```

Body abhi nahi pata. Par itna pata hai ki ise ek fest milta hai aur ye ek number lautata hai.

### Input ke baare me sawaal

- Kitne orders? **1 se `10^5`**, aur poori file me `10^5`.
- Kya wo sorted hain? **Nahi.**
- Kya `a[i] = b[i]` ho sakta hai? **Haan.** Kya do orders barabar ho sakte hain? **Haan.**
- Numbers kitne bade? Har ek **`10^9`** minute tak.

### Stations ke baare me sawaal

- Kya printer kabhi intezaar karta hai? **Nahi.** Use table se kuch nahi chahiye, to wo orders lagataar print karta hai, aur `k`-va order `a[1] + ... + a[k]` par khatam karta hai (hamare chune kram me).
- Kya table kabhi intezaar karti hai? **Haan.** Use order ke print hone tak rukna padta hai. To table order `k` ko `max(table finish of order k - 1, printer finish of order k) + b[k]` par khatam karti hai.
- Kya jawab kam se kam `sum of a + (the b of the last order)` hai? **Haan**, aur kam se kam `(the a of the first order) + sum of b` bhi: table pehle print ke khatam hone se pehle shuru nahi ho sakti.

### Tareeke ke baare me sawaal

- Kya har kram aazma sakte hain? **Sahi, par `n!` kram**, lagbhag 10 orders ke baad bekaar.
- Kya sort kar sakte hain? **Haan.** Orders ek set hain; kram hum chunte hain. Sawaal bas ye hai ki **kis cheez se**.
- Kya sort key dhoondhne ka koi surakshit tareeka hai? **Haan**: do padosiyon ko swap karo, nikaalo kya badalta hai, aur niyam padh lo. Humne ye parathon aur project files ke liye kiya.
- Kya jawab "`b` ka jod plus table ke khaali khade rehne ka time" hai? **Haan**, aur ye nazariya kaam ka hai: table hamesha theek `sum of b` minute pack karti hai, to sabse achha kram wo hai jo table ko **sabse kam intezaar** karaaye.

### Output ke baare me sawaal

- Har fest ek number. Ye `10^5 · 10^9 + 10^9`, lagbhag `10^14` tak, ya dono jod milakar lagbhag `2 · 10^14` tak ja sakta hai. **64 bits lo.**
- Kai kram sabse achhe ho sakte hain; hum sirf minute print karte hain.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Do ki jagah line me teen stations hon, to koi aisa seedha niyam nahi pata jo hamesha sabse achha ho, aur problem bahut mushkil ho jaati hai. Do khaas hai.

Ab hum input aur output samajh gaye. Chalo hal ki taraf badhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
(3, 3)              ->  6
```

**Kyun ye example?** Ek order: print 3, pack 3, 6 par khatam. Hamara code `n = 1` sambhaale.

```text
(1, 2) (2, 4)       ->  7
```

**Kyun ye example?** Ye lubhaane wali key "print minus pack, sabse chhota pehle" todta hai. Yahan `1 - 2 = -1` aur `2 - 4 = -2`, to wo key `(2, 4)` pehle rakhti hai: 2 tak print, 6 tak pack; phir `(1, 2)` 3 tak print, 8 tak pack. Doosra kram: `(1, 2)` 1 tak print, 3 tak pack; `(2, 4)` 3 tak print, 7 tak pack. To 7, 8 ko harata hai.

```text
(2, 1) (3, 2)       ->  6
```

**Kyun ye example?** Ye "sabse chhota print pehle" todta hai. Wo niyam `(2, 1)` pehle bhejta hai: 2 tak print, 3 tak pack; phir `(3, 2)` 5 tak print, 7 tak pack. Doosri tarah: `(3, 2)` 3 tak print, 5 tak pack; `(2, 1)` 5 tak print, 6 tak pack. Jab order jaldi pack hota hai, to use **der se** jaana chahiye, uska print time kuch bhi ho.

```text
(4, 1) (1, 4)       ->  6
```

**Kyun ye example?** Ye idea ko sabse saaf roop me dikhata hai. Jaldi print aur lambe pack wala order pehle rakho: `(1, 4)` 1 tak print hota hai, aur table 1 se 5 tak us par kaam karti hai jab printer 1 se 5 tak `(4, 1)` karta hai; phir `(4, 1)` 5 se 6 tak pack hota hai. Ulti tarah, table shuru me 4 minute khaali baithti hai aur kaam 9 par khatam hota hai.

Haath se chalane ke liye hum pehla sample lenge, `(5, 9) (4, 1) (8, 5) (1, 2)`. Isme dono tarah ke orders hain (pack se jaldi print, aur ulta), aur chaar seedhe niyam is par chaar alag jawab dete hain: 24, 23, 22 aur sabse achha, 21.

Kuch observations:

- **Printer** kabhi khaali nahi baithta. Uske khatam hone ke time sirf `a` values ke kram par nirbhar hain.
- **Table** sirf tab khaali baithti hai jab wo printer ka intezaar kare. Table ka khaali time barbaad time hai, to hum chahte hain ki table ko kaam **jaldi** mile aur **milta rahe**.
- **Chhote print** wala order table tak jaldi pahunchta hai: **shuru** me achha.
- **Chhote pack** wala order table ko jaldi khaali karta hai: **ant** me achha, kyunki aakhri print ke baad bhi table ko aakhri order pack karna hota hai.

### Brute force

Index 0 se shuru karte hain, jaise kaagaz par. `n` orders ke `n!` kram hain (dohre shabd se bachne ke liye unhe **sequences** kehte hain). Har sequence ke liye do clocks chalao:

```python
best = None
for seq in permutations(orders):
    printer = 0
    packer = 0
    for a, b in seq:
        printer += a
        packer = max(packer, printer) + b
    if best is None or packer < best:
        best = packer
```

Pehle sample ke kuch sequences haath se chalate hain. Orders ko `A = (5, 9)`, `B = (4, 1)`, `C = (8, 5)`, `D = (1, 2)` kehte hain.

```text
seq A B C D:  printer 5, 9, 17, 18    table 14, 15, 22, 24   -> 24
seq D B A C:  printer 1, 5, 10, 18    table 3, 6, 19, 24     -> 24
seq D A C B:  printer 1, 6, 14, 18    table 3, 15, 20, 21    -> 21
```

Aakhri sequence 21 deta hai, aur saare 24 sequences aazmane se pakka hota hai ki 21 sabse achha hai. Us sequence me table dekho: `D` ke baad wo sirf minute 6 tak rukti hai, jab `A` print hota hai, aur uske baad kabhi nahi rukti.

Ye hamara `solutions/brute.py` hai, aur bade inputs par yahi code hamara TLE solution `solutions/wrong-try-orders.py` hai: sahi, par `n!` phat jaata hai. 10 orders 3628800 sequences dete hain; 30000 orders kisi bhi computer ke bas ke bahar hain.

Ab **complexity ke dabbe** dekhte hain:

- `O(n log n)`: sahi key se sort, phir clocks ek baar. Badhiya, agar key ho.
- `O(n)`: bina sort. Mushkil lagta hai: sequence maayne rakhta hai, aur input kisi kram me nahi.
- `O(n! · n)`: jo abhi hamare paas hai.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. "Chhota print shuru me achha, chhota pack ant me achha" hi key ka beej hai.

### Optimal

Pehle natural keys aazmate hain, aur har ek ko brute force se jaanchte hain.

**Galat raasta 1: "sabse chhota print pehle".** Ye table ko jitna jaldi ho sake kaam deta hai. Ise `(2, 1) (3, 2)` par chalao: ye `(2, 1)` pehle print karta hai aur 7 par khatam hota hai. **Lekin ye galat jawab hai!** Jawab 6 hai. Ant me chhota pack shuru me chhote print se zyada maayne rakhta hai.

**Galat raasta 2: "print minus pack, sabse chhota pehle".** Ye wahi key hai jo lesson me students ko do halls me baant-ti hai, aur dono numbers pakadti lagti hai. Ise `(1, 2) (2, 4)` par chalao: farak -1 aur -2 hain, to `(2, 4)` pehle jaata hai, aur 8 par khatam hota hai. **Lekin ye bhi galat jawab hai!** Jawab 7 hai. Farak batata hai ki order table ki kitni "madad" karta hai, par kab, ye nahi.

**Galat raasta 3: "sabse lamba pack pehle".** Ye table ko bade kaam jaldi deta hai. Ise `(1, 2) (2, 3)` par chalao: `(2, 3)` pehle 7 par khatam; `(1, 2)` pehle 6 par. **Phir galat.**

Hamare auzaar ke thaile ke liye seekh: **do numbers ke saath key ka andaaza sikka uchhaalna hai. Key ko do padosiyon ke swap se nikaalo.**

To swap karte hain. Do orders `i` aur `j` lo jo bagal me hain, `i` theek `j` se pehle. Jodi shuru hote waqt printer minute `P` par aur table minute `Q` par khaali hai (`Q ≥ P` ke saath, ya table khaali ho sakti hai; farak nahi padta). Jodi ke baad **printer** dono sequences me `P + a[i] + a[j]` par khaali hai. To sirf **table** ka khatam hone ka time badal sakta hai. Use nikaalte hain.

`i` pehle ho to table `j` ko kaam ki teen "chains" me sabse badi par khatam karti hai:

```text
Q + b[i] + b[j]                   the table was busy, then packs both
P + a[i] + b[i] + b[j]            i is printed, then both are packed
P + a[i] + a[j] + b[j]            both are printed, then j is packed
```

`j` pehle ho to:

```text
Q + b[j] + b[i]
P + a[j] + b[j] + b[i]
P + a[j] + a[i] + b[i]
```

Pehli line dono me same hai. Baaki do lines me common hissa `P + a[i] + a[j] + b[i] + b[j]` ghatao. `i` pehle ho to bachta hai `max(-a[j], -b[i])`, jo `-min(a[j], b[i])` hai. `j` pehle ho to bachta hai `-min(a[i], b[j])`.

Bharosa karne se pehle formula ko numbers par jaanchte hain. `(1, 2)` aur `(2, 4)` lo, `P = Q = 0` ke saath. `(1, 2)` pehle ho to teen chains hain `0 + 2 + 4 = 6`, `0 + 1 + 2 + 4 = 7` aur `0 + 1 + 2 + 4 = 7`: table 7 par khatam karti hai, hamare haath ke run jaisa. `(2, 4)` pehle ho to wo hain `4 + 2 = 6`, `2 + 4 + 2 = 8` aur `2 + 1 + 2 = 5`: table 8 par khatam karti hai. Aur niyam kehta hai `min(1, 4) = 1 ≤ min(2, 2) = 2`, to `(1, 2)` pehle kam se kam utna achha hai. Mel khata hai.

To **`i` pehle, `j` pehle jitna achha hai jab `min(a[i], b[j]) ≤ min(a[j], b[i])`**. Ye swap ka niyam hai, aur line me do stations ke liye ek mashhoor nateeja hai jise **Johnson's rule** kehte hain.

Is roop me ise lagana aasan hai:

1. **Group 1**: `a < b` wale orders (jo pack se jaldi print hote hain). Inhe **pehle** rakho, **`a` ke badhte kram** me.
2. **Group 2**: `a ≥ b` wale orders. Inhe **baad me** rakho, **`b` ke ghat-te kram** me.

Ye sorted sequence har padosi jodi `i` phir `j` ke liye swap niyam kyun maanta hai? Teen cases:

- **Dono group 1 me, `a[i] ≤ a[j]`.** `min(a[i], b[j]) ≤ a[i]`. Aur `a[i] ≤ a[j]` aur `a[i] < b[i]`, to `a[i] ≤ min(a[j], b[i])`. Niyam chalta hai.
- **Dono group 2 me, `b[i] ≥ b[j]`.** `min(a[i], b[j]) ≤ b[j]`. Aur `b[j] ≤ b[i]` aur `b[j] ≤ a[j]`, to `b[j] ≤ min(a[j], b[i])`. Niyam chalta hai.
- **`i` group 1 me, `j` group 2 me.** `min(a[i], b[j])` zyada se zyada `a[i] < b[i]` hai aur zyada se zyada `b[j] ≤ a[j]`, to ye zyada se zyada `min(a[j], b[i])` hai. Niyam chalta hai.

Ab wahi aakhri kadam. Ek sabse achha sequence lo. Use Johnson ke sequence me bubble-sort karo: har kadam do aise padosiyon ko swap karta hai jo Johnson ke sequence ke hisaab se galat kram me hain, matlab baad wala pehle aana chahiye, aur teen cases ke hisaab se swap niyam kehta hai ki swap table ko kabhi der nahi karata. Printer par asar nahi. Aur jo table **pehle** (ya usi waqt) khaali ho wo kisi baad wale order ko kabhi der se khatam nahi karati. To Johnson ka sequence sabse achhe jitna achha hai: ye ek sabse achha sequence **hai**.

"Table pehle khaali hai" baaki ke liye hamesha achha kyun hai? Har baad wala order table par `max(table, printer) + b` par khatam hota hai. Agar `table` chhota ya barabar hai, to `max` chhota ya barabar hai, to ye order der se khatam nahi hota, aur usi tarah uske baad ka har order bhi. Swap printer clock ko chhoota hi nahi. To jo swap jodi ko table par der se khatam nahi karata wo **poore sequence** ko der se khatam nahi karata. Yahi chhota ek-taraf wala kadam ek local swap ko global jawab sabit karne deta hai.

Ek **recap**:

1. Orders baanto: `a < b` group 1 me, baaki group 2 me.
2. Group 1 `a` badhte kram me, phir group 2 `b` ghat-te kram me.
3. Clocks chalao: `printer += a`, `table = max(table, printer) + b`.

Ye raha pseudocode:

```text
front = orders with a < b, sorted by a ascending
back  = orders with a >= b, sorted by b descending
printer = 0, table = 0
for each order (a, b) in front then back:
    printer = printer + a
    table = max(table, printer) + b
return table
```

Pehle sample par haath se chalate hain, index 0 se. Group 1 (`a < b`): `(5, 9)` aur `(1, 2)`, `a` se sorted: `(1, 2) (5, 9)`. Group 2 (`a ≥ b`): `(4, 1)` aur `(8, 5)`, `b` ghat-te kram me: `(8, 5) (4, 1)`.

```text
order (1, 2):  printer 0 + 1 = 1     table max(0, 1) + 2 = 3
order (5, 9):  printer 1 + 5 = 6     table max(3, 6) + 9 = 15
order (8, 5):  printer 6 + 8 = 14    table max(15, 14) + 5 = 20
order (4, 1):  printer 14 + 4 = 18   table max(20, 18) + 1 = 21
answer: 21
```

Ye 21 hai, brute force jaisa hi. Table dekho: wo 3 se 6 tak `(5, 9)` ka intezaar karti hai, aur uske baad printer hamesha usse aage rehta hai, to wo phir kabhi nahi rukti. Johnson ka sequence table ko busy rakhta hai.

Ab `(1, 2) (2, 4)` chalate hain, farak wali key ka jaal. Dono group 1 me, `a` se sorted: `(1, 2) (2, 4)`.

```text
order (1, 2):  printer 1    table 3
order (2, 4):  printer 3    table 7
answer: 7
```

Aur `(2, 1) (3, 2)`, sabse chhota print pehle ka jaal. Dono group 2 me, `b` ghat-te kram me: `(3, 2) (2, 1)`.

```text
order (3, 2):  printer 3    table 5
order (2, 1):  printer 5    table 6
answer: 6
```

Aur `(1, 2) (2, 3)`, sabse lamba pack pehle ka jaal. Dono group 1 me, `a` se: `(1, 2) (2, 3)`.

```text
order (1, 2):  printer 1    table 3
order (2, 3):  printer 3    table 6
answer: 6
```

Aur `(4, 1) (1, 4)`, jahan groups hi saara kaam karte hain. `(1, 4)` group 1 me hai aur `(4, 1)` group 2 me, to sequence `(1, 4) (4, 1)` hai:

```text
order (1, 4):  printer 1    table 5
order (4, 1):  printer 5    table 6
answer: 6
```

Table sirf pehle minute rukti hai. Jab wo 4 minute `(1, 4)` pack karti hai, printer theek unhi 4 minute me `(4, 1)` khatam karta hai, aur aakhri pack 1 minute leta hai.

**Bacha masla #1: `a = b` wale orders.** Hum unhe group 2 me rakhte hain. Group 1 me rakhna bhi theek hota: aise order ke liye swap niyam dono tarah chalta hai. Koi bhi chunaav sahi hai jab tak ek sort ke andar har baar same ho.

**Bacha masla #2: table ka clock.** Table `max(table, printer) + b` par khatam karti hai, kabhi sirf `table + b` nahi (use print ka intezaar karna pad sakta hai) aur kabhi `printer + b` nahi (wo ab bhi pichhle order me busy ho sakti hai).

**Bacha masla #3: 64-bit clocks.** `10^9` minute ke teen orders ke baad dono clocks `2147483647` paar kar sakte hain. C aur C++ me `long long`, Java me `long` lo. JavaScript me yahan har value `2^53` se neeche rehti hai, to `Number` exact hai.

**Bacha masla #4: C me sort comparator.** Ek hi comparator ko group 1 ko group 2 se pehle rakhna hai, group 1 ko `a` badhte kram me aur group 2 ko `b` ghat-te kram me sort karna hai. Hamara C reference `johnson()` me theek yahi karta hai.

**Bacha masla #5: "dono stations par same kram".** Statement ise zaroori banata hai, par ye jaanna achha hai ki isme kuch nahi khota. Do stations ke liye ye jaani-maani baat hai ki koi sabse achha schedule dono ke liye ek sequence use karta hai: agar table do padosi orders ko print ke ulte kram me pack kare, to unhe table ke kram me print karna table ko kabhi der nahi karata, kyunki jo order table ko pehle chahiye wo tab jaldi taiyaar hota hai. To sequences par dhoondhna kaafi hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya group 1 **`a < b`** hai, **`a` badhte kram** me? Haan.
- Kya group 2 **`a ≥ b`** hai, **`b` ghat-te kram** me? Haan.
- Kya group 1 group 2 se **pehle** aata hai? Haan.
- Kya table ka clock **`max(table, printer) + b`** hai? Haan.
- Kya dono clocks **64-bit** hain? Haan.
- Kya ek order chalta hai? Haan: `a + b`.

[[code-tabs]]

> **Note:** Dekho loop kitna chhota hai: do clocks aur ek `max`. Asli kaam do padosiyon ka swap tha, kaam ki teen chains ki tarah likha hua. Uljha dikha, par lagbhag sab cancel ho gaya, aur jo bacha wo ek saaf niyam tha. Padosi swaps aksar yahi karte hain.

> **Note:** Yahan teen sambhav lagne wali keys sirf do orders wale examples par fail hui. Jab bhi greedy ko key chahiye, use bharosa karne se pehle chhote orders ki saari jodiyon par brute force se test karo. 1 se 5 tak numbers wale do orders sirf 625 cases hain, aur unhone is editorial ka har counter-example dhoondh liya.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain, Johnson ke sequence me. Har order print hota hai, phir jaise hi order aur table dono taiyaar hon, pack hota hai.

[[visual:tshirt-dry-run]]

### Time complexity kya hai?

Baantna aur sort karna `O(n log n)` leta hai. Clocks chalana `O(n)` hai. Time complexity har fest `O(n log n)` hai, aur poori file par `O(N log N)` jahan `N ≤ 10^5`, brute force ke `n!` ke saamne.

### Space complexity kya hai?

Do groups aur sequence: `O(n)`. Clocks do numbers hain.

### Dilchasp observations

- Printer ke khatam hone ke time is par nirbhar nahi ki packing kaise bunti hai: sirf **table** jawab tay karti hai. Isiliye swap ne sirf table ke time milaaye.
- Johnson ka niyam ek kahani jaisa padhta hai: un orders se shuru karo jo table tak jaldi pahunchte hain aur use bahut kaam dete hain (chhota print, lamba pack); un orders par khatam karo jo table ko jaldi chhodte hain (chhota pack).
- Key har order ka ek number **nahi** hai. Ye do orders ko milane wala niyam hai, `min(a[i], b[j])` banaam `min(a[j], b[i])`, jo do groups me baant kar sort ban jaata hai.
- Paratha problem me pehla station ek shared tawa tha aur doosra kadam saath-saath chalta tha; wahan sabse achhi key akela doosra kadam thi, sabse lamba pehle. Yahan doosra kadam bhi shared station hai, aur key ko dono numbers chahiye. Setting me ek badlaav, alag niyam.
- Khaali time ginna jawab samjhana aasan banata hai: pehle sample me table `9 + 1 + 5 + 2 = 17` minute pack karti hai aur 4 minute rukti hai (0 se 1 aur 3 se 6), aur `17 + 4 = 21`. Har doosra sequence table ko zyada rukaata hai.
- Agar saare orders `a < b` wale hote, to jawab bas `a` se sort hota; agar saare `a ≥ b` wale, to `b` ghat-te kram se. Do groups ek hi idea ke do aadhe hain.

### Aam galtiyan

- **Sabse chhota print pehle.** Hamare `mixed` tests jaldi-print aur jaldi-pack orders milaate hain.
- **Farak wali key `a - b`.** Hamare `ratio` tests `(1, 2) (2, 4)` jaisi jodiyon se bhare hain.
- **Group 2 `b` badhte kram me.** Jo orders sabse jaldi pack hote hain unhe **aakhir me** jaana chahiye, to group 2 `b` **ghat-te** kram me hai.
- **`max` bhoolna.** `table + b` printer ka intezaar nazarandaaz karta hai; `printer + b` table ka intezaar.
- **`int` clocks.** Hamare boundary test me `10^9` minute ke teen orders hain.
- **Fests ke beech clocks reset na karna.** Doosra fest pehle fest ke khatam hone ke minute se shuru hota.
- **Group 2 ko group 1 se pehle rakhna.** Jaldi pack hone wale orders pehle aa jaate aur din ke ant me table khaali chhodte.
- **Saare sequences aazmana.** Sahi, par 15 orders bhi bahut zyada hain.

### Hamare tests kaunse edge cases dekhte hain

Ek order, do barabar orders, sabse badi values jisme clocks `2147483647` paar karte hain, chhota print bahut lamba pack banaam ulta, teen jaal `(1, 2) (2, 4)`, `(2, 1) (3, 2)` aur `(1, 2) (2, 3)`, `a = b` wale orders, ek fest jisme har order group 1 me hai, ek jisme har order group 2 me hai, aur ek file me `2000` chhote fests.

### Interview follow-ups

- "Sequence print karo." Group 1 phir group 2, indices ki tarah lautao.
- "Table orders ko print ke kram se alag kram me pack kar sakti hai." Do stations ke liye isse kabhi madad nahi hoti: koi sabse achha schedule dono par same kram use karta hai. Johnson ka niyam hi jawab rehta hai.
- "Line me teen stations hain." Problem aam taur par mushkil ho jaati hai. Achha jawab batata hai ki Johnson ka niyam sirf khaas cases me badhta hai, aur baaki ke liye brute force ya heuristic deta hai.
- "Do printers aur ek table hai." Ab ye alag, mushkil problem hai; design se pehle limits poochho.
- "Har order ki ek deadline bhi hai." Tab sawaal "jaldi khatam karo" se "time par khatam karo" ban jaata hai, aur Johnson ka niyam iska jawab nahi deta; poochho ki theek kya kam karna hai.
- "Printer ko har order se pehle screen set karne me 2 minute lagte hain." Tab har order ko printer par bas `a + 2` minute chahiye. Har `a` ko `a + 2` se badlo aur naye numbers par Johnson ka niyam lagao: groups badal sakte hain, kyunki `a < b` wala order `a + 2 ≥ b` wala ban sakta hai.
- "Kuch orders doosron se pehle print hone chahiye." Precedence constraints seedha sort tod dete hain; imaandaar jawab ye hai ki problem badal jaati hai, aur chhote sets par DP chahiye ho sakta hai.

**Reflection naye idea ko purane se jodta hai: do padosiyon ko swap karo, likho kya badalta hai, aur algebra ko key dene do; line me do stations ke liye ye Johnson ka niyam deta hai, wahi exchange argument jisne lesson me ratio key aur farak key di thi, par is baar jawab jodiyon ka niyam hai, jo do groups ke saath sort ban jaata hai.**
