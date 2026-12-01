## Samasya

**Prop `i` `p[i]` ka hai, ya `k` discount cards me se ek ke saath `c[i]` ka (ek prop par ek card, har card ek baar). `M` rupaye ke saath print karo ki Ananya zyada se zyada kitne alag props khareed sakti hai.**

```text
Input          Output
1              5
6 2 28
4 1
5 4
8 4
8 5
9 5
3 1
```

Ek sabse accha plan 21 rupaye me paanch props khareedta hai: pehla prop card ke saath (1), prop `3 1` poore daam par (3), prop `5 4` poore daam par (5), prop `8 4` card ke saath (4) aur prop `8 5` poore daam par (8). Chhatha prop, `9 5`, 9 ka padega, ya card ke saath 5 plus kisi aur prop se wapas liya card: kam se kam 8 aur, aur sirf 7 rupaye bache hain.

## Samasya samjho

Turant code par mat koodo. Yahan do faisle uljhe hue hain: **kaunse** props khareedne hain, aur unme se **kinhe** cards milenge. Card us prop par sabse keemti hai jahan `p - c` bada ho, par tabhi jab wo prop khareedne laayak sasta ho. Aur hume sirf props ki **ginti** ki parwah hai, to saste props pehle aate hain. Jo plan cards pehle se fix karta hai wo kisi budget ke liye galat hoga. Hum plan ek-ek prop karke banayenge, aur khud ko ek prop se doosre par **card khiskane** denge jab ek aur prop fit karne ka wahi sabse sasta tareeka ho.

> **Note:** Interview me jab lakshya "budget me sabse zyada items" ho, to pehle poochho: kya `x + 1` items khareedne ka sabse sasta tareeka hamesha `x` items ka sabse sasta tareeka plus ek chhota badlaav hai? Agar haan, to ek-ek item jodne wala greedy, heaps me sahi options ke saath, aksar jawab hai.

Chalo statement ko uske **key hisson** me todte hain:

- `n` props hain. Prop `i` ka poora daam `p[i]` aur card daam `c[i] ≤ p[i]` hai.
- `k` cards hain. Card ek prop ko `c[i]` ka banata hai; har card ek baar chalta hai; ek prop par zyada se zyada ek card.
- Hum har prop **zyada se zyada ek baar** khareedte hain, aur zyada se zyada `M` kharch karte hain.
- Hum props ki **ginti** sabse badi karte hain, bachaya paisa nahi.
- Cards bina use kiye reh sakte hain. `k` 0 ho sakta hai.
- Daamon ke jod lagbhag `5·10^4 · 10^6 = 5·10^10` tak pahunchte hain: **64-bit**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def most_props(full, card, k, budget):
    # full[i], card[i]: the two prices of prop i
    # k: the number of cards; budget: M
    # return: the largest number of props that fit in the budget
    ...
```

Body abhi nahi pata. Par ye pata hai ki ye ek trip leta hai aur ek ginti lautata hai.

### Input ke baare me sawaal

- Kya `c[i]` `p[i]` ke barabar ho sakta hai? **Haan.** Tab us prop par card bekaar hai.
- Kya `k` 0 ho sakta hai? **Haan.** Tab ye "sabse saste props pehle khareedo" hai.
- Kya `k` `n` ho sakta hai? **Haan.** Tab har prop card le sakta hai, aur jawab "sabse saste card daam pehle khareedo" hai.
- Kya `M` 0 ho sakta hai? **Haan.** Tab jawab 0 hai, kyunki har daam kam se kam 1 hai.

### Jawab ke baare me sawaal

- Kya ye props ki ginti hai, ya bachaya paisa? **Ginti.** Same ginti wale do plans barabar acche hain, chahe kitne ke padein.
- Kya jawab `n` ho sakta hai? **Haan**, jab sab fit ho jaaye.
- Kya hum plan print karte hain? **Nahi.** Sirf ginti.

### Size ke baare me sawaal

- Kitne props? Ek trip me `5·10^4` tak, aur poori file me bhi.
- Kitne cards? `n` tak. To `n · n · k` steps wala kuch bhi sawaal se bahar hai.

### Cards ke baare me sawaal

- Kya thodi madad karne wala card use karna zaroori hai? **Nahi.** Cards optional hain; jeb me bacha card kuch nahi leta.
- Kya prop khareedne ke baad card khiskaya ja sakta hai? Dukaan me nahi. Hamare **computation** me haan: hum mann badal sakte hain ki kis prop ko card mila, jab tak aakhri plan aisa ho jo Ananya counter par chuka sakti thi. Sirf aakhri plan aur uska jod maayne rakhta hai.
- Kya card kabhi prop ko mehenga banata hai? **Nahi**, kyunki `c[i] ≤ p[i]`. Bura se bura, kuch nahi bachata.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
props (p c): (10 3), (1 1)    k = 1, M = 4
card on the cheapest card price (1 1): pay 1, then 10 for the other  ->  1 prop
card on (10 3): pay 3, then 1 for (1 1)                              ->  2 props
```

