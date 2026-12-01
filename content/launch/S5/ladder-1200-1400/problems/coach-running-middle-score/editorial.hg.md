## Samasya

**Scores ek-ek karke aate hain. Har ek ke baad ab tak ke saare scores ka beech ka score lo (unki ginti even ho to neeche wala beech ka). In `n` beech ke scores ka jod print karo. Ise `middleSum(scores)` ke roop me likho.**

```text
Input              Output
5                  160
40 10 70 30 50
```

Beech ke score `40`, `10`, `40`, `30`, `40` hain, aur `40 + 10 + 40 + 30 + 40 = 160`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sawaal hain "even ginti par kaunsa beech ka?" (neeche wala), "kya barabar scores alag gine jaate hain?" (haan) aur "kya har beech ka score print karna hai?" (nahi, sirf unka jod, jise 64 bits chahiye).

Chalo statement ko uske **key hisson** me todte hain:

- Scores **ek-ek karke** aate hain, aur **har ek** ke baad hume **ab tak ke saare scores** ka beech ka chahiye.
- `m` scores ke saath beech ka score `((m + 1) / 2)`-va sabse chhota hai (neeche round karke): even `m` ke liye **neeche wala beech ka**.
- Barabar scores alag entries hain: `5 5 5` ka beech ka 5 hai.
- Hum sirf `n` beech ke scores ka **jod** print karte hain.
- `n` **100000** tak hai, scores `10^6` tak.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long middleSum(const vector<int>& scores) {
    // returns the sum, over every prefix of scores, of the lower middle score of that prefix
}
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek **online** sawaal hai: har naye score ke baad agla score dekhne se pehle jawab chahiye. Set sirf badhta hai; kabhi kuch hataya nahi jaata.

### Input ke baare me sawaal

- Kya score 0 ho sakta hai? **Haan.** Wo asli score hai aur ginta hai.
- Kya scores dohra sakte hain? **Haan.** Tab beech ka score barabar scores ki ek line ke andar baith sakta hai.
- Kya scores sorted hain? **Nahi**, wo batting ke kram me aate hain.
- Kya aane ka kram jawab ke liye maayne rakhta hai? **Haan.** Wahi scores doosre kram me raaste me alag beech ke score dete hain (sirf aakhri beech ka same rehta hai), to hume unhe diye gaye kram me hi process karna hai.

### Beech ke score ke baare me sawaal

- 1 score ke saath beech ka wahi score hai. Jod usi se shuru hota hai.
- 2 scores `a ≤ b` ke saath beech ka `a` hai, neeche wala.
- `m` scores ke saath, beech ke score ko neeche ke aadhe me ginein to theek `(m + 1) / 2` (neeche round) scores beech ke score se zyada nahi: beech ka score **chhote aadhe ka sabse bada** hai, jahan chhote aadhe me `ceil(m / 2)` scores hain.

### Aadhon ke baare me sawaal

- Chhota aadha kitna bada hai? `ceil(m / 2)` scores: 1 me se 1, 2 me se 1, 3 me se 2, 4 me se 2, 5 me se 3, aur aage.
- Kya barabar scores dono aadhon me bat sakte hain? **Haan.** `5 5 5 5` me chhota aadha do paanch rakhta hai aur bada aadha baaki do. Niyam hai "chhote aadhe me sab kuch bade aadhe ke sab kuch se **zyada nahi**", barabari ki ijaazat ke saath.
- Kya beech ka score kabhi bade aadhe se aata hai? **Nahi**, is size niyam ke saath wo hamesha chhote aadhe ka sabse bada score hai.

### Output ke baare me sawaal

- Jod kitna bada hai? `10^6` tak ke `n` beech ke scores: `10^11` tak. Isko **64 bits** chahiye.
- Kya jod 0 ho sakta hai? **Haan**, agar har beech ka score 0 ho (jaise `0 1000000 0`).

