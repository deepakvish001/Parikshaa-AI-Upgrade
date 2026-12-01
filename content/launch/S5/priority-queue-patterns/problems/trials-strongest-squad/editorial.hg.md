## Samasya

**Player `i` ke runs `r[i]` aur fitness `f[i]` hai. 1 se `k` players ki squad chuno. Uski strength uske runs ka jod guna usme sabse chhoti fitness hai. Sabse badi strength print karo.**

```text
Input      Output
1          110
6 3
10 5
2 9
8 7
4 8
7 3
12 2
```

10, 8 aur 4 runs wale players ki fitness 5, 7 aur 8 hai. Unke runs ka jod 22 hai, unme sabse kam fit ki fitness 5 hai, aur `22 × 5 = 110`. Koi squad isse behtar nahi: jaise teen sabse bade scorers, 12, 10 aur 8, `30 × 2 = 60` dete hain, kyunki 12-run wale player ki fitness 2 hai.

## Samasya samjho

Turant code par mat koodo. Strength ek **jod** ko ek **minimum** ke saath milati hai, aur dono ulti dishaon me kheenchte hain: zyada players jod badhate hain par minimum ko sirf gira sakte hain. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me, jab score "jod guna minimum" ya "jod minus maximum" ho, khud se poochho ki kaunsa hissa pehle se **tay** karna aasan hai. Ek hissa tay karne se aksar doosra ek simple "sabse achhe kuch lo" wala sawaal ban jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Squad me **kam se kam 1** aur **zyada se zyada `k`** players hain. Theek `k` nahi.
- `strength = (sum of runs) × (smallest fitness)`.
- `k` `n` se **bada** ho sakta hai; tab `n` tak har squad size allowed hai.
- Hum sirf **sabse badi strength** print karte hain, to squads ke beech barabari maayne nahi rakhti.
- `t` trials, har ek alag.
- Strength `10^5 · 10^6 · 10^6 = 10^17` tak ja sakti hai: **64-bit**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def strongest_squad(runs, fit, k):
    # runs[i], fit[i]: the runs and the fitness of player i
    # k: the largest squad size
    # return: the largest (sum of runs) * (smallest fitness) over squads of 1..k players
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek trial leta hai aur ek number lautata hai.

### Input ke baare me sawaal

- Kitne players? Ek trial me **1 se `10^5`**, saare trials me `10^5`.
- Runs aur fitness kitne bade? **1 se `10^6`.** Kabhi zero nahi, to badi squad kabhi runs nahi khoti.
- Kya players ki fitness barabar ho sakti hai? **Haan.**
- Kya `k` 1 ho sakta hai? **Haan**: tab jawab sabse achha akela player hai.

### Squad ke baare me sawaal

- Kya squad me players ka kram maayne rakhta hai? **Nahi.** Squad ek set hai.
- Kya player jodne se strength gir sakti hai? **Haan**, agar uski fitness abhi ke minimum se kam ho. Agar uski fitness abhi ke minimum ke **barabar ya zyada** hai, to use jodna (jagah ho to) sirf madad karta hai, kyunki runs positive hain.
- Kya sabse achhi squad hamesha `k` size ki hoti hai? **Nahi.** Sample 2 dikhata hai ki akela star teen ki squad ko harata hai.

### Kaam ke kram ke baare me sawaal

- Kya players ko input ke kram me dekhna zaroori hai? **Nahi.** Squad ek set hai, to players ko kaise bhi sort kar sakte hain. Sawaal ye hai ki kaunsa kram kaam aasan banata hai.
- Kaunsa kram madad karta hai? Hum dekhenge ki **sabse fit** player se neeche jaana "kaun jud sakta hai" ko ek-ek player badhata hai, kabhi ghatata nahi.
- Kya trials kuch share karte hain? **Nahi.** Har trial khaali heap, zero sum aur zero best se shuru hota hai. Hamari files me `10^4` tak trials hain, to pichhle trial ka heap turant galat jawab deta hai.
- Kya squads yaad rakhni hain? **Nahi.** Hum sirf strength print karte hain, to chalta sum aur chalta best kaafi hai.

### Output ke baare me sawaal

- Har trial ka ek number, kam se kam `max(r[i] · f[i])`, zyada se zyada `10^17`.
- C++ aur Java me `long long` / `long` ise rakhta hai. JavaScript me numbers sirf lagbhag `9 · 10^15` tak exact hain, to product ko `BigInt` chahiye. Akela runs ka jod, zyada se zyada `10^11`, JavaScript number me abhi bhi exact hai.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar squad me theek `k` players hone hote, to code ki ek alag line badalti, aur sample 2 ka jawab alag hota.

