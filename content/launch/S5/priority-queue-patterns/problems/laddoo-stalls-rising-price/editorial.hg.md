## Samasya

**Stall `i` laddoo `a[i]`, `a[i] + d[i]`, `a[i] + 2·d[i]`, aur aage aise bechta hai. Kisi bhi stalls se theek `k` laddoo khareedo. Sabse kam kul daam print karo.**

```text
Input                 Output
3 5                   64
10 12 30
5 1 0
```

Stall 1 `10, 15, 20, ...` par bechta hai, stall 2 `12, 13, 14, 15, ...` par, stall 3 hamesha `30` par. Paanch sabse saste laddoo `10, 12, 13, 14, 15` hain, aur unka jod 64 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jab problem kai baar "khareedo", "uthao" ya "chuno" kahe, to poochho ki kya ek chunaav doosron ka kharch badalta hai. Yahan ek khareed daam **sirf apne stall par** badalti hai. Yahi ek baat ek seedhe greedy ko sahi banati hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har stall ki ek **daam ki list** hai jo kabhi neeche nahi jaati: `a[i], a[i] + d[i], a[i] + 2·d[i], ...`, kyunki `d[i] ≥ 0`.
- Kisi stall par khareedna uski list ka **pehla bina use hua daam** le leta hai.
- Hum **theek `k`** laddoo khareedte hain, stalls ke kisi bhi mel se.
- Hume **sabse kam total** chahiye. Sirf total print hota hai, plan nahi.
- Daam `10^9` tak, aur `k` `100000` tak. Total lagbhag `5.1 · 10^15` tak ja sakta hai.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long minCost(const vector<long long>& a, const vector<long long>& d, int k);  // smallest total
```

Abhi tareeka nahi pata, par ye pata hai ki kya andar jaata hai aur kya bahar aata hai.

### Input ke baare me sawaal

- Kya `d[i]` 0 ho sakta hai? **Haan.** Tab stall ka ek fixed daam hai.
- Kya kisi pal do stalls ka daam same ho sakta hai? **Haan.** Koi bhi use ho sakta hai; total nahi badalta.
- Kya `k` `n` se bada ho sakta hai? **Haan.** Tab kisi stall ko ek se zyada laddoo bechne padenge.
- Kya kabhi kisi stall ka stock khatam hota hai? **Nahi.** Har ek ke paas zaroorat se zyada laddoo hain.

### Output ke baare me sawaal

- Kya jawab ek number hai? **Haan**, paise me total.
- Kya ye 0 ho sakta hai? **Nahi.** Har daam kam se kam 1 hai, aur `k ≥ 1`.
- Kya ye 32 bits me fit hota hai? **Nahi.** Ek stall `a = 10^9`, `d = 10^6` aur `k = 100000` ke saath `5099950000000000` deta hai.

### Speed ke baare me sawaal

- Kitni khareed? **`k`**, `100000` tak.
- Agar scan karein to har khareed ke liye kitne stalls dekhne hain? **`n`**, `30000` tak. Kul `3 · 10^9` steps: bahut dheema.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 3, k = 5, a = 10 12 30, d = 5 1 0   ->  64
```

**Kyun ye example?** Ye pehla sample hai. Shuru me sabse sasta stall, stall 1, tezi se mehenga hota hai, to ek laddoo ke baad dheema stall 2 behtar hai. Ant me dono stalls 15 maangte hain, ek tie jo maayne nahi rakhti. Aur stall 3 kabhi use nahi hota.

```text
n = 3, k = 6, a = 1 50 60, d = 100 0 0   ->  251
```

**Kyun ye example?** Stall 1 ke paas 1 paise ka laddoo hai, par phir wo 101 maangta hai. Best plan wahan ek laddoo khareedta hai aur stall 2 par 50 wale paanch: `1 + 5 · 50 = 251`. Jo sab kuch "sabse saste stall" par khareedta hai wo `1 + 101 + 201 + 301 + 401 + 501 = 1506` deta hai.

```text
n = 1, k = 3, a = 1, d = 1   ->  6
```

**Kyun ye example?** Ek stall ke saath koi chunaav hi nahi: `1 + 2 + 3 = 6`. Ye jaanchta hai ki har bikri ke baad daam sach me badhta hai, aur ek stall baar-baar use ho sakta hai.

Kuch observations:

- Total un laddoo ke daamon ka jod hai jo hum khareedte hain. Aur kuch nahi diya jaata.
- Saare stalls ke saare daam ek badi list me likho. `k` laddoo wala plan har stall ki list ka ek **pehla hissa** leta hai. Uska total liye gaye daamon ka jod hai.
- Har stall ki list kabhi neeche nahi jaati, kyunki `d[i] ≥ 0`. To badi list ke `k` sabse chhote numbers hamesha stall lists ke pehle hisson ke roop me liye ja sakte hain.
- To jawab bas **badi list ke `k` sabse chhote daamon ka jod** hai. Koi plan isse behtar nahi kar sakta, kyunki koi `k` daam `k` sabse chhoton se kam nahi jud sakte.

Wo aakhri baat problem ka dil hai. Ise dukaan ki bhasha me ek baar aur kehte hain: **har laddoo, akele, abhi bache hue me sabse sasta laddoo hona chahiye**.

### Brute force

Sabse seedha idea: ek baar me ek laddoo khareedo. Har baar har stall ka abhi ka daam dekho, sabse sasta khareedo, aur us stall ka daam badhao.

```python
total = 0
for _ in range(k):
    best = min(range(n), key=lambda i: price[i])
    total += price[best]
    price[best] += d[best]
print(total)
```

Pehle sample par chalate hain. Daam `10 12 30` se shuru. Stall 1 par 10 khareedo, daam `15 12 30`. 12 khareedo, daam `15 13 30`. 13 khareedo, daam `15 14 30`. 14 khareedo, daam `15 15 30`. 15 khareedo. Total `10 + 12 + 13 + 14 + 15 = 64` hai. Sahi.

Ye sahi hai, par har khareed saare `n` stalls scan karti hai. `n = 30000` aur `k = 100000` par ye `3 · 10^9` comparisons hain. Bahut dheema.

### Optimal

Scan ek hi sawaal baar-baar poochhta hai: **abhi kaunsa stall sabse sasta hai?** Har khareed ke baad sirf ek stall badalta hai. **Min-heap** theek isi ke liye hai.

Har stall ko pairs `(current price, stall)` ke min-heap me rakho. Phir `k` baar:

1. Top pop karo: abhi ka sabse sasta laddoo, daam `price`, stall `i` par.
2. `price` total me jodo.
3. Stall `i` ko uske naye daam `price + d[i]` ke saath wapas push karo.

```python
def min_cost(a, d, k):
    heap = [(a[i], i) for i in range(len(a))]
    heapq.heapify(heap)
    total = 0
    for step in range(k):
        price, i = heapq.heappop(heap)
        total += price
        heapq.heappush(heap, (price + d[i], i))
    return total
```

Ise lesson ki taraf se dekho: har stall daamon ki ek **sorted list** hai, aur hume `n` sorted lists ke `k` sabse chhote items chahiye. Ye **k-way merge** hai. Heap har list se ek "abhi ka item" rakhta hai, aur jab hum ek item lete hain, usi list ka agla item uski jagah leta hai. Yahan agla item array se padha nahi jaata; wo nikala jaata hai, `price + d[i]`.

Chalo pehle sample par haath se chalate hain, index 0 se. Kahani me stalls 1 se numbered hain aur code me 0 se:

```text
step  heap before (price, stall)   pop       total  push back
0     (10,0) (12,1) (30,2)         (10,0)    10     (15,0)
1     (12,1) (15,0) (30,2)         (12,1)    22     (13,1)
2     (13,1) (15,0) (30,2)         (13,1)    35     (14,1)
3     (14,1) (15,0) (30,2)         (14,1)    49     (15,1)
4     (15,0) (15,1) (30,2)         (15,0)    64     (20,0)
```

Step 4 par stall 0 aur 1 dono 15 maangte hain. Pair ka kram stall 0 chunta hai, par stall 1 bhi wahi total deta. Jawab 64 hai.

Ab doosra example, `a = 1 50 60`, `d = 100 0 0`, `k = 6`. Step 0 1 par khareedta hai, aur stall 0 101 par wapas jaata hai. Uske baad har baar stall 1 50 par top par hai, aur uska `d` 0 hai to wo 50 par hi wapas jaata hai. 50 par paanch aur khareed `1 + 250 = 251` deti hain.

> **Note:** "Pop karo, use karo, agla wapas push karo" har k-way merge ka shape hai. Problem se problem sirf ek cheez badalti hai: **agla item kaise milta hai**: array ka agla index, list ka agla node, ya, jaise yahan, ek formula.

### Greedy surakshit kyun hai

Greedy ideas ko ek kaaran chahiye. Hamara teen lines me:

1. Koi bhi plan har stall ki list ka ek pehla hissa khareedta hai, aur un daamon ka jod deta hai.
2. Jo `k` laddoo wo khareedta hai wo saare daamon ki badi list ke `k` numbers hain, to unka jod us list ke `k` sabse chhote numbers ke jod se **kam se kam** hai.
3. Heap theek `k` sabse chhote numbers khareedta hai: har pop abhi tak na liya gaya sabse chhota daam hai, kyunki har list ka agla daam heap me baitha hai aur koi list kabhi neeche nahi jaati.