> **Note:** Aakhri observation hi poora idea hai: "beech ka score chhote aadhe ka sabse bada score hai". Agar hum hamesha chhote aadhe ka sabse bada aur bade aadhe ka sabse chhota dekh sakein, aur aadhon ko sahi size me rakhein, to beech ka score ek nazar door hai. Max-heap set ka sabse bada dikhata hai; min-heap sabse chhota.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
9 4   ->   middles 9, then 4 (the lower of 4 and 9)   ->   13
```

**Kyun ye example?** Even ginti wala sabse chhota case. Ye niyam tay karta hai: neeche wala beech ka, 4, upar wala 9 nahi.

```text
10 20 30 40   ->   10, 10, 20, 20   ->   60
```

**Kyun ye example?** Badhte scores. Har naya score ab tak ka sabse bada hai, to wo hamesha bade aadhe me jaata hai, aur lagbhag har step ke baad aadhon ko **santulit** karna padta hai.

```text
5 5 5 1 9 5 5   ->   5, 5, 5, 5, 5, 5, 5   ->   35
```

**Kyun ye example?** Bahut se barabar scores. Beech ka score har waqt paanchon ki line ke andar hai, aur barabar scores ko split ke **dono** taraf aane ki ijaazat honi chahiye.

Haath se chalane ke liye hum pehla sample lenge: isme even aur odd dono ginti hain, aur score 40 aadhon ke beech chaar baar jaata hai.

Kuch observations:

- Har batter ke baad saare scores sort karne se beech ka score milta hai, par ye `n` sorts hain.
- Ek sorted list rakh kar har naya score uski jagah daalna behtar hai, par array ke beech me daalna `m` tak elements khiskaata hai.
- Hume **poora** kram kabhi nahi chahiye, sirf dono aadhon ki seema. Do heaps theek yahi dete hain: chhote aadhe ka **max-heap** (uska top sabse bada chhota score) aur bade aadhe ka **min-heap** (uska top sabse chhota bada score).

### Kaunsa tool aur kyun

"Ab tak ke sab kuch ka beech ka, baar-baar, jabki scores aate rehte hain": clue map se, "ab tak ka sabse chhota (ya bada), baar-baar" → **ek heap**, aur yahan do, beech ke har taraf ek. Ye is stage ka **two heaps** pattern hai. Har naya score ek push aur heaps ke beech zyada se zyada ek move leta hai, dono `O(log n)`, aur beech ka score padhna `O(1)` hai. Quickselect ek tay list ka beech ka `O(m)` me dhoondhta, par use `n` baar karna `O(n²)` hai; do heaps list badhne ke saath jawab taiyaar rakhte hain.

### Brute force

Har batter ke baad ab tak ke scores sort karo aur beech ka padho:

```python
for m in range(1, n + 1):
    s = sorted(a[:m])
    total += s[(m - 1) // 2]
```

Ye sahi hai, aur `(m − 1) // 2` (0-based) theek `((m + 1) / 2)`-va sabse chhota (1-based) hai. Yahi hamara `brute.py` hai. Par ye badhti lambai ki `n` lists sort karta hai: lagbhag `n² log n / 2` steps, 100000 batters ke liye bahut zyada. Samajhdaar "sorted list me daalo" version bhi khiskaane ki wajah se `O(n²)` hai. Size dekhne ke liye: 100000 scores ke saath inserts kul lagbhag `100000² / 4 = 2.5 · 10^9` elements khiskaate hain. Tez `memmove` C me ise kuch seconds me kar sakta hai, par Python ka `bisect.insort` aur Java ka `ArrayList.add(i, x)` dheeme hain, aur har baar sort wala version bekaar hai: lagbhag `10^11` comparisons.

Quickselect ka kya, is stage ka "`k`-va sabse chhota" wala tool? Wo ek tay list ka beech ka expected `O(m)` time me dhoondhta hai. Par hume `n` alag lists (har prefix) ka beech ka chahiye, aur har ek par quickselect chalana phir `O(n²)` hai. Quickselect ek na badalne wali list ke baare me ek sawaal ka jawab deta hai; do heaps badhti list ke baare me wahi sawaal baar-baar hal karte hain.

### Optimal

Do heaps rakho:

- `low`: scores ke chhote aadhe ke saath ek **max-heap**;
- `high`: bade aadhe ke saath ek **min-heap**;

har step ke baad do niyamon ke saath:

1. **Kram:** `low` ka har score `high` ke har score se `≤` hai.
2. **Size:** `len(low) == len(high)` ya `len(low) == len(high) + 1`.

Tab `low` ka top `ceil(m / 2)`-va sabse chhota score hai, jo neeche wala beech ka hai.

Har naye score `x` ke liye:

1. Agar `low` khaali hai ya `x ≤ top(low)`, to `x` ko `low` me push karo; warna `high` me. (Ye niyam 1 bachata hai.)
2. Santulan: agar `low` me `high` se do zyada hain, to `low` ka top `high` me le jao; agar `high` me `low` se zyada hain, to `high` ka top `low` me le jao. (Ye niyam 2 wapas laata hai aur niyam 1 bachata hai, kyunki hum seema wala score khiskaate hain.)
3. `top(low)` ko jod me jodo.

```python
for x in scores:
    if not low or x <= -low[0]:
        heappush(low, -x)
    else:
        heappush(high, x)
    if len(low) > len(high) + 1:
        heappush(high, -heappop(low))
    elif len(high) > len(low):
        heappush(low, -heappop(high))
    total += -low[0]
```

(Python ka `heapq` min-heap hai, to `low` negate kiye scores rakhta hai: uska sabse chhota rakha number uska sabse bada score hai.)

Chalo ise pehle sample `40 10 70 30 50` par haath se chalate hain. Padhne ke liye har heap ko sorted list ki tarah likhte hain; `low` ka top uska **aakhri** element hai, `high` ka top uska **pehla**.

```text
x    insert into     before rebalance        rebalance            after               middle
40   low (empty)     low [40]  high []        -                    low [40] high []     40
10   low (10 <= 40)  low [10 40] high []      move 40 to high      low [10] high [40]   10
70   high (70 > 10)  low [10] high [40 70]    move 40 to low       low [10 40] high [70] 40
30   low (30 <= 40)  low [10 30 40] high [70] move 40 to high      low [10 30] high [40 70] 30
50   high (50 > 30)  low [10 30] high [40 50 70]  move 40 to low   low [10 30 40] high [50 70] 40
sum = 40 + 10 + 40 + 30 + 40 = 160
```

Score 40 aage-peeche jaata hai: wo hamesha theek seema wala score hai, to jab bhi koi aadha bahut bada hota hai wahi khiskaaya jaata hai. Even steps jaancho: 2 scores ke baad beech ka 10 hai (10 aur 40 me neeche wala), aur 4 scores ke baad 30 hai (30 aur 40 me neeche wala).

Ye rahi chauthe score ke baad ki haalat, ek doosre ki taraf munh kiye do heaps ki tarah: chhota aadha apna sabse bada score top par dikhata hai, bada aadha apna sabse chhota:

```text
   low (max-heap)          high (min-heap)
        30                      40
       /                       /
     10                      70
   top = 30 = middle      top = 40 = the next score up
```

Beech ka score `low` ke top par baitha hai, aur beech ke theek upar wala score `high` ke top par. Baaki sab heaps ke andar chhupa hai, kisi kaam ke kram me nahi, aur ye theek hai.

Badhta example `10 20 30 40` har doosre step par santulan dikhata hai:

```text
x    insert    before               rebalance          after                  middle
10   low       low [10] high []     -                  low [10] high []       10
20   high      low [10] high [20]   -                  low [10] high [20]     10
30   high      low [10] high [20 30] move 20 to low    low [10 20] high [30]  20
40   high      low [10 20] high [30 40] -              low [10 20] high [30 40] 20
sum = 60
```

Har naya score ab tak ka sabse bada hai, to wo hamesha `high` me jaata hai, aur jab bhi `high`, `low` se bada hota hai, uska sabse chhota score (seema) neeche aata hai.

Doosra sample, `1000000 0 1000000 0 1000000 0`, even ginti par neeche wala beech ka dikhata hai:

```text
after 1: low [1000000]              high []                    middle 1000000
after 2: low [0]                    high [1000000]             middle 0
after 3: low [0 1000000]            high [1000000]             middle 1000000
after 4: low [0 0]                  high [1000000 1000000]     middle 0
after 5: low [0 0 1000000]          high [1000000 1000000]     middle 1000000
after 6: low [0 0 0]                high [1000000 1000000 1000000] middle 0
sum = 3000000
```

Upar wale beech ke saath even steps 0 ki jagah `1000000` dete, aur jod `6000000` hota.

> **Note:** Size niyam `len(low) == len(high)` ya `len(high) + 1` hi `top(low)` ko **neeche wala** beech ka banata hai. Agar `high` ko bada rakho, to `top(high)` **upar wala** beech ka hai. Dono apne-apne sawaal ke liye sahi design hain; ye statement neeche wala maangta hai, to extra score `low` ko milta hai. Ulta design (`high` extra score rakhe) `top(high)` = upar wala beech ka deta hai, aur even `m` par `(top(low) + top(high)) / 2` = do beech ke scores ka ausat, jise statistics aam taur par "median" kehti hai. Hamara statement neeche wala maang kar fractions se bachta hai.

### Naya score beech ke score ke saath kya kar sakta hai

Sirf teen cases hain, aur unhe ek baar dekhna madad karta hai:

- Naya score beech ke **neeche** hai. Wo `low` me jaata hai. Agar `low` pehle se ek bada tha, to uska top (purana beech ka) upar `high` me jaata hai, aur naya beech ka agla neeche wala score hai. Warna beech ka wahi rehta hai.
- Naya score beech ke **upar** hai. Wo `high` me jaata hai. Agar `high` me ab `low` se zyada scores hain, to uska sabse chhota score neeche aata hai aur naya beech ka banta hai. Warna beech ka wahi rehta hai.
- Naya score beech ke **barabar** hai. Wo `low` me jaata hai (`≤` ki wajah se), aur pehle case jaisa hota hai; barabar values ke saath beech ke score ki value dono tarah nahi badalti.

To har naya score beech ke score ko sorted kram me zyada se zyada ek jagah khiskaata hai, aur heaps ke beech zyada se zyada ek score paar jaata hai. Isiliye santulan ke liye ek `if / else if` kaafi hai.

### Do heaps sahi kyun hain

Maan lo naya score `x` aane se pehle niyam 1 aur 2 sach hain.

- **Push niyam 1 bachata hai.** Agar `x ≤ top(low)`, to `x` sabse bade chhote score se zyada nahi, jo har bade score se zyada nahi (pehle ka niyam 1), to `x` `low` me hi aata hai. Warna `x > top(low)`, to `x` har chhote score se bada hai, aur use `high` me daalna niyam 1 bachata hai. Isse fark nahi padta ki `x`, `top(high)` se chhota ho sakta hai: niyam 1 sirf dono aadhon ko aapas me milata hai, aur `high` ke andar heap apna kram khud rakhta hai.
- **Santulan niyam 1 bachata aur niyam 2 wapas laata hai.** Ek push ke baad sizes niyam se zyada se zyada ek kadam door hain, to zyada se zyada ek move chahiye. (Push se pehle sizes me 0 ya 1 ka fark hai; ek push ek size ko 1 se badalta hai, to fark −1, 0, 1 ya 2 ban jaata hai, aur sirf −1 aur 2 ko move chahiye.) Heap ka **top** khiskaana seema wala score khiskaana hai: `low` ka sabse bada `high` ka sabse chhota ban jaata hai (wo `high` ke sab kuch se zyada nahi), ya `high` ka sabse chhota `low` ka sabse bada. Dono tarah niyam 1 sach rehta hai.
- **To `top(low)` beech ka score hai.** Niyam 1 se `low` sabse chhote `len(low)` scores rakhta hai, aur niyam 2 se `len(low) = ceil(m / 2)`. To `top(low)` `ceil(m / 2)`-va sabse chhota score hai. Aur har poore `m` ke liye `ceil(m / 2) = floor((m + 1) / 2)`, jo theek wahi jagah hai jo statement maangta hai.

Ek galat mod jo dekhne layak hai: C++ me dono heaps ko `priority_queue<int>` declare karna. Ye dono ke liye max-heap hai. Tab `high` ka top **sabse bada** bada score hai, aur jab `high` bahut bada hota hai, code uska sabse bada score `low` me le jaata hai, niyam 1 tod kar. Pehle sample par teesre score par ye 40 ki jagah 70 ko `low` me le jaata hai, aur 70 batata hai. **Seekh: ek doosre ki taraf munh kiye do heaps ulti dishaon me hone chahiye. Bolo kaunsa sabse bada dikhata hai aur kaunsa sabse chhota, aur har declaration ko us vaakya se jaancho.**

Doosra galat mod: har score ko `top(low)` se milakar sahi aadhe me push karna, par kabhi santulan na karna. Badhte scores par pehle ke baad sab `high` me jaata hai, `low` hamesha ek score rakhta hai, aur uska top pehla score hai, beech ka nahi. **Seekh: kram ka niyam batata hai score kahan jaata hai; size ka niyam batata hai beech ka kahan hai. Dono ko har step ke baad bachana hai.**

Teesra galat mod: aadhon ko aise rakhna ki `high` bada ho aur `top(high)` padhna. Ye upar wala beech ka hai. Doosre sample par ye `6000000` deta hai. **Seekh: statement ka barabari niyam ("neeche wala") padho aur code likhne se pehle tay karo ki extra score kaunsa heap rakhega.**

Chautha galat mod type hai: `int total`. Beech ke score zyada se zyada `10^6` hain, jo aata hai, par unme se 100000 ka jod lagbhag `10^11` hai. **Seekh: jod ka type is par nirbhar hai ki usme kitne terms hain, sirf is par nahi ki har ek kitna bada hai.**

Paanchva, chhota galat mod: naya score kahan jaaye ye `top(high)` se milakar tay karna ("agar wo sabse chhote bade score jitna ya usse bada hai, to bada hai"). Ye chalta hai, par sirf jab `high` khaali na ho, aur pehle score ke baad `high` **khaali** hai. Pehle `top(low)` se milana, aur "`low` khaali hai" (sirf bilkul shuru me) sambhalna aasan hai: pehle score ke baad `low` kabhi khaali nahi hota, kyunki size niyam use `high` jitne kam se kam scores deta hai. **Seekh: us heap se milao jiske khaali na hone ki guarantee ho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `low` **max**-heap aur `high` **min**-heap hai? C++: `priority_queue<int>` aur `priority_queue<int, vector<int>, greater<int>>`. Java: `low` ke liye `Collections.reverseOrder()`, `high` ke liye default. Python: `low` me negatives.
- Kya naya score `low` me jaata hai jab `low` khaali ho ya `x ≤ top(low)`? Haan.
- Push ke baad zyada se zyada **ek** move santulan karta hai? Haan, aur dono `if` branches dono dishaayein dhakti hain.
- Kya beech ka `top(low)` hai, neeche wala beech ka? Haan.
- Kya jod **64-bit** hai? Haan.

[[code-tabs]]

Languages ke notes:

- **C++** me dono heaps `priority_queue` me taiyaar hain; `greater<int>` use min-heap banata hai. `top()` padhta hai, `pop()` hataata hai aur kuch nahi lautata.
- **Java** ka `PriorityQueue` default se min-heap hai, C++ ka ulta. `low` ko `Collections.reverseOrder()` chahiye. `peek()` padhta hai, `poll()` hataata aur lautata hai.
- **Python** me sirf min-heap (`heapq`) hai, to `low` `−x` rakhta hai. `low` ki har padhai ko wapas negate karna hai: `−low[0]`.
- **C** aur **JavaScript** ek disha flag (ya comparison function) ke saath ek chhota array heap rakhte hain, ek baar max-heap aur ek baar min-heap ki tarah.
- Input ek line par 100000 numbers hain: sab ek saath padho.
- **Java** heaps me `Integer` objects rakhta hai. Do `Integer` ko `==` se milana references milata hai, values nahi; hamara code sirf `<=` use karta hai (jo unbox karta hai), aur `peek()` `long` jod me judne se pehle `int` me unbox hota hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ya to seema wala score aadhon ke beech khiskaata hai ya naya beech ka score aur chalta jod batata hai.

[[visual:coach-middle-dry-run]]

### Time complexity kya hai?

Har score ek push aur zyada se zyada ek move (ek pop aur ek push) karta hai, har ek `O(log n)`, aur beech ke score ki ek `O(1)` padhai. To Time complexity `O(n log n)` hai: lagbhag `100000 · 3 · 17 ≈ 5` million heap steps.

### Space complexity kya hai?

Dono heaps milakar saare `n` scores rakhte hain: `O(n)`.

### Dilchasp observations

- Heaps scores ko kabhi sorted kram me nahi rakhte; wo sirf **seema** dikhti rakhte hain. Beech ke score ko bas itna chahiye, aur isiliye do heaps sorted list ko harate hain.
- Heaps ke beech khiskne wala score hamesha seema ka score hai. Pehle sample me wo lagaataar chaar baar 40 hai.
- Badhte scores par har naya score pehle `high` me jaata hai aur phir, har doosre step par, `high` ka sabse chhota `low` me jaata hai. Ghatte scores par yahi ulti disha me hota hai. Dono santulan ke liye sabse vyast cases hain.
- Wahi do heaps kisi bhi tay `p` ke liye "ab tak ka `p`-va percentile" bata sakte hain: `low` ko `ceil(m / 2)` ki jagah `ceil(p · m)` scores par rakho.
- Hamara jawab beech ke scores ka jod hai, to ek galat beech ka bhi use badal deta hai. Isse ek akela print hua number ek sakht check ban jaata hai: jo hal zyaadatar steps par sahi aur kuch par galat hai wo bhi fail hota hai.
- Random batch par beech ke scores ka jod score range ke median ke `n` guna ke paas hai: `10^6` tak ke scores ke liye lagbhag `100000 · 5 · 10^5 = 5 · 10^10`. Hamara pehla bada random test `49899618016` print karta hai, theek us andaaze par.

### Aam galtiyan

- Galti se do max-heaps (ya do min-heaps).
- Push ke baad santulan nahi.
- Neeche wale ki jagah upar wala beech ka.
- Jod ke liye `int`.
- `high` khaali ho tab naye score ko `top(high)` se milana (C++ aur Java me crash); `top(low)` se milao aur pehle "khaali" sambhalo.
- Python me `low` ka top padhte waqt negate karna bhoolna: beech ka score negative nikalta hai.
- Push ke baad ki jagah usse **pehle** santulan karna: tab sizes ek score pehle jaanchi jaati hain.

### Ek jaldi stress test

Bahut chhoti range (0 se 5, taaki barabar scores har jagah hon) ke 1 se 15 scores ki random lists par, aur badhti, ghatti aur zigzag lists par, `brute.py` se milao. Zigzag case, baari-baari bahut neeche aur bahut upar ke scores, beech ke score ko do groups ke beech kudata hai aur galat size niyam ko turant pakadta hai.

### Kaam ginna

Har score ke liye: ek push (`O(log n)`), santulan ke liye zyada se zyada ek pop aur ek push, aur top ki ek padhai. 100000 scores par ye heaps me zyada se zyada lagbhag `3 · 100000 · 17 ≈ 5 · 10^6` swaps hain. `heapq` (jo C me likha hai) ke saath Python me poora run second ka ek hissa leta hai; Java me `Integer` values ki boxing thoda extra leti hai par limit se bahut neeche rehti hai.

### Tests har galat hal ko kaise pakadte hain

- **Upar wala beech ka:** doosra sample aur even ginti ke batters wala har test jahan do beech ke scores alag hain, jo lagbhag har test hai.
- **Do max-heaps:** pehla sample, badhte scores, aur zyaadatar random tests.
- **Santulan nahi:** pehla sample aur har badhta ya zigzag test.
- **`int` jod:** bade scores wale bade tests (jod `10^11` ke paas).
- **Har baar sort:** sahi, par bade tests par 100000 sorts.

### Hamare tests ke edge cases

Ek batter; do batters; saare zero; badhte aur ghatte scores; beech ke paas bahut se barabar scores; even ginti jahan neeche wala beech ka maayne rakhta hai; sabse bade scores; 100000 scores me teen alag values; zigzag scores; aur wo case jahan saare beech ke score 0 hain halaanki kuch scores bahut bade hain.

### Interview ke follow-up sawaal

- "Ek score hatane ki ijaazat bhi do (batter disqualify hua)." Lazy deletion use karo: har value ke liye "hatana hai" ki ginti rakho, aur jab top mark ho to unhe saaf karo; size ka hisaab sirf zinda scores ginna chahiye.
- "Sirf aakhri `k` scores ka median (sliding window)." Phir se lazy deletion ke saath do heaps, ya order-statistics tree.
- "Har batter ke baad beech ka score print karo." Wahi loop, jodne ki jagah print; output bottleneck ban jaata hai.
- "Scores sirf 0 se 300 hain (asli cricket scores)." 301 cells ka counting array aur ek pointer jo har score par zyada se zyada ek kadam chalta hai aur bhi aasan hai: `O(n + 300)`.
- "Do coaches apne batches milate hain: union ka beech ka do." Ek jodi heaps ka har score doosri me push karke santulan karo; ya agar dono batches sorted hain, to do sorted arrays ka beech ka binary search se `O(log n)` me dhoondho.
- "Beech wala batter kaun hai?" Heaps me `(score, batter number)` jode rakho; tab barabari ko niyam chahiye (jaise pehle wala batter chhota gina jaaye).
- "Coach har 10ve batter ke baad hi beech ka score batate hain." Heaps nahi badalte; sirf jod me jodne wali line `if m % 10 == 0` se bachi hai. Samay wahi hai, kyunki heaps ko har score lena hi hai.

**Seekh: beech ke score ko sirf chhote aur bade aadhe ki seema chahiye. Ek doosre ki taraf munh kiye do heaps wo seema nazar me rakhte hain, har naye score par ek push aur zyada se zyada ek move. Barabari ke niyam se chuno ki extra score kaunsa heap rakhega, aur har heap ki disha sahi rakho.**