Ab input aur output samajh aa gaye. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 1, players (3, 7) (5, 4)      ->  21
```

**Kyun ye example?** `k = 1` ke saath jawab sabse achha akela player hai: `3 × 7 = 21`, `5 × 4 = 20` ko harata hai. Ye sabse aasan case hai aur pehla achha test.

```text
k = 3, players (100, 10) (5, 1) (5, 1)  ->  1000
```

**Kyun ye example?** **Ek** ki squad jeetti hai. Teeno milkar 110 runs dete hain par fitness 1. Jo program sirf `k` players ki poori squads score karta hai, use yahan 110 milta hai.

```text
k = 2, players (100, 9) (1, 9) (1, 8) (1, 8) (90, 1) (95, 1)  ->  909
```

**Kyun ye example?** Ye jaanchta hai ki hum **kaunse** runs rakhte hain. Sabse achhi squad hai 100-run wala player aur fitness kam se kam 9 wala ek aur player: `(100 + 1) × 9 = 909`. Agar hamara code squad bharne par sabse achhe batter ko nikaal de, to 100 kho jaata hai.

```text
k = 3, players (9, 1) (8, 2) (7, 3) (6, 4) (5, 5)  ->  54
```

**Kyun ye example?** Zyada fit players kam runs banate hain, to na "sabse zyada runs" jeetta hai na "sabse fit". Fitness 5 akela 25 deta hai. Fitness 4 ko minimum maan kar, players 6 aur 5 `11 × 4 = 44` dete hain. Fitness 3 ke saath, players 7, 6 aur 5 `18 × 3 = 54` dete hain. Fitness 2 ke saath, 8, 7, 6 aur 5 me se sabse achhe teen `21 × 2 = 42` dete hain. Sabse achha beech me hai: jaldi ka andaaza aasani se galat hota hai, isliye hume tareeka chahiye.

Haath se chalane ke liye hum pehla sample lenge: usme chhe players hain, `k = 3` ki poori squad jo do baar badalni padti hai, aur sabse achhi squad jo sabse zyada runs wali nahi hai.

Kuch observations:

- Har squad me **ek** player ki fitness sabse kam hai. Use **anchor** kaho. Strength `(sum of runs) × f[anchor]` hai.
- Agar anchor tay kar dein, to har doosre member ki fitness **kam se kam** `f[anchor]` honi chahiye. Un players me hume **sabse zyada runs** wale chunne chahiye, unme se `k − 1` tak, kyunki runs positive hain.
- To jawab hai: har player ko anchor maan kar, `f[anchor] × (r[anchor] + the k − 1 largest runs among players at least as fit)`.
- Agar players ko **sabse fit se neeche** dekhein, to "kam se kam utne fit players" theek ab tak dekhe players hain. Wo set sirf badhta hai.

### Brute force

Chalo index 0 se shuru karte hain. Har squad 1 se `k` size ka ek subset hai; aise `2^n` tak hain. 30 players bhi ek billion squads dete hain. Bahut zyada.

Anchor idea ek behtar brute force deta hai: har player ko anchor maan kar, utne ya zyada fit sabke runs jama karo, upar se neeche sort karo, pehle `k` jodo (anchor unme hai, ya barabar fitness aur zyada runs wala player uski jagah leta hai, jo theek hai), aur anchor ki fitness se guna karo.

```python
best = 0
for r0, f0 in players:
    pool = sorted((r for r, f in players if f >= f0), reverse=True)
    best = max(best, sum(pool[:k]) * f0)
