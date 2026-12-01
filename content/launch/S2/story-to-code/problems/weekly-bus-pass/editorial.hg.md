## Samasya

**Har din kuch bus trips hain. Ticket `c` per trip ka hai, aur pass `p` ka hai jo ek calendar week ki har trip cover karta hai (days 1 se 7, 8 se 14, aur aage; aakhri week chhota ho sakta hai). Har week ke liye sasta option chuno. Sabse kam total kharcha aur pass wale weeks ki ginti print karo.**

```text
Input                                   Output
17 10 150                               370 1
2 2 2 2 2 0 0 3 3 3 3 3 2 2 4 4 4
```

Week 1 me 10 trips hain, to tickets 100 ke padte hain aur pass se sasta hai. Week 2 me 19 trips hain, to tickets 190 ke padte, aur 150 ka pass jeetta hai. Week 3 chhota hai: sirf days 15, 16 aur 17, 12 trips ke saath, to tickets 120 ke. Total 100 + 150 + 120 = 370 hai, aur 1 week me pass use hota hai.

## Samasya samjho

Turant code par mat koodo. Ye paise wali lambi story hai, aur paise wali stories apne rules chhote shabdon me chhupati hain. Lesson wali aadat lagao: **input**, **output** aur **rules** nikaalo, aur baaki sab ko sajawat samjho.

> **Note:** Interview me shuru karne se pehle samasya ek line me dohrao: "dinon ko 7 ke blocks me baanto, aur har block me tickets aur pass me jo chhota ho wo do". Agar interviewer haan me sir hilaye, to tum samajh gaye. Agar wo kahe "poori tarah nahi", to tumne bees minute bacha liye.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** pehli line par `n`, `c` aur `p`, phir `n` numbers: har din ki trips, day 1 se day `n` tak.
- **Output:** ek line par **do numbers**: sabse kam total kharcha, aur kitne weeks me pass use hota hai. Sirf pehla print kar dena aasan hai; doosra bhi jawab ka hissa hai.
- **Rule 1:** ticket **ek trip** ka hai aur `c` ka hai.
- **Rule 2:** pass **ek calendar week** ka hai aur `p` ka hai, us week me chahe kitni trips hon.
- **Rule 3:** weeks **fixed** hain: days 1 se 7, phir 8 se 14, aur aage. Hum week kisi bhi din se shuru nahi kar sakte.
- **Rule 4:** agar `n` 7 ka multiple nahi, to **aakhri week chhota** hai, aur uska pass phir bhi poore `p` ka hai.
- **Rule 5:** **tie** par (tickets theek `p` ke), Kiran tickets leta hai, isliye wo week pass week **nahi** hai.

Kiran, courier office aur Bengaluru sajawat hain. Ye maths nahi badalte. Zaroori shabd hain "per trip", "calendar week", "aakhri week chhota" aur "theek utna hi".

Koi logic likhne se pehle, chalo code ka dhaancha likhte hain jise hum bharenge:

```cpp
long long tripsInWeek(const vector<int>& trips, int w) {
    // total trips of week w (counted from 0)
}

long long cheapestTotal(const vector<int>& trips, long long c, long long p) {
    // for each week: the cheaper of c * trips and p, added up
}

int passWeeks(const vector<int>& trips, long long c, long long p) {
    // how many weeks have p strictly cheaper than the tickets
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (trips ka array aur do prices), bahar kya aata hai (do numbers), aur ek chhota kaam, "ek week ki trips", dono bade kaamon me use hota hai.

### Dinon ke baare me sawaal

- Kya `n` 7 se chhota ho sakta hai? **Haan**. Tab sirf ek week hai, aur wo chhota hai.
- Kya `n` hamesha 7 ka multiple hai? **Nahi**. Yahi rule 4 ka jaal hai.
- Kya kisi din 0 trips ho sakti hain? **Haan**. Poore week me 0 trips ho sakti hain, aur tab uska kharcha 0 hai: bina trip ke tickets muft hain, aur jo pass nahi chahiye wo hum kabhi nahi lete.
- Ek din me kitni trips ho sakti hain? **1000 tak**, to ek week me zyada se zyada 7000 trips.

### Prices ke baare me sawaal

- `c` aur `p` kitne bade ho sakte hain? **Dono 10^9 tak.**
- Ek week ke tickets kitne ke ho sakte hain? `c × 7000` **7·10^12** tak ja sakta hai. Ye `int` ki lagbhag 2.1·10^9 wali limit se bahut aage hai, isliye guna bhi 64 bits me hona chahiye.
- Total kitna bada ho sakta hai? Har week zyada se zyada `p ≤ 10^9` ka hai, aur weeks zyada se zyada 14,286 hain, to total lagbhag **1.4·10^13** tak ja sakta hai. Iske liye `long long` (C++) ya `long` (Java) chahiye.

> **Note:** Ye lesson ka constraint check hai, kaam karte hue. Sabse badi values guna karo: `10^9 × 7000` aur `10^9 × 14286`. Dono `2^31 - 1` se bade hain, isliye ek bhi loop likhne se pehle type tay ho jaata hai.

### Output ke baare me sawaal

- Do numbers, ek line par, beech me ek space.
- Ginti pass wale **weeks** ki hai, dinon ki nahi.
- Tie par kharcha dono tarah same hai, par ginti me wo week nahi aana chahiye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Lesson ki sabse achhi aadat: **pehle ek chhota example haath se hal karo.** Chalo dinon ko boxes ki tarah banate hain aur har 7th box ke baad ek line kheenchte hain.

```text
n = 17, c = 10, p = 150
day:    1 2 3 4 5 6 7 | 8 9 10 11 12 13 14 | 15 16 17
trips:  2 2 2 2 2 0 0 | 3 3  3  3  3  2  2 |  4  4  4
week:   1             | 2                  | 3 (short)
```

**Kyun ye example?** Isme teeno tarah ke week hain: ek jisme tickets jeette hain, ek jisme pass jeetta hai, aur ek chhota aakhri week. Ye itna chhota hai ki dimaag me aa jaaye, aur numbers ko 10 se guna karna aasan hai.

Week 1: 10 trips, tickets 100, pass 150, to tickets. Week 2: 19 trips, tickets 190, pass 150, to pass. Week 3: 12 trips, tickets 120, pass 150, to tickets. Total 370, ek pass week.

```text
n = 8, c = 5, p = 35
trips:  1 1 1 1 1 1 1 | 9
```

**Kyun ye example?** Ye ek saath do rules jaanchta hai. Week 1 me 7 trips hain, aur tickets 35 ke, theek pass jitne: tie, to tickets aur koi pass nahi. Week 2 sirf ek din hai, aur uski 9 trips 45 ki padti hain, to ek din ke liye bhi pass jeetta hai. Jawab `70 1` hai.

```text
n = 7, c = 10, p = 60
trips:  1 1 1 1 1 1 1
```

**Kyun ye example?** Har akela din sasta hai: ek trip 10 ki, 60 se bahut kam. Par poora week 70 ka padta hai, jo pass se zyada hai. To jawab `60 1` hai. Ye wo example hai jo dikhata hai ki hume weeks me sochna hai, dinon me nahi.

Haath se chalane ke liye hum pehla example lenge, kyunki usme har tarah ka week hai.

Kuch observations:

- **Weeks ek doosre par asar nahi daalte.** Week 2 me pass lena week 3 ke baare me kuch nahi badalta. To sabse achha plan bas har week ka sabse achha choice hai, jod kar.
- Ek week ke andar sirf **kul trips** maayne rakhti hain. Tickets `c × (week ki trips)` ke hain, dinon me batwara chahe jaisa ho.
- Weeks ki ginti `n / 7` ko **upar** round karke hai. Whole numbers me ye `(n + 6) / 7` hai, wahi round-up trick jo lesson ke water tank me thi.
- Week `w`, 0 se gin kar, array index `7w` se shuru hota hai. Ye index `7w + 6` par khatam hota hai, ya `n - 1` par agar wo pehle aaye.

### Brute force

Sabse seedha idea pehle observation ka use hi nahi karta. Ek plan har week ke liye kehta hai "pass" ya "tickets". `W` weeks ke saath `2^W` plans hain. Hum sab aazma sakte hain, har ek ka kharcha jod sakte hain, aur sabse sasta rakh sakte hain; same kharche wale plans me hum sabse kam passes wala rakhte hain, kyunki tie ka matlab tickets hai.

```python
weeks = [trips[i:i + 7] for i in range(0, n, 7)]
best = None
for mask in range(1 << len(weeks)):
    cost, passes = 0, 0
    for w in range(len(weeks)):
        if mask >> w & 1:
            cost += p
            passes += 1
        else:
            cost += c * sum(weeks[w])
    if best is None or (cost, passes) < best:
        best = (cost, passes)