**Kyun ye example?** "Cards sabse saste card daam wale props ko do" swabhaavik lagta hai, par yahan sabse sasta card daam us prop ka hai jo waise bhi 1 ka hai: card kuch nahi bachata. Card 10 rupaye wale prop par hona chahiye, jahan wo 7 bachata hai.

```text
props (p c): (10 3), (7 1)    k = 1, M = 1
card on the biggest saving (10 3): pay 3 > 1               ->  0 props
card on (7 1): pay 1                                        ->  1 prop
```

**Kyun ye example?** Ulta niyam, "cards sabse badi bachat ko do", bhi fail hota hai. 10 rupaye wala prop sabse zyada, 7, bachata hai, par phir bhi 3 ka hai, poore budget se zyada. Us prop par chhoti bachat jo kaafi sasta ho jaaye, zyada keemti hai.

```text
props (p c): (3 2), (6 2)     k = 1, M = 7
greedy step 1: cheapest option is (3 2) with the card: pay 2, budget 5
greedy step 2 without take-back: (6 2) costs 6 > 5         ->  1 prop
best: card on (6 2), full price for (3 2): 2 + 3 = 5         ->  2 props
```

**Kyun ye example?** Step-dar-step greedy bhi, jo har card "sabse sasti agli khareed" par lagata hai, fail hota hai agar card kabhi khisak na sake. Pehla step `(3 2)` par card lagakar sahi hai: 2 me ek prop sabse sasti akeli khareed hai. Par do props ke liye card `(6 2)` par hona chahiye. Card khiskane ki keemat `3 - 2 = 1` hai (pehla prop ab poora daam deta hai), aur phir `(6 2)` sirf 2 ka: `1 + 2 = 3 ≤ 5`.

Haath se chalane ke liye hum pehla sample lenge: ye dono cards jaldi use karta hai, phir poore daam par khareedta hai, phir ek card wapas leta hai, aur aakhir me kuch fit na hone par rukta hai.

Kuch observations:

- Props ke ek fixed set ke liye cards us set me **sabse badi bachat** `p - c` wale props ko jaane chahiye. Ye hissa aasaan hai.
- Mushkil hissa set hai. Har ginti `x` ke liye `best(x)` ko `x` props khareedne ka sabse kam paisa kaho. Jawab sabse bada `x` hai jahan `best(x) ≤ M`.
- `best(x)` `x` ke saath badhta hai: ek aur prop kabhi kuch nahi se kam nahi padta.
- `x + 1` props ka sabse sasta plan hamesha `x` props ke sabse saste plan se **ek chhote badlaav** se mil sakta hai: ek prop poore daam par jodo; ya ek prop khaali card ke saath jodo; ya ek prop us card ke saath jodo jo kisi aur prop se wapas liya gaya, jo ab poora daam deta hai.

### Brute force

Pehla sahi idea har prop ko sambhalne ka har tareeka try karta hai: chhodo, poore daam par lo, ya card ke saath lo. Ye `3^n` plans hain, "zyada se zyada `k` cards" aur "kharch zyada se zyada `M`" se chhaane hue. 7 props ke liye theek, 15 ke baad bekaar.

Behtar sahi idea **dynamic programming** hai. `cost[j][u]` ko ab tak dekhe props me se theek `u` cards use karke theek `j` props khareedne ka sabse kam paisa maano. Har naya prop chhoda ja sakta hai, poore daam par liya ja sakta hai (`j + 1`, same `u`), ya card ke saath (`j + 1`, `u + 1`):

```python
for i in range(n):
    for j in range(i, -1, -1):
        for u in range(k, -1, -1):
            cost[j + 1][u] = min(cost[j + 1][u], cost[j][u] + full[i])
            if u + 1 <= k:
                cost[j + 1][u + 1] = min(cost[j + 1][u + 1], cost[j][u] + card[i])
answer = largest j with some cost[j][u] <= budget
```

Ye bilkul sahi hai, aur hamara `brute.py` yahi use karta hai. Par table me `n · k` cells hain aur har prop un sabko update karta hai: `n · n · k` steps. `5·10^4` props aur kuch hi cards ke saath bhi ye arabon steps hain. Yahi is samasya ka slow idea hai; anti tests chhote `k` wale bade trips use karte hain, jahan iska samay khatam hota hai.

Chalo teesre example par DP chalate hain, props `(3 2)` aur `(6 2)` `k = 1` ke saath, ye dekhne ke liye ki ye kya rakhta hai:

