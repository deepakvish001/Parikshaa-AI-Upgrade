## Samasya

**Boxes lagaataar aate hain, har ek ka ek weight hai, aur kai boxes ka weight same ho sakta hai; har `count l r` line ke baad print karo ki ab tak kitne boxes ka weight `l` se `r` grams tak hai, dono sire shaamil.**

```
Input:
9
add 50
add 20
add 50
count 20 50
count 21 49
count 50 50
add 35
count 1 1000000
count 36 60

Output:
3
0
2
4
2
```

3 adds ke baad shed me 20, 50 aur 50 grams ke boxes hain. Teeno, yaani 3 boxes [20, 50] me hain. [21, 49] me koi nahi, kyunki 20 21 se neeche hai aur 50 49 se upar. 2 boxes theek 50 ke hain. Phir 35 grams ka ek box aata hai, aur chaaron, yaani 4 boxes [1, 10^6] me hain. [36, 60] me sirf 50 grams wale 2 boxes bachte hain.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Shed weights ka ek thaila hai.** 2 boxes ka weight same ho sakta hai, aur dono gine jaate hain. To hume yaad rakhna hai ki har weight ke kitne boxes hain.
- **`add x` kuch print nahi karta.** Ye bas weight `x` ka 1 aur box shed me rakhta hai.
- **`count l r` me dono sire shaamil hain.** Theek `l` grams ka box ginta hai, aur theek `r` grams ka bhi.
- **Har count sirf ab tak aaye boxes dekhta hai.** Baad me aaya box pehle ki line ke liye nahi ginta. To hume order me, line-dar-line jawab dena hai.
- **Boxes kabhi nahi jaate.** Koi line box nahi hataati.
- **Poore input me zyada se zyada 1000 alag weights aate hain.** Boxes ki ginti bahut zyada ho sakti hai, 5 · 10^4 tak, par wo weights ka ek chhota set share karte hain.

Hal pata nahi, par dhaancha pata hai:

```
read q -> for each line: add 1 box, or count the boxes in [l, r] -> print the counts in order
```

> **Note:** Aakhri baat is problem ki chaabi hai. 2.5 · 10^4 boxes ho sakte hain, par sirf 1000 alag weights. Jo tareeka har **box** ko dekhe wo dheema hai. Jo tareeka range ke har **alag weight** ko dekhe wo har count me 1000 se zyada cheezein nahi dekhta. Limits me aise hint ko hamesha padho.

### Input ke sawaal

- Kitni lines? **1 se 5 · 10^4 tak.**
- Weight, aur `l` aur `r`, kitne bade? **1 se 10^6 tak, `l ≤ r` ke saath.** Ye sab 32-bit `int` me aate hain.
- 1 weight ke kitne boxes ho sakte hain? **`q` tak.** Ek test same weight hazaaron baar add kar sakta hai.
- Kitne alag weights? **Zyada se zyada 1000**, poore input me.

### Output ke sawaal

- Kitni lines? **Har `count` ki 1**, order me. `add` kuch print nahi karta.
- Jawab kitna bada? **0 se ab tak ke boxes ki ginti tak**, yaani zyada se zyada 5 · 10^4. Ye `int` me aata hai. Phir bhi hum counts ko `long long` (Java: `long`) me jodte hain, jiski koi keemat nahi aur jo tab bhi sahi rehta hai agar aage ka version 1 line me kai boxes ek saath jodne de.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 9 lines → `3 0 2 4 2`.

**Kyun ye example?** `count 20 50` me range ke dono sire theek ek weight par girte hain, aur `l = r` wali range 2 boxes wale weight par girti hai. Jo hal 1 sira chhod de wo 1st count ke liye 3 ki jagah 2, ya 3rd ke liye 2 ki jagah 0 print karta hai. Range [21, 49] 2 weights ke sakht beech me hai, to uska jawab 0 hai.

**Example 2:** `count 1 1000000`, `add 1000000`, `add 1`, `count 1 1`, `count 2 1000000` → `0 1 1`.

