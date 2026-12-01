## Samasya

**`n` students heights `h` ke saath ek row me khade hain. Baar-baar, sabse kam height fark wale do padosi (tie par sabse left wala pair) row se nikalte hain, aur row sikud kar jud jaati hai. Pairs ko bante order me print karo, 1 se student numbers ki tarah, chhota pehle. `10^5` students tak.**

```text
Input                          Output
7                              1 2
150 152 149 160 158 161 151    4 5
                               6 7
```

Padosi fark `2 3 11 2 3 10` hain. Do pairs ka fark 2 hai; sabse left wala, students 1 aur 2, pehle jaata hai. Phir students 4 aur 5 (fark 2). Ab students 3 aur 6 padosi hain, fark `|149 − 161| = 12` ke saath, aur students 6 aur 7 ka fark 10 hai, to 6 aur 7 agle jaate hain. Student 3 akela reh jaata hai.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai, to pehle pata lagate hain ki ye kis tarah ki problem hai. Do cheezein baar-baar hoti hain: hume badalte values ke set (padosi fark) ka **sabse chhota** chahiye, aur hum row ke **beech se hatate** hain, jisse naye padosi bante hain. "Badalte set ka sabse chhota" ek **heap** hai. "Beech se hatao aur dono taraf jodo" ek **linked list** hai. Problem ko dono ek saath chahiye, plus un heap entries ko nazar-andaaz karne ka tareeka jo ab sach nahi. Teeno idea akele mushkil nahi; hunar ye dekhna hai ki problem inhi se bani hai.

> **Note:** Interview me har "baar-baar best padosi pair hatao" wale sawaal par pehle poochho: "hatane ke baad kaunse pairs naye hain?", "ties kaise tootte hain?" aur "process kab rukti hai?". Yahan: theek ek naya pair (gap ke dono taraf), sabse left pair, aur jab do se kam students bachein.

Statement ko uske **key parts** me todte hain:

- Row apna **order** rakhti hai. Students sirf nikalte hain; koi hilta ya judta nahi.
- **Pair** do aise students hain jo **abhi ki row me** padosi hain.
- Har round **sabse kam** height fark wala pair leta hai; tie par **sabse left** wala.
- Pair **nikalta** hai, aur gap ke dono taraf ke students **padosi** ban jaate hain.
- Jab **do se kam** students bachte hain, hum rukte hain. Odd `n` me ek student kabhi print nahi hota.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def partner_pairs(h):
    # h[i]: height of the student at place i (from 0)
    # return the pairs (i, j), numbered from 1, i < j, in the order they are formed
    ...
```

Andar kya jaayega, abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitne students? **2 se `10^5`.**
- Kitne lambe? **1 se `10^6` centimetres.** Fark aaram se int me aate hain.
- Kya heights repeat ho sakti hain? **Haan**, to 0 ke fark aur ties aam hain.

### Method ke baare me sawaal

- Kya har pair se pehle poori row scan kar sakte hain? **Sahi hai, par slow.** `n / 2` rounds hain, aur har scan `n` tak ka hai: lagbhag `2.5 · 10^9` steps.
- Ek round me kya badalta hai? **Bahut thoda.** Do students nikalte hain. Jo pairs unhe use karte the (zyada se zyada teen: pair ke left wala, khud pair, pair ke right wala) khatam hote hain, aur gap ke paar **ek** naya pair paida hota hai.
- To kya saare abhi ke pairs heap me rakh kar sirf badalne wale kuch ko update kar sakte hain? **Haan**, par heap apne beech se entry nahi hata sakta. Iski jagah hum mari entries heap me chhod dete hain aur jab wo top par aayein to unhe **skip** karte hain. Yahi **lazy deletion** hai.

### Output ke baare me sawaal

- Kitni lines? **`⌊n / 2⌋`**, har pair ki ek.
- Kis order me? **Jis order me pairs bante hain.** Line ke andar chhota number pehle; pair ka left student hamesha chhote number wala hai, kyunki row apna order rakhti hai.

### Kaunsa tool aur kyun

Clue tha "baar-baar best padosi pair lo, aur row sikud kar judti hai". Badalte set ka best wala hissa `(difference, left place)` se keyed **min-heap** hai: left place ties todta hai, kyunki row kabhi apna order nahi badalti, to "sabse left" ka matlab "sabse chhota left index". Sikud kar judne wala hissa `prv` aur `nxt` arrays wali **doubly linked list** hai, taaki naye padosi `O(1)` me mil jaayein. Aur heap ko **lazy deletion** imaandaar rakhta hai: entry tabhi valid hai jab uske dono students row me hon. Tool hai **linked list plus lazy deletion wala heap**.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
heights 10 20 21 30 12 11            ->  2 3, 5 6, 1 4
```