```

Ye sahi hai, aur chhote tests par kisi tez idea ko jaanchne ka achha tareeka hai. Par yahan ye bekaar hai. `n = 10^5` ke saath lagbhag 14,286 weeks hain, aur `2^14286` plans universe ke atoms se bhi zyada hain. Sirf 40 weeks par bhi lagbhag 10^12 plans ho jaate.

Ye bhi dekho ki slicing `trips[i:i + 7]` chhote aakhri week ko khud sambhal leti hai: jo slice end ke paar jaaye wo bas ruk jaati hai. C++ aur Java me ye kaat hume khud karni padti hai.

### Optimal

Pehla observation saara kaam hata deta hai. Kyunki weeks alag-alag hain, sabse sasta plan har week me sasta option alag se chunta hai. Aazmane ko kuch nahi: har week ka theek ek best choice hai.

To plan saade shabdon me ye hai:

1. Weeks gino: `weeks = (n + 6) / 7`.
2. 0 se `weeks - 1` tak har week `w` ke liye uski trips jodo: indexes `7w` se `7w + 6` tak, par kabhi `n - 1` ke paar nahi.
3. Tickets `ticket = c × wt` ke hain. Week ka kharcha `ticket` aur `p` me jo chhota ho wo hai.
4. Use `total` me jodo. Agar `p < ticket`, strictly, to ek pass week gino.

Step 2 ka chhota kaam apna alag function hai, `tripsInWeek`. Sirf yahi jagah chhote aakhri week ke baare me jaanti hai:

```python
def trips_in_week(trips, w):
    n = len(trips)
    start = 7 * w
    end = start + 7
    if end > n:
        end = n
    s = 0
    for i in range(start, end):
        s += trips[i]
    return s
```

Phir total aur ginti dono har week ke liye ise ek baar bulate hain:

```python
def cheapest_total(trips, c, p):
    weeks = (len(trips) + 6) // 7
    total = 0
    for w in range(weeks):
        wt = trips_in_week(trips, w)
        ticket = c * wt
        best = ticket if ticket <= p else p
        total += best
    return total