**Kyun ye example?** 1st count kisi box se pehle aata hai, to wo 0 print karta hai. Phir sabse chhota aur sabse bada weight aata hai. [1, 1] me sirf 1 gram wala box hai, aur [2, 10^6] me sirf 10^6 grams wala box.

**Example 3:** `add 7` 4 baar, `add 9`, `count 7 8`, `count 8 9` → `4 1`.

**Kyun ye example?** 4 boxes ka weight 7 hai. Count ko chaaron, yaani 4 jodne hain, har weight ka sirf 1 nahi. Jo hal weights ko bina counts ke set me rakhe wo 4 ki jagah 1 print karega.

Humne haath se kya kiya? Humne alag weights sorted order me likhe, aur har weight ke saath uske boxes ka tally. `count l r` ke liye humne ungli pehle aise weight par rakhi jo kam se kam `l` ho, jab tak weight zyada se zyada `r` tha tab tak right chalte rahe, aur tallies jodte gaye.

Observations:

- Jawab sirf is par tika hai ki har weight ke kitne boxes hain. Boxes kis order me aaye, isse fark nahi padta.
- [l, r] ke weights sorted order me **1 lagaataar run** banaate hain. Kabhi idhar-udhar koodna nahi padta.
- Ungli **alag weights** par chalti hai, boxes par nahi. 7 grams ke 4 boxes tally 4 ke saath 1 step hain.
- To walk kabhi alag weights ki ginti se lambi nahi hoti, jo zyada se zyada 1000 hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har box ek plain list me rakho.

```
boxes = empty list
add x:      append x to boxes
count l r:  walk the whole list and count the boxes with l <= w <= r
```

Ye saaf sahi hai, kyunki har count har box ko dekhta hai. Kitna tez hai? Ek test 2.5 · 10^4 boxes add karke phir 2.5 · 10^4 counts poochh sakta hai. Har count saare boxes par chalta hai, to total lagbhag `2.5 · 10^4 · 2.5 · 10^4 ≈ 6 · 10^8` steps hai. Python me isme minute lagte hain.

Phir bhi ye kaam ka hai. Ye itna seedha hai ki hum ise maante hain, aur chhote tests par tez hal ko isse jaanchte hain.

Chapter hume ek sorted thaila deta hai: C++ `multiset<int>`. Ye har box rakhta hai, sorted order me. `lower_bound(l)` pehla box hai jiska weight kam se kam `l` ho. `upper_bound(r)` pehla box hai jiska weight `r` se zyada ho. Dono O(log n) lete hain. [l, r] ke boxes theek wahi hain jo 1st iterator se shuru hokar 2nd se theek pehle tak hain. To jawab dono ke beech ke steps ki ginti hai, aur C++ me iske liye function hai: `std::distance(lo, hi)`. Program 3 lines ka hai.

Chalo time naapte hain. Humne 2.5 · 10^4 adds aur phir chaudi ranges par 2.5 · 10^4 counts wala test banaya. Ye 1 second ki limit ke saamne 8 seconds se zyada chala. Kyun? `std::distance` sirf **random access** iterators ke liye tez hai, jaise `vector` ya array ke, jahan ye 1 subtraction hai. `set`, `multiset` aur `map` ke iterators sirf **bidirectional** hain: wo 1 node aage ya peeche ja sakte hain, bas. To `distance` ek baar me 1 node chalta hai aur steps ginta hai. 2.5 · 10^4 boxes wali range 2.5 · 10^4 steps leti hai, aur hum wapas brute force par aa gaye, ab ek library call ke andar chhupe hue.

> **Note:** `set`, `multiset` ya `map` ke iterators par `std::distance(a, b)` O(k) hai, jahan `k` `a` aur `b` ke beech ke elements ki ginti hai. `std::next(it, k)` aur `std::advance` ke liye bhi yahi sach hai. Bounds O(log n) hain, par unke beech jo hai use ginna nahi. Ek plain `std::set` "x se neeche kitne elements hain" ka jawab O(log n) me nahi de sakta; uske liye order statistics tree chahiye, jaise `rank-on-insert` me.

Fix wahi idea hai jo hamare haath ne kiya: tally store karo, aur boxes ki jagah weights par chalo.