**Kyun ye example?** Ye doosra sample hai. Do pairs ka fark 1 hai: students 2 aur 3 (`20, 21`) aur students 5 aur 6 (`12, 11`). Sabse left jeetta hai, to 2 aur 3 pehle jaate hain. Phir 5 aur 6. Ab students 1 aur 4 padosi hain (`10, 30`), aur wo aakhir me jaate hain. Jo solution **naye padosi pair** ko kabhi heap me nahi daalta, uske paas 1 aur 4 ki entry nahi, aur wo khatam nahi kar sakta.

```text
heights 5 5 5 5                      ->  1 2, 3 4
```

**Kyun ye example?** Har fark 0 hai. Har baar sabse left pair jeetna chahiye: pehle 1 aur 2, phir 3 aur 4. Jo solution ties ko **sabse right** pair se todta hai wo pehle `3 4` print karta hai.

```text
heights 1 2 100 101                  ->  1 2, 3 4
```

**Kyun ye example?** Dono pairs ka fark 1 hai, aur wo ek doosre ko chhoote nahi. `1 2` nikalne ke baad heap me ab bhi students 2 aur 3 ki entry (fark 98) hai. Wo entry **stale** hai: student 2 nikal chuka, aur jab wo upar aaye to use skip karna chahiye. Aur loop tab rukna chahiye jab do se kam students bachein, heap khaali hone par nahi: stale entries ab bhi andar intezaar kar sakti hain.

```text
heights 1 3 6 10 15 21 ...           (rising, with growing gaps)
```

**Kyun ye example?** Badhti row par jahan gaps badhte jaate hain, sabse paas wala pair hamesha bilkul left me hai, aur har scan pehle baaki poori row chalta hai. Scanning solution lagbhag `n^2 / 4` steps karta hai, jabki heap solution har round me sirf ek valid entry aur beech me kuch stale entries pop karta hai.

Jo dikha wo likh lete hain:

- Abhi ke padosiyon ka har pair heap me hai, kuch **stale** entries ke saath.
- Entry `(d, l, r)` tabhi **valid** hai jab `l` aur `r` dono row me hon. Kyunki koi kabhi insert nahi hota, jo do students padosi the aur dono ab bhi maujood hain wo **ab bhi padosi** hain: entry bante waqt unke beech koi nahi tha, aur koi kabhi aa nahi sakta.
- To sabse chhoti **valid** entry theek wahi pair hai jo teacher chunti hain: uska fark sabse kam hai, aur barabar farkon me sabse chhota left index, jo sabse left pair hai.
- Jab pair `(l, r)` nikalta hai, `p = prv[l]` aur `q = nxt[r]` lo. Entries `(p, l)` aur `(r, q)` stale ho jaati hain (unke students nikle), aur naya pair `(p, q)` push hota hai, agar dono maujood hon.

### Brute force

Pehla sahi idea kahani ko follow karta hai: har pair se pehle poori row chalo aur best padosi dhoondho.

```python
def partner_pairs(h):
    row = list(range(len(h)))
    pairs = []
    while len(row) >= 2:
        j = min(range(len(row) - 1), key=lambda t: (abs(h[row[t + 1]] - h[row[t]]), t))
        pairs.append((row[j] + 1, row[j + 1] + 1))
        del row[j:j + 2]            # the row closes up
    return pairs
```

