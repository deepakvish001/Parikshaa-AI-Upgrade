## Samasya

**`k` ek jaise ovens. Orders ko `[l, r)` ke dauraan oven chahiye aur unhe start time se sambhaala jaata hai, barabar starts register ke order me. Jis order ko apne start par koi free oven nahi milta wo lauta diya jaata hai. Kitne lautaaye gaye, ye print karo.**

```text
Input        Output
2            2
6 2          2
0 30
10 20
15 40
20 50
35 60
45 70
3 1
0 10
0 5
5 8
```

Pehle din do ovens `0 30` aur `10 20` lete hain. Minute 15 par dono busy hain, to `15 40` lauta diya jaata hai. Minute 20 par `10 20` ka oven phir free hai aur `20 50` leta hai; minute 35 par `0 30` ka oven `35 60` leta hai; minute 45 par dono busy hain, to `45 70` lauta diya jaata hai: 2 orders. Doosre din akela oven `0 10` leta hai, jo pehle likha gaya. `0 5` usi minute par shuru hota hai par register me baad me hai, to lauta diya jaata hai, aur `5 8` bhi: 2 orders.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ye samasya **tay niyamon wala simulation** hai: optimise karne ko kuch nahi, sirf niyam theek-theek maanne hain. To zaroori sawaal niyamon ke baare me hain: "orders kis order me sambhaale jaate hain?", "agar do saath shuru hon to?", "kya minute 30 par khaali hua oven minute 30 par free hai?". Statement me har ek ka pakka jawab hai, aur har ek test hota hai.

Chalo statement ko uske **key hisson** me todte hain:

- **`k` ovens** hain, sab ek jaise.
- Order ko **`[l, r)`** ke dauraan **ek** oven chahiye.
- Orders **start minute `l` se** sambhaale jaate hain; barabar starts **register ke order** me.
- Jis oven ka order minute `x` par khatam hota hai wo **minute `x` par free** hai.
- Agar `l` par koi oven free nahi, to order hamesha ke liye **lauta diya** jaata hai.
- Har din ke liye hum **ek number** print karte hain: kitne orders lautaaye gaye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def turned_away(orders, k):
    # orders: (l, r) pairs in register order
    # k: the number of ovens
    # return: how many orders find no free oven at their start minute
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek din leta hai aur ek ginti lautata hai.

### Input ke baare me sawaal

- Kya kisi din ek hi order ho sakta hai? **Haan**, `n ≥ 1`.
- Kya `k` kam se kam 1 aur zyada se zyada `n` hai? **Haan.**
- Kya orders sorted hain? **Nahi**: wo register ke order me hain.
- Kya do orders ka start same ho sakta hai? **Haan**, aur tab register ka order tay karta hai.
- Minute kitne bade hain? **0 se `10^6` tak.**
- Kitne orders? **Saare dino me milakar `5 · 10^4` tak.**

### Niyamon ke baare me sawaal

- Kya lautaaya gaya order baad me oven use karta hai? **Nahi**, wo chala gaya.
- Kya oven ka chunaav maayne rakhta hai? **Nahi**: ovens ek jaise hain, to koi bhi free oven same bhavishya deta hai.
- Kya pehle shuru hue lambe order ko baad me shuru hone wale chhote order par priority hai? **Nahi**: sirf start minute aur register ka order maayne rakhte hain.
- Kya minute 30 par ek order oven me ja sakta hai jab doosra order use minute 30 par chhodta hai? **Haan.**

### Ties ke baare me sawaal

- Do orders ek hi minute par shuru hote hain aur ek oven free hai: kise milega? **Jo register me pehle likha hai.**
- Ek order minute 30 par khatam hota hai aur doosra minute 30 par shuru: kya naya us oven ko free dekhta hai? **Haan.**
- Do orders ek hi minute par shuru hote hain aur dono lautaaye jaate hain: kya tab unka order maayne rakhta hai? **Nahi**, ginti same hai.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan**, jab kisi start par saare ovens busy nahi hote.
- Kya ye `n - k` ho sakta hai? **Haan**, jab saare orders overlap karein: pehle `k` ko ovens milte hain aur baaki lautaaye jaate hain.
- Kya ye `n - k` se bada ho sakta hai? **Nahi**: pehle `k` orders ko hamesha free oven milta hai.