### Optimal

Weight se us weight ke boxes ki ginti tak ek **sorted map** rakho:

```
cnt = sorted map: weight -> boxes with that weight (always >= 1)
add x:      cnt[x] += 1
count l r:  total = 0
            for every key w from lower_bound(l) up to (not including) upper_bound(r):
                total += cnt[w]
            print total
```

Ab 2 bounds ko dekhte hain, kyunki off-by-one galtiyan yahin rehti hain. `lower_bound(l)` pehli key hai jo **kam se kam** `l` ho. Isme `l` ke barabar key shaamil hai, jo hume chahiye. `upper_bound(r)` pehli key hai jo `r` se **badi** ho. Wahan rukne se `r` ke barabar key shaamil hoti hai, jo hume bhi chahiye.

Agar hum inhe mila dein to? Maan lo hum `upper_bound(l)` se shuru karte hain. Example 1 chalao: map hai {20: 1, 50: 2}, aur line hai `count 20 50`. `upper_bound(20)` key 50 hai, to walk sirf 50 dekhta hai aur 2 print karta hai. **Lekin ye galat jawab deta hai!** 20 grams ka box [20, 50] me hai aur use ginna hai, to jawab 3 hai. Isi tarah `lower_bound(r)` par rukna theek `r` grams ke har box ko chhod deta hai, aur `count 50 50` 2 ki jagah 0 print karega.

> **Note:** Sorted container par band range [l, r] ke elements theek `[lower_bound(l), upper_bound(r))` hain. Ise aise yaad rakho: shuru "kam se kam `l`" par, ruko "`r` se zyada" par. Aadhi khuli range [l, r) ke liye rukna `lower_bound(r)` par hoga.

Ye sahi kyun hai? Hum har line ke baad 1 rule sach rakhte hain: "`cnt` ki keys theek ab tak ke boxes ke alag weights hain, aur har value un boxes ki ginti hai". Shuru me dono khaali hain. `add x` 1 value badhata hai, ya key `x` value 1 ke saath banata hai, to rule sach rehta hai. 2 bounds ke beech ki keys theek wo weights `w` hain jinke liye `l ≤ w ≤ r`, kyunki keys sorted hain. Unki values jodne se range ka har box theek ek baar ginta hai.

Ye tez kyun hai? 2 bounds dhoondhna O(log d) leta hai, jahan `d` alag weights ki ginti hai. Walk range ki har key par ek baar jaata hai, to ye zyada se zyada `d` steps leta hai, aur `d` zyada se zyada 1000 hai. 2.5 · 10^4 counts ke saath ye total zyada se zyada lagbhag 2.5 · 10^7 steps hai, 1 second ke liye chhota number. Multiset har count me 2.5 · 10^4 **boxes** par chala. Map zyada se zyada 1000 **weights** par chalta hai. Poora fark yahi hai.

Ab har language ko dekhte hain, kyunki ye chapter library ko achhe se use karne ke baare me hai.

**C++: `map<int, int>`.** `cnt[x]++` ek box jodta hai. Gaayab key value 0 ke saath banti hai aur phir 1 ho jaati hai, jo add ke liye bilkul sahi hai. Count ek seedha loop hai:

```cpp
for (auto it = cnt.lower_bound(l), stop = cnt.upper_bound(r); it != stop; ++it)
    total += it->second;
```

Hum `stop` loop se pehle ek baar nikaalte hain. Loop ki condition me `it->first <= r` compare karna bhi chalta hai.

**Java: `TreeMap<Integer, Integer>`.** `cnt.merge(x, 1, Integer::sum)` ek box jodta hai. Count ke liye hum map ka ek view use karte hain: `cnt.subMap(l, true, r, true)`. 2 `true` flags kehte hain "`l` shaamil karo" aur "`r` shaamil karo". View kuch copy nahi karta; uske `values()` par chalna asli tree par kam se kam `l` wali pehli key se zyada se zyada `r` wali aakhri key tak chalna hai.