```text
after prop (3 2):   cost[1][0] = 3   cost[1][1] = 2
after prop (6 2):   cost[1][0] = 3   cost[1][1] = 2
                    cost[2][0] = 9   cost[2][1] = min(3 + 2, 2 + 6) = 5
```

`M = 7` ke saath do props fit hote hain (`cost[2][1] = 5`). Table ne dono try karke plan "`(3 2)` poore daam par, `(6 2)` card ke saath" dhoondha, jo theek wahi plan hai jo simple greedy se chhoota.

Pehle sample ke liye DP har ginti ka sabse kam paisa deta hai:

```text
props x:     0   1   2   3   4   5   6
best(x):     0   1   2   7   13  21  29
```

`M = 28` ke saath paanch props fit hote hain (21) aur chhe nahi (29). Padosiyon ke beech ke farak dekho: 1, 1, 5, 6, 8, 8. Ye kabhi kam nahi hote. Har extra prop pichhle se kam se kam utna padta hai, aur yahi aakaar "ek baar me ek aur prop" greedy ko mumkin banata hai. Hamara greedy step-dar-step theek yahi jod banayega: 1, 2, 7, 13 aur 21.

### Optimal

Hum props ek-ek karke khareedte hain, hamesha **ek aur prop paane ka sabse sasta tareeka** lekar. Sirf do tarah ki chaalein hain:

- **A: poore daam par khareedo.** Abhi tak na khareeda sabse sasta prop, `p[i]` par.
- **B: card ke saath khareedo.** Na khareede props me sabse sasta card daam, `c[i]`, **plus card paane ki keemat**. Jab tak koi card unused hai, use paana 0 ka hai. Jab saare cards use me hon, card paane ka matlab hai use kisi card wale prop `j` se wapas lena: wo prop ab poora daam deta hai, jo `p[j] - c[j]` zyada padta hai. Sabse sasta aisa `j` sabse chhoti bachat wala hai.

To hum teen min-heaps rakhte hain:

- `by_full`: na khareede props, poore daam se;
- `by_card`: na khareede props, card daam se;
- `free_card`: card paane ki keemat. Ye `k` zeros se shuru hota hai, har unused card ka ek. Jab prop `i` card leta hai, hum sabse sasti entry pop karte hain (jo card use hua) aur `p[i] - c[i]` push karte hain (baad me ye card wapas lene ki keemat).

Har step `A = by_full.top` ko `B = by_card.top + free_card.top` se compare karta hai aur sasta leta hai, agar budget me fit ho:

```python
while True:
    # skip props already bought at the top of both heaps (lazy deletion)
    full_cost = by_full[0][0]
    card_cost = by_card[0][0] + free_card[0] if free_card else None
    if card_cost is not None and card_cost < full_cost:
        if card_cost > budget:
            break
        budget -= card_cost
        price, i = heapq.heappop(by_card)
        swap = heapq.heapreplace(free_card, full[i] - card[i])
        bought[i] = True
    else:
        if full_cost > budget:
            break
        budget -= full_cost
        price, i = heapq.heappop(by_full)
        bought[i] = True
    count += 1
```

Dekho card wapas lena asal me kya karta hai. Jab chaal B `p[j] - c[j] > 0` wali `free_card` entry use karti hai, hum code me prop `j` ko kabhi nahi chhoote. Hum sirf farak chukate hain aur entry hata dete hain. Prop `j` abhi bhi khareeda hua hai; plan me uska daam chupchaap `c[j]` se `p[j]` ho gaya, aur uska paisa theek wahi hai jo humne abhi chukaya. Ye **regret greedy** hai: har card use ek ticket chhodta hai, "tum ye card `p - c` me wapas le sakte ho", aur jab card phir chahiye to heap sabse sasta ticket deta hai.

**Card sabse chhoti bachat wale prop se hi kyun wapas lena?** Prop `j` se card lene ki keemat `p[j] - c[j]` hai, wo bachat jo `j` khota hai. Card wale saare props me sabse chhoti bachat wala khiskane me sabse sasta hai. Koi aur chunaav usi nateeje ke liye zyada chukayega: ek card khaali. Isiliye `free_card` bachaton ka min-heap hai, aur khaali card (bachat 0) hamesha kisi wapsi se pehle use hota hai.

**Pehle fit na hone wale step par kyun ruk sakte hain?** Har step `x` props se `x + 1` tak jaane ka sabse sasta tareeka dhoondhta hai. Agar wo bhi bache paise me fit nahi hota, to `x + 1` props ka koi plan fit nahi hota, aur zyada props wale plans aur mehenge hain. To ginti aakhri hai.