> **Note:** "Kya oven ka chunaav maayne rakhta hai?" par ek pal ruko. Agar ovens alag hote (jaise ek bada aur ek chhota), to order kaunsa free oven leta hai ye maayne rakhta. Yahan wo ek jaise hain, to hume ye jaanna nahi ki **kaunsa** oven free hai, sirf **kitne** ovens busy hain aur har ek **kab** free hoga. Theek yahi end times ka heap rakhta hai.

Ab hume input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
k = 1, orders: 0 5 | 5 10 | 10 15     ->  0
```

**Kyun ye example?** Har order theek tab shuru hota hai jab pichhla khatam hota hai. Ek oven ke saath teeno fit hote hain, kyunki oven usi minute free hai jab uska order khatam hota hai. Jo code oven ko us minute ke baad hi free karta hai, wo do orders lauta deta hai.

```text
k = 1, orders: 0 10 | 0 5 | 5 8       ->  2
```

**Kyun ye example?** Do orders minute 0 par shuru hote hain. Register kehta hai `0 10` pehle aata hai, to wo akela oven leta hai, aur baad ke dono orders use busy paate hain. Agar hum tie ko chhote order se todte, to `0 5` oven leta, `0 10` lautaaya jaata, aur `5 8` fit ho jaata: jawab 1 hota. Tie ka niyam jawab badal deta hai.

```text
k = 3, orders: three times 0 1000000   ->  0
```

**Kyun ye example?** Theek `k` orders jo sab overlap karte hain: har ek ko apna oven milta hai, aur koi nahi lautaaya jaata. Aisa ek aur order lautaaya jaata.

Haath se chalane ke liye hum pehla sample lenge. Uske pehle din ovens theek ek start par free hote hain (minute 20), dono ovens busy hone par orders lautaaye jaate hain, aur doosre din minute 0 par tie hai.

Kuch observations:

- Kisi order ke start minute `l` par sirf ye maayne rakhta hai ki **kitne accept hue orders `l` par abhi bake ho rahe hain**, yaani accept hue orders jinke liye `l' ≤ l < r'`.
- Agar wo ginti `k` se kam hai, to order accept hota hai; warna lautaaya jaata hai.
- Jo accept hue orders `l` par ya pehle khatam ho gaye wo phir kabhi maayne nahi rakhenge, kyunki baad ke orders `l` par ya baad me shuru hote hain.

### Brute force

Chalo index 0 se shuru karke niyamon ko akshar-dar-akshar maante hain. Orders ko start se sort karo, ties ke liye register order rakhte hue. Har order ke liye, uske start par abhi bake ho rahe accept hue orders gino, sabko jaanch kar.

Pehle din, sort karke: `0 30 | 10 20 | 15 40 | 20 50 | 35 60 | 45 70`.

```text
order    accepted so far                 baking at l          count < 2?   result
0 30     -                               none                 0 < 2 yes    accept
10 20    0 30                            0 30                 1 < 2 yes    accept
15 40    0 30, 10 20                     0 30, 10 20          2 < 2 no     away (1)
20 50    0 30, 10 20                     0 30 (10 20 ended)   1 < 2 yes    accept
35 60    0 30, 10 20, 20 50              20 50                1 < 2 yes    accept
45 70    0 30, 10 20, 20 50, 35 60       20 50, 35 60         2 < 2 no     away (2)
```

Do lautaaye gaye. Sahi.

```python
accepted = []
for (l, r) in orders sorted by start (stable):
    baking = number of (a, b) in accepted with a <= l < b
    if baking < k: accepted.append((l, r))
    else: away += 1
