## Samasya

**Gift card values ka ek thaila rakho, aur budget `b` wale har customer ko zyada se zyada `b` wala sabse keemti card do aur hatao, ya `-1` print karo.**

```
Input:
6 5
500 200 800 200 1000 350
600 200 199 1000 250

Output:
500
200
-1
1000
200
```

Sorted order me counter par 200, 200, 350, 500, 800 aur 1000 hain. 1st customer 600 kharch kar sakta hai, aur 600 par ya usse neeche sabse achha card 500 hai. 2nd 200 kharch kar sakta hai aur use 200 ke 2 cards me se 1 milta hai. 3rd sirf 199 kharch kar sakta hai, aur har card mehenga hai, to -1. 4th 1000 kharch kar sakta hai aur use 1000 wala card milta hai. 5th 250 kharch kar sakta hai aur use 200 ka 2nd card milta hai, kyunki 350 zyada hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Counter ek thaila hai, set nahi.** 2 cards ki value same ho sakti hai, aur dono diye ja sakte hain. To counter ko copies yaad rakhni hongi.
- **"Zyada se zyada `b`" me `b` khud shaamil hai.** 200 wala customer theek 200 ka card le sakta hai.
- **Niyam fit hone wala sabse keemti card chunta hai.** Sabse sasta nahi, upar se `b` ke sabse paas wala nahi. Sabse badi value jo abhi bhi `≤ b` ho.
- **Diya gaya card hamesha ke liye chala jaata hai.** Baad ke customers use nahi le sakte.
- **`-1` kuch nahi badalta.** Agar koi card fit nahi hota, customer chala jaata hai aur counter waisa hi rehta hai.
- **Customers ka order maayne rakhta hai.** Pehle aaya chhota budget wo card le sakta hai jo baad wala customer chahta tha. Hum kuch plan nahi karte. Hum bas niyam follow karte hain, ek baar me 1 customer.

Hal pata nahi, par dhaancha pata hai:

```
read the cards -> put them in a sorted bag -> for each budget: find the largest card <= b, remove 1 copy -> print
```

> **Note:** Niyam pehle se batata hai ki har customer ke liye kya karna hai. Chunne ko kuch nahi, optimise karne ko kuch nahi. Mushkil sirf speed hai: "sabse bada card `≤ b`" dhoondhna aur use tezi se hatana, baar baar, jabki thaila badalta rehta hai.

### Input ke sawaal

- Kitne cards aur customers? **Dono 6 · 10^4 tak.**
- Value ya budget kitna bada? **1 se 10^6 tak.** `int` ise aaram se rakhta hai. Hum values ko sirf compare karte hain; kabhi jodte nahi, isliye kuch overflow nahi ho sakta.
- Ek value ki kitni copies ho sakti hain? **`n` tak.** Ek test me same value ke hazaaron cards ho sakte hain.

### Output ke sawaal

- Kitni lines? **Theek `m`, har customer ki 1**, usi order me jisme wo aate hain.
- Line kya ho sakti hai? 1 se 10^6 tak ki card value, ya `-1`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** cards 500, 200, 800, 200, 1000, 350 aur budgets 600, 200, 199, 1000, 250 → `500 200 -1 1000 200`.

**Kyun ye example?** Isme 2 cards ke beech ka budget hai (600, 500 aur 800 ke beech hai), card ke barabar budget hai (200), har card se neeche ka budget hai (199), sabse bada card hai, aur 200 ki 2nd copy hai jo baad me use hoti hai. Jo hal kam se kam `b` wala pehla card leta hai, wo 1st customer ko 800 deta hai, jo budget se upar hai.

**Example 2:** cards 300, 300, 300 aur budgets 300, 300, 300, 300 → `300 300 300 -1`.

**Kyun ye example?** 3 cards ki 1 hi value hai. Har customer ko theek 1 copy leni hai, to 3 customers ko card milta hai aur 4th ko kuch nahi. Set 300 ka sirf 1 card rakhta hai, aur value se hataane wala multiset saare 3 ko ek saath phenk deta hai. Dono `300 -1 -1 -1` print karte hain.

