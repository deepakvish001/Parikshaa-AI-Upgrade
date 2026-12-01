## Samasya

**`n` jobs ek line me intezaar karti hain; job `i` ki urgency `u[i]` hai. Aage wali job print hoti hai agar kisi intezaar karti job ki urgency strictly zyada na ho; warna wo peeche jaati hai. Har job ke liye wo turn (1, 2, ...) print karo jisme wo print hoti hai. `10^5` jobs tak.**

```text
Input           Output
6               3 6 1 4 5 2
2 1 3 2 1 3
```

Jobs `0` aur `1` peeche jaati hain, kyunki job `2` ki urgency 3 hai. Job `2` turn 1 par print hoti hai. Phir jobs `3` aur `4` peeche jaati hain, aur job `5` (urgency 3) turn 2 par print hoti hai. Ab bachi sabse urgent jobs ki urgency 2 hai, aur line `0 1 3 4` hai: job `0` print hoti hai (turn 3), job `1` peeche jaati hai, job `3` print hoti hai (turn 4). Aakhir me job `4` aur phir job `1`: turns 5 aur 6.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai, to pehle pata lagate hain ki ye kis tarah ki problem hai. Kahani ek **queue** ki hai jisme ghumaane ka niyam hai, to pehla idea use simulate karna hai. Sawaal ye hai ki kya simulation kaafi fast hai, aur agar nahi, to ghumaana asal me karta kya hai. Is problem me ghumaana ek jaal hai: ye main ghatna lagta hai, par kabhi kuch zaroori nahi badalta.

> **Note:** Interview me har "aage wala peeche jaata hai jab tak ..." wale sawaal par pehle poochho: "kya comparison strict hai?", "kya peeche bhejna ek step ginta hai?" aur "kya barabar items apna order rakhte hain?". Yahan: strictly zyada, nahi, aur barabar jobs us order me print hoti hain jisme wo aage aati hain. Ye teen jawab poora method tay karte hain.

Statement ko uske **key parts** me todte hain:

- Line ek **queue** hai: aage se lo, peeche rakho.
- Aage wali job tabhi **print** hoti hai jab **kisi intezaar karti job** ki urgency **strictly zyada** na ho. Barabar urgency use nahi rokti.
- Jo job print nahi hoti wo **peeche** jaati hai, aur wo move **turn nahi** hai.
- Hum **har job** ka print turn print karte hain, input ke order me.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def print_turns(u):
    # u[i]: urgency of the job at place i (place 0 is the front)
    # return turn, where turn[i] is the turn (from 1) at which job i is printed
    ...
```

Andar kya jaayega, abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitni jobs? **1 se `10^5`.**
- Urgency kitni badi? **1 se `10^6`.**
- Kya urgencies repeat ho sakti hain? **Haan**, aur ye problem ties me hi tay hoti hai.
- Kya line sorted hai? **Nahi.**

### Method ke baare me sawaal

- Kya line simulate kar sakte hain? **Sahi hai, par slow.** Agar urgencies line ke saath badhti hain, to har print ko lagbhag poora chakkar chahiye: lagbhag `n^2 / 2 = 5 · 10^9` moves.
- Peeche bhejne se kya badalta hai? **Circle order me kuch nahi.** Agar jobs ko circle me likhein, to aage wali ko lekar peeche rakhna bas circle ko ek jagah ghumaana hai. Jobs hamesha apna circle order rakhti hain; sirf **shuruaati point** chalta hai, aur print hui jobs gayab hoti hain.
- To agla print kaun tay karta hai? **Abhi intezaar karti sabse oonchi urgency**, aur circle par **front kahan hai**.

### Output ke baare me sawaal

- Kitne numbers print karte hain? **`n`**, har job ka ek turn, input order me.
- Kaunse turns aate hain? **1 se `n` tak har number theek ek baar**, kyunki har job ek baar print hoti hai.

### Kaunsa tool aur kyun

Clue tha "ek queue jo ghoomti rehti hai, `n` `10^5` tak". Simulation queue ka tool hai, par keemat ghumaane me hai, prints me nahi. Insight ye hai ki ghumaana **circle order** bachaye rakhta hai, to poori process **sorting** se bayaan ho sakti hai: sabse oonchi urgency ki jobs pehle print hoti hain, circle order me, aakhri print hui job ke theek baad se shuru karke; phir agli urgency, aur aise hi. Tool hai **queue ki samajh plus urgency se sorting aur ek chalta pointer**. Heap ki zaroorat nahi, kyunki urgencies kabhi nahi badalti: ek sort levels ka order ek baar de deta hai.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
urgencies 5 5 1 5 9                  ->  2 3 5 4 1
```

