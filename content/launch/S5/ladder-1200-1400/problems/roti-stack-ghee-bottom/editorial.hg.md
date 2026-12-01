## Samasya

**Plate rotiyon ka ek stack hai. `1 x c` upar `c` rotiyan rakhta hai, har ek par `x` grams ghee. `2` upar wali roti leta hai aur uska ghee print karta hai (ya plate khaali ho to `-1`). `3 k v` neeche ki `k` rotiyon me se har ek me `v` grams jodta hai (kam hon to sab me). `5 · 10^4` commands tak aur ek batch me `100` rotiyan tak, to `5 · 10^6` rotiyan tak.**

```text
Input      Output
10         8
1 5 2      16
1 8 1      7
3 2 10     16
2          -1
3 9 1
2
1 7 1
2
2
2
```

5 grams wali do rotiyan neeche jaati hain, phir 8 wali ek. Pour `3 2 10` neeche ki do rotiyon tak pahunchta hai: dono me 15. Upar wali roti, 8, serve hoti hai. Pour `3 9 1` 9 rotiyan maangta hai par plate par 2 hain, to dono ko 1 aur milta hai: dono me 16. Ek 16 serve hoti hai, ek 7 upar aati hai aur serve hoti hai, phir aakhri 16, aur phir plate khaali hai: `-1`.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai, to pehle pata lagate hain ki ye kis tarah ki problem hai. Kahani me ek **stack** hai (upar se andar, upar se bahar), aur ek ajeeb operation jo stack ke **neeche** ko chhoota hai. Stack upar fast hai aur neeche slow, to saari mushkil usi ajeeb operation me hai. Sawaal ye hai: `k` rotiyon par chale bina "neeche ki `k` badlo" ko sasta kaise banayein?

> **Note:** Interview me har "stack plus bulk update" wale design sawaal par pehle teen cheezein poochho: "bulk update upar ko chhoota hai ya neeche ko?", "jab `k` stack se bada ho to kya hota hai?" aur "kya har element ki value kabhi bhi chahiye, ya sirf jab wo nikle?". Yahan: neeche; sabko milta hai; sirf jab nikle. Aakhri jawab hi wo chaabi hai jo lazy method ko mumkin banata hai.

Statement ko uske **key parts** me todte hain:

- Plate ek **stack** hai. `1 x c` `c` rotiyan push karta hai, sab par ghee `x`.
- `2` upar wali roti **pop** karta hai aur uska ghee print karta hai. Khaali plate par `-1` print karta hai aur kuch nahi badalta.
- `3 k v` **neeche** ki `min(k, size)` rotiyon me `v` jodta hai. Khaali plate par kuch nahi karta.
- Hum value **sirf tab print karte hain jab roti plate se nikalti hai**.
- Ek roti ka ghee `10^6 + 5 · 10^4 · 10^6` tak, lagbhag `5 · 10^10`, ja sakta hai: **64 bits**.

Koi bhi logic se pehle, us class ka shape likhte hain jise hum bharenge:

```python
class RotiPlate:
    def push(self, x, c):
        # put c rotis with x grams each on top
        ...

    def pour(self, k, v):
        # every roti among the bottom min(k, size) gets v more grams
        ...

    def serve(self):
        # remove the top roti and return its ghee, or -1 if the plate is empty
        ...
```

Andar kya jaayega, abhi nahi pata. Par operations, output aur size pata hain.

### Input ke baare me sawaal

- Kitne commands? **1 se `5 · 10^4`.**
- Ek batch me kitni rotiyan? **1 se `100`.** To plate par `5 · 10^6` rotiyan tak ho sakti hain.
- `x` aur `v` kitne bade? **1 se `10^6` grams.**
- `k` kitna bada? **1 se `10^7`**, to ye plate se bahut bada ho sakta hai.
- Kya hamesha koi serve hota hai? **Haan**, kam se kam ek, to output ki kam se kam ek line hai.

### Method ke baare me sawaal