**Example 3:** 1000000 ka 1 card aur budgets 999999, 1000000 → `-1 1000000`.

**Kyun ye example?** Ye sabse badi value use karta hai. 1st budget 1 rupee kam hai, to customer ko -1 milta hai aur card rehta hai. 2nd budget theek uske barabar hai aur use le leta hai. Jo hal -1 par bhi card hata de, ya "`b` se sakht roop se kam" use kare, wo yahan fail hota hai.

Humne haath se kya kiya? Humne cards sorted order me rakhe. Har budget ke liye humne ungli us jagah rakhi jahan `b` jaata, aur baayen sabse paas wale card tak gaye. Wahi card jawab hai. Phir humne theek wahi 1 card kaat diya.

Observations:

- Budget `b` ka jawab sabse badi value `≤ b` hai. Sorted order me ye us jagah ke theek baayen baithti hai jahan `b` ko `b` ke barabar wale saare cards ke baad daala jaata.
- Card lene ke baad wo thaile se gayab hona chahiye, par uski value ki sirf 1 copy gayab ho.
- To hume aisa container chahiye jo values sorted rakhe, copies rakhe, sabse badi value `≤ b` tezi se dhoondhe, aur 1 copy tezi se hataye.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har card ek plain list me rakho.

```
cards = list of all values
for each budget b:
    best = the largest value in cards that is <= b, or none
    if none: print -1
    else: print best, remove 1 copy of best from cards
```

Ye saaf sahi hai, kyunki ye har bache card ko dekhta hai. Par har customer poori list par chalta hai. 6 · 10^4 customers aur 6 · 10^4 cards ke saath ye `6 · 10^4 · 6 · 10^4 = 3.6 · 10^9` checks tak hai. Iske hamare C++ version ne sabse bade tests par lagbhag 11 seconds liye. Python brute ko hum sirf chhote tests ke checker ki tarah rakhte hain.

Agla natural idea hai cards ko ek baar sort karna aur sorted array me `b` ke liye binary search karna. Dhoondhna O(log n) ho jaata hai. Par array ke beech se card hataane par uske baad ka har card khisakta hai. 6 · 10^4 removals, har ek me 6 · 10^4 tak moves, phir se bahut zyada hai. Hume aisa structure chahiye jo O(log n) me hataaye bhi. Chapter hume theek yahi deta hai.

C++ me sorted thaila `multiset<int>` hai. Hume search chahiye "sabse badi value `≤ b`". C++ me 2 search calls hain, `lower_bound` aur `upper_bound`, aur naamon ki wajah se galat wala pakadna aasaan hai. Koi sochta hai "`lower_bound(b)` budget `b` ka card dhoondhta hai" aur likhta hai:

```cpp
auto it = cards.lower_bound(b);   // first card >= b
if (it == cards.end()) answer = -1;
else answer = *it;
```

Example 1 par try karte hain. 1st budget 600 hai. `lower_bound(600)` kam se kam 600 wala pehla card hai, yaani 800. Customer ko 800 milta hai. **Lekin ye galat jawab deta hai!** 800 budget se upar hai. `lower_bound` upar ki taraf dhoondhta hai: ye **kam se kam** `b` wali pehli value deta hai. Hume **zyada se zyada** `b` wali aakhri value chahiye, jo doosri taraf hai.

> **Note:** Sorted values ke liye 3 searches yaad rakho. `lower_bound(b)` pehli value `≥ b` hai. `upper_bound(b)` pehli value `> b` hai. Sabse badi value `≤ b` ("floor") `upper_bound(b)` se theek pehle wala element hai, agar wo `begin()` nahi hai. Java floor ko seedha naam deta hai: `TreeMap` ke liye `floorKey(b)`, `TreeSet` ke liye `floor(b)`.