Chalo pehle sample par haath se chalate hain: `k = 2`, `M = 28`, props 0 se 5 tak numbered: `(4 1)`, `(5 4)`, `(8 4)`, `(8 5)`, `(9 5)`, `(3 1)`.

```text
step  A (full)   B (card + get a card)     choice              budget  free_card after
1     3 (#5)     1 (#0) + 0 = 1            B: #0 with card      27      0 3
2     3 (#5)     1 (#5) + 0 = 1            B: #5 with card      26      2 3
3     5 (#1)     4 (#1) + 2 = 6            A: #1 at full price  21      2 3
4     8 (#2)     4 (#2) + 2 = 6            B: #2, take back #5  15      3 4
5     8 (#3)     5 (#3) + 3 = 8            A: #3 (tie: full)    7       3 4
6     9 (#4)     5 (#4) + 3 = 8            8 > 7: stop
```

Step 3 me `by_full` ke top par props #5 aur #0 the, dono pehle se khareede hue, to lazy deletion ne unhe phenk diya tab jaakar 5 wala prop #1 top par aaya.

Paanch props. Steps dheere padho:

- Steps 1 aur 2 dono khaali cards do sabse saste card daamon, props #0 aur #5, par use karte hain. Har ek wapsi ka ticket chhodta hai: #0 ke liye `4 - 1 = 3` aur #5 ke liye `3 - 1 = 2`.
- Step 3: bacha sabse sasta poora daam prop #1 ka 5 hai. Card chaal `4 + 2 = 6` ki padegi. Poora daam jeetta hai.
- Step 4: prop #2 poore daam par 8 ka hai, par card ke saath sirf 4, aur #5 se card wapas lena 2 ka: `6 < 8`. To #5 chupchaap poore daam par chala jaata hai (1 ki jagah 3), aur #2 ko card milta hai.
- Step 5: prop #3 dono tarah 8 ka hai (`5 + 3`). Tie par hum poora daam lete hain, jo cards ko jahan hain wahin rakhta hai.
- Step 6: aakhri prop ko kam se kam 8 chahiye, aur 7 rupaye bache hain. Ruko.

Kharch hua paisa `1 + 1 + 5 + 6 + 8 = 21` hai, aur aakhri plan wahi hai jo Samasya hisse me hai.

Ab pehle ke teen examples:

```text
(10 3), (1 1), k = 1, M = 4
step 1: A = 1 (1 1), B = 1 (1 1) + 0 = 1: tie, A        budget 3
step 2: A = 10, B = 3 (10 3) + 0 = 3: B                  budget 0     ->  2

(10 3), (7 1), k = 1, M = 1
step 1: A = 7, B = 1 (7 1) + 0 = 1: B                    budget 0     ->  1

(3 2), (6 2), k = 1, M = 7
step 1: A = 3, B = 2 (3 2) + 0 = 2: B                    budget 5, free_card: 1
step 2: A = 6, B = 2 (6 2) + 1 = 3: B (take back)         budget 2     ->  2
```

Pehle me tie niyam thoda maayne rakhta hai: `(1 1)` poore daam par lena card `(10 3)` ke liye bachata hai. Agar card `(1 1)` par use karte, to step 2 phir bhi `3 + (1 - 1) = 3` ka padta, kyunki wo card wapas lena muft hai: bachat 0 thi. Dono tarah jawab 2 hai.

Ye teen trips, ek chauthi ke saath jahan budget 0 hai, doosra sample banate hain. Chauthi trip me `k = 0` aur `M = 0`: sabse sasti chaal kam se kam 1 ki hai, jo 0 se zyada hai, to loop turant rukta hai aur 0 print karta hai.

### Ek aur trip haath se

Ek aur trip, ek card ke saath: props `(2 2)`, `(9 3)`, `(6 5)`, `(12 4)` aur `M = 20`.

```text
step  A (full)   B (card + get a card)   choice                  budget
1     2 (2 2)    2 (2 2) + 0 = 2         tie: A, full price        18
2     6 (6 5)    3 (9 3) + 0 = 3         B: card on (9 3)          15
3     6 (6 5)    4 (12 4) + 6 = 10       A: (6 5) at full price    9
4     12 (12 4)  4 (12 4) + 6 = 10       10 > 9: stop
```

Teen props. Step 3 dobara dekhne laayak hai: card `(9 3)` se `(12 4)` par khisak sakta tha, par uski keemat `(9 3)` ki bachat hai, jo 6 hai, to chaal B `4 + 6 = 10` ki hai, `(6 5)` seedha khareedne se zyada. Step 4 me wahi chaal B, 10 par, chauthe prop ka sabse sasta tareeka hai, par sirf 9 rupaye bache hain. Kya hum jaanch sakte hain ki chaar props sach me fit nahi hote? Sabse sasta chaar-prop plan card `(12 4)` par rakhta hai: `2 + 9 + 6 + 4 = 21 > 20`. To 3 sahi hai.

