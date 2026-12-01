## Samasya

**Powder ke dher ek line me hain. Har round me sabse kam kul wale do padosi dheron ko (barabari par sabse baayen wala joda) unki jagah ek dher me jodo; round ka kharcha naya wazan hai. Ek dher bachne tak kul kharcha print karo. Ise `joinCost(w)` ke roop me likho.**

```text
Input        Output
5            32
3 1 4 1 5
```

`3 1 4 1 5` → `4 4 1 5` (kharcha 4) → `4 5 5` (kharcha 5) → `9 5` (kharcha 9) → `14` (kharcha 14). Kul `4 + 5 + 9 + 14 = 32`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan poochho "kya sirf padosi jude jaate hain?" (haan: ye "kahin ke bhi do sabse chhote jodo" nahi hai), "barabari kaun tay karta hai?" (sabse baayen joda) aur "kul kitna bada ho sakta hai?" (32 bits se aage).

Chalo statement ko uske **key hisson** me todte hain:

- Dher ek **line** banate hain; sirf **padosi** jud sakte hain.
- Har round **sabse kam kul** wala padosi joda chunta hai, barabari par **sabse baayen**.
- Naya dher dono ki **jagah** leta hai, to line ek chhoti hoti hai aur kram wahi rehta hai.
- Round ka **kharcha** naye dher ka wazan hai; hum saare kharchon ka **jod** print karte hain.
- `n` **100000** tak hai, wazan `10^6` tak.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long joinCost(vector<long long> val) {
    // returns the total cost of joining the row, round by round, into one heap
}
```

Andar ka hissa abhi nahi pata. Par statement ek process hai jise bilkul waise hi simulate karna hai, to kaam use tez simulate karna hai: `n − 1` rounds hain, aur har round poori line dekhne se bahut sasta hona chahiye.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Koi round nahi hota; jawab 0 hai.
- Kya wazan dohra sakte hain? **Haan**, aur tab jodon ke beech barabari aam hai.
- Kya line sorted hai? **Nahi.**
- Kya wazan positive hain? **Haan**, kam se kam 1 gram, to har judaai strictly bhaari dher banati hai aur har sum kam se kam 2 hai.

### Rounds ke baare me sawaal

- Kitne rounds? Theek `n − 1`: har ek do dheron ko ek banata hai.
- Judaai ke baad kaunse jode badalte hain? Naye dher ka uske **baayen** padosi ke saath joda, aur uske **daayen** padosi ke saath. Baaki sab jode waise hi rehte hain.
- Kaunse jode gayab hote hain? Jude hue dheron ko bahar se use karne wale do jode (baayan padosi baayen dher ke saath, daayan dher daayen padosi ke saath) do naye jodon se badal jaate hain; khud juda hua joda chala jaata hai.
- Kya judaai kabhi door ka joda badalti hai? **Nahi.** Do jagah baayen ka dher ab bhi usi daayen padosi aur usi wazan ke saath hai, to uska joda achhoota hai. Har judaai ek sthaniya badlav hai.

### Barabari ke baare me sawaal

- Kya do jodon ka kul same ho sakta hai? **Haan**, aksar, jaise `2 2 2`.
- Tab kaunsa juda jaata hai? **Sabse baayen** wala: jiska baayan dher abhi ki line me sabse baayen hai.
- Kya barabari ka niyam jawab badalta hai? Badal sakta hai: alag chunav agle round me kaunse dher hain ye badal deta hai. Niyam process ko, aur isliye jawab ko, ek hi banata hai.

### Output ke baare me sawaal

- Ek dher kitna bada ho sakta hai? `10^6` gram ke saare 100000 dher milakar: `10^11`. Ye pehle hi `2^31` paar karta hai.
- Kul kitna bada hai? Har dher ka wazan har us round me ek baar gina jaata hai jisme wo shaamil hai; kul lagbhag `10^16` se neeche rehta hai, 64 bits me surakshit, 32 me kabhi nahi.

> **Note:** Ye purani "kahin ke bhi do sabse halke dher jodo" wali samasya **nahi** hai (jise wazan ka ek heap hal karta hai, aur jo sabse sasta sambhav kul deti hai). Yahan sirf padosi jud sakte hain, aur niyam theek batata hai kaunsa joda, to optimise karne ko kuch nahi: jawab niyam se tay hai. Kaam niyam ko jaldi follow karna hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5 9   ->   one round: 14
```

**Kyun ye example?** Round wala sabse chhota case. Ye dikhata hai ki aakhri round ka kharcha hamesha sab kuch ka kul wazan hai.