Isi galti ka ek doosra roop hai jo zyada smart dikhta hai. `lower_bound(b)` lo aur 1 peeche jao. Isse sabse badi value milti hai jo `b` se **sakht roop se kam** hai. Example 1 me budget 200 wala 2nd customer tab `lower_bound(200)` ko pehle 200 par paata hai, jo `begin()` hai, to uske pehle kuch nahi aur jawab -1 hai. Sahi jawab 200 hai. Peeche jaana sahi hai, par sirf `upper_bound` se.

### Optimal

Ab plan, sahi search ke saath:

```
cards = multiset of all values
for each budget b:
    it = cards.upper_bound(b)        # first card > b
    if it == cards.begin(): print -1
    else:
        it = it - 1                  # the largest card <= b
        print *it
        cards.erase(it)              # remove exactly this 1 card
```

Ye sahi kyun hai? Hum 1 niyam sach rakhte hain: "multiset me theek wahi cards hain jo abhi counter par hain". Shuru me isme saare `n` cards hain. Jab customer ko card milta hai, hum theek 1 card hataate hain, wahi jo print karte hain. Jab customer ko -1 milta hai, hum kuch nahi hataate. To har customer ke baad niyam sach rehta hai. Niyam sach ho to `upper_bound(b)` budget se upar ke pehle card par point karta hai. Usse pehle ka har card `≤ b` hai, aur theek pehle wala unme sabse bada hai. Agar `upper_bound(b)` `begin()` hai, to uske pehle koi card nahi, matlab bacha har card `b` se mehenga hai, aur -1 sahi hai.

1 aur jaal hai, aur wo is chapter ka mashhoor jaal hai. `--it` ke baad koi card ko `cards.erase(*it)` se hataata hai, ya `cards.erase(v)` se jahan `v` value hai. `multiset` par `erase(value)` us value ki **har** copy hata deta hai. Example 2 chalao: 1st customer 300 leta hai, aur `erase(300)` saare 3 cards mita deta hai. Agle customers ko -1 milta hai. Fix hai `cards.erase(it)`, jo sirf wo 1 element hataata hai jis par iterator point karta hai.

> **Note:** `cards.erase(it)` se pehle `*it` print karo. `erase(it)` ke baad iterator `it` invalid hai, aur `*it` padhna undefined behaviour hai. Aur kabhi `begin()` se peeche mat jao: hamesha pehle `begin()` se compare karo.

Ab har customer ka kharcha 1 `upper_bound`, 1 step peeche aur 1 `erase(it)` hai, har ek O(log n) ya usse kam. Multiset banane me O(n log n) lagta hai.

Plain `set<int>` ya Java `TreeSet<Integer>` kyun nahi? Unme wahi searches hain, aur `TreeSet` me to `floor(b)` bhi hai. Par set har value ek baar rakhta hai. Example 2 me 300 ke 3 cards 1 element ban jaate hain. 1st customer use le leta hai, aur 2nd aur 3rd customers ko -1 milta hai, jabki counter par sach me abhi 2 cards the. Thaile ko apni copies rakhni hongi: C++ `multiset` me alag elements ki tarah, ya Java `TreeMap` me ginti ki tarah.

**C++: `multiset<int>`.** Theek upar wala code. Har card ke liye `cards.insert(v)`. Multiset copies rakhta hai, to 300 ke 3 cards 3 elements hain.

**Java: count map ki tarah `TreeMap<Integer, Integer>`.** Java me multiset nahi hai, to hum har value ko us value wale cards ki ginti se map karte hain. `cards.merge(v, 1, Integer::sum)` ek card jodta hai. Budget ke liye `Integer v = cards.floorKey(b)` sabse badi key `≤ b` hai, ya koi na ho to `null`. Agar `null` hai, to -1 print karo. Warna `v` print karo, phir uski ginti ghatao; jab ginti 0 ho jaaye, `cards.remove(v)` karo taaki key dobara na mile. `remove(v)` call karne ki jagah ginti ghatana Java me `erase(value)` ki jagah `erase(it)` jaisa hai.