- Kya neeche ki `k` rotiyon me se har ek me seedha `v` jod sakte hain? **Sahi hai, par slow.** Ek pour `5 · 10^6` rotiyon ko chhoo sakta hai, aur `2.5 · 10^4` pours ho sakte hain: `10^10` se zyada additions.
- Kya hume kabhi aisi roti ka ghee chahiye jo abhi plate par hai? **Nahi.** Hum roti ka ghee sirf us pal print karte hain jab wo nikalti hai, aur wo hamesha upar se nikalti hai.
- To kya pour karne ki jagah uska ek **note** likh kar baad me hisaab chuka sakte hain? **Haan.** Poora idea yahi hai: ek lazy note jo upar ki rotiyan nikalne ke saath stack me neeche chalta hai.

### Output ke baare me sawaal

- Print kab karte hain? **Sirf `2` par.** Har serve ki ek line.
- Khaali plate par kya print karte hain? **`-1`.**
- Print hone wali value kitni badi ho sakti hai? Lagbhag `5 · 10^10`. **64 bits.**

### Kaunsa tool aur kyun

Clue tha "ek stack, aur ek update jo neeche ke `k` elements ko lagta hai". Stack sasta sirf apna upar dekh sakta hai, to hum kabhi neeche nahi chalte. Iski jagah hum ek jagah ek **lazy note** chhodte hain, sabse oonchi roti jahan tak pour pahunchta hai, jiska matlab hai "yahan se neeche sab par `v` baaki hai". Jab upar wali roti nikalti hai, wo apna note padhti hai aur use apne neeche wali roti ko **aage de deti hai**, kyunki note us roti ko bhi dhakta hai. Har operation constant kaam karta hai. Ye ek **amortized / lazy stack** hai: wahi trick jise segment trees lazy propagation kehte hain, apne sabse saade roop me. Heap, queue ya sorted structure madad nahi karta, kyunki rotiyon ka order stack tay karta hai aur kabhi nahi badalta.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
1 1 1, 1 2 1, 3 1 100, 2, 2          ->  2 101
```

**Kyun ye example?** Ye doosre sample ke kareeb hai. Pour sirf neeche wali roti tak pahunchta hai. Upar wali roti `2` bina ghee jude nikalni chahiye, aur neeche wali roti `1` `101` ke saath. Agar hum neeche ki `k` ki jagah upar ki `k` par pour karein (stacks ke saath bahut aam chook), to `102 1` print hota hai.

```text
1 5 2, 1 8 1, 3 2 10, 2, 2, 2        ->  8 15 15
```

**Kyun ye example?** Pour ka note neeche se doosri roti (height 1) par baithta hai. Upar wali roti, 8, dhaki nahi hai: 8 ke roop me nikalti hai. Agli roti, height 1 par, ke paas note hai: 15. Aakhri roti, height 0 par, bhi usi note se dhaki hai, par note height 1 par likha gaya tha, height 0 par nahi. Agar height 1 wali roti ke nikalte waqt hum **note neeche dena** bhool jaayein, to neeche wali roti 15 ki jagah 5 nikalti hai.

```text
3 3 5, 1 1 1, 2                      ->  1
```

**Kyun ye example?** Khaali plate par pour kuch nahi karta. Use baad me aane wali rotiyon ke liye bacha kar nahi rakhna. Jo solution size check kiye bina index `k − 1` par note likhta hai, wo yahan plate ke bahar likhta hai, ya usse bura, baad wali roti ko zyada ameer bana deta hai.

```text
1 4 3, 3 10 2, 2, 2, 2, 2            ->  6 6 6 -1
```

**Kyun ye example?** Pour 10 rotiyan maangta hai par plate par sirf 3 hain. Sabko ghee milta hai. Jo solution "bahut gehre" pour ko chhod deta hai wo `4 4 4 -1` print karta hai. Aakhri serve ko plate khaali milti hai aur wo `-1` print karta hai.

Jo dikha wo likh lete hain:

- Neeche ki `k` rotiyon par pour **"height `idx` aur uske neeche sab"** par pour hai, jahan `idx = min(k, size) − 1`.
- To hum har height `i` ke liye ek number `add[i]` rakh sakte hain: "height `i` ya usse neeche ki har roti par abhi `add[i]` grams baaki hain".
- Tab height `i` wali roti par baaki ghee upar tak ke saare `j ≥ i` ke `add[j]` ka sum hai.
- Roti sirf tab nikalti hai jab wo **upar** ho. Us pal sirf `j ≥ i` khud `i` hai. To uska baaki ghee bas `add[top]` hai.
- Jab wo nikalti hai, uska note uske neeche sab par ab bhi laagu hai, to hum `add[top]` ko `add[top − 1]` me jodte hain.

### Note dhaki hui hisse ke upar kyun jaata hai, neeche kyun nahi

Ek swabhavik sawaal: hum note height `idx`, sabse **oonchi** dhaki roti, par kyun likhte hain, height 0 par kyun nahi? Socho kin rotiyon ko use dekhna chahiye. Dhaki rotiyan heights `0` se `idx` hain. `idx` se upar ki rotiyon ko use **nahi** dekhna chahiye. Hamara niyam kehta hai ki roti apni height se upar tak ka har note dekhti hai. Height `idx` ka note heights `0` se `idx` dekhti hain aur upar koi nahi: bilkul sahi. Height 0 ka note sirf height 0 wali roti dekhti, aur baaki dhaki rotiyan use miss kar deti. To "roti apni height aur upar ke notes dekhti hai" note ko sabse oonchi dhaki height par baithne par majboor karta hai.

Isse pass-down step bhi samajh aata hai. Jab height `t` wali roti nikalti hai, heights `0` se `t − 1` ko ab bhi uska note chahiye, aur unme sabse oonchi `t − 1` hai. To note `t − 1` par chala jaata hai, aur niyam "note sabse oonchi dhaki roti par baithta hai" sach rehta hai.

### Note ko neeche chalte dekhna

Ek note ko kai serves me follow karte hain. 1 gram wali 4 rotiyan rakho, `3 3 5` pour karo, aur phir 4 baar serve karo.

```text
after 1 1 4      val 1 1 1 1     add 0 0 0 0
after 3 3 5      val 1 1 1 1     add 0 0 5 0      note at height 2
serve            prints 1 + 0 = 1                  add 0 0 5
serve            prints 1 + 5 = 6                  add 0 5        note moved to height 1
serve            prints 1 + 5 = 6                  add 5          note moved to height 0
serve            prints 1 + 5 = 6                  (empty)
```

Upar wali roti dhaki nahi thi aur 1 ke saath nikli. Teeno dhaki rotiyan 6 ke saath nikli, aur note har serve par ek height neeche chala. Kisi step ne `add` ke do se zyada cells nahi chhooye.

### Brute force

Pehla sahi idea kahani ko follow karta hai: har roti ka asli ghee rakho, aur pour par neeche ki rotiyon par chalo.

```python
def pour(self, k, v):
    for i in range(min(k, len(self.st))):
        self.st[i] += v               # walk over the bottom rotis one by one
