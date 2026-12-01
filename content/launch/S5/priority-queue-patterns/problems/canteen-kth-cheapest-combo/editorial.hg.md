## Samasya

**`n` main dishes hain jinke daam `a[i]` hain aur `m` drinks jinke daam `b[j]`. Combo har ek me se ek hai aur uska daam `a[i] + b[j]` hai. Saare `n · m` combos sabse saste se upar tak list karo, barabar daam alag gine jaate hain. Jagah `k` ka daam print karo.**

```text
Input                 Output
3 2 5                 55
50 20 30
15 5
```

Sort karne par mains `20 30 50` hain aur drinks `5 15`. Chhah combos ke daam `25 35 35 45 55 65` hain. Dono 35 ek-ek jagah lete hain, to jagah 5 par 55 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me "k-th smallest" ke liye hamesha sabse pehle do sawaal chahiye: `k` 1 se gina jaata hai ya 0 se, aur barabar values ek baar ginti hain ya har baar? Yahan `k = 1` sabse sasta hai, aur barabar daam har baar gine jaate hain. Koi ek jawab badlo aur code badal jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Combo ek **pair `(i, j)`** hai, ek main aur ek drink. Uska daam **`a[i] + b[j]`** hai.
- **`n · m`** combos hain, `9 · 10^8` tak. List karne ke liye bahut zyada.
- Hume poori list me **`k`-va sabse chhota daam** chahiye, **duplicates gin kar**.
- `k` zyada se zyada `200000` hai, `n · m` se bahut chhota ho sakta hai.
- Menu **unsorted** aate hain.
- Daam `1500000000` tak hain, to combo **`3000000000`** tak jaata hai, `2^31 - 1` ke paar.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long kthCheapest(vector<long long> a, vector<long long> b, long long k);  // price at place k
```

Abhi tareeka nahi pata, par ye pata hai ki kya andar jaata hai aur kya bahar aata hai.

### Input ke baare me sawaal

- Kya `n` ya `m` 1 ho sakta hai? **Haan.** Ek drink ke saath jawab bas `k`-va main plus wo drink hai.
- Kya ek menu me daam dohra sakte hain? **Haan.** Do mains dono 20 ke ho sakte hain.
- Kya `k = n · m` ho sakta hai? **Haan**, jab `n · m ≤ 200000`. Tab jawab sabse mehenga combo hai, `max(a) + max(b)`.
- Kya input sorted hai? **Nahi.** Wo hamara kaam hai.

### Output ke baare me sawaal

- Daam chahiye ya pair? **Daam.** Hume kabhi nahi batana ki kaunsa pair hai.
- Kya hamesha jawab hai? **Haan.** `k ≤ n · m`.
- Kya ye 32 bits me fit hota hai? **Nahi.** `3000000000` tak.

### Speed ke baare me sawaal

- Kya saare combos list kar sakte hain? **Nahi.** `9 · 10^8` numbers gigabytes memory hai.
- Kya har jagah ke liye `O(n)` kaam chal sakta hai? **Nahi.** `30000 · 200000 = 6 · 10^9`.
- Kya chal sakta hai? **Lagbhag `k log n`**, kuch million steps.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 50 20 30, b = 15 5, k = 5   ->  55
```

**Kyun ye example?** Ye pehla sample hai. Menu bekram hain, do combos 35 par tie karte hain, aur tie jagah `k` se pehle hai, to duplicates ginna maayne rakhta hai. Ye itna chhota hai ki poora bana sakein.

```text
a = 10 1, b = 5 7 6, k = 2   ->  7
```

**Kyun ye example?** Sort karne par mains `1 10` hain aur drinks `5 6 7`. Combos `6 7 8 15 16 17` hain, to jagah 2 par 7 hai. Jo program drinks sort karna bhoolta hai wo main 1 ki row `6, 8, 7` chalta hai, bekram, aur 8 kehta hai.

```text
a = 1 2 3 4, b = 1 2 3 4, k = 6   ->  4
```

**Kyun ye example?** Combo daam `2 3 3 4 4 4 5 5 5 5 6 6 6 7 7 8` hain. Kai cells ka daam same hai, aur grid me kai cells tak do raaston se pahunch sakte hain. Ye wo test hai jo bina seen set ke "dono padosi push karo" ko todta hai.

### Grid banao

Dono menu sort karo. Ab mains ko side me neeche aur drinks ko upar aar-paar rakho, aur har cell me combo ka daam likho. Pehle sample ke liye:

