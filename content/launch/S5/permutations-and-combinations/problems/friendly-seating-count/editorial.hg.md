## Samasya

**`n ≤ 11` doston ko ek line me bithane ke tareeke gino taaki har do padosiyon ki height me zyada se zyada `d` ka farak ho. Ise ek recursive function `countSeatings(h, d, used, last, placed)` se likho jo seats left se right bharta hai aur dost ke baithte hi naye padosi ko check karta hai.**

```text
Input          Output
3 15           2
150 170 155
```

150 aur 170 height ke doston me 20 ka farak hai, 15 se zyada, to wo kabhi bagal-bagal nahi baith sakte. 155 height waale dost ko unke beech baithna hoga: `150 155 170` ya `170 155 150`. Ye 2 tareeke hain.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me teen jaldi sawaal is samasya ko tay kar dete hain: "ye line hai ya gola?" (line), "kya same height ke do dost aapas me badle ja sakte hain?" (nahi, wo alag log hain), aur "kya theek `d` ka farak allowed hai?" (haan). Har jawab code ki ek line hai; har galat andaaza ek galat jawab.

Statement ko uske **key parts** me todte hain:

- Hum **saare** `n` doston ko bithate hain, har seat par ek, ek **line** me.
- Sirf **padosi** maayne rakhte hain: seat `j` aur seat `j + 1`.
- Niyam har padosi jodi ke liye `|h[a] − h[b]| ≤ d` hai.
- Dost **log** hain, heights nahi: barabar heights bhi alag tareeke deti hain.
- Hum tareeke **ginte** hain; unhe print nahi karte.
- Tests zyada se zyada 300000 **dostana adhoori lines** ka vaada karte hain: pehli kuch seats ki lines jahan ab tak niyam chalta hai.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
long long countSeatings(const vector<int>& h, int d, vector<bool>& used, int last, int placed) {
    // base case: all n seats are filled: one seating, return 1
    // try every unused friend i in the next seat
    //   if someone sits before (last != -1) and |h[i] - h[last]| > d: skip i
    //   mark i, add countSeatings(..., i, placed + 1), unmark i
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**bachi seats bharne ke kitne tareeke hain, ye lautao, ye dekhte hue ki kaun pehle se baitha hai aur aakhri bhari seat me kaun hai.**" Pehli call `countSeatings(h, d, all false, −1, 0)` hai.

### Input ke baare me sawaal

- Kya heights repeat ho sakti hain? **Haan.** Log phir bhi alag hain.
- Kya `d` 0 ho sakta hai? **Haan.** Tab padosiyon ki height barabar honi chahiye.
- Kya `n` 1 ho sakta hai? **Haan.** Akela dost ek tareeka hai.
- `n` kitna bada hai? **Zyada se zyada 11**, to `11! = 39,916,800` kram maujood hain.
- 300000 ke vaade ka matlab kya hai? Ye us search ki calls ko simit karta hai **jo har jodi ko bante hi check kare**. Jo search sirf aakhir me check karti hai, wo isse simit nahi.

Code likhne se pehle ek jaldi andaaza madad karta hai. `10!` lagbhag 3.6 million hai aur `11!` lagbhag 40 million. Python ek second me lagbhag 10 se 30 million simple kadam chalta hai, to har line banana 10 doston par hi dheema hai aur 11 par bekaar, jab har line ko 10 checks bhi chahiye. Search ko un lines me se zyaadatar ko kabhi chhoona nahi chahiye, aur statement ka vaada batata hai ki achhi search zyada se zyada 300000 adhoori lines chhooti hai.

### Output ke baare me sawaal

- Kya jawab `0` ho sakta hai? **Haan**, jaise jab koi dost kisi ke bagal me fit na ho.
- Kya kisi tareeke ka ulta alag tareeka hai? **Haan**: `150 155 170` aur `170 155 150` dono gine jaate hain.
- Kya jawab bada ho sakta hai? Yahan **zyada se zyada 300000**, to `int` bhi use rakh leta; hamara code phir bhi 64-bit use karta hai.
- Kya dono siron ki seats padosi hain? **Nahi.** Ye bench hai, gol mez nahi.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ko haath se gino, aur ye bhi socho ki search kitna kaam karti hai.

```text
n = 3, d = 15, h = 150 170 155   ->  2
```

**Kyun ye example?** Ye pehla sample hai aur ek **mana jodi** dikhata hai: 150 aur 170. Har tareeka jo unhe bagal-bagal rakhta hai, mara hua hai. `3! = 6` kramon me se sirf wo do bachte hain jinke beech me 155 hai.

```text
n = 4, d = 0, h = 160 160 160 160   ->  24
```

**Kyun ye example?** Ye doosra sample hai. Har jodi theek hai, to **har** kram ginta hai, aur kyunki dost alag log hain, jawab `4! = 24` hai, 1 nahi. Yahan koi check kabhi fail nahi hota: search ko sab kuch dekhna padta hai, aur ye theek hai kyunki har visit kisi jawab tak jaati hai.

```text
n = 11, d = 1, h = 100 101 102 ... 110 (shuffled)   ->  2
```

**Kyun ye example?** Har dost sirf 1 cm lambe ya chhote doston ke bagal me baith sakta hai. To line `100, 101, …, 110` ki chain ya uska ulta honi chahiye. `11! ≈ 4 · 10^7` kram hain, aur sirf 2 dostana hain. Yahin **kab** check karte ho, ye sab kuch badal deta hai.

Kuch observations:

- Ek tareeka doston ka ek **permutation** hai, to search lesson waali `used[]` permutation search hai: har level agli seat ko ek unused dost se bharta hai.
- Niyam sirf padosiyon ka hai. Jab hum dost `i` ko seat `placed` me rakhte hain, to **sirf** ek nayi jodi banti hai (seat `placed − 1` ka dost, dost `i`). Baaki purani jodiyan pehle hi check ho chuki.
- Agar wo nayi jodi niyam todti hai, to aise shuru hone waali **har** poori line dostana nahi. To hum wahin ruk sakte hain, baaki banaye bina. Yahi **pruning** hai: ek check se poora subtree kaatna.
- Pehli seat ka **koi** left padosi nahi, to use koi check nahi chahiye.

### Brute force

Sabse seedha idea: doston ka har kram banao, aur jab line bhar jaaye, uski `n − 1` padosi jodiyan check karo.

```python
def count_all(used, row):
    if len(row) == n:
        return 1 if all(abs(h[row[j]] - h[row[j + 1]]) <= d for j in range(n - 1)) else 0
    total = 0
    for i in range(n):
        if not used[i]:
            used[i] = True
            row.append(i)
            total += count_all(used, row)
            row.pop()
            used[i] = False
    return total
```

Ye sahi hai. `n ≤ 8` ke liye ye tez hai (`8! = 40320` lines). Par `n = 11` ke liye ye hamesha saari `11! = 39,916,800` lines banata hai aur `10^8` se zyada calls karta hai, chain waale example ke liye bhi jahan sirf 2 lines bachti hain. Python me isme kai seconds lagte hain; hamari machine par 20 se zyada. Samasya khud check nahi hai, balki wo **kab** hota hai: jis line ke pehle do dost pehle hi takraate hain, use bilkul aakhir tak banaya jaata hai kisi ke dekhne se pehle.

### Optimal

Check ko bithane ke pal par le jao. Poora badlaav bas itna hai, aur ye bada hai.

- **Vaada.** `count(used, last, placed)` unused doston se seats `placed … n − 1` bharne ke un tareekon ki ginti lautata hai jinme har jodi dostana ho, ye maan kar ki dost `last` seat `placed − 1` me baitha hai (ya `last = −1` agar abhi koi nahi baitha).
- **Base case.** `placed == n`: har seat bhar gayi, aur har jodi bante waqt check hui. Ye ek dostana tareeka hai: **1** lautao.
- **Choices.** Har unused dost `i` ke liye: agar `last != −1` aur `|h[i] − h[last]| > d`, to `i` skip karo. Warna `i` ko bithao, `count(used, i, placed + 1)` jodo, `i` ko uthao.
- **Bharosa.** Recursive call aage aane waali har cheez ginti hai; hum bas allowed choices ki gintiyan jodte hain.

```python
def count_seatings(h, d, used, last, placed):
    n = len(h)
    if placed == n:
        return 1
    total = 0
    for i in range(n):
        if used[i]:
            continue
        if last != -1 and abs(h[i] - h[last]) > d:
            continue
        used[i] = True
        total += count_seatings(h, d, used, i, placed + 1)
        used[i] = False
    return total
```

Ye sahi kyun hai? Har dostana tareeka choices ka aisa kram hai jisme har nayi jodi dostana hai, to uski koi choice kabhi skip nahi hoti: search us tak pahunchti hai, theek ek baar, aur 1 ginti hai. Har gair-dostana tareeke ki kisi seat par ek **pehli** kharab jodi hai; search us seat par wo choice skip karti hai, to poori line tak kabhi nahi pahunchti. Aur koi tareeka do baar nahi gina jaata, kyunki choices ka har raasta logon ka alag kram hai.

Ye tez kyun hai? Is search ki har call ek **dostana adhoori line** hai: pehli `placed` seats ki line jisme ab tak har jodi dostana hai. To calls ki ginti theek aisi lines ki ginti hai, jise statement 300000 tak simit karta hai. `d = 1` ke saath 11 heights ki chain ke liye inme se sirf 122 hain, aakhir me check karne waali search ke `10^8` se zyada calls ke muqable. Saari barabar heights waale example me har adhoori line dostana hai, par tab har ek kisi jawab tak bhi jaati hai, to kaam jawab ke barabar hai.

Chalo pehle sample par haath se chalate hain, `h = 150 170 155` (dost 0, 1, 2), `d = 15`. Ye rahi har call:

```text
count(placed 0, last -1)
├── i=0 (150): no one before: seat it
│   count(placed 1, last 0)
│   ├── i=1 (170): |170 - 150| = 20 > 15: cut
│   └── i=2 (155): |155 - 150| = 5: seat it
│       count(placed 2, last 2)
│       └── i=1 (170): |170 - 155| = 15 <= 15: seat it
│           count(placed 3)  full: return 1        row 150 155 170
├── i=1 (170): seat it
│   count(placed 1, last 1)
│   ├── i=0 (150): |150 - 170| = 20: cut
│   └── i=2 (155): 15: seat it
│       count(placed 2, last 2)
│       └── i=0 (150): 5: seat it
│           count(placed 3)  full: return 1        row 170 155 150
└── i=2 (155): seat it
    count(placed 1, last 2)
    ├── i=0 (150): 5: seat it
    │   count(placed 2, last 0)
    │   └── i=1 (170): |170 - 150| = 20: cut       (dead end: returns 0)
    └── i=1 (170): 15: seat it
        count(placed 2, last 1)
        └── i=0 (150): 20: cut                     (dead end: returns 0)
```

Ab frames kadam dar kadam:

1. Pehli call me koi nahi baitha, to `last = −1` aur har dost seat 0 le sakta hai. Ye dost 0 (150) try karti hai.
2. 150 ke baad seat 1. Dost 1 (170) jodi (150, 170) banayega, farak 20: **cut**. Lines `150 170 …` kabhi nahi banti. Dost 2 (155) theek hai.
3. 155 ke baad seat 2. Dost 1 (170): farak theek 15, allowed. Saari seats bhar gayi: 1 lautao. Wo 1 upar jaata hai: seat 1 1 lautati hai, pehla frame 1 jodta hai.
4. Seat 0 me dost 1 (170): parchhai, jo line `170 155 150` aur ek aur 1 deti hai.
5. Seat 0 me dost 2 (155): dono baaki dost uske bagal me fit hote hain, par phir aakhri wala mana jodi ke doosre sire ke bagal me baithta hai: seat 2 par do **cuts**. Ye frames 0 lautate hain.
6. Pehla frame `1 + 1 + 0 = 2` lautata hai.

Search ne **10 calls** kiye, aur 4 cuts. Aakhir me check karne waali search 16 calls karti hai aur wahi 2 dhoondhne ke liye saari 6 poori lines banati hai.

> **Note:** Step 3 dekho: farak theek 15 hai aur jodi **allowed** hai. Statement kehta hai "zyada se zyada `d`", jo code me `<= d` hai, aur cut ki condition uska ulta, `> d`, hai. Cut ko `>= d` likhne se har wo jodi phenk di jaati hai jo theek `d` door hai, aur is sample ka jawab 0 ho jaata hai.

Doosre sample ke liye, 160 height ke chaar dost aur `d = 0`, koi cut kabhi nahi chalta, aur gintiyan level dar level judti hain. Aakhri seat par ek dost bacha hai: har aisi call 1 lautati hai. Seat 2 ki call me do dost bache hain aur do 1 judte hain: 2. Seat 1 ki call teen 2 jodti hai: 6. Pehli call chaar 6 jodti hai: 24. Bachchon ki gintiyon ka jod theek `4 · 3 · 2 · 1` hai. Ye dekhne ka achha tareeka hai ki ginne waala recursion "mere neeche kitni leaves hain" hai: cuts leaves hatate hain, aur kuch nahi badalta.

Dost `i` ko sirf dost `last` se compare karna kaafi kyun hai? Kyunki niyam **padosiyon** ka hai, aur nayi seat ke bagal ki jo seat pehle se bhari hai wo sirf pichhli waali hai. Aur left ki jodiyan tab check ho gayi thi jab unka right sadasya baitha. To jab line bhar jaati hai, uski `n − 1` me se har jodi theek ek baar check hui hoti hai, us pal jab uska right dost baitha. Ye ek line ke liye utna hi kul checking hai jitna brute force karta hai, bas levels par faila hua, aur yahi failaav ek fail check ko uske neeche sab kuch rokne deta hai.

Chain waale example ko doosri taraf se bhi dekhte hain, cut ka size mehsoos karne ke liye. `100 … 110` heights aur `d = 1` ke saath beech ke dost ke sirf 2 dostana padosi hain, aur siron waale doston ka 1. To pehli seat ke baad har level zyada se zyada 2 choices deta hai, aur jaldi hi sirf 1. Search kul 122 calls karti hai. Brute force `11!` ki har line banata hai, lagbhag 40 million, aur har ek me 10 jodiyan check karta hai.

Us chain ke ek raaste ka stack ye hai, 103 height se shuru karke:

```text
seat 0: 103  (no check)
seat 1: 102 or 104                  every other friend is cut at once
seat 2: after 102 -> 101 (104 is free but 104 - 102 = 2 > 1: cut)
...     walking down to 100, the row is stuck: 104 .. 110 can never join
        -> the whole branch returns 0 after a handful of calls
```

Chain ke beech se shuru karna hamesha band gali hai, kyunki line sirf ek disha me badh sakti hai. Search ko ye har branch par kuch hi calls ke baad pata chal jaata hai, jabki brute force har shuruaat ke liye lakhon lines banata.

Hamare kuch tests par dono methods ki call gintiyan ye hain, farak ka size dekhne ke liye:

```text
test                                   answer   calls (check on placement)   calls (check at the end)
sample 1: 150 170 155, d = 15              2        10                           16
sample 2: four of 160, d = 0              24        65                           65
chain 100..110, d = 1                      2       122                  108,505,112
eight of 155, d = 0                    40320   109,601                      109,601
11 friends, d = 15 (near the limit)    42624   297,438                  108,505,112
```

Jab har jodi dostana hai (barabar heights waali rows), dono methods utna hi kaam karte hain, kyunki kaatne ko kuch nahi. Jab jodiyan aksar takraati hain, bithate waqt check karna lakhon guna jeet-ta hai. 11 doston waale hamare saare tests doosri tarah ke hain, bas sabse bheed waala bhi vaade ke 300000 ke neeche rehta hai.

Recursion kitna gehra jaata hai? Har seat ke liye ek frame plus base: zyada se zyada 12 frames. Kisi language me kuch khaas nahi chahiye.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: aakhir me check karna.** Ye brute force hai. Ye sahi hai, aur bahut log pehle yahi likhte hain, kyunki "sab banao, phir chhaano" natural lagta hai. 11 doston ke saath ye 40 million lines banata hai. **Sabak: niyam ko jitni jaldi check kar sako, karo. Padosiyon ka niyam padosi ke aate hi check ho sakta hai, aur tab ek fail check poora subtree kaat deta hai.**

**Galat mod 2: `<= d` ki jagah `< d`.**

```python
if last != -1 and abs(h[i] - h[last]) >= d:
    continue
```

"Zyada se zyada `d`" me khud `d` shaamil hai. Ye cut un jodiyon ko phenk deta hai jo theek `d` door hain: pehle sample me jodi (155, 170) kho jaati hai aur jawab 0 ho jaata hai; `d = 0` aur barabar heights ke saath sab kho jaata hai. **Sabak: "zyada se zyada" ko `<=` me badlo, phir cut ko uska theek ulta, `>`, likho. Ek aisi jodi test karo jo theek `d` door ho.**

**Galat mod 3: pehli seat se pehle ek nakli padosi.** `last == −1` waale case se bachne ke liye koi aakhri dost ki **height** bhejta hai aur use 0 se shuru karta hai, jaise seat 0 se pehle height 0 ka dost baitha ho:

```cpp
if (abs(h[i] - lastHeight) > d) continue;   // lastHeight starts at 0
```

Ab pehle dost ko 0 se `d` ke andar hona chahiye. 150 jaisi asli heights aur 15 jaise `d` ke saath seat 0 me koi nahi baith sakta, aur jawab 0 hai. **Sabak: "koi padosi nahi" ka matlab "height 0 ka padosi" nahi. Aisi value lo jiska matlab "koi nahi" ho (index ke liye `−1`) aur uska check karo, ya pehli seat alag se sambhalo.**

**Galat mod 4: gol mez.** Koi line bharne par aakhri dost ko pehle se bhi check karta hai. `d = 5` ke saath chain `150 155 160 165` ka sahi jawab 2 hai, par siron me 15 ka farak hai, to gol mez waala check 0 deta hai. **Sabak: baithne ka aakaar padho. Line me dono sire padosi nahi.**

**Galat mod 5: barabar heights ko ek hi insaan maanna.** Agar tum heights sort karke barabar waali skip karo (jaise arrangements problem me), to saari barabar heights waala sample 24 ki jagah 1 deta hai. **Sabak: duplicate skip tab ke liye hai jab barabar cheezein aapas me badli ja sakein. Yahan wo log hain, to har kram ginta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya base case `placed == n` hai, jo 1 lautata hai? Haan.
- Kya pehli seat par koi check nahi (`last == −1`)? Haan.
- Kya cut `|h[i] − h[last]| > d` hai, taaki theek `d` ka farak allowed ho? Haan.
- Kya check recursive call se **pehle** hota hai, aakhir me nahi? Haan.
- Kya call ke baad `used[i]` unmark karte hain? Haan.
- Kya pehli aur aakhri seat ke beech koi check nahi? Haan.
- Kya hum barabar heights ko alag dost rakhte hain (koi duplicate skip nahi)? Haan.
- Kya pehli call se pehle saari `n` heights padhte hain, aur aakhir me bas ek number print karte hain? Haan: poora jawab ek line hai.
- Kya hum theek `d` door ki ek jodi, ek akela dost, aur kisi ke bagal me fit na hone waala dost test karte hain? Haan: ye teen inputs cut aur base case ki zyaadatar chookein pakad lete hain.

Kuch language notes. C++ me `used` reference se jaata hai (`vector<bool>&`), aur `int` farak ka `abs` theek hai; total `long long` hai, jo kaafi se zyada hai. Java me `Math.abs` aur ek `boolean[]`; method `long` lautata hai. C me `abs` `stdlib.h` se aata hai, aur `used` ek `int` array hai. JavaScript me `Math.abs`, aur saade numbers yahan exact hain kyunki jawab chhota hai. Python me recursion sirf 12 frames gehra hai, to default recursion limit theek hai; hum phir bhi aadat ke taur par use badhate hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam dar kadam dekhte hain: har cut jab naya padosi height me bahut door ho, aur har poori line jo ek tareeke ki tarah gini jaati hai.

[[visual:friendly-seating-dry-run]]

### Time complexity kya hai?

Har call ek dostana adhoori line hai, aur har call `n` doston par ek baar loop karti hai. To time complexity `O(P · n)` hai, jahan `P` dostana adhoori lines ki ginti hai, yahan zyada se zyada 300000: lagbhag 3.3 million kadam. Aakhir me check karne waali search har case me `O(n! · n)` hai, `n = 11` ke liye lagbhag `4 · 10^8` kadam. Sabse bure case me, jab har jodi dostana ho, `P` lagbhag `e · n!` hai aur pruning madad nahi kar sakti; isiliye statement `P` par ek seema ka vaada karta hai.

### Space complexity kya hai?

Stack zyada se zyada `n + 1 = 12` frames hai, aur `used` me `n` flags: `O(n)`. Hum ginte hain, to tareeke kabhi store nahi karte.

### Dilchasp observations

- Search lesson ki permutation search plus **ek** `if` hai. Wo `if` kahan khada hai, yahi tay karta hai ki program tez hai ya bekaar.
- Pruning sabse zyada tab bachata hai jab kharab jodiyan aam hon: chain me lagbhag har choice turant kat-ti hai. Jab har jodi dostana ho, ye kuch nahi bachata, par tab har call jawab tak jaati hai.
- Function ek **ginti** lautata hai aur apne bachchon ki gintiyan jodta hai. Use khud line ki kabhi zaroorat nahi, sirf `last` ki. Isiliye hum poori line ki jagah `last` bhejte hain.
- `last` aur `used` milkar ek call ki **state** hain. Same `used` set aur same `last` waali do alag adhoori lines ko poora karne ke tareeke theek barabar hain. Un gintiyon ko yaad rakhna bade `n` ke liye kaafi tez method deta hai, jo tum baad me subsets par dynamic programming ki tarah miloge.
- Agar barabar heights waale dost aapas me badle ja sakte, to jawab groups ke size ke factorials se bhaag hota, aur arrangements problem ka duplicate skip lagta.
- Tests kaise bane? Ek generator kai aakaar ki heights banata hai (random, `d` ke paas step waali chain, kuch repeat heights, theek `d` door kai jodiyan, do door groups), phir ek counter ke saath yahi search chalata hai aur test tabhi rakhta hai jab dostana adhoori lines zyada se zyada 300000 hon. Validator har test ke liye ye ginti dohrata hai, to statement ka vaada check hota hai, bas ummeed nahi.
- Kisi line aur uski parchhai ke jawab hamesha jodi banate hain: har dostana tareeka ulta padhne par bhi dostana hai. To ek se zyada dost hon to jawab hamesha even hai, apne output ka ek sasta sanity check.

### Aam galtiyan

- Padosiyon ko sirf line bharne par check karna.
- Cut me `>= d` likhna, to theek `d` door ki jodiyan kho jaati hain.
- Seat 0 se pehle height 0 ka nakli padosi.
- Pehli aur aakhri seat ko gole ki tarah check karna.
- Call ke baad `used[i]` unmark karna bhool jaana.
- `i` ko sirf aakhri ki jagah **har** baithe dost se check karna: ye alag, zyada sakht niyam hai, aur gintiyan chhoti aati hain.
- Barabar heights waale doston ko duplicates ki tarah skip karna.

### Hamare tests kaunse edge cases check karte hain

Ek dost; do dost bahut door, aur theek `d` door; saari barabar heights ke saath `d = 0` (`5! = 120` aur `8! = 40320` tareeke); ek chain jahan sirf siron-se-kram waali do lines chalti hain; ek dost jo kisi ke bagal me fit nahi; theek `d` door barabar heights ki jodiyan; 7 ki shuffle ki hui chain; har farak se bada `d`; heights 1 aur 200 ke saath `d = 200`; 300000 dostana adhoori lines ke saath 11 dost, seema ke paas; do height groups me `d = 0` ke saath 11 dost; aur `d = 1` ke saath chain me 11 dost, jahan aakhir me check karne ko 40 million lines chahiye.

### Interview follow-ups

- "Ginne ki jagah tareeke print karo." Ek `row` list rakho, dost ke saath push aur pop karo, aur base case par print karo.
- "Same height ke dost aapas me badle ja sakte hain." Sort karo, aur duplicate skip `a[i] == a[i − 1] && !used[i − 1]` jodo.
- "Unhe gol mez par bithao, aur ghumaav same hain." Dost 0 ko seat 0 me tay karo, aur base case par aakhri seat aur dost 0 ke beech check jodo.
- "`n = 16`." Jab kai jodiyan dostana hon to backtracking bahut dheema ho sakta hai. (Baithe doston ka set, aakhri dost) se indexed table se gino: `2^16 · 16` states.
- "Sirf wo tareeke gino jahan sabse lamba dost kisi ek sire par baithe." Condition base case par jodo, ya behtar, seat 0 aur seat `n − 1` par, jahan ye jaldi kaat sakti hai: jitni jaldi ho sake check karne ki wahi aadat.
- "Har dost ki ek list bhi hai jinke bagal me wo baithne se mana karta hai." Height test ki jagah ek table `ok[a][b]` me dekho; search bilkul nahi badalti. Height ka niyam us table ko bharne ka bas ek tareeka hai.
- "Wo tareeka dhoondho jo sabse bade padosi farak ko sabse kam kare." Is counter ke saath `d` par binary search (kya ginti 0 se upar hai?), ya ab tak mile sabse achhe se pruning waali seedhi search.

**Reflection ek naye idea ko purane se jodta hai: subset sums me hum total target paar hote hi ruk jaate the; yahan ek jodi niyam todte hi rukte hain; dono ek hi aadat hain, niyam ko us sabse pehle pal par check karo jab wo fail ho sakta hai, taaki ek fail check ek leaf ki jagah poora subtree hata de.**