### Har step ke baad heaps

Teeno heaps ek saath dekhna madad karta hai. Ye rahe pehle sample ke har step ke baad (khareede props brackets me dikhaye hain: wo heap me tab tak rehte hain jab tak top par aakar phenke na jaayein).

```text
after   by_full (price#prop)            by_card (price#prop)            free_card
start   3#5 4#0 5#1 8#2 8#3 9#4         1#0 1#5 4#1 4#2 5#3 5#4         0 0
1       3#5 [4#0] 5#1 8#2 8#3 9#4       1#5 4#1 4#2 5#3 5#4             0 3
2       [3#5] [4#0] 5#1 8#2 8#3 9#4     4#1 4#2 5#3 5#4                 2 3
3       8#2 8#3 9#4                     [4#1] 4#2 5#3 5#4               2 3
4       [8#2] 8#3 9#4                   5#3 5#4                         3 4
5       9#4                             [5#3] 5#4                       3 4
```

Do baatein nazar aati hain. Pehli, `free_card` me hamesha theek do entries hain, har card ki ek, aur wo sirf badhti hain: 0, phir bachat 3 aur 2, phir 3 aur 4. Doosri, ek heap se khareeda prop doosre me tab tak rehta hai jab tak top par na aaye, aur tab `bought` jaanch use phenk deti hai. Yahi lazy deletion ka kaam hai.

### Do heaps ke saath lazy deletion

Har prop ki do entries hain, ek `by_full` me aur ek `by_card` me. Jab hum prop khareedte hain, use unme se **ek** se pop karte hain. Doosre heap me uski entry ab purani hai. Use dhoondhkar delete karna simple binary heap me `O(n)` samay lega. Iski jagah, har step se pehle hum dono heaps ke top dekhte hain aur jo bhi prop pehle se khareeda hai use pop karte hain. Har purani entry ek baar pop hoti hai, to poori trip me extra kaam zyada se zyada `n` pops hai. Ye jaanch bhoolna aasaan hai, aur ye ek prop ke do baar "khareede" jaane ke roop me dikhta hai, jo ginti ko bahut bada bana sakta hai.

### Do chaalon ke beech tie

Jab chaal A aur chaal B ki keemat same ho, kya farak padta hai kaunsi lo? Ginti ke liye nahi: dono same paise me ek aur prop dete hain, aur proof dono ke saath chalta hai. Tie par hum chaal A pasand karte hain, chaal B ke liye strict `<` ke saath, kyunki ye cards ko jahan hain wahin rakhta hai. Khaali raha card baad me lene me 0 ka hai, jabki tie par kharch hua card wapsi ka ticket chhodta. Sample ke step 5 me `8 = 5 + 3`, aur poore daam wali chaal dono cards props #0 aur #2 par rakhti hai, jo kam se kam utna bachate hain jitna #3 bachata.

### Ye idea kahan se aata hai

Ye wahi chaal hai jo tumne lesson ki regret samasyaon me aur is chapter ki nets samasya me dekhi: kam resource use karne wala chunaav ek **ticket** chhodta hai jo batata hai ki resource wapas dene me kitna lagega. Yahan resource card hai aur ticket bachat `p - c` hai. Har baar jab greedy ko card chahiye, wo "khaali lo" (ticket 0) ko "ek wapas lo" (sabse chhoti bachat) se compare karta hai, aur heap `O(log n)` me jawab deta hai. Ek baar pattern dikh jaaye, to tum ise kai shopping aur scheduling samasyaon me pehchaan loge: kam coupons, kam fast lanes, kam machine upgrades.

### Greedy sahi kyun hai

Ye raha proof ka idea, is chapter ke baaki regret greedies ki style me.

**Fixed set, fixed cards.** Props ke kisi bhi set ke liye, use chukane ka sabse sasta tareeka cards ko set ki sabse badi bachat `p - c` wale props par rakhta hai. Agar card chhoti bachat wale prop par hota jabki badi bachat wala prop poora daam deta, to card badalna sirf kharch kam karta.

**`x` se `x + 1` tak.** `x` props ka sabse sasta plan `A` aur `x + 1` props ka sabse sasta plan `B` lo. Unhe prop-dar-prop compare karo. Nets samasya jaise exchange se dikhaya ja sakta hai ki `B` aisa chuna ja sakta hai jo `A` se teen chhote badlaavon me se ek se alag ho: ek naya prop poore daam par, ek naya prop khaali card ke saath, ya ek naya prop `A` ke kisi prop se wapas liye card ke saath (jo ab poora daam deta hai). Koi aur farak `A` ya `B` ko mehenga kiye bina hataya ja sakta hai, kyunki dono pehle se apne size ke liye sabse saste hain.