**Kyun ye example?** Ye doosra sample hai. Job `4` (urgency 9) pehle print hoti hai, turn 1 par. Us pal front job `4` ke theek baad hai, jo line ka ant hai, to circle ghoom jaata hai: agla front job `0` hai. Urgency-5 wali jobs `0, 1, 3` order me print hoti hain: turns 2, 3, 4. Job `2` aakhir me aati hai: turn 5. Jo solution har level ko hamesha **original line ki shuruaat se** print karta hai, use yahan kismat se same answer milta hai, kyunki pointer ghoom kar shuruaat par aa gaya. Agla example use todta hai.

```text
urgencies 1 3 2 2                    ->  4 1 2 3
```

**Kyun ye example?** Job `1` pehle print hoti hai. Front ab job `1` ke theek baad, job `2` par hai. Urgency-2 wali jobs `2` aur `3` hain, aur dono front ke baad aati hain, to wo turns 2 aur 3 par print hoti hain; job `0` aakhir tak intezaar karti hai. Circle ki shuruaat hi job `0` ko intezaar karwati hai. Ab ise `2 3 1 2` me badlo: job `1` print hone ke baad front job `2` (urgency 1) hai, jo peeche jaati hai; job `3` turn 2 par print hoti hai, aur phir job `0` turn 3 par. Jo solution har level ko line ki shuruaat se print karta hai wo job `0` ko job `3` se pehle print karta hai.

```text
urgencies 4 4 4                      ->  1 2 3
```

**Kyun ye example?** Barabar urgencies ek doosre ko kabhi peeche nahi dhakelti, kyunki niyam **strictly** zyada kehta hai. Wo line order me print hoti hain. Jo solution aage wali job ko tab peeche bhejta hai jab kisi doosri job ki urgency **barabar ya zyada** ho, wo yahan hamesha ke liye ghoomta rehta hai.

```text
urgencies 1 2 3 ... 100000           ->  100000 99999 ... 1
```

**Kyun ye example?** Urgencies line ke saath badhti hain. Har print se pehle baaki poori line ko ghoomna padta hai, to simulation lagbhag `5 · 10^9` moves karta hai. Answer haath se aasaan hai: aakhri job pehle print hoti hai, phir usse pehle wali, aur aise hi.

Jo dikha wo likh lete hain:

- Peeche bhejna circle ka ek ghumaav hai. **Intezaar karti jobs ka circle order kabhi nahi badalta.** Sirf front ki jagah chalti hai, aur print hui jobs nikal jaati hain.
- Job print hone ke baad naya front circle order me **uske baad ki agli intezaar karti job** hai.
- Maan lo `M` abhi intezaar karti sabse oonchi urgency hai. Pehli `M`-job ke aage ki har job ki urgency kam hai, to wo peeche jaati hai. To agla print hai **aakhri print hui job ke baad circle order me pehli `M`-job**.
- Us print ke baad `M` ab bhi sabse oonchi hai (agar aur `M`-jobs intezaar me hain), to wahi niyam dohraata hai: `M`-jobs **ek ke baad ek, circle order me, aakhri print hui job ke theek baad se** print hoti hain.
- Jab aakhri `M`-job print hoti hai, agla level **usi** job ke theek baad se shuru hota hai.

### Brute force

Pehla sahi idea line ko simulate karta hai, theek waise jaise Joshi sir karte hain.

```python
from collections import deque

def print_turns(u):
    q = deque(range(len(u)))
    turn = [0] * len(u)
    t = 0
    while q:
        j = q.popleft()
        if any(u[x] > u[j] for x in q):    # someone more urgent is waiting
            q.append(j)
        else:
            t += 1
            turn[j] = t
    return turn
```