> **Note:** Java ka chhota roop `subMap(l, r)` 2 arguments ke saath [l, r) hai: ye key `r` ko **chhod deta hai**. Ye `lower_bound(r)` par rukne ka Java roop hai. Band range ke liye hamesha 4-argument wala roop `subMap(l, true, r, true)` likho. Yahi flags `headMap(r, true)`, `tailMap(l, true)` aur `TreeSet.subSet` par bhi hain.

View me `size()` method bhi hai, aur ye sochna lalchata hai ki wo muft hai. `TreeMap` view par `size()` view par chal kar ginta hai, bilkul `std::distance` ki tarah. Yahan hume values ka sum waise bhi chahiye, to chalna hi wo hai jo hume chahiye.

**Python: 2 parallel lists.** Python me built-in sorted map nahi hai. Reference `keys` rakhta hai, alag weights ki sorted list, aur `cnts`, jahan `cnts[j]` `keys[j]` weight wale boxes ki ginti hai. Naya weight dono lists me us position par insert hota hai jo `bisect_left` deta hai. `bisect_left(keys, l)` kam se kam `l` wali pehli key hai, `lower_bound` ki tarah, aur `bisect_right(keys, r)` `r` se badi pehli key hai, `upper_bound` ki tarah. Jawab `sum(cnts[a:b])` hai, jo zyada se zyada 1000 numbers par C ki speed se chalta hai. List ke beech me insert karne se baad ke items khisakte hain, par ye zyada se zyada 1000 baar hota hai.

**JavaScript: wahi 2 arrays.** Haath se likha binary search dono bounds deta hai, aur ek loop unke beech ke counts jodta hai.

**C: pehle sort.** C me sorted map nahi hai. C reference pehle saari lines padhta hai, alag weights ek baar sort karta hai, aur counts us sorted order me ek array me rakhta hai. Count 2 binary searches use karta hai aur unke beech ke counts jodta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `add` gaayab key count 1 ke saath banata hai, aur maujood key ko 1 badhata hai?
- Kya walk `lower_bound(l)` se shuru hota hai, taaki `l` ke barabar key gine?
- Kya walk `upper_bound(r)` par rukta hai, taaki `r` ke barabar key gine?
- Java me, kya ye 4-argument wala `subMap(l, true, r, true)` hai?
- Kya bina keys wali range ka count 0 print karta hai?
- Kya har jawab 1 output string me judta hai jo ek baar print hoti hai?

[[code-tabs]]

C++ aur Java loops pehle operation ka shabd padhte hain. `add` 1 number padhta hai aur 1 count badhata hai. `count` 2 numbers padhta hai, range ki keys par chalta hai aur unke counts jodta hai. C++ jawab 1 `cout` ke liye 1 `string` me jama karta hai, aur Java `BufferedReader` se lines padhta hai aur unhe `StringBuilder` me jama karta hai. Python version 2 lists rakhta hai, aur har jawab list `out` me jaata hai, jo aakhir me join hoti hai.

## Jaancho aur seekho

Chalo Python reference ko Example 1 par chalaate hain aur har line ke baad 2 lists dekhte hain.

[[visual:range-dry-run]]

Line 1 50 jodti hai, to `keys` [50] hai aur `cnts` [1]. Line 2 20 jodti hai, jo aage jaata hai: [20, 50] aur [1, 1]. Line 3 ek aur 50 jodti hai; keys nahi badalti, aur `cnts` [1, 2] ban jaata hai. Line 4 [20, 50] ginti hai: `bisect_left` 0 deta hai aur `bisect_right` 2, to hum `cnts[0:2]` jodte hain aur 3 print karte hain. Line 5 [21, 49] ginti hai: dono searches 1 deti hain, slice khaali hai, aur hum 0 print karte hain. Line 6 [50, 50] ginti hai: searches 1 aur 2 deti hain, aur hum 2 print karte hain. Line 7 35 ko 20 aur 50 ke beech jodti hai: keys [20, 35, 50] aur counts [1, 1, 2]. Line 8 sab ginti hai aur 4 print karti hai. Line 9 [36, 60] ginti hai: searches 2 aur 3 deti hain, aur hum 2 print karte hain. Output hai 3, 0, 2, 4, 2.