```

Ruko: kya anchor ka squad me **hona** zaroori hai? Agar barabar fitness aur zyada runs wala player uski jagah le, to minimum abhi bhi `f0` hai, to strength wahi hai. Aur agar saare chune players zyada fit hain, to asli minimum zyada hai, to asli strength aur badi hai, aur wo squad dobara gini jaati hai jab uska apna sabse kam fit player anchor hota hai. To pool ke top `k` lena surakshit hai.

Sabse bhola tareeka har squad ki list banata. Pehle sample ke liye ye `C(6,1) + C(6,2) + C(6,3) = 6 + 15 + 20 = 41` squads hain size 1 se 3 ki; haath se aasan, par 100 players aur `k = 50` ke liye ginti me lagbhag 29 digits hain. Anchor table ko har player ki sirf ek row chahiye.

Chalo ise pehle sample, `k = 3`, par index 0 se chalate hain:

```text
anchor (r, f)   pool (runs with fitness >= f, high to low)   top 3   sum   strength
(10, 5)         10 8 4 2                                    10 8 4   22   110
(2, 9)          2                                           2         2    18
(8, 7)          8 4 2                                       8 4 2    14    98
(4, 8)          4 2                                         4 2       6    48
(7, 3)          10 8 7 4 2                                  10 8 7   25    75
(12, 2)         12 10 8 7 4 2                               12 10 8  30    60
```

Sabse bada 110 hai, expected output. Ye hamara `solutions/brute.py` hai. Iski cost `O(n^2 log n)` hai: 80000 players ke liye sirf andar ke loops 6.4 billion kadam hain. `nth_element` wala C++ version bhi `O(n^2)` hai, aur hamare anti tests par time se bahar ho jaata hai.

Chalo **complexity ke dabbe** dekhte hain:

- `O(n log n)`: ek baar sorting, aur ek heap jisme har player par ek push aur zyada se zyada ek pop.
- `O(n)`: ek pass, `O(1)` kaam. Mushkil: "ab tak ke `k` sabse bade runs" players aane ke saath badalte hain.
- `O(n^2)`: jo hamare paas hai.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. Aakhri wala, "kam se kam utne fit ka set sirf badhta hai", hume bachata hai: pool dobara banana nahi padta, sirf usme jodna hai.

### Optimal

Players ko fitness se sort karo, **sabse zyada pehle**. Unpar chalo. Jab player `i` par pahunchte hain, "kam se kam utne fit" ka pool ab tak ke sab hain. Hume har naye player ke baad us pool ke **`k` sabse bade runs ka jod** chahiye.

Ye theek lesson ka **top-k** hai: runs ka **`k` size ka min-heap** rakho, aur unka jod.

- Naye runs push karo; jod me jodo.
- Agar heap me ab `k + 1` values hain, **sabse chhoti** pop karo aur ghatao. Sabse chhoti sabse kamzor batter hai, jo ab top `k` me nahi aata.
- Heap ab pool ke `k` sabse bade runs rakhta hai (ya sab, agar pool `k` se chhota hai).
- Candidate strength: `sum × f[i]`. Sabse achha rakho.

**Galat raasta #1: sirf heap bharne par score karo.** `k` players hone par score shuru karna saaf lagta hai. Ise `k = 3`, players `(100, 10) (5, 1) (5, 1)` par chalao. Heap sirf aakhri player par bharta hai, `110 × 1 = 110` deta hai. **Lekin ye galat jawab hai!** Star akela 1000 deta hai. Aur `n < k` ke saath heap kabhi nahi bharta, aur jawab 0 rehta hai. Auzaar ke thaile ke liye seekh: **"zyada se zyada `k`" matlab 1 se `k` tak har size; har player ke baad score karo.**

**Galat raasta #2: max-heap.** C++ me `priority_queue<long long>` max-heap hai, aur `greater<>` bhoolna aasan hai. Tab pop **sabse bade** runs hatata hai. Ise `k = 2`, players `(100, 9) (1, 9) (1, 8) (1, 8) ...` par chalao: teesre player par heap me 100, 1 aur 1 hain, aur pop 100 ko hata deta hai. **Lekin ye galat jawab hai!** Sabse achha batter abhi squad se chala gaya. Seekh: **sabse badi values rakhne ke liye heap ko sabse chhoti upar rakhni chahiye**, taaki sabse chhoti hi jaaye.

`f[i]` se score karna kyun chalta hai, jab heap me player `i` ho bhi na? Agar player `i` ke runs turant pop ho gaye (wo sabse chhoton me hain), to heap ki squad ke saare members `i` jitne ya zyada fit hain, to uski asli strength **kam se kam** `sum × f[i]` hai. Hamara candidate kabhi kisi asli squad ki strength se **zyada** nahi hota, aur asli sabse achhi squad theek tab score hoti hai jab uska apna anchor aata hai. To sabse bada candidate jawab hai.

Chalo ye argument pehle sample par dekhein. Jab player `(7, 3)` anchor hai, heap me 7, 8 aur 10 hain, aur candidate `25 × 3 = 75` hai. Wo squad, runs 10, 8 aur 7, ki fitness sach me 5, 7 aur 3 hai, to uska minimum 3 hai aur 75 uski asli strength hai. Agle player, `(12, 2)`, par 7 nikalta hai, aur heap me 8, 10 aur 12 hain. Candidate `30 × 2 = 60` phir ek asli squad hai: uska sabse kam fit member fitness 2 wala 12-run player hai. Ab socho ki naye player ke runs turant pop ho jaayein: maan lo agle player ke runs 1 aur fitness 2 hote. Heap me abhi bhi 7, 8 aur 10 hote, jinka asli minimum 3 hai, aur candidate `25 × 2 = 50` hota, us squad ki asli strength 75 se **kam**. Candidate bahut chhota ho sakta hai, bahut bada kabhi nahi, aur squad ki asli value uske apne anchor par pehle hi gini ja chuki thi.

Ek **recap**:

1. Fitness se sort karo, upar se neeche.
2. Runs ka min-heap, size zyada se zyada `k`, chalte sum ke saath.
3. Har player ke liye: push, jodo; agar size `> k`, sabse chhota pop karo aur ghatao; candidate `sum × f[i]`.
4. Sabse bada candidate print karo.

Ye raha pseudocode:

```text
sort players by fitness, highest first
heap = empty min-heap, total = 0, best = 0
for each player (r, f) in that order:
    push r into heap; total = total + r
    if size of heap > k:
        total = total - pop the smallest from heap
    best = max(best, total * f)