```text
2 2 2 2   ->   (2 2) 2 2 = 4 2 2;  4 (2 2) = 4 4;  8   ->   4 + 4 + 8 = 16
```

**Kyun ye example?** Barabari. Pehle round me teeno jodon ka kul 4 hai, aur sabse baayen wala jaata hai. Doosre round me `4 + 2 = 6` aur `2 + 2 = 4`, to daayen wala joda jaata hai, chahe pehla dher "sabse purana" ho.

```text
10 1 1 10   ->   10 (1 1) 10 = 10 2 10;  (10 2) 10 = 12 10;  22   ->   2 + 12 + 22 = 36
```

**Kyun ye example?** `1 1` judne ke baad purane jode `10 + 1 = 11` aur `1 + 10 = 11` **purane** ho jaate hain: har 10 ke bagal wala 1 ka dher ab nahi hai. Naye jode `10 + 2 = 12` aur `2 + 10 = 12` hain. Jo hal purane sums rakhta hai wo galat keemat par galat joda jodega.

Haath se chalane ke liye hum pehla sample `3 1 4 1 5` lenge: isme kai purane jode hain aur line ke dono siron par judaai hoti hai. Ye itna chhota bhi hai ki priority queue ki har entry kaagaz par likhi ja sake, jo lazy deletion ko kaam karte dekhne ka sabse achha tareeka hai.

Kuch observations:

- Har round ko "bahut se umeedwaron me sabse chhota" chahiye, aur har round ke baad umeedwar thoda badalte hain (do jaate hain, do aate hain). Ye **min-heap** (priority queue) ka kaam hai.
- Har round line ke **beech se ek dher hataata** hai aur use naye baayen aur daayen padosi chahiye. Array me beech se hatana `O(n)` leta hai; **doubly linked list** me `O(1)`.
- Purane jodon ko priority queue se hatane ki jagah (jo mushkil hai), hum unhe wahin chhod dete hain aur nikalne par **skip** karte hain. Yahi **lazy deletion** hai.

### Kaunsa tool aur kyun

Statement baar-baar "abhi ka sabse chhota joda" maangta hai, jabki jodon ka set badalta hai: clue map se, **ek heap**. Ye "padosi" aur "unki jagah" bhi kehta hai: line beech me badalti hai, aur hume har dher ke padosi chahiye: **ek linked list**. Dono tools saath kaam karte hain: list batati hai kaun kiske bagal me hai, aur heap batata hai kaunsa joda sabse halka hai. Jodne wala gond lazy deletion hai: heap ki ek entry ek daava hai "ye do padosi hain is kul ke saath", aur us par kaam karne se pehle hum daave ko list se jaanchte hain.

Purani entries ko priority queue se seedhe kyun na hataayein? Binary heap apna top jaldi hata sakta hai, par beech se entry hatane ke liye pata hona chahiye ki wo kahan hai, aur standard libraries (C++ `priority_queue`, Java `PriorityQueue` `O(n)` me, Python `heapq`) ise achhe se support nahi karti. Balanced tree (C++ `set`, Java `TreeSet`) support karta hai, aur ye ek sahi vikalp hai: abhi ke jodon ko `(sum, left)` se ordered set me rakho, har judaai par do purane jode erase karo aur do naye insert. Lazy deletion wahi nateeja ek saade heap aur teen comparisons se deta hai, isiliye wahi aam chunav hai.

### Brute force

Ek saadi list se simulate karo: har round sabse chhote kul ke liye saare padosi jode scan karo, do dheron ko ek se badlo, dohrao.

```python
while len(a) > 1:
    best = index of the first pair with the smallest a[i] + a[i + 1]
    s = a[best] + a[best + 1]
    total += s
    a[best:best + 2] = [s]
```

Ye niyam ko bilkul follow karta hai, aur yahi hamara `brute.py` hai. Par har round `n` tak jode scan karta hai aur list ke beech se hatana `n` tak elements khiskaata hai. `n − 1` rounds ke saath 100000 dheron ke liye ye lagbhag `n² / 2 = 5 · 10^9` steps hain: bahut dheema.

### Optimal

**Line** indexes par ek doubly linked list hai: `prv[i]` aur `nxt[i]` (siron par −1), aur `alive[i]`. Jab dher `l` aur `r = nxt[l]` jude jaate hain, naya dher **baayen** ka index `l` rakhta hai: `val[l] = val[l] + val[r]`, `alive[r] = false`, aur `r` ko list se khola jaata hai. Kyunki naya dher baayen ka index rakhta hai, zinda dheron ke indexes ab bhi line ke kram me hain.