Ye saaf taur par sahi hai. Par har round `n` tak padosi scan karta hai, aur Python list ke beech se hatana bhi `O(n)` hai. `5 · 10^4` rounds ke saath ye lagbhag `2.5 · 10^9` steps hain. Linked list, jo hatana `O(1)` banati hai, bhi har round poori row scan karti hai. Ye hamara **wrong turn** hai: humne sasta hissa (hatana) theek kiya par mehenga hissa (minimum ko shuru se dobara dhoondhna) rakha. Seekh: agar ek round sirf `O(1)` values badle, to minimum heap me rakho aur sirf unhi values ko chhuo.

### Optimal

```text
prv[i] = i - 1, nxt[i] = i + 1 (or -1 at the ends); alive[i] = True
heap = all (|h[i+1] - h[i]|, i, i + 1)
left_in_row = n
while left_in_row >= 2:
    (d, l, r) = pop the smallest entry
    if not (alive[l] and alive[r]): continue          # stale: skip it
    output (l + 1, r + 1)
    alive[l] = alive[r] = False; left_in_row -= 2
    p, q = prv[l], nxt[r]
    link p and q (nxt[p] = q, prv[q] = p, where they exist)
    if p and q both exist: push (|h[q] - h[p]|, p, q)  # the new neighbours
```

Jab tak do students bache hain, heap khaali kyun nahi hota? Har pal abhi ke padosiyon ke har pair ki heap me ek valid entry hai: pehle pairs shuru me push hue, aur har naya pair paida hote hi push hota hai. Agar do students bache hain, to wo padosi hain, to ek valid entry hai, aur pop karte-karte wo mil jaayegi.

Heap chhota kyun hai? Wo `n − 1` entries se shuru hota hai, aur har round zyada se zyada ek push karta hai. To usme kabhi lagbhag `1.5 n` se zyada entries nahi hoti, aur har entry zyada se zyada ek baar pop hoti hai.

Pehla sample haath se chalaate hain, index 0 se. Heights `150 152 149 160 158 161 151` jagah 0 se 6 par. Pehle heap me hai:

```text
(2, 0, 1)  (3, 1, 2)  (11, 2, 3)  (2, 3, 4)  (3, 4, 5)  (10, 5, 6)
```

| pop | valid? | action | row after |
|---|---|---|---|
| `(2, 0, 1)` | haan | pair `1 2`; `p = −1`, `q = 2`: koi naya pair nahi | 2 3 4 5 6 |
| `(2, 3, 4)` | haan | pair `4 5`; `p = 2`, `q = 5`: push `(12, 2, 5)` | 2 5 6 |
| `(3, 1, 2)` | nahi, 1 nikla | skip | 2 5 6 |
| `(3, 4, 5)` | nahi, 4 nikla | skip | 2 5 6 |
| `(10, 5, 6)` | haan | pair `6 7`; `p = 2`, `q = −1`: koi naya pair nahi | 2 |

Sirf jagah 2 (student 3) bachti hai, to loop rukta hai. Entries `(11, 2, 3)` aur `(12, 2, 5)` ab bhi heap me hain, aur ye theek hai: hum students ki ginti par rukte hain, heap par nahi. Output `1 2`, `4 5`, `6 7` hai.

Doosra pop dekho: fark 2 wali do entries `(2, 0, 1)` aur `(2, 3, 4)` hain, aur tuple order `0` ko `3` se pehle rakhta hai, to sabse left pair pehle aaya, theek jaisa niyam kehta hai.

### Linked list, tasveer me

Har pair nikalne ke baad pehle sample ki row ye hai, badalne wale links ke saath. Jagahein 0 se gini jaati hain.

```text
round        row (places)      links that change
start        0 1 2 3 4 5 6
after 1 2    2 3 4 5 6         prv[2] = -1
after 4 5    2 5 6             nxt[2] = 5, prv[5] = 2
after 6 7    2                 nxt[2] = -1
```

`1 2` nikalne ke baad `p = −1`, to sirf `prv[2]` badalta hai: jagah 2 row ka left end ban jaati hai. `4 5` nikalne ke baad `p = 2` aur `q = 5`, to `nxt[2] = 5` aur `prv[5] = 2`: gap band hota hai, aur naya pair `(2, 5)` heap me jaata hai. `6 7` ke baad jagah 2 akeli hai. Har round me do array writes hi sikudne ki poori keemat hain. Ise array ke beech se do items hatane se compare karo, jahan right ka har item khisakna chahiye: `10^5` students ke saath ye akele har round `10^5` moves tak hai.