return best
```

Chalo ise pehle sample, `k = 3`, par haath se chalate hain. Fitness se upar se neeche sorted: `(2, 9) (4, 8) (8, 7) (10, 5) (7, 3) (12, 2)`.

```text
(2, 9):   push 2    heap {2}          total 2    2 * 9  = 18    best 18
(4, 8):   push 4    heap {2, 4}       total 6    6 * 8  = 48    best 48
(8, 7):   push 8    heap {2, 4, 8}    total 14   14 * 7 = 98    best 98
(10, 5):  push 10   size 4 > 3, pop 2
                    heap {4, 8, 10}   total 22   22 * 5 = 110   best 110
(7, 3):   push 7    size 4 > 3, pop 4
                    heap {7, 8, 10}   total 25   25 * 3 = 75    best 110
(12, 2):  push 12   size 4 > 3, pop 7
                    heap {8, 10, 12}  total 30   30 * 2 = 60    best 110
answer 110
```

Brute force table jaisi hi rows, par har ek ki cost ek push aur zyada se zyada ek pop thi, naya sort nahi. `(10, 5)` ki row dekho: 10 ke liye jagah banane ko heap ko 2, sabse chhote runs, nikaalne pade. Squad 10, 8, 4 poore trial ki sabse achhi squad hai, aur wo heap me theek ek row ke liye dikhti hai: agla player, `(7, 3)`, 4 ko pehle hi bahar kar deta hai.

Aur doosre sample ka trial 2, `k = 5`, players `(3, 4) (6, 2)`:

```text
(3, 4):   push 3    heap {3}          total 3    3 * 4  = 12    best 12
(6, 2):   push 6    heap {3, 6}       total 9    9 * 2  = 18    best 18
answer 18
```

Heap kabhi size 5 tak nahi pahunchta, aur ye theek hai: humne har player ke baad score kiya.

Chalo chautha example bhi chalate hain, `k = 3`, players `(9, 1) (8, 2) (7, 3) (6, 4) (5, 5)`, jahan zyada fit players kam score karte hain. Sabse fit se sorted: `(5, 5) (6, 4) (7, 3) (8, 2) (9, 1)`.

```text
(5, 5):   push 5    heap {5}          total 5    5 * 5  = 25    best 25
(6, 4):   push 6    heap {5, 6}       total 11   11 * 4 = 44    best 44
(7, 3):   push 7    heap {5, 6, 7}    total 18   18 * 3 = 54    best 54
(8, 2):   push 8    size 4 > 3, pop 5
                    heap {6, 7, 8}    total 21   21 * 2 = 42    best 54
(9, 1):   push 9    size 4 > 3, pop 6
                    heap {7, 8, 9}    total 24   24 * 1 = 24    best 54