**Umeedwar** entries `(sum, left, right)` ke ek min-heap me hain. `sum` me barabari `left` se tootti hai, chhota index pehle: yahi theek "sabse baayen joda" hai, kyunki indexes line ke kram me hain.

Har round:

1. Sabse chhoti entry `(s, l, r)` pop karo.
2. **Jaancho.** Ye tabhi sahi hai jab dono dher zinda hon, `nxt[l] == r` (ab bhi padosi), aur `val[l] + val[r] == s` (entry push hone ke baad koi wazan nahi badla). Warna use chhodo aur phir pop karo.
3. **Jodo**: `val[l] = s`, `alive[r] = false`, `nxt[l] = nxt[r]`, aur agar `r` ke baad koi dher hai, to uska `prv` `l` ban jaata hai. Kul me `s` jodo.
4. **Do naye jode push karo**: `(val[prv[l]] + s, prv[l], l)` agar `l` ka baayan padosi hai, aur `(s + val[nxt[l]], l, nxt[l])` agar daayan hai.

```python
while joins < n - 1:
    s, l, r = heappop(heap)
    if not alive[l] or not alive[r] or nxt[l] != r or val[l] + val[r] != s:
        continue
    val[l] = s
    alive[r] = False
    nxt[l] = nxt[r]
    if nxt[r] != -1:
        prv[nxt[r]] = l
    total += s
    joins += 1
    if prv[l] != -1:
        heappush(heap, (val[prv[l]] + s, prv[l], l))
    if nxt[l] != -1:
        heappush(heap, (s + val[nxt[l]], l, nxt[l]))
```

Chalo ise pehle sample `3 1 4 1 5` par, indexes `0 1 2 3 4` par, haath se chalate hain. Shuruaati entries `(4, 0, 1)`, `(5, 1, 2)`, `(5, 2, 3)`, `(6, 3, 4)` hain.

```text
pop (4, 0, 1): valid. join 0 and 1: row 4 _ 4 1 5 (index 1 gone). total 4.
               push (4 + 4 = 8, 0, 2). (0 has no left neighbour.)
pop (5, 1, 2): index 1 is dead: stale, skip.
pop (5, 2, 3): valid. join 2 and 3: row 4 _ 5 _ 5. total 9.
               push (4 + 5 = 9, 0, 2) and (5 + 5 = 10, 2, 4).
pop (6, 3, 4): index 3 is dead: stale, skip.
pop (8, 0, 2): 0 and 2 are alive neighbours, but 4 + 5 = 9 != 8: stale, skip.
pop (9, 0, 2): valid. join 0 and 2: row 9 _ _ _ 5. total 18.
               push (9 + 5 = 14, 0, 4).
pop (10, 2, 4): index 2 is dead: stale, skip.
pop (14, 0, 4): valid. join: row 14. total 32. Four joins: done.
```

Jawab 32 hai. Aath me se chaar entries purani thi, aur har ek teen checks me se kisi ek se pehchaani gayi: mara hua dher (teen baar) aur badla hua wazan (ek baar, entry `(8, 0, 2)`, jo push hote waqt sahi thi, jab tak dher 2 bada nahi hua).

Doosra sample, `2 2 2 2` indexes `0..3` par, `(4, 0, 1)`, `(4, 1, 2)`, `(4, 2, 3)` se shuru hota hai. Barabari `(4, 0, 1)` ko jaati hai kyunki `0 < 1 < 2`: line `4 _ 2 2`, `(6, 0, 2)` push. Phir `(4, 1, 2)` purani hai (1 mara hua), aur `(4, 2, 3)` sahi hai: line `4 _ 2+2 _` = `4 4`, `(8, 0, 2)` push. Phir `(6, 0, 2)` purani hai (sum ab 8 hai), aur `(8, 0, 2)` khatam karti hai: `4 + 4 + 8 = 16`.

Pehle sample par doosri judaai ke baad, jab line `4 _ 5 _ 5` hai (indexes 1 aur 3 ja chuke), dono arrays aise dikhte hain:

```text
index:   0    1    2    3    4
val:     4    1    5    1    5      (val of dead heaps no longer matters)
alive:   T    F    T    F    T
nxt:     2    2    4    4   -1      (only alive heaps' links are used)
prv:    -1    0    0    2    2
```