Chalo count map ko Example 2 par chalaate hain. Map {300: 3} se shuru hota hai. 1st customer `floorKey(300) = 300` paata hai, 300 leta hai, aur map {300: 2} ban jaata hai. 2nd customer {300: 1} chhodta hai. 3rd customer aakhri card leta hai, ginti 0 ho jaati hai, aur key hat jaati hai, to map khaali hai. 4th customer ko `floorKey` se `null` milta hai, to -1.

> **Note:** `int v = cards.floorKey(b);` mat likho. Jab koi key fit nahi hoti, `floorKey` `null` deta hai, aur `null` ko `int` me unbox karna `NullPointerException` phenkta hai. Ise `Integer` rakho, `null` check karo, phir use karo.

**Python: sorted list aur "agla free slot" pointer.** Python me sorted multiset nahi hai, aur list ke beech se hataana O(n) hai. Reference cards ko ek baar sort karke `vals` banata hai, aur slot `s` (1 se `n` tak) ko card `vals[s - 1]` deta hai. `bisect_right(vals, b)` `i` hai, yaani `≤ b` wale cards ki ginti, to slot `i` sabse bada card `≤ b` hai agar wo abhi free hai. Liye hue slots ko tezi se chhodne ke liye `parent[s]` baayen ke us slot ko point karta hai jo shayad abhi free ho, aur `find(i)` in pointers ko follow karke sabse daayen free slot `≤ i` tak jaata hai. Slot 0 ka matlab "koi card nahi bacha". Slot `r` lene par `parent[r] = r - 1` hota hai. Path halving ke saath har `find` lagbhag O(1) hai.

**JavaScript aur C: wahi slot wala idea.** JavaScript ek `Int32Array` sort karta hai, jo numbers ko value se sort karta hai. C `qsort` use karta hai. Dono phir Python reference jaisi hi binary search aur `find` karte hain. Values zyada se zyada 10^6 hain, isliye JavaScript me plain numbers exact hain.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya search `upper_bound(b)` aur phir 1 step peeche, ya `floorKey(b)` use karti hai?
- Kya peeche jaane se pehle `begin()` check hota hai, aur Java me `null`?
- Kya iterator erase karne se pehle card print hota hai?
- Kya code theek 1 copy hataata hai: `erase(it)`, ya Java me ghatayi hui ginti?
- Kya -1 counter ko bina chhue chhod deta hai?
- Kya saara output jama karke ek baar print hota hai?

[[code-tabs]]

C++ aur Java code ka dhaancha ek jaisa hai. Pehle saari `n` values sorted thaile me jaati hain. Phir 1 loop har budget padhta hai, floor dhoondhta hai, aur ya to -1 print karta hai ya value print karke 1 copy hataata hai. C++ me jawab 1 `string` me jaate hain jo 1 `cout` se likhi jaati hai. Java me `StreamTokenizer` numbers tez padhta hai aur `StringBuilder` 1 `print` ke liye output jama karta hai. Python version jawab list `out` me rakhta hai aur aakhir me join karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur dekhte hain har customer kaunsa card leta hai.

[[visual:counter-dry-run]]

Sorted cards 200, 200, 350, 500, 800, 1000 hain. Budget 600: 4 cards `≤ 600` hain, 4th 500 hai aur free hai, to 500 jaata hai. Budget 200: 2 cards `≤ 200` hain, 2nd slot me 200 hai aur wo free hai, to wo 200 jaata hai. Budget 199: koi card `≤ 199` nahi, to -1. Budget 1000: saare 6 cards fit hote hain, aur 6th slot, 1000, free hai, to 1000 jaata hai. Budget 250: 2 cards `≤ 250` hain; slot 2 liya ja chuka hai, to pointer baayen slot 1 par jaata hai, doosra 200, aur wo jaata hai. Output 500, 200, -1, 1000, 200 hai.