**Heaps theek wahi badlaav rakhte hain.** Chaal A sabse sasta "poore daam par naya prop" hai. Chaal B sabse sasta "card ke saath naya prop" hai, jahan card ya to khaali aata hai ya sabse chhoti bachat wale prop se. To har step sabse saste `x`-plan se sabse saste `(x + 1)`-plan tak jaata hai.

Tum pehle sample par ye daava dekh sakte ho. DP kehta hai 1 se 6 props ka sabse kam paisa 1, 2, 7, 13, 21 aur 29 hai. Greedy ka har step ke baad chalta jod 1, 2, 7, 13 aur 21 hai, aur uski chhathi chaal 8 ki hogi, 29 ke liye. Har jod milta hai. 4 props se 5 ka badlaav dekho: sabse sasta 4-prop plan #0 aur #2 cards ke saath aur #5 aur #1 poore daam par hai (13), aur sabse sasta 5-prop plan #3 poore daam par jodta hai (21). 3 props se 4 tak badlaav wapsi hai: #2 card ke saath judta hai aur #5 poore daam par jaata hai. Har step teen chhote badlaavon me se ek hai, kabhi zyada nahi.

Humne greedy ko 7 props tak ki 6000 random trips par saare `3^n` plans ke exhaustive search ke khilaaf, aur DP ke khilaaf bhi jaancha. Har trip par dono milte hain. Examples ke teeno galat niyam kuch sau trips me hi fail hote hain.

> **Note:** Wapsi ka ticket `p[j] - c[j]` par hai, card khone wale prop ki **bachat**, uske poore daam par nahi. Prop pehle hi chukaya ja chuka; sirf farak naya paisa hai. Iski jagah `p[j]` push karna har card chaal ko bahut zyada mehenga dikhayega.

### Aur galat mod

**Wapsi nahi.** Do heaps aur bache cards ka counter: har step "sabse sasta poora daam" aur "sabse sasta card daam" me sasta leta hai jab tak cards bache hain. Ye sabse aam koshish hai, aur `(3 2), (6 2)` par `k = 1`, `M = 7` ke saath fail hoti hai: 2 ki jagah 1 prop.

**Cards pehle se tay.** "Sabse saste card daam" aur "sabse badi bachat" dono budget dekhne se pehle cards tay karte hain. Har ek upar ke do chhote examples me se ek par fail hota hai. Aam taur par cards ke sahi maalik is par nirbhar hain ki budget kitne props allow karta hai, to koi fixed niyam har budget ke liye sahi nahi ho sakta.

**Props aur cards par DP.** Sahi, aur chhote tests par sabse accha check. Bade trips par ye `n · n · k` steps hai.

**Lazy deletion bhool jaana.** Prop `by_full` aur `by_card` dono me baitha hai. Jab wo ek heap se khareeda jaata hai, doosre heap me uski entry rehti hai. `bought` jaanch ke bina code ek hi prop do baar khareed sakta hai.

**32-bit paisa.** Budget aur daamon ke jod `2^31` paar karte hain.

**Galat prop se card wapas lena.** Jis version me wapsi hai wo bhi galat prop chun sakta hai: jaise **sabse bade** poore daam wala prop, "kyunki wo sabse mehenga hai". Par wapsi ke liye hum us prop ki bachat `p - c` chukate hain, uska daam nahi. Sample ke step 4 me cards #0 (bachat 3) aur #5 (bachat 2) par hain. #5 se lena 2 ka; #0 se lena 3 ka hota, aur chaal B 6 ki jagah `4 + 3 = 7` hoti. Yahan ginti bach jaati hai, par tang budgets par ek rupaya tay karta hai ki agla prop fit hoga ya nahi, aur galat chunaav use kho deta hai. Bachaton ka min-heap hamesha khaali karne ke liye sabse sasta card chunta hai.

Aise greedy ko kaise test karo? Pehle brute force: `3^n` search kuch hi lines ka hai aur sabse bharosemand check hai. Phir DP, jo 20 ya 30 props tak pahunchta hai. Chhote daam (1 se 10) wali trips banao taaki ties hon, 0 se `n` tak har `k` ke saath, aur 0 se poore daamon ke jod tak budgets ke saath. Ginti milao. Phir is editorial ka har galat niyam unhi trips par try karo: agar tumhare tests unhe nahi pakadte, to tests bahut naram hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `free_card` theek `k` zeros se shuru hota hai? Haan. `k = 0` ke saath wo khaali hai, aur chaal B kabhi mumkin nahi.
- Top padhne se pehle, kya hum **dono** prop heaps me pehle se khareede props chhodte hain? Haan.
- Chaal B me kya hum `free_card` ke top ko `p[i] - c[i]` se badalte hain (use hue card ki keemat pop, nayi wapsi ki keemat push)? Haan.
- Kya hum strict `<` se compare karte hain, taaki tie poore daam ko jaaye? Dono chunaav same ginti dete hain, par strict tulna kuch na milne par cards khaali rakhti hai.
- Kya hum pehli fit na hone wali chaal par rukte hain? Haan.
- Kya budget aur daam 64-bit hain? Haan.