```

Ye saaf taur par sahi hai. Par ek pour `min(k, size)` steps leta hai. 100 rotiyon ke `2.5 · 10^4` batches ke saath plate par `2.5 · 10^6` rotiyan hoti hain, aur poori plate tak pahunchne wale `2.5 · 10^4` pours `6 · 10^10` se zyada additions lete hain. Ye hamara **wrong turn** hai: stack me neeche se chalne wala koi bhi operation is baat ka sanket hai ki hum stack ko uske swabhav ke khilaaf use kar rahe hain. Seekh: agar value sirf upar padhi jaati hai, to kaam bhi sirf upar karo.

### Optimal

Plate jitne oonche do arrays rakho, `val` aur `add`:

- `val[i]`: height `i` wali roti ka wo ghee jo rakhte waqt tha;
- `add[i]`: note "height `i` ya neeche ki har roti par abhi `add[i]` grams baaki hain".

Teen operations:

```text
push(x, c):  repeat c times: val.append(x), add.append(0)
pour(k, v):  idx = min(k, size) - 1
             if idx >= 0: add[idx] += v          # one note, at the highest roti it reaches
serve():     if size == 0: return -1
             t = size - 1
             ans = val[t] + add[t]               # the top roti's note is all it is owed
             if t > 0: add[t - 1] += add[t]       # the note still covers everything below
             remove the top from val and add
             return ans