```

Ye sahi hai, aur chhote tests ke liye hamara checker hai. Par ye har naye order ke liye saare accept hue orders jaanchta hai: `O(n^2)`, `5 · 10^4` orders ke liye lagbhag `1.25 · 10^9` kadam.

Ek doosra idea dukaan ke zyada kareeb hai: `k` ovens ki list rakho, har ek ke saath wo minute jab wo free hota hai, aur har order ke liye free oven dhoondhne ko ovens scan karo. Ye `O(n · k)` hai. `k` lagbhag `2.5 · 10^4` aur `5 · 10^4` orders ke saath ye phir lagbhag `10^9` kadam hai. Hamare anti tests me theek aise din hain, lambe orders ke saath taaki ovens zyaadatar bhare rahein.

Ye raha pehle din par oven scan, ovens A aur B ke saath, dono minute 0 se free. `0 30` A leta hai (0 se free); A 30 tak busy. `10 20` A scan karta hai (30 tak busy), phir B (free): B 20 tak. `15 40` A (30 > 15) aur B (20 > 15) scan karta hai: lautaaya gaya. `20 50` A (busy) aur B (20 <= 20, free) scan karta hai: B 50 tak. `35 60` A ko free paata hai (30 <= 35): A 60 tak. `45 70` A ko 60 tak busy aur B ko 50 tak busy paata hai: lautaaya gaya. Do, wahi jawab. Scan sahi hai; ye sirf tab dheema hai jab `k` bada ho, kyunki har order har oven dekh sakta hai.

Kaunse tez dabbe ka nishana le sakte hain?

- Sort ke liye `O(n log n)`, phir har order ke liye `O(log k)`: busy ovens ke end times ka ek **heap**.
- Har order ke liye `O(1)` wale tareeke ko end times muft me sorted order me chahiye, jo hamare paas nahi.

### Optimal

Order ko kya jaanna hai? Sirf ye ki minute `l` par **koi oven free hai ya nahi**. Oven free hai agar uska aakhri order `l` par ya pehle khatam hua. To **busy ovens ke end times** ek **min-heap** me rakho:

1. Orders ko `l` se sort karo, barabar `l` ke liye register order rakhte hue (stable sort).
2. Har order `(l, r)` ke liye:
   - Heap ke top se har `<= l` end time nikaalo: wo ovens phir free hain.
   - Agar heap me `k` se kam end times hain, to koi oven free hai: `r` daalo.
   - Warna saare `k` ovens busy hain: order ko lautaaya gina.

**Saare** `<= l` end times kyun nikaalein, sirf ek kyun nahi? Jo oven minute `l` par free hai wo har baad ke minute par bhi free hai, aur baad ke orders `l` par ya baad me shuru hote hain. To jab end time `<= l` ho, wo oven din ke baaki hisse ke liye free hai jab tak use naya order na mile. Use abhi nikaalna bas heap ka size busy ovens ki ginti ke barabar rakhta hai.

Heap ka **size** jawab kyun batata hai, free oven ki koi khoj kyun nahi? Kyunki ovens ek jaise hain. Pops ke baad heap ka har end time `> l` hai, to un sab ovens me se har ek minute `l` par busy hai. Agar wo `k` se kam hain, to baaki ovens free hain. Hume kabhi jaanna nahi ki kaunsa oven; ginti kaafi hai.

Chalo index 0 se haath se chalaate hain. Pehla din, `k = 2`, sort karke: `0 30 | 10 20 | 15 40 | 20 50 | 35 60 | 45 70`.

```text
order    pop (end <= l)    heap after pops   size < 2?   action        heap after   away
0 30     -                 {}                yes         push 30       {30}         0
10 20    -                 {30}              yes         push 20       {20, 30}     0
15 40    -                 {20, 30}          no          turn away     {20, 30}     1
20 50    20                {30}              yes         push 50       {30, 50}     1
35 60    30                {50}              yes         push 60       {50, 60}     1
45 70    -                 {50, 60}          no          turn away     {50, 60}     2
```

Do lautaaye gaye. Order `20 50` dekho: end time 20 nikalta hai kyunki `20 <= 20`. `10 20` ka oven minute 20 par free hai, theek jaisa niyam kehta hai.

Doosra din, `k = 1`. Start se stable sort `0 10` ko `0 5` se pehle rakhta hai: `0 10 | 0 5 | 5 8`.

```text
order    pop (end <= l)    heap after pops   size < 1?   action        heap after   away
0 10     -                 {}                yes         push 10       {10}         0
0 5      -                 {10}              no          turn away     {10}         1
5 8      -                 {10}              no          turn away     {10}         2
```

Do lautaaye gaye.

```python
def turned_away(orders, k):
    orders = sorted(orders, key=lambda o: o[0])
    busy = []
    away = 0
    for l, r in orders:
        while busy and busy[0] <= l:
            heapq.heappop(busy)
        if len(busy) < k:
            heapq.heappush(busy, r)
        else:
            away += 1
    return away