Ye saaf taur par sahi hai. Par check `any(...)` `O(n)` hai, aur moves ki ginti lagbhag `n^2 / 2` ho sakti hai. Agar har urgency ki ginti rakh kar check `O(1)` bhi bana dein (taaki intezaar karti sabse oonchi urgency hamesha pata ho), to bhi urgencies line ke saath badhne par akele moves lagbhag `5 · 10^9` hain. Ye hamara **wrong turn** hai: humne check tez kiya, par asli keemat ghumaane ki thi, aur ghumaana kuch kaam ka nahi karta. Seekh: simulation ke kisi step ko tez karne se pehle poochho ki kya wo step kuch zaroori badalta hai.

### Optimal

Jobs ko urgency se group karo. Group ke andar positions sorted rakho, taaki wo jagah 0 se circle order me hon. `last` rakho, aakhri print hui job ki position (`−1` se shuru karo, matlab "front jagah 0 par hai").

```text
t = 0, last = -1
for each urgency level, from the highest to the lowest:
    idx = the positions with this urgency, sorted
    k = the first index in idx with idx[k] > last      # the first job after the last printed one
    for j in idx[k:] + idx[:k]:                        # circle order, starting there
        t += 1
        turn[j] = t
    last = the last job printed in this level          # idx[k - 1], or idx[-1] when k == 0
return turn
```

`idx[k:] + idx[:k]` sahi order kyun deta hai? Is level ki intezaar karti jobs, `last` ke theek baad se circle order me, ye hain: pehle `last` se badi positions (badhte order me), phir, circle ke line ke ant ke paar ghoomne ke baad, `last` se chhoti positions (phir badhte order me). Oonche levels ki jobs pehle hi print ho chuki hain, aur neeche levels ki jobs sirf ghoomti hain, to wo ye order kabhi nahi badalti.

`k > 0` hone par aakhri print hui job `idx[k − 1]` kyun hai? Print order `idx[:k]` par khatam hota hai, aur uska aakhri element `idx[k − 1]` hai. Jab `k == 0`, order bas `idx` hai, aur aakhri element `idx[−1]` hai. Ye pointer hi wo poori state hai jo ek level se agle level tak jaati hai.

Pehla sample haath se chalaate hain, index 0 se. Urgencies `2 1 3 2 1 3`, positions `0` se `5`.

| level | positions | last before | k | print order | turns | last after |
|---|---|---|---|---|---|---|
| 3 | 2 5 | −1 | 0 | 2, 5 | 1, 2 | 5 |
| 2 | 0 3 | 5 | 2 | 0, 3 | 3, 4 | 3 |
| 1 | 1 4 | 3 | 1 | 4, 1 | 5, 6 | 1 |

Level 2 dekho: koi position `last = 5` se badi nahi, to `k = 2` (poori list), aur order shuruaat par ghoom jaata hai: `0, 3`. Level 1 dekho: position 4 `last = 3` ke baad pehli hai, to job 4 job 1 se pehle print hoti hai, jabki input me job 1 pehle hai. Job ke hisaab se: job 0 turn 3 par, job 1 6 par, job 2 1 par, job 3 4 par, job 4 5 par, job 5 2 par. Output `3 6 1 4 5 2` hai.

### Circle order kabhi kyun nahi badalta: kareeb se

Line `0 1 2 3 4 5` ko circle par likho, front par ek arrow ke saath. Job `0` ko aage se lekar peeche rakhne se `1 2 3 4 5 0` banta hai: circle par arrow ke sivaay kuch nahi hila, jo ab `1` ki taraf hai. Job print karna use circle se hatata hai aur arrow ko agli job par le jaata hai. To kisi bhi pal line hai "intezaar karti jobs, circle order me, arrow se shuru", aur arrow hamesha aakhri print hui job ke theek baad hai. Method me sab kuch isi ek tasveer se nikalta hai, aur aisi queue pehli baar milne par ise kaagaz par banana faayde ka hai.