```

`val[t] + add[t]` sahi ghee kyun hai? **Invariant** likhte hain: plate par height `i` wali har roti ka asli ghee `val[i]` plus `i` se upar tak ki saari heights `j` ke `add[j]` ka sum hai.

- **Shuru me** plate khaali hai: check karne ko kuch nahi.
- **push**: nayi roti ko `add = 0` milta hai aur uska asli ghee `x = val` hai. Neeche ki rotiyon ke sum me ek naya `j` judta hai jiska `add[j] = 0` hai: unke liye kuch nahi badalta.
- **pour**: `add[idx]` me `v` jodna height `≤ idx` wali har roti ke sum me `v` jodta hai, jo theek neeche ki `idx + 1 = min(k, size)` rotiyan hain. `idx` se upar ki rotiyon ke sum me `j = idx` nahi aata. Sahi.
- **serve**: height `t` wali upar ki roti ke sum me sirf `j = t` hai, to uska asli ghee `val[t] + add[t]` hai. Uske nikalne ke baad height `i < t` wali har roti ke sum se `add[t]` ghat jaata hai; `add[t]` ko `add[t − 1]` me jodna use wapas de deta hai, kyunki aise har `i` ki range me `t − 1` hai.

To invariant har operation ke baad sach rehta hai, aur print hui har value asli ghee hai.

Pehla sample haath se chalaate hain, index 0 se. Heights neeche se gini jaati hain.

| command | val | add | printed |
|---|---|---|---|
| `1 5 2` | 5 5 | 0 0 | |
| `1 8 1` | 5 5 8 | 0 0 0 | |
| `3 2 10` | 5 5 8 | 0 10 0 | |
| `2` | 5 5 | 0 10 | 8 + 0 = 8 |
| `3 9 1` | 5 5 | 0 11 | |
| `2` | 5 | 11 | 5 + 11 = 16 |
| `1 7 1` | 5 7 | 11 0 | |
| `2` | 5 | 11 | 7 + 0 = 7 |
| `2` | (empty) | (empty) | 5 + 11 = 16 |
| `2` | (empty) | (empty) | −1 |

Pehle `3 2 10` wali row dekho: note `10` height 1 par jaata hai, neeche ki do rotiyon me sabse oonchi, height 0 par nahi. Doosra `2` dekho: height 1 wali roti `5 + 11 = 16` ke saath nikalti hai, aur uska note `11` `add[0]` me neeche jaata hai, jo `0 + 11 = 11` ban jaata hai. Isi liye aakhri roti, height 0 par, 16 ke saath nikalti hai jabki kisi pour ne height 0 par kabhi nahi likha. Output `8 16 7 16 -1` hai.

## Code likho

Code me plan:

1. `q` padho. Ek khaali `RotiPlate` banao.
2. Har command ke liye `push(x, c)`, `serve()` (aur result print karo), ya `pour(k, v)` bulao.
3. Print hone wali values jama karo aur aakhir me ek line me ek print karo.

Har language me kuch details zaroori hain:

- **`idx = min(k, size) − 1`** C++ aur Java me `k` ko 64-bit number rakh kar nikala jaata hai, kyunki `k` `10^7` tak ho sakta hai aur hum use size se compare karte hain. Agar `idx` `−1` hai (khaali plate), to pour kuch nahi karta.
- **Har jagah 64-bit**: `val`, `add` aur answer. Jo roti `10^6` grams ke `2.5 · 10^4` pours ke dauraan neeche baithi rahe, uske paas `2.5 · 10^10` grams hote hain.
- Java aur C me arrays ek baar bante hain, sabse oonchi mumkin plate jitne (`100 · q`). Python aur JavaScript me lists `append` se badhti aur `pop` se ghatti hain.
- Python me `extend([x] * c)` `c` rotiyon ka batch ek fast call me rakh deta hai, `c` steps ke Python loop ki jagah.
- Serve par nikalti roti ka note **saaf** karna chahiye (ya slot hata do). Java aur C me slot array me rehta hai, isliye code `add[t] = 0` set karta hai; warna us height par agla push purana note le leta.

### Har operation O(1) kyun hai

`c` rotiyon ka `push` `c` steps leta hai, par har roti ek baar push hoti hai, to saare pushes milakar rotiyon ki kul ginti jitne hain, zyada se zyada `5 · 10^6`. `pour` ek addition leta hai. `serve` do additions aur ek removal leta hai. To poora run `O(q + total rotis)` hai, pours chahe kitne bhi gehre jaayein. Ise brute force se compare karo, jahan akela ek pour `5 · 10^6` le sakta hai.

### Amortized ya worst case?

"Amortized" shabd un structures ke liye use hota hai jahan ek operation mehenga ho sakta hai par saare operations ka total chhota rehta hai, jaise two-stack queue jo kabhi-kabhi poora stack shift karti hai. Yahan har pour aur har serve **worst case me** sasta hai: ek ya do additions, kabhi zyada nahi. Sirf batch push `c` steps leta hai, aur wo steps har roti ki poori zindagi me ek baar chukaaye jaate hain. To imaandaar bound hai "har pour aur serve `O(1)`, aur har roti ek baar push hoti hai". Interview me method samjhaate waqt batao ki tum kis tarah ka bound keh rahe ho: judge ya interviewer poochhega.

### Doosra wrong turn: ek global note

Ek lalchaane wala shortcut hai ek global counter: "har roti par `g` baaki hai". Ye tab chalta hai jab har pour poori plate tak pahunche, kyunki tab har roti par barabar baaki hota hai. Par neeche ki `k` rotiyon par pour rotiyon se alag-alag bartaav karta hai: `k` se upar wali dhaki nahi hoti. Ek counter unme fark nahi kar sakta. Seekh: note **ek height par** rakhna chahiye, taaki wo theek us height se neeche ki rotiyon ko dhake.

### Teesra wrong turn: roti ke hisaab se notes, height ke hisaab se nahi

Ek aur idea hai har roti ke andar un pours ki list rakhna jo use dhakte hain. Par ek pour `5 · 10^6` rotiyon tak dhakta hai, to use har ek me likhna phir se brute force hai. Use ek baar, sabse oonchi dhaki roti par likhna, aur stack ko use neeche le jaane dena, yahi kaam bachata hai.

[[code-tabs]]

## Jaancho aur seekho

[[visual:roti-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- Sirf pushes aur serves, koi pour nahi: rotiyan ulte order me apne ghee ke saath nikalti hain.
- Ek pour jo sab dhake, phir serves: har roti `x + v` ke saath nikalti hai.
- Khaali plate par pour, phir ek push aur ek serve: pour ka koi asar nahi.
- Khaali plate par `serve`: `-1`, aur agle commands aam tarah chalte hain.

### Doosra hand run: doosra sample

Doosra sample `3 3 5`, `1 1 1`, `1 2 1`, `3 1 100`, `2`, `2` hai.

| command | val | add | printed |
|---|---|---|---|
| `3 3 5` | (empty) | (empty) | |
| `1 1 1` | 1 | 0 | |
| `1 2 1` | 1 2 | 0 0 | |
| `3 1 100` | 1 2 | 100 0 | |
| `2` | 1 | 100 | 2 + 0 = 2 |
| `2` | (empty) | (empty) | 1 + 100 = 101 |

Pehle pour ko khaali plate milti hai: `idx = min(3, 0) − 1 = −1`, to kuch nahi likha jaata. Doosra pour sirf neeche wali roti tak pahunchta hai, to uska note height 0 par jaata hai. Output `2 101` hai.

### Code ko khud test karna

1. Dono samples chalao.
2. Asli list ke saath brute force likho aur use apne lazy code se 30 commands tak ki, chhote batches wali, kuch sau random command lists par compare karo. Plate se gehre pours, aur khaali plate par serves bhi daalo.
3. Ek bada test banao: 100 rotiyon ke `2.5 · 10^4` batches, phir serves ke saath mile poori plate par `2.5 · 10^4` pours. Brute force kai seconds leta hai; lazy code turant khatam hota hai. Values `2^31` paar karti hain, jo tumhare 64-bit types bhi check karta hai.

### Chhote tests problem kyun nahi dikhate

Samples par brute force aur lazy method dono pal bhar me khatam hote hain, aur same numbers print karte hain. Fark sirf oonchi plate aur bahut gehre pours par dikhta hai. Isi liye slow par sahi idea poora laga sakta hai: wo har us test ko paas karta hai jo tumne haath se likha. Submit se pehle ek operation ki worst cost ko operations ki ginti se guna karo. Yahan wo `5 · 10^6` rotiyan guna `2.5 · 10^4` pours hai, jo ek second me hone wale `10^8` simple steps se bahut aage hai. Ye number tumhe TLE milne se pehle hi lazy method dhoondhne ko kehta hai.

### Kitna fast kaafi hai?

| Method | Work in the worst case | Time |
|---|---|---|
| har roti par pour | `6 · 10^10` se zyada additions | minutes |
| lazy notes | lagbhag `5 · 10^6` pushes plus `5 · 10^4` steps | kuch ms |

### Time aur space

Time complexity **har pour aur har serve ke liye `O(1)`, aur `c` rotiyon ke har batch ke liye `O(c)`** hai: kul `O(q + R)`, jahan `R` push hui rotiyon ki kul ginti hai. Extra space `val` aur `add` ke liye **`O(R)`** hai: plate par har roti ke do numbers.

Brute force har pour par `O(R)` hai, to kul `O(q · R)`.

### Observations

- **Der se padho, lazy update karo.** Jab value sirf nikalne ke pal chahiye, to update tab tak note ban kar intezaar kar sakta hai.
- **Ek height ka note uske neeche sab ko dhakta hai.** Isse "neeche ki `k`" ek akela write ban jaata hai.
- **Stack note ko neeche le jaata hai.** Nikalti roti apna note neeche wali ko deti hai, to note hamesha us sabse oonchi roti par baithta hai jise wo ab bhi dhakta hai.
- **Jo nikle use saaf karo.** Dobara use hone wale slot me purana note nahi rehna chahiye.
- **Cost har element ke hisaab se gino, har operation ke hisaab se nahi.** Batch push mehenga dikhta hai, par har roti ek baar push aur zyada se zyada ek baar serve hoti hai, to total chhota hai.

### Aam galtiyan

- Neeche ki `k` ki jagah **upar ki `k` par pour**. Stack neeche se pehle store hota hai, to neeche ki `k` indices `0` se `k − 1` hain.
- Serve par **note neeche na dena**. Tab neeche ki rotiyan apne upar likhe har pour ko kho deti hain.
- **Plate se gehre pour ko chhod dena.** Use har roti tak pahunchna chahiye.
- **Khaali plate par note likhna.** Use kuch nahi karna chahiye.
- **`int` ghee.** Bahut se bade pours ke baad values `2^31` paar karti hain.
- **Roti-dar-roti pour.** Sahi, par bade tests par `10^10` se zyada additions.

### Test kiye gaye edge cases

- Ek push aur ek serve; khaali plate par serves; khaali plate par pour.
- Plate se bahut bade `k` wale pours, aur `k = 1` wale pours.
- 100 rotiyon ke batches jo millions ki plate banaate hain.
- Kuch rotiyon par `10^6` grams ke hazaaron pours, jahan ghee `2^31` paar karta hai.

### Interview follow-ups

- **"Ek operation jodo jo neeche wali roti ka ghee bina hataye print kare."** Uska ghee `val[0]` plus saare notes ka sum hai, to plate par har `add[j]` ka running total rakho; ye har pour par `v` se badalta hai aur serve par nahi badalta (note chalta hai, khota nahi), sivaay jab plate khaali ho jaaye.
- **"Iski jagah upar ki `k` par pour karo."** Tab height `size − k` ka note apne **upar** sab ko dhakega, aur baad me push hui nayi rotiyon ko wo nahi milna chahiye. Note ko us height ke saath rakho jahan wo shuru hota hai, aur baad me push hui rotiyon ke liye use ghatao; ya neeche se running sum wala difference array use karo.
- **"Jodne ki jagah guna karo."** Tab notes guna se judte hain, aur note neeche dene ka matlab `add[t − 1]` ko usse guna karna hai; wahi lazy idea har us operation ke liye chalta hai jo compose hota hai.
- **"Kai plates, aur ek pour jo plates ke paar pahunche."** Tab rotiyan ek stack nahi rehti, aur note ko wahan rehna padta hai jahan har plate ka dhaka hissa khatam hota hai; achha jawab har plate ko apna lazy stack banata hai aur pour ko har plate ke ek note me baant deta hai.
- **"Agar serve ek saath `m` rotiyan le aur unka total print kare to?"** Tab notes `m` baar neeche dene padenge, jo `O(m)` hai, ab bhi `m` rotiyan padhne ki keemat.

**Reflection: jab stack ko apne neeche ke hisse ke liye update mile par values sirf upar padhi jaayein, update jahan tak pahunche us sabse oonche element par ek lazy note likho, aur har nikalte element ko apna note neeche dene do.**