**Time complexity:** O((n + m) log n). `n` cards ko multiset ya `TreeMap` me daalne me O(n log n) lagta hai. `m` customers me se har ek 1 search aur zyada se zyada 1 removal karta hai, har ek O(log n). Python, JavaScript aur C versions ek baar O(n log n) me sort karte hain, phir har customer par 1 binary search aur 1 lagbhag-constant `find` karte hain.

**Space complexity:** cards ke liye O(n).

Dilchasp baatein:

- **"Sabse badi value `≤ b`" floor search hai.** C++ me ye `upper_bound(b)` se pehle wala element hai; Java me `floorKey(b)`.
- **Thaile ko copies chahiye.** `set` ya `TreeSet` chupchaap har value ka 1 card rakhta hai.
- **Position se hatao, value se nahi.** `erase(it)` 1 copy leta hai; `erase(value)` saari le leta hai.
- **Jab array se hataana slow ho, to hataane ki jagah skip karo.** Python reference me "agla free slot" pointers yahi karte hain.

Humne kaise test kiya:

- Brute force, jo har customer ke liye har card scan karta hai, ne har chhota test jaancha.
- Card ke barabar, card se 1 upar aur card se 1 neeche wale budgets `lower_bound` ko floor ki tarah use karne ko pakadte hain.
- Sirf 4 alag values aur bahut copies wale tests `erase(value)` ko pakadte hain.
- Sirf 1 se 15 tak ki values wale tests me bahut budgets theek kisi card par padte hain, isliye floor me `b` khud shaamil hona chahiye.
- Cards se bahut zyada customers wale tests counter khaali karwate hain aur -1 jaanchte hain.
- Jin tests me zyaadatar budgets zyaadatar cards se neeche hain wo bhare counter par -1 jaanchte hain.
- 6 · 10^4 alag cards aur har budget 10^6 wale tests saare cards par scan ko pakadte hain.

Aam galtiyan:

- `lower_bound(b)` ko floor samajh kar use karna.
- `lower_bound(b)` se peeche jaana, jo `b` ke barabar card chhod deta hai.
- `begin()` se peeche jaana.
- Multiset par `erase(value)` call karna.
- `set` ya `TreeSet` use karna, jo copies kho deta hai.
- Java me `floorKey` ka `null` unbox karna.

Is chapter ke related problems: `ticket-multiset-ops` (thaile ki tarah use hua count map, `x` se upar ki search ke saath) aur `best-ticket-for-each` (requests ko sorted items se milaane ka aur abhyaas).

Interview follow-ups:

- **Agar har customer kam se kam `b` wala sabse sasta card chahe to?** C++ me `lower_bound(b)` aur Java me `ceilingKey(b)` use karo, aur jab wo `end()` ya `null` ho to -1 print karo.
- **Agar diye gaye saare cards ki total value bhi print karni ho to?** Wo jod `6 · 10^4 · 10^6 = 6 · 10^10` tak ja sakta hai, isliye use C++ me `long long` aur Java me `long` chahiye.
- **Agar customer baad me card lauta sake to?** Use bas multiset me wapas `insert` karo, ya `TreeMap` me uski ginti badhao. Python reference ka slot wala trick liya hua slot wapas nahi kar sakta, isliye is follow-up ko asli sorted container chahiye.
- **Agar hume `b` ke sabse paas wala card chahiye, upar ya neeche?** Floor aur `lower_bound(b)` dono dekho, aur kam doori wala chuno.

**Revision card:** values ke thaile ke liye jahan har request sabse badi value `≤ b` leti hai, C++ `multiset` use karo: `it = upper_bound(b)`; agar `it == begin()` to -1 print karo, warna `--it`, `*it` print karo, phir `erase(it)`. Java me `floorKey(b)` aur `null` check ke saath `TreeMap` value → count use karo, phir ginti ghatao. Floor ke liye kabhi `lower_bound(b)` nahi, 1 copy ke liye kabhi `erase(value)` nahi.

**Zyada se zyada b wali sabse badi value upper_bound(b) se theek pehle baithti hai: wahan se peeche jao, aur wo 1 card hatao, uski poori value nahi.**