### Kitni stale entries ho sakti hain?

Har round zyada se zyada do entries stale karta hai (nikalte pair ke har taraf ka pair) aur zyada se zyada ek nayi entry jodta hai. Pair khud pop hota hai, to stale nahi. Saare `n / 2` rounds me ye zyada se zyada `n` stale entries hain. Har ek ek baar pop hokar skip hoti hai, to saara skipping milakar `O(n log n)` hai, kaam ke kaam jitna. Lazy deletion ka yahi aam sauda hai: mari entries memory aur ek extra pop leti hain, par us kaam se zyada kabhi nahi jisne unhe banaya.

### "Sabse left" bas "sabse chhota left index" kyun hai

Niyam abhi ki row ki baat karta hai, par code original jagahein compare karta hai. Dono mel khaate hain kyunki row kabhi apna order nahi badalti: agar abhi ki row me pair A pair B ke left me hai, to A ke left student ki original jagah B ke left student se chhoti hai. Do alag valid pairs kabhi ek left student share nahi karte (har student ka ek right padosi hai), to tie-break khud kabhi tie nahi hota. Agar row reorder ho sakti (jaise students jagah badal sakte), to ye trick toot jaati, aur hume abhi ki position store karni padti.

### Doosra wrong turn: heap entries ko wahin update karna

Kuch log purani entries `(p, l)` aur `(r, q)` ko heap ke andar dhoondh kar hatane ki koshish karte hain, taaki heap saaf rahe. Binary heap "dhoondho aur hatao" `O(n)` se kam me support nahi karta. Lazy tareeka, unhe chhodna aur baad me skip karna, kuch extra nahi leta: har mari entry ek baar pop hokar phenk di jaati hai. Jab koi structure beech se hata na sake, poochho ki kya use hatana zaroori hai: aksar mari entries ko upar aane par pehchaan lena kaafi hai.

### Teesra wrong turn: sirf ek student check karna

Stale entry me kam se kam ek student nikal chuka hai. Sirf `alive[l]` check karna un entries ko miss karta hai jahan right student nikal gaya par left ab bhi hai. Pehle sample me `4 5` nikalne ke baad entry `(11, 2, 3)` me jagah 2 abhi hai aur jagah 3 ja chuki. Agar wo top par pahunchti, to left-only check use maan leta aur student 3 ko student 4 ke saath jodta, jo pehle hi nikal chuka. Hamare random tests aisi entries ko upar laate hain, aur dono ends check karne chahiye.

### Sorted set kyun nahi?

C++ me `(difference, left, right)` ka `set` koi bhi entry `O(log n)` me hata sakta hai, to lazy deletion ki zaroorat nahi: pair nikalne par uske bagal ki do entries erase karo aur nayi insert karo. Ye bhi achha solution hai, aur structure saaf rakhta hai. Heap version yahan isliye dikhaya gaya hai kyunki ye har language me ek jaisa chalta hai, Python aur JavaScript me bhi, jinki standard library me balanced tree nahi. Dono `O(n log n)` hain.

### Ye ek process hai, optimum nahi

Teacher ka niyam greedy hai: wo hamesha abhi ke sabse paas ke padosi leta hai. Ye saare pairs par sabse kam kul fark ka **wada nahi** karta. Heights `1 2 2 3` ke liye niyam pehle `2 2` leta hai (fark 0), phir `1 3` (fark 2): total 2. `1 2` aur `2 3` ko jodne se bhi yahan `1 + 1 = 2` total aata hai, par doosri rows me greedy total best pairing se bura ho sakta hai. Problem **process** maangti hai, to hum use imaandaari se simulate karte hain. Agar interviewer best total maange, to wo alag problem hai, aksar row par dynamic programming se hal hoti hai.

## Code likho

Code me plan:

1. Heights padho.
2. `prv`, `nxt`, `alive`, aur saare `n − 1` padosi pairs ka heap banao.
3. Jab tak kam se kam do students bache hain loop karo: pop, stale entries skip, valid pair output, use unlink, aur naya padosi pair push.
4. Pairs print karo, har line me ek.

Har language me kuch details zaroori hain:

- **Heap order**: `(difference, left place)`. Python me tuple `(d, l, r)` pehle se aise sort hota hai. C++ me `greater<>` ke saath `tuple<long long, int, int>` usi order ka min-heap deta hai. Java `long[]` entries par comparator use karta hai; C aur JavaScript `before` test wala chhota heap likhte hain.
- **Rukne ka niyam**: bache students gino, aur 2 se neeche ruko. Heap khaali hone par mat ruko, aur uske khaali hone par bharosa mat karo.
- **Unlinking**: `nxt[p] = q` tabhi set karo jab `p` ho, aur `prv[q] = p` tabhi jab `q` ho. Nayi entry tabhi push hoti hai jab dono hon.
- **Output** `5 · 10^4` lines ka ho sakta hai: use ek string me jama karke ek baar print karo.
- **Fark** zyada se zyada `10^6` hain, to koi bhi integer type chalega; references phir bhi 64-bit heights use karte hain taaki comparison code har jagah same rahe.

### Invariant, ek baar me

Har round ke baad teen baatein sach hain: (1) `prv` aur `nxt` theek abhi ki row batate hain; (2) abhi ke padosiyon ke har pair ki heap me sahi fark ke saath ek valid entry hai; (3) heap ki har invalid entry ka kam se kam ek student nikal chuka hai. Shuru me teeno sach hain. Ek round do students hatata hai, gap ke aas-paas links theek karta hai (1), ek naya pair push karta hai (2), aur jin entries ka student gaya wo invalid hoti hain, jo (3) hai. (2) aur (3) ki wajah se pop hui pehli valid entry sach me best pair hai.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garba-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- Do students: ek pair, `1 2`, unki heights jo bhi hon.
- Teen students: ek pair (paas wale padosi, ya tie par left pair), aur ek student bahar.
- Saari heights barabar: pairs `1 2`, `3 4`, `5 6`, ... left se, kyunki har tie sabse left pair ko jaata hai.
- Heights `1 2 100 101`: `1 2`, phir `3 4`.

### Doosra hand run: doosra sample

Heights `10 20 21 30 12 11`. Pehla heap: `(10, 0, 1)`, `(1, 1, 2)`, `(9, 2, 3)`, `(18, 3, 4)`, `(1, 4, 5)`.

| pop | valid? | action | row after |
|---|---|---|---|
| `(1, 1, 2)` | haan | pair `2 3`; `p = 0`, `q = 3`: push `(20, 0, 3)` | 0 3 4 5 |
| `(1, 4, 5)` | haan | pair `5 6`; `p = 3`, `q = −1`: koi naya pair nahi | 0 3 |
| `(9, 2, 3)` | nahi, 2 nikla | skip | 0 3 |
| `(10, 0, 1)` | nahi, 1 nikla | skip | 0 3 |
| `(18, 3, 4)` | nahi, 4 nikla | skip | 0 3 |
| `(20, 0, 3)` | haan | pair `1 4` | (khaali) |

Aakhri asli pair se pehle teen stale entries upar aayi, aur har ek turant phenk di gayi. Output `2 3`, `5 6`, `1 4` hai.

### Code ko khud test karna

1. Dono samples chalao.
2. List-scanning brute force likho aur use apne heap code se 13 tak students aur 20 tak heights (bahut ties) wali kuch sau random rows par compare karo.
3. Sirf do alag heights wali rows daalo, taaki ties har jagah hon, aur badi chhalaangon se alag paas-paas ke pairs wali rows, taaki bahut si entries stale hon aur skip karni padein.
4. Dheere badhti row par `10^5` students ka ek bada test banao: scanning version kai seconds chalta hai.

### Kitna fast kaafi hai?

| Method | Work for `n = 10^5` | Time |
|---|---|---|
| har round row scan | lagbhag `2.5 · 10^9` | seconds |
| linked list plus lazy heap | lagbhag `1.5 · 10^5` pushes aur pops | kuch ms |