```text
           b[0]=5   b[1]=15
a[0]=20      25       35
a[1]=30      35       45
a[2]=50      55       65
```

Do baatein saaf dikhti hain:

- Har **row** baayen se daayen sorted hai, kyunki `b` sorted hai aur row har drink me same `a[i]` jodti hai.
- Har **column** upar se neeche sorted hai, usi kaaran se `a` ke saath.

Combos ki poori list bas saare cells hain, sorted. Hume unka `k`-va chahiye, saare cells sort kiye bina.

Kuch observations:

- Sabse sasta combo hamesha upar-baayan cell hai, `a[0] + b[0]`.
- Sabse mehenga neeche-daayan cell hai.
- Ek row me koi cell apne baayen wale cell se kabhi sasta nahi. To jab hum saste se upar cells lete hain, har row **baayen se daayen** use hoti hai, ek baar me ek prefix.
- Row `i` `a[i] + b[0]` se shuru hoti hai, aur neeche ki rows same daam ya upar se shuru hoti hain. Agar `i ≥ k`, to rows `0 .. k - 1` har ek row `i` ki shuruaat par ya neeche shuru hoti hai, to kam se kam `k` combos row `i` ke pehle cell se mehenge nahi. Tab row `i` kabhi nahi chahiye: sirf pehli `min(n, k)` rows maayne rakhti hain.

### Brute force

Sabse seedha idea: har combo list karo, sort karo, aur jagah `k` uthao.

```python
print(sorted(x + y for x in a for y in b)[k - 1])
```

Pehle sample par ye kisi kram me `[65, 55, 45, 35, 35, 25]` banata hai, use `25 35 35 45 55 65` sort karta hai, aur 5va, 55, print karta hai. Sahi. Par `n = m = 30000` par ye `9 · 10^8` numbers banata hai. Ye bahut dheema hai, aur memory me fit bhi nahi hota.

### Behtar idea: har row ka ek pointer

Har row sorted hai, aur hum har row baayen se daayen use karte hain. To har row me ek pointer `ptr[i]` rakho: row `i` ka agla bina use hua cell. Agla sabse sasta combo dhoondhne ke liye har pointer ke neeche ka cell dekho aur sabse chhota lo; phir us row ka pointer ek step daayen badhao. Ye `k` baar karo.

```text
ptr = 0 0 0
step 1: cells 25 35 55     -> take 25 (row 0), ptr = 1 0 0
step 2: cells 35 35 55     -> take 35 (row 0), ptr = 2 0 0
step 3: cells  - 35 55     -> take 35 (row 1), ptr = 2 1 0
step 4: cells  - 45 55     -> take 45 (row 1), ptr = 2 2 0
step 5: cells  -  - 55     -> take 55 (row 2): place 5 is 55
```

Ye sahi hai, aur sirf `O(n)` memory leta hai. Par har step saari `n` rows scan karta hai. `n = 30000` aur `k = 200000` par ye `6 · 10^9` comparisons hain. Hamare anti tests theek itne bade hain, aur ye idea TLE khaata hai. Phir bhi, isne asli sawaal dikha diya: **"kis row ke pointer ke neeche sabse sasta cell hai?"** "Bahut me se sabse chhota, jahan ek baar me ek badalta hai" jaisa sawaal heap ka kaam hai.

### Optimal

Har pointer ke neeche ka cell ek triple `(price, i, j)` ke roop me **min-heap** me daalo. Tab scan ek pop ban jaata hai:

1. Har row `i < min(n, k)` ke liye `(a[i] + b[0], i, 0)` se shuru karo.
2. Top `(price, i, j)` pop karo. Ye list ka agla combo hai.
3. Agar row `i` ka agla cell hai, `(a[i] + b[j + 1], i, j + 1)` push karo.
4. `k`-va pop jawab hai.

```python
def kth_cheapest(a, b, k):
    a = sorted(a)
    b = sorted(b)
    n, m = len(a), len(b)
    heap = [(a[i] + b[0], i, 0) for i in range(min(n, k))]
    heapq.heapify(heap)
    for taken in range(1, k + 1):
        price, i, j = heapq.heappop(heap)
        if taken == k:
            return price
        if j + 1 < m:
            heapq.heappush(heap, (a[i] + b[j + 1], i, j + 1))
    return -1
```