```

Chalo pehle example par index 0 se shuru karke haath se chalate hain:

- `weeks = (17 + 6) / 7 = 23 / 7 = 3`.
- `w = 0`: `start = 0`, `end = 7`. Indexes 0 se 6 ki trips: `2 + 2 + 2 + 2 + 2 + 0 + 0 = 10`. `ticket = 10 × 10 = 100`. Kya `100 ≤ 150`? Haan, to `best = 100`, `total = 100`.
- `w = 1`: `start = 7`, `end = 14`. Indexes 7 se 13 ki trips: `3 + 3 + 3 + 3 + 3 + 2 + 2 = 19`. `ticket = 190`. Kya `190 ≤ 150`? Nahi, to `best = 150`, `total = 250`. Aur `150 < 190`, to ye pass week hai.
- `w = 2`: `start = 14`, `end = 21`, par `21 > 17`, to `end = 17`. Indexes 14 se 16 ki trips: `4 + 4 + 4 = 12`. `ticket = 120`. Kya `120 ≤ 150`? Haan, to `best = 120`, `total = 370`.

Jawab `370 1` hai, expected output jaisa hi.

> **Note:** Indexes par nazar rakho. Day 1 index 0 hai, to week 1 indexes 0 se 6 hai, aur day 15 index 14 hai. "Din ka number" aur "array index" me gadbad is problem ka sabse aam off-by-one hai. Apni drawing par dono likho.

Ek galat raasta jo dekhna chahiye: pehli koshish me log "pass week ka hai" padhte hain aur phir **har din** ko pass se milate hain: `total += min(c × trips[i], p)`. Teesre example me har din 10 ka hai, jo 60 se kam hai, to ye code kabhi pass nahi leta aur `70 0` print karta hai. Asli jawab `60 1` hai. **Seekh: cheezon ko usi span par milao jo story use karti hai. Weekly price ko weekly kharche se hi milana chahiye.**

Doosra galat raasta: `weeks = n / 7`. `n = 17` par ye 2 hai, to days 15 se 17 ka paisa kabhi nahi lagta, aur pehla sample `250 1` print karta hai. Integer division **neeche** round karta hai; yahan hume **upar** chahiye. **Seekh: jab aakhri group adhoora ho sakta hai, to groups `(n + k - 1) / k` se gino.**

Teesra, zyada chupchaap: `int total`. Chhote prices wale har test pass hote hain. Phir `p = 10^9` aur teen pass weeks wala test `3·10^9` deta hai, jo `int` me nahi aata, aur program negative number print karta hai. **Seekh: constraints padho, sabse badi values guna karo, aur loop likhne se pehle type chuno.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya weeks ki ginti upar round hoti hai? `(n + 6) / 7` se `n = 1` par 1, `n = 7` par 1, `n = 8` par 2 aata hai.
- Kya `tripsInWeek` `n` par rukta hai? Haan, loop se pehle `end` ko `n` tak kaata jaata hai.
- Kya C++ aur Java me `wt`, `ticket` aur `total` 64-bit hain? Haan. `c` `long long` / `long` hai, to `c * wt` 64 bits me banta hai.
- Kya tie tickets me gina jaata hai? Haan: `best` `ticket <= p` use karta hai, aur pass ki ginti `p < ticket`.
- Kya dono numbers beech me ek space ke saath print hote hain? Haan.

[[code-tabs]]

Dekho har function kitna chhota hai. Asli kaam sochne me tha: ye dekhna ki weeks alag-alag hain, aur teeno jaal hume pakadne se pehle unhe pakad lena.

## Jaancho aur seekho

Chalo pehle sample par code ko week-dar-week chalte dekhte hain: week ki trips, ticket cost bamuqabla pass, aur chalta total.

[[visual:bus-pass-dry-run]]

### Time complexity kya hai?

`cheapestTotal` har week par ek baar jaata hai, aur `tripsInWeek` us week ke zyada se zyada 7 din padhta hai, to har din ek baar padha jaata hai: `O(n)`. `passWeeks` yahi phir se karta hai, ek aur `O(n)`. Kul Time complexity `O(n)` hai, lagbhag `2n` additions ke saath, jo `n = 10^5` ke liye bahut kam hai.

### Space complexity kya hai?

Trips ke array ke liye `O(n)`, jo input ke liye waise bhi chahiye. Functions `O(1)` extra lete hain: kuch counters.

### Dilchasp observations

- Brute force me `2^W` plans the kyunki wo weeks ko ek bada choice maanta tha. Jaise hi humne dekha ki weeks **alag-alag** hain, bada choice `W` chhote choices me toot gaya. Ek choice ko alag-alag hisson me todna problem solving ke sabse kaam ke ideas me se ek hai.
- Chhote aakhri week ke liye sirf ek line chahiye thi, `if end > n: end = n`, par wo line ek hi jagah rehti hai. Kyunki `tripsInWeek` alag function hai, `cheapestTotal` aur `passWeeks` dono ise muft me sahi paate hain.
- `(n + 6) / 7` wahi round-up hai jo lesson ke water tank me tha: ek size ke poore groups, jahan adhoora group bhi ginta hai.
- `passWeeks` `tripsInWeek` ko phir bulata hai, to hum trips do baar jodte hain. Dono jawab ek loop me bhi nikal sakte the, par do chhote saaf functions jaanchne me aasan hain, aur kharcha sirf ek aur `O(n)` pass hai.
- Tie rule total me kuch nahi badalta, sirf ginti badalta hai. Do output wala problem doosre output me jaal chhupa sakta hai.

### Aam galtiyan

- Har week ki jagah har din ko pass se milana.
- Weeks ko `n / 7` se ginna aur chhota aakhri week chhod dena.
- Total, ya `c × trips`, ko `int` me rakhna.
- Tie wale week ko pass week ginna.
- Din ke number aur array index me gadbad, jisse week 2 index 7 ki jagah 8 se shuru ho.

### Edge cases jo hamare tests jaanchte hain

`n` 7 se kam, theek 7, aur 7 ke multiple se ek zyada; 1 din ka chhota aakhri week jise pass chahiye; bahut saste dinon wala week jise pass chahiye; tie weeks; 0 trips wale weeks; ek ticket se bhi sasta pass; har din 1000 trips ke saath sabse bade prices, jahan total 10^13 paar karta hai; aur ek test me 10^5 din.

### Interview follow-ups

- "Agar pass kisi bhi din se shuru ho sake, lagatar 7 din cover kare, to?" Tab weeks fixed nahi rehte aur alag-alag bhi nahi. Aaj ka choice is par tika hai ki pehle kya chuna. Iske liye dynamic programming chahiye, jo aage ka topic hai.
- "Agar ek monthly pass bhi ho to?" Fixed calendar months jinme poore weeks hon, unme har month apne weeks ke best aur monthly pass me se chunta hai, aur wahi alag-alag wala idea ek level upar kaam karta hai.
- "Kya array par ek hi pass me kar sakte ho?" Haan: current week ka chalta sum rakho, aur har 7 din par week band karo, aur aakhir me ek baar aur. Wo aakhri check wahi jaal hai jo chhote aakhri week ka hai.

**Reflection naye idea ko purane se jodta hai: lesson ke round-up `(n + 6) / 7` ne bataya ki kitne weeks hain, aur ye dekhne se ki weeks alag-alag hain, 2^W plans me se chunna har week ke ek aasan choice me badal gaya.**