[[code-tabs]]

C me priority queue nahi, to C version ek chhota min-heap type likhta hai aur use teen baar use karta hai. JavaScript version ek chhoti class se yahi karta hai; saare jod `2^53` se neeche rehte hain, to simple `Number` values exact hain. Java me prop heaps `long[] {price, index}` jodiyan rakhte hain.

Code ko haath wale run ke kram me padho. Pehle dono prop heaps ki safai. Phir do candidate keematein, `full_cost` aur `card_cost`, jahan `card_cost` tabhi hai jab `free_card` khaali na ho (yaani `k > 0`). Phir loop ke har chakkar me ek khareed, sirf ek. `break` statements props khatam hone ke alawa bahar nikalne ka akela raasta hain, aur har ek theek tab hota hai jab sabse sasti agli chaal fit nahi hoti.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ek khareed hai, ya poore daam par ya card ke saath, aur card frame dikhata hai ki card paane me kitna laga: khaali card ke liye 0, ya us prop ki bachat jisse wo liya gaya.

[[visual:props-dry-run]]

Frames padhte waqt har card frame par do numbers jaancho: naye prop ka card daam, aur `swap` value, card paane ke liye chukaya daam. Step 4 wo hai jisme `swap = 2`: card prop `3 1` se wapas liya jaata hai.

### Time complexity kya hai?

Har step ek prop khareedta hai aur use ek prop heap se pop karta hai; purani entries doosre heap se baad me pop hoti hain, har ek ek baar. `free_card` ko har card chaal par ek pop aur ek push milta hai. To kul `O(n)` heap operations hain, aur Time complexity har trip ke liye `O(n log n)` hai, file par `O(N log N)` jahan `N ≤ 5·10^4`.

### Space complexity kya hai?

Har ek me zyada se zyada `n` entries wale teen heaps aur `bought` array: `O(n)`.

### Dilchasp observations

- Jawab ko kabhi jaanna nahi padta ki aakhir me kaunse prop ke paas kaunsa card hai. Chukaya paisa sahi hai kyunki har wapsi usi pal chukai jaati hai.
- Cards ke aakhri maalik hamesha khareede props me sabse badi bachat wale props hote hain (ties chhodkar), jo proof ke "fixed set, fixed cards" niyam se milta hai. Greedy bina kabhi plan kiye wahan pahunchta hai.
- `free_card` me hamesha theek `k` entries hain: unused cards ke liye zeros aur use me cards ke liye bachat `p - c`. Uska top paane ke liye sabse sasta card hai.
- `x` steps ke baad kharch paisa theek `best(x)` hai, `x` props ka sabse kam paisa. To ek run har ginti ke liye `best(1), best(2), ...` bhi deta hai, aur **har** budget ka jawab ek saath deta hai.
- `k = 0` ke saath tareeka "poore daam se sort karo aur sabse sasta pehle khareedo" hai. `k ≥ n` aur har card daam har poore daam se neeche ho, to ye "card daam se sort karo aur sabse sasta pehle khareedo" hai. Heaps dono simple cases ko jodte hain.
- Wapsi kabhi khareeda prop gayab nahi karti; sirf ye badalti hai ki wo kaise chukaya gaya. Har step ginti theek 1 badhti hai.
- Har step ke baad kul paisa kabhi pichhle step se kam nahi uchhalta: sample me 1, 1, 5, 6, 8. Agar ye farak print karo aur koi kam hota dikhe, to code me bug hai.
- Agar saare card daam poore daamon ke barabar hain, to chaal B kabhi strict tulna nahi jeetti, aur greedy "sabse sasta poora daam pehle" hai, jaisa hona chahiye.
- Jab tak cards se kam props khareede gaye hain, `free_card` ke top par abhi bhi 0 hai, to chaal B bas "sabse sasta card daam" hai. Wapsi tabhi shuru ho sakti hai jab har card use me ho.

### Ek step jo galat lagta hai par sahi hai

Sample ke step 4 me greedy card prop `3 1` se le leta hai, jo 2 ki bachat "khota" hai, use `8 4` par rakhne ke liye, jo 4 ki bachat "paata" hai. Akele dekho to ye 2 ka net faayda hai, aur ek samajhdaar insaan bhi aise hi plan karta: card wahan jaaye jahan khareede props me wo sabse zyada bachaye. Greedy ne ye plan nahi kiya; usne bas dekha ki "ek aur prop" is tareeke se sabse sasta hai, `4 + 2 = 6`, poore daam ke 8 ke mukable. Proof kehta hai ki ye dono nazariye hamesha milte hain.