### Doosra wrong turn: jobs ka heap

`(urgency high first, position)` se ordered heap har level ki jobs ko **position** order me deta hai, jagah 0 se. Ye levels sahi deta hai par level ke andar ka order galat, theek "original line ki shuruaat se shuru karo" wale bug jaisa. Fix behtar heap nahi, pointer hai: level ke andar `last` ke baad ki pehli position se shuru karo.

### Teesra wrong turn: level ki pehli print hui job yaad rakhna

Level print hone ke baad kuch solutions `last` ko us level ki **aakhri** ki jagah **pehli** print hui job par set karte hain. Ye swabhavik chook hai, kyunki pehli job wahi hai jo humne search se dhoondhi. Par level ke baad line ka front **aakhri** print hui job ke theek baad hai, aur agla level wahin se shuru hona chahiye. Pehla sample hi ise dikhata hai: level 3 ke baad sahi `last` job 5 hai, to level 2 job 0 aur phir job 3 print karta hai. `last` ko level 3 ki pehli print hui job 2 par rakhne se level 2 job 3 se shuru hota aur iski jagah `3, 0` print karta.

### Pehle sample ki line, step by step

Circle wali tasveer ko asli line se check karte hain. Har row simulation ke ek step ke baad ki line dikhati hai, front left par.

```text
line              front job   action
0 1 2 3 4 5       0 (u=2)     3 is waiting: to the back
1 2 3 4 5 0       1 (u=1)     to the back
2 3 4 5 0 1       2 (u=3)     printed, turn 1
3 4 5 0 1         3 (u=2)     to the back
4 5 0 1 3         4 (u=1)     to the back
5 0 1 3 4         5 (u=3)     printed, turn 2
0 1 3 4           0 (u=2)     printed, turn 3
1 3 4             1 (u=1)     to the back
3 4 1             3 (u=2)     printed, turn 4
4 1               4 (u=1)     printed, turn 5
1                 1 (u=1)     printed, turn 6
```

Kisi bhi row ko circle ki tarah padho: wo hamesha `0 1 2 3 4 5` hai, kuch jobs hata kar, kahin se shuru. Job 2 print hone ke baad line job 3 se shuru hoti hai; job 5 ke baad job 0 se (ghumaav); job 3 ke baad job 4 se. Wo shuruaati point theek `last + 1` hai, method ka pointer.

### Simulation kitne moves karta hai?

Line `1 2 3 ... n` lo. Sabse urgent job, `n − 1` (urgency `n`), peeche hai, to uske aage ki saari `n − 1` jobs uske print hone se pehle ek-ek baar peeche jaati hain. Phir line `0 1 ... n − 2` hai, aur phir sabse urgent peeche hai: `n − 2` moves. Kul `(n − 1) + (n − 2) + ... + 1`, lagbhag `n^2 / 2`. `n = 10^5` par ye `5 · 10^9` moves hain, har ek deque par ek pop aur ek push. Koi check ise tez nahi kar sakta, kyunki moves khud keemat hain. Hamara method yahi line ek sort aur `n` steps me karta hai: har job apna alag level hai, har block me ek hi job hai, aur turns `n, n − 1, ..., 1` nikalte hain.

## Code likho

Code me plan:

1. Urgencies padho.
2. Positions ko `(urgency descending, position ascending)` se sort karo. Tab har level lagaatar entries ka ek block hai, aur block ke andar positions badhti hain.
3. Har block ke liye: `k` dhoondho, `last` se badi pehli position (binary search, ya simple walk, kyunki saare blocks ka total `n` hai).
4. Turns `block[k:]`, phir `block[:k]` ke order me do. `last` ko turn paane wali aakhri position par set karo.
5. Turns input order me ek line par print karo.

Har language me kuch details zaroori hain:

- **Ties ke saath sorting**: urgency oonchi pehle, aur barabar urgency par chhoti position pehle. C++ aur C me ye comparator hai; Java dono ko ek `long` key me pack karke primitive longs sort karta hai, jo fast hai; Python order me scan karte hue positions ko dictionary me group karta hai, to har group pehle se sorted hai.
- **`last` `−1` se shuru hota hai**, jo har position se chhota hai, to pehla level apni sabse chhoti position se shuru hota hai.
- **Ghumaav**: `(k + r) % m` size `m` ke block par `k` se shuru karke circle order me chalta hai, nayi lists banaaye bina.
- Answers zyada se zyada `10^5` hain: int kaafi hai.