Ye lesson ka **k-way merge** hai `(value, list, index)` entries ke saath, jahan list `i` row `i` hai. Naya bas itna hai ki rows kahin store nahi hotin; cell tab nikala jaata hai jab chahiye, `a[i] + b[j]`.

Chalo pehle sample par haath se chalate hain, index 0 se. Sort ke baad `a = 20 30 50` aur `b = 5 15`, `k = 5`:

```text
taken  heap before pop               pop          push
1      (25,0,0) (35,1,0) (55,2,0)    (25,0,0)     (35,0,1)
2      (35,0,1) (35,1,0) (55,2,0)    (35,0,1)     -  (row 0 used up)
3      (35,1,0) (55,2,0)             (35,1,0)     (45,1,1)
4      (45,1,1) (55,2,0)             (45,1,1)     -  (row 1 used up)
5      (55,2,0)                      (55,2,0)     answer: 55
```

Pop 2 par dono 35 tie karte hain; triple ka kram pehle row 0 leta hai, par koi bhi kram same daam deta. Dono 35 pop hote hain, to dono list me jagah lete hain, jo statement maangta hai.

Ab doosra sample, jahan numbers bade hain. Sort ke baad `a = 1 1500000000` aur `b = 1499999999 1500000000`, `k = 3`:

```text
taken  heap before pop                              pop                    push
1      (1500000000,0,0) (2999999999,1,0)            (1500000000,0,0)       (1500000001,0,1)
2      (1500000001,0,1) (2999999999,1,0)            (1500000001,0,1)       -  (row 0 used up)
3      (2999999999,1,0)                             (2999999999,1,0)       answer
```

Jawab `2999999999` `2147483647` se bada hai. 64-bit daamon ke saath heap ka kram har step par sahi hai. 32-bit daamon ke saath cell `(1, 0)` me negative number hota aur wo pehle hi step se top par baithta.

> **Note:** Har cell `(i, j)` heap me **ek baar** aata hai, aur sirf apne baayen padosi `(i, j - 1)` se, ya `j = 0` ke liye shuru me. Andar aane ka sirf ek raasta hai, to koi cell do baar nahi gina ja sakta, aur hume "seen" set nahi chahiye. Grid ko do dishaon me chalne ki jagah rows merge karne ka yahi mukhya kaaran hai.

### Galat raaste

Pehla galat raasta sort karna bhoolna hai. Heap code phir bhi chalta hai, par row `a[i] + b[0], a[i] + b[1], ...` ab sorted nahi, to "row ka agla cell" agla sabse sasta cell nahi. `a = 10 1`, `b = 5 7 6` par unsorted code `6, 8, 7, 15` pop karta hai: 8 7 se pehle aata hai. `k = 4` par ye kismat se sahi 15 print karta hai, par `k = 2` par 7 ki jagah 8 print karta hai. **Seekh: k-way merge ko sorted lists chahiye. Merge se pehle jaancho ki har list sach me sorted hai.**

Doosra galat raasta "grid walk" hai: `(0, 0)` se shuru karo, aur `(i, j)` pop karne ke baad `(i + 1, j)` aur `(i, j + 1)` dono push karo. Ye natural lagta hai, kyunki grid dono taraf sorted hai. Par `(1, 1)` `(1, 0)` ka daayan padosi hai aur `(0, 1)` ka neeche wala padosi, to wo do baar push hota hai aur do baar gina jaata hai. Pehle sample par jagah 5 55 ki jagah 45 aati hai. **Seekh: agar kisi cell tak do raaston se pahunch sakte ho, to seen set chahiye, ya chalne ka aisa tareeka jo har cell tak sirf ek raaste se pahunche.** Row merge wahi tareeka hai.

Teesra galat raasta `int` combo daam hai. Har daam `int` me fit hota hai, to `int a[i] + b[j]` bina warning ke compile hota hai. Doosre sample par `1500000000 + 1499999999` ghoom kar negative ban jaata hai, heap use pehle rakhta hai, aur program bakwaas print karta hai. **Seekh: do aisi values ka jod jo alag-alag fit hoti hain, phir bhi overflow ho sakta hai.**

Chautha galat raasta speed hai: upar ka pointer scan, `O(n · k)`. Ye sahi hai, par anti tests par `6 · 10^9` steps karta hai.

### Ek aur raasta: daam par binary search