To heap ka total sabse kam mumkin hai. Niyam "lists kabhi neeche nahi jaatin" maayne rakhta hai: agar koi stall baad me sasta ho sakta, to abhi sabse sasta lena kisi behtar khareed ko rok sakta, aur greedy ko aur soch chahiye hoti.

### Badi list, bana kar

"Badi list" ek baar dekhna madad karta hai. Pehle sample ke liye har stall ke daam ek row me likho:

```text
stall 1:  10  15  20  25  30  ...
stall 2:  12  13  14  15  16  ...
stall 3:  30  30  30  30  30  ...
```

Is table ke paanch sabse chhote numbers `10, 12, 13, 14, 15` hain (do 15 me se ek). Har row sorted hai, to jo paanch hum lete hain wo hamesha har row ka **baayan hissa** banate hain: row 1 se ek number, row 2 se chaar, row 3 se koi nahi. Row ka baayan hissa theek "us stall par utne laddoo khareedo" hai, to ye paanch numbers ek asli plan hain.

Ab dekho heap kisi bhi pal kya rakhta hai: har row ka **pehla abhi tak na liya gaya number**. Poori table me bacha sabse chhota number inhi me se ek hona chahiye, kyunki har row sorted hai, to aur daayen ka number kabhi chhota nahi hota. Isiliye ek pop hamesha bacha hua sabse chhota daam dhoondh leta hai, baaki table dekhe bina.

### Galat raaste

Pehla galat raasta hai "sabse sasta stall dhoondho, sab wahin khareedo". Ye doosre example me `a = 1` dekhta hai aur stall 1 par chhah laddoo khareedta hai, 251 ki jagah 1506 deta hai. **Seekh: pehle item ka best chunaav saare items ka best chunaav nahi. Har badlaav ke baad best option dobara jaancho.**

Doosra galat raasta stall ko **purane** daam ke saath wapas push karna hai. Tab heap wahi sasta laddoo hamesha deta rehta hai. Pehle sample par ye 10 par paanch laddoo khareedta hai aur 50 print karta hai, ek total jo koi asli plan nahi pa sakta. **Seekh: item use karne ke baad agla push karo, wahi nahi.**

Teesra galat raasta `int` total hai. Doosre sample me total `2599950000000000` hai. `int` usse bahut pehle ghoom jaata hai. **Seekh: type chunne se pehle sabse bade daam ko sabse badi ginti se guna karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya heap **har** stall ke saath `a[i]` par shuru hota hai? Haan.
- Kya ye daam ke hisaab se **min**-heap hai? Haan: top sabse sasta laddoo hai.
- Kya loop theek `k` baar chalta hai? Haan, har step ek laddoo.
- Kya stall `price + d[i]` ke saath wapas push hota hai? Haan.
- Kya total 64-bit number hai? Haan.

Languages par kuch notes:

- **C++**: `priority_queue` default me max-heap hai; ise min-heap banane ke liye `greater<pair<long long, int>>` do.
- **Java**: `PriorityQueue` pehle se min-heap hai. Comparator `Long.compare` se likho, kabhi `(int)(x[0] - y[0])` nahi.
- **Python**: `heapq` min-heap hai; `heapify` pairs ki list se use `O(n)` me banata hai.
- **C**: library heap nahi. Hum do arrays rakhte hain, beech se `sift_down` karke heap banate hain, aur har khareed par top ka daam wahin badalte hain aur use phir sift down karte hain. Ye pop aur push ki jagah ek `O(log n)` step hai.
- **JavaScript**: daam `2^53` se neeche rehte hain, to wo saadhe numbers hain. Total, is problem ke kisi bure version me, `2^53` paar kar sakta, to surakshit rehne ke liye hum use `BigInt` rakhte hain.

[[code-tabs]]

C aur JavaScript versions ek chhoti trick dikhate hain: top ko pop karke phir push karne ki jagah, top ko wahin badlo aur ek baar sift down karo. Aadhe kaam me wahi kaam hota hai.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: har step abhi ka sabse sasta laddoo khareedta hai aur us stall ko uske badhe daam ke saath wapas rakhta hai.

[[visual:laddoo-buy-dry-run]]

### Time complexity kya hai?

Heap banana `O(n)` ka hai. `k` steps me se har ek `n` items ke heap par ek pop aur ek push karta hai, har ek `O(log n)`. To Time complexity **O(n + k log n)** hai.