### `k` ke walk ki keemat

C, Java aur JavaScript me references `k` ko block ki shuruaat se saadi walk se dhoondhte hain. Wo walk zyada se zyada block ke size jitni hai, aur saare blocks me milakar `n` entries hain, to saari walks milakar `O(n)` hain. Binary search har block par `O(log m)` leta; dono theek hain. Zaroori ye hai ki hum har level par poori line kabhi nahi chalte, jo `n` levels guna `n` jobs ho sakta tha.

[[code-tabs]]

## Jaancho aur seekho

[[visual:printer-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- Ek job: `1`.
- Saari urgencies barabar: `1 2 3 ... n`, line ka order.
- Urgencies strictly ghatti hui: phir `1 2 3 ... n`, kyunki front hamesha sabse urgent hai.
- Urgencies strictly badhti hui: `n n−1 ... 1`, kyunki aakhri job pehle print hoti hai, phir usse pehle wali, aur aise hi.

### Doosra hand run: doosra sample

Urgencies `5 5 1 5 9`.

| level | positions | last before | k | print order | turns | last after |
|---|---|---|---|---|---|---|
| 9 | 4 | −1 | 0 | 4 | 1 | 4 |
| 5 | 0 1 3 | 4 | 3 | 0, 1, 3 | 2, 3, 4 | 3 |
| 1 | 2 | 3 | 1 | 2 | 5 | 2 |

Level 5 par koi position `last = 4` ke baad nahi, to `k = 3` aur order shuruaat par ghoomta hai. Level 1 par akeli job `2` hai; `k = 1` ka matlab "ant ke baad", to order ghoomta hai aur job 2 print hoti hai. Output `2 3 5 4 1` hai.

### Code ko khud test karna

1. Dono samples chalao.
2. Simulation brute force likho aur use apne method se 12 jobs tak ki kuch sau random lines par compare karo, urgencies 1 se 5, taaki ties aam hon.
3. Upar ki chaar sanity lines try karo: barabar, ghatti, badhti, aur ek job.
4. `10^5` jobs ka ek bada test banao jinki urgencies line ke saath badhti hain. Simulation kai seconds chalta hai; tumhara method turant khatam hota hai.

### Kitna fast kaafi hai?

| Method | Work for `n = 10^5` | Time |
|---|---|---|
| `O(n)` check wala simulation | lagbhag `10^15` tak | kabhi nahi |
| `O(1)` check wala simulation | lagbhag `5 · 10^9` moves | seconds |
| sort aur ek pointer | ek sort, `n` steps | kuch ms |

### Contest me clue padhna

Contest version clinic ke patients, playlist ke gaane ya print spooler ki files ki baat kar sakta hai. Sanket wahi rehte hain: ek **queue**, ek item jo kisi shart par **peeche** jaata hai, aur sawaal ki har item **kab** nikalta hai. Jab ye dikhein, circle banao aur poochho ki ghumaav kya bachata hai. Agar shart sirf aisi values par depend karti hai jo kabhi nahi badalti (yahan urgencies), to nikalne ka order sorting se tay hai, aur ek pointer simulation ki jagah le leta hai. Agar intezaar ke dauraan values badalti hain (jaise intezaar karti jobs zyada urgent ho jaayein), to akeli circle trick kaafi nahi, aur heap ya tree chahiye ho sakta hai.

### Har job ka turn, har turn ki job nahi

Output job `0`, job `1`, aur aage ke liye wo turn batata hai jisme wo print hoti hai. Galti se doosri list print karna aasaan hai: turn 1 par kaunsi job print hui, turn 2 par, aur aage. Pehle sample ke liye wo doosri list `2 5 0 3 4 1` hai, jabki sahi output `3 6 1 4 5 2` hai. Dono lists ek doosre ki inverse permutations hain. Method swabhavik roop se jobs ko print order me deta hai; loop ke andar `turn[j] = t` likhna use maangi gayi list me badal deta hai.

### Time aur space

Time complexity sort ke liye **`O(n log n)`** hai, plus turns dene ke liye `O(n)`. Order aur answers ke liye extra space **`O(n)`** hai.

Simulation worst case me `O(n^2)` moves hai, fast check ke saath bhi.

### Observations

- **Ghumaav badlaav nahi hai.** Front ko peeche le jaana circle order bachata hai; sirf shuruaati point chalta hai. Bahut si queue problems ise chhupaati hain.
- **Level ke hisaab se process karo.** Jab niyam hamesha sabse oonchi value ko pehle serve kare, values ek baar sort karo aur har level ko ek block ki tarah sambhalo.
- **Levels ke beech ek pointer le jao.** Aakhri print hui job ki position hi wo akeli state hai jo ek level ko agle se jodti hai.
- **Strict ya non-strict ties tay karta hai.** Yahan barabar jobs ek doosre ko kabhi peeche nahi dhakelti, to ek level circle ke ek chakkar me print hota hai.
- **Simulation ko uski apni keemat se check karo.** Simulation achha pehla jawab aur perfect brute force hai, par us par bharosa karne se pehle worst input par uske steps gino. Jab ginti arabon me ho, wo invariant dhoondho jo boring steps chhodne de.

### Aam galtiyan

- Aakhri print hui job ke theek baad ki jagah **har level ko jagah 0 se shuru karna**.
- **`last` ko level ki pehli job par set karna** aakhri ki jagah.
- **Job ko peeche bhejne ke liye "barabar ya zyada" use karna**: tab barabar jobs ek doosre ko hamesha peeche dhakelti hain.
- Har job ke turn ki jagah **jobs ka order print karna** (turn 1, 2, ... par kaunsi job). Output job se indexed hai.
- **Line simulate karna.** Sahi, par hamare anti tests par lagbhag `5 · 10^9` moves.

### Test kiye gaye edge cases

- Ek job; saari urgencies barabar; strictly badhti aur strictly ghatti lines.
- Sirf kuch alag urgencies, to har level ghumaav ke saath ek bada block hai.
- Oonchi aur neechi urgencies baari-baari se.
- Badhti urgencies wali `10^5` jobs, jahan simulation ko lagbhag `5 · 10^9` moves chahiye.

### Interview follow-ups

- **"Sirf job `m` ka turn batao."** Wahi method chalao, aur job `m` ko turn milte hi ruk jao; ya level dar level gino ki usse pehle kitni jobs print hoti hain.
- **"Printer ke kaam karte waqt nayi jobs peeche judti hain."** Tab circle badalta hai aur levels fixed nahi rehte. Intezaar karti jobs ka balanced tree, urgency aur circle me judne ke counter se keyed, "front ke baad top level ki pehli job" `O(log n)` me bata sakta hai.
- **"Job ko peeche bhejne me ek second lagta hai, aur print me `p[j]` seconds; har job kab khatam hoti hai?"** Ab ghumaav maayne rakhta hai. Do prints ke beech moves ki ginti front aur agli print hone wali job ke beech intezaar karti jobs ki ginti hai, jise positions par Fenwick tree `O(log n)` me gin sakta hai.
- **"Ek hi line ko do printers serve karte hain."** Tab har round me do jobs nikalti hain, aur circle wali tasveer ab bhi sahi hai, par dono printers ek hi top level ke liye ladte hain; achha jawab pehle tay karta hai ki dono free hon to front kaun leta hai.
- **"Agar comparison 'barabar ya zyada' hota to?"** Tab do ya zyada jobs wala level kabhi print nahi hota. Achha jawab batata hai ki process khatam hone ke liye niyam strict hona chahiye, ya ties ko position se todna chahiye.

**Reflection: jab queue ghoomti rahe, dekho ki ghumaav kya bachata hai; yahan circle order kabhi nahi badalta, to urgency se sort karna aur har level ko aakhri print hui job se chalna arabon moves ki jagah le leta hai.**