### Aam galtiyan

- Cards sabse saste card daamon ko, ek baar tay: `(10 3), (1 1)`, `k = 1`, `M = 4` 2 ki jagah 1 deta hai.
- Cards sabse badi bachaton ko, ek baar tay: `(10 3), (7 1)`, `k = 1`, `M = 1` 1 ki jagah 0 deta hai.
- Wapsi nahi: `(3 2), (6 2)`, `k = 1`, `M = 7` 2 ki jagah 1 deta hai.
- Wapsi ki keemat bachat `p[j] - c[j]` ki jagah poora daam `p[j]` rakhna.
- Doosre heap me khareede props chhodna bhool jaana: ek hi prop do baar khareeda jaata hai.
- `free_card` khaali shuru karna aur card use hone ke baad hi push karna: tab pehla card kabhi use nahi ho sakta.
- Bade trips par `n · n · k` DP.
- 32-bit jod.
- Chaal B ko chaal A se compare karne se pehle budget se compare karna: code ruk sakta hai jabki chaal A abhi bhi fit hoti.
- Trips ke beech heaps reset karna par `bought` array nahi, to pichhli trip ka prop index is trip ke prop ko rok deta hai.

### Tests har galti ko kaise pakadte hain

Jin trips me aadhe props waise hi saste hain (card daam poore daam ke barabar) aur baaki aadhe bahut bachate hain, wo "cards sabse saste card daamon ko" pakadti hain. Kuch bahut mehenge props jo bahut bachate hain, unke saath bahut saare saste props jo thoda bachate hain, "cards sabse badi bachaton ko" pakadte hain. Jin trips me chhoti bachat wale props ke card daam sabse kam hain, aur jinhe sach me card chahiye wo baad me aate hain, wo wapsi ko majboor karti hain, jo bina wapsi wale version ko pakadta hai. `10^6` ke paas daamon wali badi trips paise ko `2^31` se aage le jaati hain. Aur kuch cards wali badi trips DP ko rokti hain.

### Edge cases jo hamare tests jaanchte hain

`M = 0`; `k = 0`; `k = n`; har card daam apne poore daam ke barabar (cards bekaar); ek akela prop jo fit hota hai aur ek jo nahi; sab fit; kuch fit nahi; do chaalon ke beech ties; `5·10^10` ke paas budgets ke saath `10^6` ke paas daam; aur ek file me hazaaron chhoti trips, jo ye bhi jaanchti hain ki har trip ke liye har heap aur `bought` array naye shuru hote hain.

### Interview follow-ups

- "Kai budgets `M` ka jawab do." Greedy ek baar aseemit budget ke saath chalao aur har step ke baad kharch paisa note karo; phir har budget us list par binary search hai.
- "Har card ka apna discount hai: card `j` `d[j]` rupaye kam karta hai." Ab cards alag hain, aur wapsi ko jaanna padta hai kaunsa card khisak raha hai; samasya cards aur props ke beech matching hai, aur simple heap ab kaafi nahi.
- "Saare `n` props khareedte hue bachaya paisa sabse zyada karo." Tab ye bas "cards `k` sabse badi bachaton ko" hai, wahi niyam jo upar fail hua, kyunki props ka set fixed hai.
- "Har prop do cards tak le sakta hai." Wapsi ke do level ho jaate hain, aur heaps ko ek aur tarah ka ticket chahiye. Aise kisi bhi vistaar par bharosa karne se pehle use DP se jaancho.
- "Plan print karo." Har `free_card` entry ke saath wo prop rakho jiska wo hai; jab wo wapsi se pop ho, us prop ko "poora daam" mark karo.
- "Har prop ki do copies hain, aur Ananya dono khareed sakti hai." Har copy ko apna prop maano; aur kuch nahi badalta.
- "Market me ek fixed entry fee bhi hai." Pehle use budget se ghatao; greedy khud nahi badalta.
- "Card sirf un props par chalta hai jinka poora daam kam se kam 100 rupaye hai." Sirf un props ko `by_card` me daalo; har doosra prop `by_full` se poore daam par khareeda ja sakta hai, aur wapsi ka logic wahi rehta hai.

**Reflection: jab koi kam discount us se pehle lagana pade jab tumhe pata ho ki budget kitna door jaayega, to use sabse sasti agli khareed par lagao aur uski bachat ki keemat ka ticket chhodo; jab discount phir chahiye, tickets ka heap batata hai ki kaunsa pichhla chunaav undo karna sabse sasta hai.**