### Contest me clue padhna

Kahani files merge karne, line par mozon ke jode banane, ya maala se moti hatane ki ho sakti hai. Jo sanket same rehte hain: **sequence me padosi**, **baar-baar best wala lo**, aur **hatane ke baad sequence judti hai**. Jab ye dikhein, socho "padosiyon ke liye linked list, best ke liye heap, marne wali entries ke liye lazy deletion". Yahi pattern bahut si greedy merging problems hal karta hai, aur sirf naye padosi ki entry nikaalne ka tareeka badalta hai. Agar sequence chhota hai (kuch sau items), to saada scan theek aur simple hai; heap apni jagah tabhi kamaata hai jab `n` bada ho.

### Time aur space

Time complexity **`O(n log n)`** hai: lagbhag `1.5 n` tak heap entries, har ek ek baar push aur pop, plus linked list par har round `O(1)` kaam. `prv`, `nxt`, `alive` aur heap ke liye extra space **`O(n)`** hai.

Scanning brute force `O(n^2)` hai.

### Observations

- **Heap best dhoondhta hai; linked list padosi rakhti hai.** Har structure ek kaam karta hai, aur dono milkar har round ko `O(log n)` banate hain.
- **Jab entries test ho sakein to lazy deletion kaafi hai.** Hum heap ke beech se kabhi nahi hatate; entry upar aane par use test karte hain.
- **Koi insertion nahi matlab zinda hona padosi hona hai.** Jo do students padosi the aur dono ab bhi maujood hain wo ab bhi padosi hain.
- **Asli state par ruko, helper par nahi.** Loop students ginta hai, kyunki heap me ab bhi mari entries ho sakti hain.
- **Ek round `O(1)` cheezein badalta hai.** Ye sanket hai ki sab kuch dobara nikaalna bekaar kaam hai.
- **Wahi simulate karo jo maanga gaya.** Niyam ek greedy process hai, optimal pairing nahi; code niyam ko, uske tie-break ke saath, follow karta hai aur statement se zyada chaalak banne ki koshish nahi karta.

### Aam galtiyan

- Hatane ke baad **naya padosi pair push karna bhoolna**.
- Pop hui entry ka **sirf ek student check karna**.
- **Ties ko sabse right pair se todna**, ya bilkul na todna.
- **Heap khaali hone par rukna**, ya aakhri pair ke baad khaali heap se pop karna.
- **Har round row scan karna**: sahi, par `O(n^2)`.

### Test kiye gaye edge cases

- `n = 2` aur `n = 3`; saari heights barabar; sirf do values.
- Rows jahan naya padosi pair hi agla best pair hai.
- Bahut alag heights se alag paas-paas ke pairs, to bahut si entries stale hoti hain.
- Badhti row par `10^5` students, jahan scanning bahut slow hai.

### Interview follow-ups

- **"Nikalne ki jagah pair average height wale ek student me mil jaata hai."** Tab ek naya node do ki jagah leta hai, do naye padosi pairs ke saath (uske left aur right), aur wahi structure chalta hai; entry tabhi valid hai jab uske dono nodes zinda hon.
- **"Sirf saare farkon ka total print karo."** Valid pops par `d` jodo; ye aaram se 64 bits me aata hai.
- **"Pairs koi bhi do students ho sakte hain, sirf padosi nahi."** Tab heights sort karo; sabse paas ka pair hamesha sorted order me padosi hota hai, aur problem sorted list par alag greedy ban jaati hai.
- **"Har pair ke liye wo round aur fark bhi print karo jisme wo bana."** Dono valid pop ke pal pata hain: round ab tak ke pairs ki ginti hai, aur fark `d` hai. Structure me kuch nahi badalta.
- **"Row ek circle hai."** Aakhri student ko pehle se jodo, wo pair bhi push karo, aur do se kam bachne par ruko; nayi saavdhaani sirf theek do students wala case hai, jo dono taraf padosi hain.

**Reflection: jab best padosi pair nikalta rahe aur row sikud kar jude, padosi linked list me, candidates heap me rakho, aur mari entries ko lazily skip karo; tab ek round sirf wahi chhoota hai jo sach me badla.**