Ek doosra saaf tareeka bhi hai, aur jaanne layak hai. Ek haan/na sawaal poochho: **"Kya kam se kam `k` combos ka daam `≤ x` hai?"** Jaise `x` badhta hai, jawab ek baar "nahi" se "haan" hota hai aur "haan" hi rehta hai. "Haan" wala sabse chhota `x` hamara jawab hai.

Sorted menus aur two pointers ke saath `≤ x` daam wale combos ginna aasan hai: har main `a[i]` ke liye, saste se upar, `b[j] ≤ x - a[i]` wale drinks gino; jaise `a[i]` badhta hai, wo seema girti hai, to ek pointer `b` me ek baar neeche chalta hai. Har ginti `O(n + m)` hai, aur 2 se `3 · 10^9` tak ke daamon par binary search lagbhag 32 gintiyaan leta hai. Kul `O((n + m) log V)`, jahan `V` daam ki range hai, aur ye `k` par bilkul nirbhar nahi. Agar `k` `10^12` ho sakta, to yahi tareeka lena. `k ≤ 200000` par dono tareeke tez hain, aur heap wo hai jiske baare me ye chapter hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya dono menu sabse pehle sort hote hain? Haan.
- Kya heap `min(n, k)` rows se shuru hota hai, har ek `j = 0` par? Haan.
- Kya heap ka kram pehle daam se hai? Haan; uske baad ke `i` aur `j` sirf kram ko pakka karte hain.
- Pop ke baad kya hum sirf **daayan** padosi push karte hain, aur sirf agar `j + 1 < m`? Haan.
- Kya hum `k`-ve pop par lautate hain, `k + 1`-ve par nahi? Haan: `taken` 1 se shuru hota hai.
- Kya daam 64-bit hain? Haan.

Languages par kuch notes:

- **C++**: `priority_queue<tuple<long long, int, int>, vector<...>, greater<...>>` tuples ko item dar item compare karta hai, to ye daam, phir row, phir column se min-heap hai.
- **Java**: `PriorityQueue<long[]>` ek comparator ke saath jo har field par `Long.compare` use kare. `(int)(x[0] - y[0])` jaisa comparator `3 · 10^9` ke paas ke daamon par tootta hai.
- **Python**: `heapq` me tuples C++ ki tarah hi compare hote hain. `heapify` pehla heap `O(n)` me banata hai.
- **C**: hum teen arrays rakhte hain aur pop plus push ki jagah "top badlo aur sift down karo" karte hain. Jab row khatam ho jaati hai, to aakhri item top par aata hai.
- **JavaScript**: `(x, y) => x - y` se sort karo. Default `sort()` numbers ko **strings** ki tarah compare karta hai, to `100` `20` se pehle aata. Daam `2^53` se neeche rehte hain, to numbers exact hain.

[[code-tabs]]

Paanchon versions dil se wahi teen lines hain: sabse sasta cell pop karo, pop `k` par ruko, usi row ka agla cell push karo.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: har pop bacha sabse sasta combo leta hai, aur jis row se wo aaya wo apna agla cell deti hai.

[[visual:combo-merge-dry-run]]

### Time complexity kya hai?

Menu sort karna `O(n log n + m log m)` hai. Zyada se zyada `min(n, k)` entries ka heap banana `O(n)` hai. `k` steps me se har ek zyada se zyada `n` entries ke heap par ek pop aur zyada se zyada ek push karta hai: har ek `O(log n)`. To Time complexity **O((n + m) log(n + m) + k log n)** hai.

| method | time | memory | anti test (`n = m = 30000`, `k = 200000`) |
|---|---|---|---|
| list and sort all combos | `O(nm log(nm))` | `O(nm)` | `9 · 10^8` numbers: too big |
| a pointer per row, scan | `O(n · k)` | `O(n)` | `6 · 10^9` steps: TLE |
| heap of rows | `O(k log n)` after sorting | `O(n)` | about `200000 · 15 · 2 = 6 · 10^6` steps |
| binary search + count | `O((n + m) log V)` | `O(1)` extra | about `32 · 60000 = 2 · 10^6` steps |

### Space complexity kya hai?

Menus ki sorted copies `O(n + m)` leti hain, aur heap har row ka zyada se zyada ek cell rakhta hai: **O(n + m)**.

### Heap ka top hamesha agla combo kyun hai