```

> **Note:** "Stable" hi poora tie niyam hai. Python ka `sorted`, objects par Java ka `Arrays.sort` aur JavaScript ka `Array.prototype.sort` stable hain, to sirf `l` se sort karna register order rakhta hai. C++ ka `std::sort` stable **nahi** hai; `std::stable_sort` use karo, ya pair `(l, index)` se sort karo. Pair `(l, r)` se sort karna ek alag niyam hai aur galat jawab deta hai. Jab kisi nayi language me stability par shak ho, to register index ko sort key me daal do: ek extra number ka kharch aur sawaal hamesha ke liye khatam.

Chalo ye bhi kahein ki heap simulation niyamon ko theek kyun maanta hai, ek invariant ki tarah: start `l` wale order ke pops ke baad, heap me theek un accept hue orders ke end times hain jo minute `l` par abhi bake ho rahe hain. Har accept hua order ek baar daala jaata hai. Wo tabhi nikaala jaata hai jab current `l` ke liye uska end `<= l` ho, yaani jab wo na ab bake ho raha hai na kisi baad ke start par. To pops ke baad heap ka size `l` par busy ovens ki ginti hai, jo theek wahi hai jo niyam poochhta hai.

Yahan ek chhota aashcharya chhupa hai: jab heap bhara ho, to order accept karne ke liye **ek** `<= l` end time nikaalna hi kaafi hota, kyunki hume bas ek free oven chahiye. Saare nikaalna jawab ke liye zaroori nahi, par ye heap ko chhota aur code ko simple rakhta hai, aur kul milakar koi extra kharch nahi, kyunki har end time zyada se zyada ek baar nikalta hai.

Kitne heap operations hote hain? Har order zyada se zyada ek baar daala aur ek baar nikaala jaata hai, to zyada se zyada `2n` operations, har ek `O(log k)`. Sort ke saath poora din `O(n log n)` hai.

Kya ye lesson ke "minimum rooms" tareeke jaisa hai? Lagbhag. Wahan heap jawab deta tha "kitne rooms chahiye taaki **koi** na lautaaya jaaye?", aur heap ko badhne diya jaata tha. Yahan ovens ki ginti `k` par **tay** hai, aur heap `k` size par ruka hua hai. Jab seema aa jaati hai, to naya room kholne ki jagah order lauta diya jaata hai. Minimum rooms ka jawab theek wo sabse chhota `k` hai jiske liye hamara jawab 0 hai.

Ab kuch galat raaste dekhte hain, kyunki har ek wo galti hai jo seekhne wale sach me karte hain.

**Galat raasta 1: `(l, r)` se sort.** C++ me `vector<pair<int,int>>` ko sort karna default me yahi karta hai. Doosre din ye `0 5` ko `0 10` se pehle rakhta hai, oven `0 5` ko deta hai, aur phir `5 8` uske baad fit ho jaata hai: 2 ki jagah 1 lautaaya gaya. **Seekh: jab statement tie ka niyam de, to sort ko theek wahi niyam laagu karna chahiye, aur kuch extra nahi.**

**Galat raasta 2: oven ko sirf `end < l` par free karna.** Ek oven ke saath `0 5 | 5 10 | 10 15` par, order `5 10` end time 5 dekhta hai, aur `5 < 5` galat hai, to oven busy lagta hai. Kisi ki jagah do orders lautaaye jaate hain. **Seekh: half-open orders apna oven apne end minute par free karte hain; test `<=` hai.**

**Galat raasta 3: har order ke liye saare ovens scan karna.** Ye sabse swabhavik simulation hai, aur sahi hai. Par ye `O(n · k)` hai, kai ovens hone par bahut dheema. **Seekh: jab sirf "kya koi free hai, aur kaunsa pehle free hota hai" maayne rakhe, to end times ka heap scan ki jagah le leta hai.**

**Galat raasta 4: order ko us oven me do jo pehle free hota hai, chahe wo abhi busy ho.** Kuch seekhne wale sabse chhota end time nikaal kar naya `r` daal dete hain bina jaanche ki wo `<= l` hai, jaise order intezaar kar sakta ho. Wo ek alag dukaan hai, jisme line lagti hai. **Seekh: padho ki samasya intezaar ki ijaazat deti hai ya nahi; yahan nahi deti.**

**Galat raasta 5: chaalaak banne ki koshish karke sabse lamba order lautaana.** "Gupta ji ko wo order chhodna chahiye jo oven ko sabse der rokta hai" samajhdaari lagti hai, aur ek alag samasya (sabse zyada orders rakho) me sahi hoti. Par yahan niyam tay hain: pehle aao, pehle pao. **Seekh: simulation ko optimise mat karo; use maano. Agar statement sabse achha plan chahta, to wo kehta, aur tab `cricket-nets-fewest-cancels` jaisa greedy auzaar hota.**

Is samasya ko `cricket-nets-fewest-cancels` se milaana madad karta hai. Wahan ek net aur ek coach jo **koi bhi** bookings cancel kar sakta hai: humne sabse achha set dhoondha, aur end se greedy ek proof wala **chunaav** tha. Yahan `k` ovens aur ek maalik jo **tay niyam** maanta hai: koi chunaav karne ko nahi, aur "sabse achha" plan poochha hi nahi gaya. Agar Gupta ji ko chunne diya jaata ki kaunse orders accept karein, to wo kabhi-kabhi zyada accept kar sakte (jaise ek lamba order mana karke do chhote fit karna), par statement unhe ijaazat nahi deta. "Niyamon ka simulation" aur "sabse achha dhoondho" ko mila dena galat samasya solve karne ke sabse aam tareekon me se ek hai.

Chalo jo mila uska recap karte hain:

1. Samasya ek simulation hai: start se **stable** sort (ties ke liye register order).
2. Busy ovens ke end times ka min-heap rakho; `<= l` wale saare ends nikaalo; heap me `k` se kam items hon to `r` daalo, warna lautaaya order gino.
3. Kul `O(n log n)`; ovens scan karna `O(n · k)` aur bahut dheema hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `l` se sort **stable** hai (ya `(l, index)` se)? **Haan.**
- Kya faisla karne se pehle har `<= l` end time nikaalte hain? **Haan.**
- Kya heap size ko `k` se milaate hain, `k - 1` se nahi? **Haan.**
- Kya sirf accept hue orders daalte hain? **Haan**: lautaaya gaya order kabhi heap me nahi jaata.
- Kya ginti har din 0 se shuru hoti hai, aur kya dino ke beech heap khaali hota hai? **Haan**: har call apna heap banata hai.

Sample ke saath aakhri jaanch: doosre din loop se pehle sorted orders print karo. Agar `0 10` `0 5` se pehle dikhe, to tie ka niyam sahi hai; agar `0 5` pehle dikhe, to tumhara sort wo nahi kar raha jo statement kehta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte hue dekhte hain. Har frame sambhaale jaane ke order me ek order hai: ya to wo free oven me jaata hai, ya saare ovens busy paakar lautaaya jaata hai.

[[visual:oven-dry-run]]

### Time complexity kya hai?

Sort `O(n log n)` hai. Har order zyada se zyada ek baar daala aur nikaala jaata hai, har baar `O(log k)`. To Time complexity har din ke liye `O(n log n)` hai, kul `O(N log N)`, `N ≤ 5 · 10^4` ke saath. Oven scan `O(n · k)` hai aur brute force `O(n^2)`.

### Space complexity kya hai?

Sorted orders ke liye `O(n)`, aur heap me zyada se zyada `k` end times. Oven scan ko bhi wahi `O(k)` list chahiye, to heap apni speed ke liye koi extra memory nahi leta.

### Dilchasp observations

- Ye lesson ka minimum-rooms heap hai ek **seema** ke saath. Seema "kitne rooms?" ko "kitne mehmaan lautaaye gaye?" me badal deti hai.
- Ovens ka ek jaisa hona hi end times ke ek heap ko sabka pratinidhi banne deta hai.
- Tie ka niyam (register order) sirf tab maayne rakhta hai jab ovens theek usi minute khatam hote hain. Isiliye random tests galat tie niyam ko kam hi pakadte hain, aur hamare tests me iske liye bane din hain.
- Agar orders agle free oven ke liye **intezaar** kar sakte, to wahi heap har order ko uska intezaar batata: `max(0, top - l)`. Lautaana aur intezaar ek hi simulation ke do chhote badlav hain.
- Jawab 0 wala sabse chhota `k` ek minute par overlap karne wale orders ki peak ginti hai: utne ovens ke saath har order ko free oven milta hai, aur kam ovens ke saath kam se kam ek order lautaana hi padega, kyunki agar sab accept hote, to utne orders ek saath bake ho rahe hote.
- Heap me kabhi `k` se zyada end times nahi hote, to uski memory ovens ki ginti se bandhi hai, orders ki ginti se nahi. `k = 1` ke saath heap bas ek number hai: wo minute jab akela oven free hota hai.

### Aam galtiyan

- Unstable sort, ya `(l, r)` se sort, jo barabar starts ke liye register order tod deta hai.
- `end <= l` ki jagah `end < l`.
- Lautaaye gaye order ka end time daalna.
- Saare dino ke liye ek hi heap rakhna, to pichhle din ke orders se ovens busy reh jaate hain.
- Har order ke liye har oven scan karna.

### Hamare tests kaunse edge cases jaanchte hain

Ek order aur ek oven; aise orders jo theek tab shuru hote hain jab doosre khatam hote hain; same start aur alag lengths wale kai orders (tie ka niyam); `k = n` (jawab 0) aur `k = 1`; saare orders overlap karte hue (jawab `n - k`); bilkul kinaron ke minutes, 0 aur `10^6`; aur `5 · 10^4` lambe orders aur lagbhag `2.5 · 10^4` ovens wale din, jahan ovens scan karne me lagbhag `10^9` kadam lagte hain.

> **Note:** Simulation problems me code se pehle niyamon ko numbered list me likho, statement ke theek shabdon me, aur har niyam ko apne code ke saamne tick karo. Zyaadatar simulation bugs aisa niyam hote hain jo "lagbhag" maana gaya, jaise yahan tie ka niyam.

Hamare anti tests oven scan ko kaise rokte hain? Ek din me `5 · 10^4` lambe orders aur `2.5 · 10^4` ovens hain. Ovens bhar jaane ke baad lagbhag har order saare `2.5 · 10^4` ovens scan karta hai aur unhe busy paata hai, to scan lagbhag `10^9` checks karta hai; `wrong-scan-ovens.py` ka time khatam ho jaata hai. Heap aise har order ka jawab apna top dekh kar deta hai: `O(log k)`.

> **Note:** Science of learning se: neeche wala "orders intezaar kar sakte hain" follow-up uska jawab padhne se pehle kaagaz par solve karne ki koshish karo. Khud jawab banana, chahe galat ho, sahi jawab ko pehle padhne se kahin behtar yaad karaata hai.

### Interview follow-ups

- "Print karo kaunse orders lautaaye gaye." Har order ke saath index rakho aur lautaaye gaye gine indexes print karo.
- "Orders oven ke liye `w` minute tak intezaar kar sakte hain." Pehle jaise nikaalo; agar heap bhara hai, to jaancho ki top end time `<= l + w` hai ya nahi; agar haan, to order `max(l, top)` par shuru hota hai aur uska oven us start plus `r - l` par free hota hai.
- "Ovens ke number hain, aur order sabse chhote number wala free oven leta hai." Tab free oven numbers ka ek doosra heap chahiye, hotel room allotment ki tarah.
- "Kitne ovens kisi ko nahi lautaayenge?" Ye minimum rooms wala sawaal hai: overlap karne wale orders ki peak ginti, bina seema ke usi heap se ya sweep se.
- "Har oven ko har order ke baad `c` minute safaai chahiye." `r` ki jagah `r + c` daalo: oven safaai ke baad hi phir free hota hai.
- "Kuch orders VIP hain aur unhe kabhi nahi lautaana." Tab pehle-aao niyam toot jaata hai; pehle se plan karna padega, jo ek alag aur mushkil samasya hai.
- Is chapter ke related problems: `tv-room-k-viewers-minutes` (overlap karte rukno ka peak, jo "koi na lautaaye" wale ovens ki ginti hai), `cricket-nets-fewest-cancels` (ek net, par tum chunte ho kise cancel karna hai) aur `gali-paint-cheapest-cost` (lazy deletion ke saath chalte intervals ka heap).

**Reflection nayi seekh ko purane idea se jodta hai: minimum-rooms heap poochhta tha kitne rooms chahiye; us par `k` ki seema lagao aur wahi kuch lines batati hain ki ek tay hotel ko kitne mehmaan lautaane padenge.**