Index 0 se `nxt` par chalne se `0 → 2 → 4 → end` milta hai: line `4 5 5`. Mare hue indexes apne purane links rakhte hain, par unhe koi follow nahi karta, kyunki har walk ek zinda dher se shuru hoti hai aur zinda dher ka `nxt` hamesha zinda dher ki taraf hota hai.

Aur purane-jode wala example `10 1 1 10`, indexes `0..3`, entries `(11, 0, 1)`, `(2, 1, 2)`, `(11, 2, 3)`:

```text
pop (2, 1, 2):  valid. join: row 10 2 _ 10. total 2. push (12, 0, 1), (12, 1, 3).
pop (11, 0, 1): alive, neighbours, but 10 + 2 = 12 != 11: stale.
pop (11, 2, 3): index 2 is dead: stale.
pop (12, 0, 1): valid (tie with (12, 1, 3), smaller left index wins). row 12 _ _ 10. total 14.
                push (22, 0, 3).
pop (12, 1, 3): index 1 is dead: stale.
pop (22, 0, 3): valid. total 36.
```

11 sum wali dono purani entries push hote waqt sahi thi, aur dono pehli judaai ke baad galat ho gayi, do alag tareekon se.

> **Note:** Teeno checks zaroori hain. "Dono zinda" un jodon ko pakadta hai jahan ek dher nigla ja chuka. "`nxt[l] == r`" un jodon ko pakadta hai jinke dono dher zinda hain par ab bagal me nahi (is theek niyam ke saath ye nahi ho sakta, kyunki dher sirf apne daayen padosi ko nigalta hai, par check sasta hai aur code ko variants ke liye surakshit rakhta hai). "Sum ab bhi milta hai" us jode ko pakadta hai jiska daayan dher **apne** daayen padosi ko nigal kar bada ho gaya, upar wali `(8, 0, 2)` ka case.

### Lazy deletion sahi kyun hai

Do baatein ise chalaati hain: har abhi ka joda apne abhi ke sum ke saath queue me hai, aur kuch aur checks paas nahi kar sakta.

Har pal, har **abhi** ke padosi jode ki priority queue me ek sahi entry hai: shuruaati jode shuru me push hote hain, aur judaai se bana har joda judaai ke turant baad push hota hai. Joda tabhi badalta hai jab uske do me se koi dher judaai me shaamil ho, aur tab judaai naya version push karti hai. To sabse chhoti **sahi** entry theek abhi ka sabse halka joda hai, barabari par sabse baayen pehle. "Chhota left index" "sabse baayen" jaisa kyun hai? Kyunki judaai baayen ka index rakhti aur daayen ka hataati hai, zinda indexes line me hamesha badhte kram me dikhte hain. To same sum wale jodon me jiska baayan dher sabse chhote index ka hai wahi sabse baayen hai. Purani entries usse pehle nikal sakti hain (wo chhodi jaati hain), par un par kabhi kaam nahi hota, kyunki teeno checks har us entry ko mana karte hain jo apne abhi ke sum ke saath abhi ka joda nahi batati.

### Kitni entries hain?

Shuru me `n − 1`, aur har judaai par zyada se zyada do, to kul `n − 1 + 2(n − 1) < 3n` entries. Har entry ek baar push aur zyada se zyada ek baar pop hoti hai, har ek `O(log n)` me. To poora simulation `O(n log n)` hai, chahe kuch rounds sahi entry se pehle kai purani entries pop karein: purane pops ki keemat unhe banane wale pushes chuka chuke hain. 100000 dheron wale hamare random tests par queue lagbhag `3 · 10^5` entries dekhti hai, aur lagbhag do tihaai pops (kareeb `2 · 10^5`) purane hain. Ye ek constant factor hai, badhne ke dhang me badlav nahi. Python me 100000 dheron par poora run ek second se kaafi kam leta hai: `heapq` C me likha hai, aur har round kuch list reads aur writes hai.

Ek galat mod jo dekhne layak hai: checks chhod kar queue par bharosa karna. Pehle sample par pehli judaai ke baad agli entry `(5, 1, 2)` nikalti hai, aur code dher 1 (pehle hi gaya) ko dher 2 se 5 ke kharche par jodta hai. Wahan se line aur kharche bekaar hain. **Seekh: lazy deletion me pop par check optional nahi; wahi deletion hai.**