**Time complexity:** worst case me O(q · (log d + d)), jahan `d ≤ 1000` alag weights ki ginti hai. `add` O(log d) leta hai. `count` bounds ke liye O(log d) plus range ki har key ka 1 step leta hai. `q = 5 · 10^4` ke saath ye zyada se zyada lagbhag 2.5 · 10^7 steps hai.

**Space complexity:** map ke liye O(d), zyada se zyada 1000 keys, chahe kitne bhi boxes aayein.

Dilchasp observations:

- **Tally store karo, keys par chalo.** Multiset me har box ka 1 node hai; value se count tak ke map me har alag value ka 1 node. Jab values bahut repeat hon, to map bahut chhota aur chalne me bahut tez hai.
- **Sire dhoondhna sasta hai, unke beech ginna nahi.** `set`, `multiset`, `map`, `TreeSet` aur `TreeMap` me bounds O(log n) hain, par `distance` aur view ka `size()` O(k) hain.
- **Band ranges ka 1 rule:** shuru "kam se kam `l`" par, ruko "`r` se zyada" par.

Humne kaise test kiya:

- Brute force, jo har box ek list me rakhta hai, ne har chhota test jaancha.
- 1 se 12 tak ke weights wale tests range ke siron ko baar-baar asli weights par giraate hain, jo dono off-by-one galtiyon aur 2-argument wale `subMap` ko pakadta hai.
- Sirf 3 weights aur har ek ke kai boxes wale tests jaanchte hain ki tallies judti hain, keys ginti nahi.
- Jo tests 1000 weights par 2.5 · 10^4 boxes jodte hain aur phir 2.5 · 10^4 chaude counts poochhte hain, wo multiset par `std::distance` ko pakadte hain.
- 10^6 ke paas ke tests sabse bade weights aur ranges jaanchte hain.

Aam galtiyan:

- Multiset par `std::distance` se, ya Java view ke `size()` se ginna, aur har box par chalna.
- `upper_bound(l)` se shuru karna aur theek `l` grams ke boxes kho dena.
- `lower_bound(r)` par rukna, ya Java ka 2-argument `subMap(l, r)` use karna, aur theek `r` grams ke boxes kho dena.
- Weights ko bina counts ke set me rakhna.

Is chapter ki related problems: `price-update-board` (ek sorted set jiski entries price badalne par khisakti hain) aur `rank-on-insert` (O(log n) me kisi value se neeche ke elements ginna).

Interview follow-ups:

- **Agar 5 · 10^4 tak alag weights aa sakte to?** Tab 1 walk 5 · 10^4 steps le sakta hai aur map bahut dheema hai. Pehle saari lines padho, alag weights sort karo, aur unki positions par ek Fenwick tree rakho: add ek point update hai, count 2 prefix sums. Har line O(log q) leti hai.
- **Agar line `add x c` ho, yaani ek saath `c` boxes, aur `c` 10^9 tak?** Tab `cnt[x] += c`, aur total lagbhag 5 · 10^4 · 10^9 = 5 · 10^13 tak pahunch sakta hai, 2^31 - 1 = 2147483647 se bahut upar. Map ki values aur total C++ me `long long` aur Java me `long` hone chahiye.
- **Agar boxes ja bhi sakein to?** Count ghatao, aur 0 hone par key erase karo, taaki walk kabhi khaali weights par na jaaye.
- **Agar count sirf kam se kam `l` grams ke boxes maange to?** `lower_bound(l)` se `end()` tak chalo, ya Java me `tailMap(l, true)` use karo.

**Revision card:** bahut values, unme se kam alag, aur "[l, r] me kitni values hain": sorted map value → count (C++ `map<int, int>`, Java `TreeMap`) rakho aur `lower_bound(l)` se `upper_bound(r)` tak ke counts jodo (Java: `subMap(l, true, r, true)`). Har count zyada se zyada alag values ki ginti jitna chalta hai. Multiset par kabhi `std::distance` se mat gino; wo har element par chalta hai.

**Range ke sire dhoondhna O(log n) hai; unke beech jo hai uska har element 1 step leta hai, isliye elements kam rakho.**