Kisi bhi pal, jo cells abhi pop nahi hue wo har row me us row ke pointer se daayen sire tak sab kuch hain. Har row me inme sabse sasta pointer wala cell hai, kyunki row sorted hai. Heap theek wahi pointer cells rakhta hai, har row ka ek (khatam rows kuch nahi rakhtin, aur `min(n, k)` se neeche ki rows kabhi maayne nahi rakhtin). To heap ka top abhi tak pop na hua sabse sasta cell hai, jo list ka agla combo hai. Pop ke baad row ka agla cell uska naya pointer cell banta hai, aur hum use push karte hain. Aur kuch nahi badalta, to baat sach rehti hai.

### Grid walk, sahi tareeke se

Grid walk apne aap me bura idea nahi; use bas ek aur tukda chahiye. Un cells ka ek set rakho jo **kabhi bhi push hue** hain. Jab `(i, j)` pop karo, to `(i + 1, j)` aur `(i, j + 1)` sirf tab push karo jab wo grid ke andar hon aur abhi set me na hon. Tab har cell heap me ek baar aata hai, aur walk sahi hai. Ye `min(n, k)` ki jagah ek cell se shuru hota hai, aur heap zyada se zyada lagbhag `k + 1` cells rehta hai.

Yahan hum row merge kyun pasand karte hain? Use koi set nahi chahiye, to na kuch hash karna, na kuch bhoolna. Uska proof ek vaakya hai: har cell ke andar aane ka theek ek raasta hai. Aur uska heap kabhi rows ki ginti se bada nahi hota. Seen set wala grid walk tab behtar chunaav hai jab grid aisi rows ka na ho jinhe ek saath shuru kar sakein, jaise jab shuru me sirf upar-baayan kona pata ho. Dono jaanna, aur ye ki har ek kyun sahi hai, yahi interviewer jaanchta hai jab wo ye problem poochhta hai.

### Anti test par kaam gino

Chalo apne sabse bade test, `n = m = 30000` aur `k = 200000`, par steps ginte hain, ye pakka karne ke liye ki heap kaafi tez hai. `30000` numbers ke do menu sort karna lagbhag `2 · 30000 · 15 = 9 · 10^5` comparisons hai. Pehla heap `30000` rows rakhta hai, `O(n)` me bana. Phir `200000` pops aur zyada se zyada `200000` pushes, har ek lagbhag `log2(30000) ≈ 15` levels gehra: lagbhag `6 · 10^6` chhote steps. Python bhi ise ek second se kaafi kam me khatam kar leta hai. Pointer scan usi test par `200000` jagahon me se har ek ke liye `30000` cells compare karta hai: `6 · 10^9` comparisons, hazaar guna zyada. Hazaar ka ye guna har jagah par `O(n)` aur `O(log n)` ka fark hai, aur isiliye heap chhota sudhaar nahi balki poora hal hai.

### Code ko ek baar aur padho

Main loop ko teen vaakyon me padho. "Wo sabse sasta combo lo jo abhi tak kisi ne list nahi kiya." "Agar ye `k`-va hai, to kaam khatam." "Uski row ab ek drink daayen wala combo deti hai." Pehla vaakya heap hai. Doosra ek counter. Teesra k-way merge. Code me baaki sab, sorting aur pehli `min(n, k)` rows, wo taiyaari hai jo in teen vaakyon ko sach banati hai.

### Asli duniya me ye kahan dikhta hai

Do sorted lists ke pair sums har jagah aate hain. Travel site flight plus hotel packages kul daam se list karti hai. Dukaan "phone plus cover" bundles saste se upar dikhati hai. Scheduler jobs ki do queues ko kul kharch se jodta hai. Har baar pairs ki poori list bahut badi hai, par sirf pehle kuch sau hi kabhi dikhaye jaate hain. Row merge theek wahi deta hai, kram me, jitni tezi se chahiye.

### Dilchasp observations