answer 54
```

Sabse achha pal chalne ke beech me aaya, jab heap pehli baar bhara. Uske baad har naya player zyada runs par kam fitness laaya, aur sauda ghaate ka tha.

**Bacha masla #1: fitness me barabari.** Barabar fitness wale players kisi bhi kram me aa sakte hain. Jab unme pehla process hota hai, heap me shayad baaki abhi na hon, to uska candidate chhota ho sakta hai. Par unme aakhri sabko dekhta hai, usi fitness ke saath, to us fitness ki sabse achhi squad phir bhi score hoti hai.

**Bacha masla #2: overflow.** Runs ka jod `10^11` tak pahunchta hai, jise pehle hi 64 bits chahiye, aur product `10^17` tak. Java me dono `long` hon to `total * fit[i]` surakshit hai; `int` total ke saath, product banne se bahut pehle jod ghoom jaata hai.

**Bacha masla #3: `k ≥ n`.** Tab heap kabhi pop nahi karta, aur code phir bhi chalta hai: jod har player se badhta hai, aur candidates prefix sums guna fitness hain. Koi special case nahi chahiye, jo achha sanket hai ki loop sahi shakal me likha hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya sort fitness se **upar se neeche** hai? Haan.
- Kya heap **min-heap** hai? C++ ko `greater<long long>` chahiye; Java ka `PriorityQueue` aur Python ka `heapq` pehle se min-heaps hain.
- Kya hum **har player ke baad** score karte hain, sirf heap bharne par nahi? Haan.
- Kya `total` aur `best` **64-bit** hain? Haan; JavaScript product ke liye `BigInt` use karta hai.
- Kya har **trial** ke liye heap, total aur best reset karte hain? Haan: ye function ke andar rehte hain.
- C aur JavaScript me ek chhota haath se likha min-heap hai.

[[code-tabs]]

> **Note:** Loop likhne se pehle uska **invariant** ek vaakya me likho: "after processing the players with fitness at least `x`, the heap holds the `k` largest of their runs, and `total` is their sum". Loop ki har line usi vaakya ko sach rakhne ke liye hai. Invariant pehle likhna off-by-one aur galat-heap wali galtiyon se bachne ka sabse bharosemand tareeka hai.

> **Note:** Dekho loop kitna chhota hai. Asli kaam anchor wala idea tha: minimum tay karo, aur baaki lesson ka top-k pattern ban jaata hai.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain. Har player baari-baari se sabse kam fit member banta hai; heap zyada fit players me se sabse achhe `k` runs rakhta hai.

[[visual:squad-dry-run]]

### Time complexity kya hai?

Sort ki cost `O(n log n)` hai. Har player ek baar push aur zyada se zyada ek baar pop hota hai, har ek `O(log k)`. Time complexity har trial `O(n log n)` hai, aur poori file par `O(N log N)` jahan `N ≤ 10^5`. Hamare 80000-player wale anti test par ye kuch million kadam hain, nested loops ke lagbhag `6 · 10^9` ke saamne.

### Space complexity kya hai?

Heap zyada se zyada `k` runs rakhta hai, aur sorted kram `n` entries leta hai: `O(n)`.

Time ko thoda baarik dekho: heap me zyada se zyada `k + 1` values hain, to har push aur pop `O(log k)` hai, aur loop `O(n log k)` hai. `k = 3` ke saath, jaise hamare flat anti test me, heap ka kaam bahut chhota hai, aur sort haavi hai. `k` `n` ke paas ho to dono hisse `O(n log n)` hain. Dono tarah, `O(n^2)` se bahut door.

### Dilchasp observations

- **Score ka ek hissa tay karo.** "Jod guna minimum" ban gaya "har mumkin minimum ke liye sabse achha jod". Ye trick jod aur min ya max se bane kai scores par chalti hai, aur aksar pehla kadam hai.
- Sort ka kram tay karta hai ki "ab tak dekhe" ka matlab kya hai. Fitness se upar se neeche sort "ab tak dekhe" ko "kam se kam utne fit" banata hai. Ulta sort use "zyada se zyada utne fit" banata, galat set.
- Heap lesson ka top-k pattern hai, ek **chalte** jawab ki tarah: har naye player ke baad uska jod ab tak ke sabke sabse achhe `k` runs hai.
- Candidates **lower bounds** hain jo sahi pal par exact ban jaate hain. "Har X ko minimum maano" wale tareekon ki ye aam shakal hai: candidate kam gin sakta hai, zyada kabhi nahi, aur sabse achha jawab theek ek baar pahuncha jaata hai.
- Hume kabhi jaanna nahi pada ki kaunsi squad jeetti hai. Anchor argument dikhata hai ki sabse achhi squad apne anchor par score hoti hai, aur har doosra candidate kisi asli squad ki strength ya usse kam hai.
- Ye samasya lesson ke top-k pattern ko ek sweep ke **andar** use karti hai. Lesson me top-k ek tay list ke ek sawaal ka jawab deta tha. Yahan list ek-ek player se badhti hai, aur hum har kadam ke baad wahi sawaal poochhte hain. Heap har naye jawab ki cost naye sort ki jagah `O(log k)` kar deta hai.
- Bada `k` kabhi nuksaan nahi karta: heap bas zyada players rakhta hai. `k ≥ n` ke saath kuch pop nahi hota, aur jawab `(sum of the fittest i players) × (fitness of player i)` me sabse achha hai.

### Aam galtiyan

- **Push se pehle score karna.** Agar candidate `total × f[i]` player `i` jodne se pehle nikala jaaye, to score hui squad me `f[i]` fitness wala koi nahi, aur sample 1 ki sabse achhi squad, jiska anchor 10-run wala player hai, chhoot jaati hai. Pehle push, phir score.
- **Sirf poori squads score karna.** "Zyada se zyada `k`" me har chhota size shaamil hai; hamare `star` tests aur `k > n` tests ise pakadte hain.
- **Max-heap.** Ye sabse achhe batter ko nikaal deta hai. Hamare edge tests me ek star hai jise rukna hai.
- **Runs se sort.** Runs tay nahi karte ki squad me kaun aa sakta hai; fitness karti hai. Runs se sort karoge to heap me sabse achhe batters honge, par bina scan kiye unki sabse kam fitness pata nahi chalegi.
- **Jod ke liye `int`.** Hamare `big` tests me ek squad me hazaaron 10-lakh-run wale players hain.
- **JavaScript number me product.** `2^53` se upar digits kho jaate hain; `BigInt` lo.
- **Java me ghatane wala comparator.** `(a, b) -> fit[b] - fit[a]` se fitness sort yahan chalta hai kyunki fitness zyada se zyada `10^6` hai, par ye buri aadat hai: `2 · 10^9` ke paas ki values par ghatana overflow hota hai aur sort ka kram toot jaata hai. `Long.compare` ya `Integer.compare` lo.
- **Trials ke beech reset na karna.** Heap aur jod ek trial ke hain, aur ab tak mili sabse achhi strength bhi.
- **Har player ke liye pool dobara banana.** Sahi hai, par `O(n^2)`, aur hamare anti tests ise dheema karne ke liye bane hain.

### Edge cases jo hamare tests jaanchte hain

Ek player, `k = 1`, `n` se bahut bada `k`, sabse badi values, runs aur fitness ke beech charam sauda, har player ek jaisa, zyada fit players kam runs banate hue, do levels par fitness ki barabari, ek star jise heap me rukna hai, `2^31` se aage jod, hamari files me lagbhag `5 · 10^15` tak jawab, aur ek file me `10^4` tak trials.

### Interview follow-ups

- "Sirf strength nahi, squad print karo." Heap me `(runs, index)` rakho, wo anchor yaad rakho jahan best mila, aur us anchor par top `k` dobara banao.
- "Strength hai runs ka jod guna **sabse badi** fitness." Tab neeche se upar sort karo, taaki "ab tak dekhe" ka matlab "zyada se zyada utne fit" ho.
- "Squad me theek `k` players hone chahiye." Ab sirf bhare heap score karna **sahi** hai; ye kaho, aur ek line badlo.
- "Squad me kam se kam `m` aur zyada se zyada `k` players hon." Sirf tab score karo jab heap me kam se kam `m` players hon; heap phir bhi zyada se zyada `k` rakhta hai. Jaancho ki `m = k` par ye upar wale follow-up jaisa hi hai.
- "Players ek-ek karke aate rehte hain, aur har ek ke baad coach ab tak ki sabse achhi strength chahte hain." Agar players kisi bhi fitness kram me aayein, to anchor sweep seedha kaam nahi karta; fitness par ek sorted structure, ya sweep dobara chalana, chahiye. Ye kaho, aur poochho ki kya players ko offline process kar sakte hain.
- "Jawab modulo `10^9 + 7`." Pehle asli values compare karo (yahan 64 bits me aati hain) aur modulo sirf print karte waqt lo; modulo comparison tod deta.

**Reflection se seekh purane idea se judti hai: minimum tay karne se "jod guna minimum" ek chalta top-k ban jaata hai, aur lesson ka `k` size ka min-heap baaki kaam karta hai, har player par ek push aur ek pop.**