Doosra galat mod: judaai ke baad sirf **daayen** padosi wala joda push karna, kyunki "baayan to pehle se heap me tha". Tha, **purane** sum ke saath. `10 1 1 10` par, `1 1` ke 2 banne ke baad baayan joda `10 + 2 = 12` kabhi push nahi hota; un do dheron ki akeli entry purani `(11, 0, 1)` hai, jise checks mana karte hain. Baayan joda kho jaata hai, aur judaaiyan galat kram me aati hain (ya bilkul nahi). **Seekh: judaai dono taraf ke jode badalti hai; dono push karo.**

Teesra galat mod type hai. Saare powder ka ek dher `10^11` gram tak ka hai; `int` usse bahut pehle overflow ho jaata hai. **Seekh: wazan `int` me aate hain, unke sums nahi.** Java me comparator ko bhi `long` values milani chahiye: `Long.compare(a[0], b[0])`, kabhi `(int)(a[0] − b[0])` nahi, jo overflow karke galat kram de sakta hai.

Chautha galat mod hai "ek array use karo aur jude element ko `erase` karo". Heap se sabse halka joda dhoondhna tez hai, par array ke beech se erase karna (`vector::erase`, `list.pop(i)`) har baad wale element ko khiskaata hai: har round `O(n)`, kul `O(n²)`. **Seekh: jab structure beech me chhota hota hai, to linked list (yahan: do index arrays) hi har hataav ko `O(1)` rakhti hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya juda dher **baayen** ka index rakhta hai, taaki index se barabari ka matlab "sabse baayen" ho? Haan.
- Kya queue **min**-heap hai? C++ `greater<>`, comparator ke saath Java ka default `PriorityQueue`, Python ka `heapq`. Haan.
- Kya pop par entries jaanchi jaati hain: zinda, zinda, `nxt[l] == r`, sum milta hai? Haan.
- Judaai ke baad, padosi hon to kya dono naye jode push hote hain? Haan.
- Kya wazan, sums aur kul **64-bit** hain? Haan.
- Kya `n = 1` khaali queue ko chhue bina 0 print karta hai? Haan: loop `n − 1 = 0` baar chalta hai.
- Kya loop **sahi** judaaiyan ginta hai, pops nahi? Haan: ye theek `n − 1` judaaiyon ke baad rukta hai, raaste me kitni bhi purani entries chhodi gayi hon.

[[code-tabs]]

Languages ke notes:

- **C++:** `priority_queue<tuple<long long, int, int>, vector<...>, greater<>>` min-heap hai; tuples pehle sum se, phir `left` se milte hain. Structured bindings (`auto [s, l, r]`) entry padhte hain.
- **Java:** `[0]` phir `[1]` par comparator ke saath `PriorityQueue<long[]>`. Har entry ek chhota array hai; lagbhag `3 · 10^5` entries ke liye ye theek hai.
- **C** aur **JavaScript** me koi built-in priority queue nahi; dono `push` aur `pop` ke saath ek chhota binary heap rakhte hain, `(sum, left)` milakar.
- **Python:** tuples `(s, l, r)` par `heapq`; tuple comparison barabari ka niyam muft me deta hai.
- Linked list bas do integer arrays hain, `prv` aur `nxt`: koi node objects nahi, koi pointers sambhalne nahi.
- **C** apne heap array ko pehle se `3n + 2` entries ka banata hai: `n − 1` shuruaati entries plus har judaai par zyada se zyada do. Allocate karne se pehle maximum ginna C ki wo aadat hai jo garam loop me `realloc` se bachati hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ya to purani entry chhodta hai ya do dher jod kar kharcha jodta hai.

[[visual:rangoli-heaps-dry-run]]

### Time complexity kya hai?

Queue se `3n` se kam entries guzarti hain, har ek ek baar push aur zyada se zyada ek baar pop, `O(log n)` me. List ke operations har judaai par `O(1)` hain. To Time complexity `O(n log n)` hai: 100000 dheron ke liye kuch million basic steps.

### Space complexity kya hai?

Arrays `val`, `prv`, `nxt`, `alive` aur `3n` se kam entries ki queue: `O(n)`.

### Dilchasp observations