- Heap kabhi `min(n, k)` se zyada cells nahi rakhta, bhale grid me `n · m` hon.
- Jab `k = 1`, kuch bhi push nahi hota: jawab `a[0] + b[0]` hai.
- Jab `m = 1`, har row me ek cell hai, kabhi kuch push nahi hota, aur merge bas "`k`-va sabse chhota main, plus drink" hai.
- Mains aur drinks ki bhoomika badalne par jawab wahi rehta hai. Agar `m < n`, to drinks ko rows banane se heap chhota hota hai; ye muft ka speed-up hai.
- Duplicates heap ke liye koi samasya nahi: same daam ke do cells do alag entries hain, ek ke baad ek pop hote hain.
- Jawab hamesha koi `a[i] + b[j]` hai, to binary-search tareeka sirf un sums par bhi search kar sakta hai, par saadhe integers par simple hai.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `3 2 5`, `50 20 30`, `15 5`: `55` print hona chahiye. Bina seen set ka grid walk 45 print karta hai.
- `2 3 2`, `10 1`, `5 7 6`: `7` print hona chahiye. Sort bhoolna 8 print karta hai.
- `4 4 6`, `1 2 3 4`, `1 2 3 4`: `4` print hona chahiye.
- `3 3 9`, `1 2 3`, `10 20 30`: `33` print hona chahiye, aakhri combo.
- `2 2 3`, `1500000000 1`, `1499999999 1500000000`: `2999999999` print hona chahiye.

Phir `n, m ≤ 12` aur 1 se 10 tak ke daam wale kuch sau random tests par brute force se milao. Chhote daam bahut si ties banate hain, aur ties hi wo jagah hain jahan duplicate ginne ke bugs dikhte hain.

### Hamare anti tests kaise bane hain

Anti tests sabse bade size lete hain: `n = m = 30000` aur `k = 200000`. Random daamon ke saath pointer scan ko `6 · 10^9` comparisons chahiye aur uska time khatam ho jaata hai. `1.5 · 10^9` ke paas ke daamon ke saath har combo `2^31 - 1` paar karta hai, to `int` sums har cell par ghoomte hain. 1 se 10 tak ke daamon ke saath grid barabar sums se bhara hai, aur lagbhag har cell tak do taraf se pahuncha ja sakta hai, to bina seen set ka grid walk unme se kai do baar ginta hai.

### Aam galtiyaan

Yahan lagbhag har galti merge ke shape ke baare me hai, heap ke baare me nahi. Code se pehle zor se bolo ki tum kaun si lists merge kar rahe ho, har ek sorted kyun hai, aur har item heap me kaise aata hai; phir code ki har line ko un teen jawabon se jaancho.

- Ek menu (aksar doosra) sort karna bhoolna.
- Bina seen set ke grid ko do dishaon me chalna.
- `k` chhota ho tab bhi saari `n` rows heap me daalna: sahi, par bekaar; aur saare `n · m` cells list karna, jo mumkin hi nahi.
- Counter galat number se shuru karke pop `k + 1` ya pop `k - 1` par lautana.
- `int` combo daam, ya Java me `int` comparator ghatana.
- JavaScript me numbers ko default `sort()` se sort karna.

### Hamare tests kaun se edge cases jaanchte hain

Ek combo; ek main ya ek drink; `k = 1` aur `k = n · m`; har combo same daam; unsorted menu jahan kram jawab badalta hai; jagah `k` par ties; diagonals par kai barabar sums; `3 · 10^9` ke combos; aur sabse bade tests, jahan sirf `O(k log n)` kaafi tez hai.

### Interview follow-ups

- "Sirf `k`-va nahi, `k` sabse saste combos print karo." Har pop print karo. Heap unhe kram me deta hai.
- "Teen menu: main, drink aur dessert." Pehle do menu ko unke `k` sabse saste sums me merge karo (`k` numbers ki sorted list), phir us list aur teesre menu ke saath ye problem hal karo.
- "`k` `10^12` ho sakta hai." Two-pointer ginti ke saath daam par binary search lo, `O((n + m) log V)`.
- "Agar main aur drink ek hi stall ke hain to combo par 10% chhoot." Ab grid rows ke saath sorted nahi rehti, aur merge tootta hai. Ye batao, aur poochho kitne stalls hain.
- "Ek array me `i < j` ke saath `k`-va sabse chhota `a[i] + b[j]` dhoondho." Wahi row merge, par row `i` `j = i + 1` se shuru hoti hai.
- "Agar dono menu bahut bade hain par `k` bahut chhota, jaise 5?" Sirf 5 sabse saste mains aur 5 sabse saste drinks maayne rakh sakte hain. Unhe har ek ke size-5 heap se chuno, aur 5 by 5 grid merge karo.

**Seekh: jab list banane ke liye bahut badi ho, to uske andar sorted rows dhoondho. Har row ki ek entry wala min-heap "sab me k-va" ko k saste pops me badal deta hai, aur har cell ko andar aane ka theek ek raasta dene se har combo ek hi baar gina jaata hai.**