| method | per laddoo | total for `n = 30000`, `k = 100000` |
|---|---|---|
| scan every stall | `O(n)` | about `3 · 10^9` steps |
| min-heap of stalls | `O(log n)` | about `100000 · 15 · 2 = 3 · 10^6` steps |

### Space complexity kya hai?

Heap har stall ka ek pair rakhta hai: **O(n)**.

### Dilchasp observations

- Heap kabhi badhta ya ghatta nahi: har pop ke baad ek push hota hai. Uska size hamesha `n` hai.
- `d[i] = 0` wala stall ek daam par kabhi na khatam hone wali supply jaisa hai. Agar wo sabse sasta stall hai, to baaki har laddoo wahin khareeda jaata hai.
- Agar saare `d[i]` 0 hain, to jawab `k · min(a)` hai. Agar `k = 1`, to jawab `min(a)` hai. Dono acche jaldi checks hain.
- Khareedne ka kram total nahi badalta. Greedy kram `k` sabse saste daam dhoondhne ka bas ek suvidha bhara tareeka hai.
- Yahi idea "`k`-ve laddoo ka daam kya hai?" ka jawab deta hai: wo aakhri pop hua daam hai. Ye lesson ka `n` sorted lists ka k-th smallest element hai.
- Jin stalls ko kabhi nahi chhua gaya wo heap me rehte hain aur kuch kharch nahi karte. Heap ke neeche wala stall din bhar wahin baitha reh sakta hai.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `3 5`, `10 12 30`, `5 1 0`: `64` print hona chahiye.
- `3 6`, `1 50 60`, `100 0 0`: `251` print hona chahiye. "Sirf sabse sasta stall" 1506 print karta hai.
- `1 3`, `1`, `1`: `6` print hona chahiye. `+ d[i]` bhoolna 3 print karta hai.
- `2 5`, `10 10`, `0 0`: `50` print hona chahiye.
- `1 100000`, `1000000000`, `1000000`: `5099950000000000` print hona chahiye.

Phir chhote daam (1 se 20) aur chhoti badhat (0 se 5) wale kuch sau random tests par brute force se milao. Chhote numbers se bahut se barabar daam bante hain, jo jaanchta hai ki ties bina dikkat sambhalti hain.

### Aam galtiyaan

- Saare laddoo sabse chhote `a[i]` wale stall par khareedna.
- Stall ko purane daam ke saath wapas push karna, ya wapas push hi na karna.
- Galti se max-heap lena (C++ ka default `priority_queue`), jo har baar **sabse mehenga** laddoo khareedta hai.
- Total `int` me rakhna.
- Java me `int` me cast kiye ghatane se compare karna.
- Shuru me har stall ko heap me daalna bhool jaana. Jo stall heap me nahi, usse kabhi khareeda nahi ja sakta, chahe wo sabse sasta ho.

### Hamare tests kaun se edge cases jaanchte hain

Ek stall; ek laddoo; har stall flat (`d = 0`); har stall same; ek stall jo shuru me sabse sasta hai par tezi se badhta hai; stalls ke beech ties; `n` se bahut bada `k`; aur sabse bada total, lagbhag `5.1 · 10^15`, ek stall aur sabse bade `a`, `d` aur `k` ke saath.

### Interview follow-ups

- "Har stall ke paas sirf `c[i]` laddoo hain." Stall ko sirf tab wapas push karo jab uske paas stock bacha ho. Greedy sahi rehta hai.
- "Neha zyada se zyada `B` paise kharch karna chahti hai. Wo kitne laddoo khareed sakti hai?" Jab tak total `B` ke andar rahe, sabse sasta pop karte raho; ginti hi jawab hai, kyunki sabse saste laddoo paise me sabse zyada laddoo dete hain.
- "`k` `10^12` hai." Ab `k log n` bhi bahut dheema hai. Aakhri laddoo ke daam `p` par binary search karo: har `p` ke liye har stall par `p` tak ke kitne laddoo hain ye formula se gino, aur jodo. Ye `O(n log V)` hai.
- "Har bikri ke baad daam **girte** hain (clearance)." Tab lists neeche jaati hain, aur "abhi sabse sasta lo" surakshit nahi: rukna behtar ho sakta hai. Har stall ka best plan "bahut saare ya koi nahi" ban jaata hai, aur problem poori badal jaati hai. Batao greedy kyun tootta hai: lists ab sorted nahi.
- "Plan print karo, har stall par kitne." Khareedte waqt har stall ke pops gino.

**Seekh: jab har chunaav sirf apna source badalta hai, aur har source sirf bura hota jaata hai, to best plan hai "abhi ka best item lo, phir us source ko uske agle item ke saath wapas rakho". Min-heap "abhi ka best" `O(log n)` me batata hai.**