- Aakhri round ka kharcha hamesha saare powder ka kul wazan hai, aur pehle round ka kharcha hamesha asli line ka sabse halka padosi joda.
- Random line ke liye ek moti jaanch: judaaiyan line par kuch balanced tree jaisa banati hain, to har gram lagbhag `log2 n ≈ 17` baar uthaya jaata hai. Lagbhag `5 · 10^5` gram ke 100000 dheron ke saath kul `5 · 10^10 · 17 ≈ 8.5 · 10^11` ke paas hai. Hamara pehla bada random test `841531018292` print karta hai, theek us andaaze par.
- Kul kharcha saare dheron par `w[i]` guna un rounds ki ginti ka jod hai jinme us dher ka powder shaamil hai. Halke dher jaldi jude jaate hain aur kai baar uthaye jaate hain; isiliye kul aam taur par kul wazan ka kai guna hota hai.
- Saare wazan barabar hon to judaaiyan "levels" me aati hain: pehle baayen se jode, phir jodon ke jode, aur aage, bilkul merge sort ke merges jaisa.
- Yahi structure (linked list + heap + lazy deletion) bahut si "baar-baar sabse achha element hatao aur uske padosi theek karo" samasyayein hal karta hai: sabse chhota element hata kar padosiyon me jodna, greedy text compression, ya sabse kam zaroori point hata kar polyline saral karna.

### Aam galtiyan

- Purane ka check nahi.
- Do naye jodon me se sirf ek push karna.
- Galti se max-heap. Tab sabse bhaari joda pehle judta hai.
- `int` sums aur kul.
- Barabari ko baayen index ki jagah daayen index, ya insert ke samay se todna.
- List se kholne ki jagah array ke beech se erase karna.
- Sirf "dono zinda" jaanchna aur sum ka check bhoolna: jis entry ka daayan dher bada ho chuka wo bahut chhote sum ke saath sahi maan li jaati hai.

### Ek jaldi stress test

Bahut chhoti range ke wazan (1 se 3, taaki har jagah barabari ho, aur 1 se 10) ke saath 1 se 15 dheron ki random lines banao aur `brute.py` se milao, jo list ke saath niyam ko shabd-dar-shabd follow karta hai. Sab-barabar lines, badhti aur ghatti lines, aur "ghaatiyan" (dono siron par bhaari, beech me halki) shaamil karo, jahan judaaiyan beech se shuru hokar bahar phailti hain.

### Tests har galat hal ko kaise pakadte hain

- **Purane ka check nahi:** dono samples, "purana joda" wala edge test, aur har bada test.
- **Sirf daayan joda push:** dono samples aur teen se zyada dheron wala lagbhag har test.
- **`int` sums:** bhaari dheron wale bade tests, jahan juda dher `2^31` paar karta hai.
- **Line dobara scan:** sahi, par 100000-dher wale tests par lagbhag `5 · 10^9` steps.

### Hamare tests ke edge cases

Ek dher; do dher; do bhaari ke beech ek halka dher; badhti aur ghatti lines; baari-baari bhaari aur halke dher; sab barabar (har jagah barabari); `10 1 1 10` wala purana-joda case; lagbhag maximum wazan ke 100000 dher; 1 wazan ke 100000 dher; sirf teen alag wazan wali lines; aur ghaati ke aakaar ki lines.

### Interview ke follow-up sawaal

- "Har round me bane dher ka wazan print karo." Har sahi pop par `s` output karo. Pehle sample ke liye ye `4 5 9 14` print karta hai.
- "Iski jagah sabse bhaari padosi joda jodo." Max-heap use karo (ya sums negate karo); checks wahi rehte hain.
- "Line ek ghera hai: aakhri dher pehle ke bagal me hai." `nxt[n − 1] = 0` aur `prv[0] = n − 1` jodo, joda `(n − 1, 0)` bhi push karo, aur ek dher bachne par ruko; ghere par barabari ke niyam ko "sabse baayen" ki saaf paribhasha chahiye.
- "Padosi judaaiyon ka sabse sasta sambhav kram dhoondho." Ye alag, bahut mushkil samasya hai (merging stones wala interval DP); ye greedy niyam aam taur par minimum nahi deta.
- "Har dher ka ek rang bhi hai, aur do dher tabhi jud sakte hain jab rang mile." Sirf ijaazat wale jode push karo; checks wahi rehte hain, aur process kai dheron par khatam ho sakta hai, to queue khaali hone par loop rukna chahiye.
- "Line ke har prefix ke liye jawab do." Har prefix ke liye alag simulation chalao, ya socho ki lambi line ki kaunsi judaaiyan chhoti line me bhi hoti hain; ye ek mushkil follow-up hai.

**Seekh: jo simulation baar-baar sabse achha umeedwar leta hai aur kuch padosi badalta hai, use do aise structures chahiye jo aapas me baat karein: "kaun kiske bagal me" ke liye linked list aur "kaunsa sabse achha" ke liye heap. Lazy deletion heap ko saada rakhta hai; keemat har pop par ek check hai.**
