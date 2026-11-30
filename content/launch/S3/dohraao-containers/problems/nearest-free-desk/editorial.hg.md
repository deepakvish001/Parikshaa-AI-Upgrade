## Samasya

**Desks 1 se `n` tak free (`.`) ya taken (`#`) hain. `take d` aur `free d` jaise aayein waise chalao, aur har `near x` ke liye `x` ke sabse paas wali free desk print karo, tie par chhoti desk, ya koi desk free na ho to `NONE`.**

```
Input:
10 9
...###....
near 5
near 6
take 3
near 5
free 5
near 6
near 9
take 9
near 9

Output:
3
7
7
5
9
8
```

Shuru me desks 4, 5 aur 6 taken hain. `near 5` ke liye desks 3 aur 7 dono 2 door hain, to chhoti desk 3 jeetti hai. `near 6` ke liye desk 7 sirf 1 door hai. Desk 3 taken hone ke baad `near 5` ko desk 2 distance 3 par aur desk 7 distance 2 par milti hai, to 7. Desk 5 free hone ke baad `near 6` ke paas desks 5 aur 7 hain, dono 1 door: 5. Desk 9 free hai, to `near 9` khud 9 print karta hai. Desk 9 taken hone ke baad desks 8 aur 10 me tie hai, aur 8 jeetti hai.

## Samasya samjho

Ye ek revision problem hai, isliye statement kisi container ka naam nahi leta. Chalo ise dheere padhte hain aur likhte hain ki hamare data ko kya jawab dena hai.

Statement ko tod kar dekho:

- **Har desk 2 me se 1 state me hai.** Free ya taken. Subah ki sheet har desk ki state deti hai, aur `take` aur `free` ek baar me 1 desk badalte hain.
- **`take` aur `free` kuch na bhi karein.** Pehle se taken desk ko take karna, ya pehle se free desk ko free karna, kuch nahi badalta.
- **Desk dobara free ho sakti hai.** Jo desk taken thi wo wapas aa sakti hai. To free desks ka set din bhar badhta aur ghatta hai.
- **`near x` sirf dekhta hai.** Ye ek desk print karta hai par use leta nahi. Sirf `take` leta hai.
- **Sabse paas matlab sabse chhota `|d − x|`.** Agar `x` khud free hai, to jawab `x` hai, distance 0 par.
- **Tie chhote desk number ko jaata hai.**
- **`NONE` sirf tab jab ek bhi desk free na ho.**

Hal pata nahi, par dhaancha pata hai:

```
read the sheet -> for each line: change 1 desk, or find the nearest free desk -> print the answers
```

> **Note:** Sawaal hamesha **free** desks ke baare me hai. To container me free desks honi chahiye, taken nahi. Tab "`x` ke sabse paas wali free desk" ban jaata hai "mere set ka `x` ke sabse paas wala element", jiska jawab sorted set seedhe deta hai. Agar tum taken desks rakho, to tumhe unke aas-paas gap dhoondhna padega, aur wo kaafi mushkil hai.

### Input ke sawaal

- Kitni desks? **1 se 10^5 tak.**
- Kitni lines? **1 se 6 · 10^4 tak**, aur unme se kam se kam 1 `near` hai.
- Kya har desk number valid hai? **Haan**, 1 se `n` tak, teeno 3 commands ke liye.

### Output ke sawaal

- Kitni lines? **Har `near` ki 1**, usi order me.
- Kya print hota hai? **Ek desk number**, ya shabd `NONE`.

Ab kaam pata hai. Chalo tool chunte hain aur hal dhoondhte hain.

## Hal tak pahuncho

**Kaunsa tool, aur kyun.** Pehle operations likho: desk ko free mark karo, desk ko taken mark karo, aur `x` se theek neeche wali free desk aur `x` se theek upar wali free desk dhoondho. Ab 4 containers parakhte hain.

- **Har desk ka ek flag (`vector<bool>`, `boolean[]`).** Mark karna O(1) hai. Par sabse paas wali free desk ke liye `x` se bahar ki taraf chalna padta hai, ek baar me 1 desk, jab tak free na mile. Agar lagbhag har desk taken hai, to ye chalna har `near` ke liye O(n) hai.
- **Free desks ka hash set (`unordered_set`, `HashSet`).** Add aur remove average me O(1) hain, aur "kya desk `x` free hai?" O(1) hai. Par hash set ka koi order nahi. Wo "`x` se upar agli free desk" nahi bata sakta, to hum wapas `x`, `x − 1`, `x + 1`, aur aage try karne par aa jaate hain.
- **Free desks ka min-heap (`priority_queue`, `PriorityQueue`).** Ye sabse chhoti free desk deta hai, jo sirf tab sahi hai jab `x` 1 ho. Ye "`x` ke sabse paas" ka jawab nahi de sakta, aur heap ke beech se desk hatana support nahi hota. Rejected.
- **Free desks ka ordered set (C++ `set<int>`, Java `TreeSet<Integer>`).** Add aur remove O(log n) hain. Aur ye bilkul hamara sawaal hal karta hai: "kam se kam `x` wali sabse chhoti free desk" aur "zyada se zyada `x` wali sabse badi free desk", har ek O(log n) me.

Ordered set jeetta hai. 4 me se sirf yahi apne padosi jaanta hai.

> **Note:** Hash set uthane se pehle poochho "kya mujhe order chahiye?". Hash containers "kya ye hai?" ka jawab bahut tez dete hain, par "upar wala agla" ke baare me kuch nahi jaante. "Nearest", "next", "kam se kam me sabse chhota" ya "zyada se zyada me sabse bada" wale har sawaal ko sorted container chahiye.

Chalo kuch chhote cases haath se hal karte hain aur dekhte hain hamare haath kya karte hain.

**Example 1:** sheet `...###....` aur upar ki 9 lines → `3 7 7 5 9 8`.

**Kyun ye example?** Isme 3 ties hain (`near 5`, 2nd `near 6` aur aakhri `near 9` par), aur har ek chhoti desk ko jaana chahiye. Ye ek taken desk ko free karta hai, to `near 6` ka jawab 7 se 5 par chala jaata hai. Aur ye ek free desk ke baare me poochhta hai, jo khud ko print kare.

**Example 2:** sheet `###..`, phir `near 1`, `take 4`, `take 5`, `near 3`, `free 1`, `near 5` → `4 NONE 1`.

**Kyun ye example?** `near 1` ke liye 1 se neeche koi free desk nahi, to sirf upar wala padosi hai. Aakhir ke `near 5` ke liye sirf desk 1 free hai, to sirf neeche wala padosi hai. Beech me har desk taken hai aur jawab `NONE` hai. Jo program maan le ki dono padosi hamesha hote hain, wo yahan fail hota hai.

**Example 3:** sheet `.#.`, phir `take 2`, `free 3`, `near 2`, `free 2`, `near 3`, `take 1`, `take 3`, `near 1` → `1 3 2`.

**Kyun ye example?** `take 2` aur `free 3` kuch nahi badalte: desk 2 pehle se taken hai, aur desk 3 pehle se free. `near 2` desks 1 aur 3 ke beech tie hai, to 1. Aakhir me sirf desk 2 free hai, aur `near 1` ko use upar dhoondhna hai.

Example 1 me `near 5` ke liye hamare haathon ne kya kiya? Humne har desk check nahi ki. Humne free desks ko order me dekha, 1 2 3 7 8 9 10, dhoondha ki 5 kahan baithega, 3 aur 7 ke beech, aur sirf un 2 ko compare kiya.

Observations:

- Maan lo `a` zyada se zyada `x` wali sabse badi free desk hai, aur `b` kam se kam `x` wali sabse chhoti free desk.
- `a` se neeche ki har free desk `x` se `a` se zyada door hai, aur `b` se upar ki har free desk `b` se zyada door. To jawab `a` ya `b` hai.
- Agar `x` free hai, to `a = b = x` aur jawab `x` hai.
- Agar unme se sirf 1 hai, wahi jawab hai. Agar dono hain, to `x − a ≤ b − x` hone par `a` print karo, warna `b`. `≤` tie ko chhoti desk ko bhejta hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hamein pakka bharosa ho. Har desk ka 1 flag rakho. Har `near x` ke liye har desk dekho aur sabse achhi free desk rakho.

```
for each near x:
    best = none
    for d in 1..n:
        if d is free and (best is none or |d - x| < |best - x|):
            best = d
    print best, or NONE
```

1 se upar ki taraf scan aur strict `<` ka matlab hai ki tie par chhoti desk pehle milti hai aur wahi rehti hai. Ye saaf sahi hai. Par ye har `near` par O(n) leta hai, to 10^5 · 6 · 10^4 = 6 · 10^9 steps tak. Bahut dheema. Ise hum chhote tests par tez solution jaanchne ke liye rakhte hain.

Ek smart dikhne wala brute `x` se bahar ki taraf chalta hai: `x` check karo, phir `x − 1` aur `x + 1`, phir `x − 2` aur `x + 2`, aur pehli free desk par ruk jao. Har distance par pehle left side check karna tie rule bhi sambhal leta hai. Jab free desks paas hon to ye tez hai. **Par worst case me ye ab bhi O(n) hai.** Agar sirf desk 1 free hai aur har `near` 10^5 ke paas wali desk ke baare me poochhe, to har walk lagbhag poori row cover karta hai. Aisi 6 · 10^4 lines ke saath ye lagbhag 6 · 10^9 checks hai, aur judge ise time limit se rok deta hai.

### Optimal

Free desks ek ordered set me rakho. Shuru me ise sheet se bharo, phir:

- `take d`: `d` ko set se hatao (agar nahi hai to kuch nahi hota).
- `free d`: `d` ko set me daalo (agar pehle se hai to kuch nahi hota).
- `near x`: agar set khaali hai, `NONE` print karo; warna 2 padosi dhoondho aur compare karo.

**C++: `set<int>` aur `lower_bound`.** `it = s.lower_bound(x)` kam se kam `x` wali sabse chhoti free desk par point karta hai, hamara `b`. Usse pehle wala element, `*prev(it)`, hamara `a` hai. 3 cases hain:

```
it = s.lower_bound(x)
if it == end():                 answer *prev(it)    (every free desk is below x)
elif it == begin() or *it == x: answer *it          (nothing below, or x is free)
else:                           compare x - *prev(it) with *it - x
```

`it == end()` hone par kabhi `*it` mat likho, aur `it == begin()` hone par kabhi `prev(it)` mat likho. Dono undefined behaviour hain. 3 cases pehle in 2 positions ko check karte hain. Yahan set khaali nahi hai, to kam se kam 1 padosi hai.

**Java: `floor` aur `ceiling` ke saath `TreeSet<Integer>`.** `s.floor(x)` zyada se zyada `x` wala sabse bada element hai, aur `s.ceiling(x)` kam se kam `x` wala sabse chhota element. Har ek `Integer` deta hai, aur wo `Integer` `null` hota hai jab aisa koi element na ho.

**Galat raasta 1: `null` ko unbox karna.** Wo `null` hi is problem ka jaal hai. Ye line dekho:

```java
int lo = s.floor(x), hi = s.ceiling(x);
```

Ye compile hoti hai. Java chupchaap har `Integer` ko `int` me unbox kar deta hai. Jab `floor(x)` `null` deta hai, to unboxing `NullPointerException` phenkta hai. Ise Example 2 par chalao: `near 1` ke liye desks 1, 2 aur 3 taken hain, to `floor(1)` `null` hai. **Lekin ye galat jawab deta hai!** Galat number bhi nahi: program 1st `near` par crash ho jaata hai, aur judge runtime error dikhata hai. Dono results `Integer` hi rakho, `null` ke liye test karo, aur sirf tab unbox karo:

```java
Integer lo = s.floor(x), hi = s.ceiling(x);
if (lo == null) best = hi;
else if (hi == null) best = lo;
else best = (x - lo <= hi - x) ? lo : hi;
```

> **Note:** Java ke methods `floor`, `ceiling`, `lower`, `higher`, `first` aur `last` objects par kaam karte hain. `floor`, `ceiling`, `lower` aur `higher` kuch na mile to `null` dete hain; `first` aur `last` khaali set par exception phenkte hain. C++ me yahi khatra `*end()` aur `prev(begin())` hai. Har padosi lookup ko "agar koi nahi hai to?" wala check chahiye.

Ab 2 aur lalchaane wale galat raaste.

**Galat raasta 2: galat tie rule.** Agar tum `≤` ki jagah `x − lo < hi − x` likho, to tie badi desk ko jaata hai. Example 1 me `near 5` ke paas desks 3 aur 7 hain, dono 2 door, aur wo code 3 ki jagah 7 print karta hai. Rule statement me hai, aur `≤` hi poora fix hai.

**Galat raasta 3: taken desks store karna.** "Kaun kahan baitha hai" store karna natural lagta hai. Par tab `near x` ko wo sabse paas wala number chahiye jo set me **nahi** hai, aur taken desks ka ordered set ye 1 step me nahi deta: tumhe taken desks ki lambi qataaron ke paar chalna padta hai. Free desks store karne se sawaal ek seedha padosi lookup ban jaata hai.

Chalo plan ko Example 2 par haath se jaanchte hain. Set {4, 5} se shuru hota hai. `near 1`: `lower_bound(1)` 4 hai aur wo `begin()` hai, to jawab 4. `take 4` aur `take 5` set khaali kar dete hain. `near 3`: set khaali hai, to `NONE`. `free 1`: set {1} hai. `near 5`: `lower_bound(5)` `end()` hai, to jawab aakhri element, 1. Ye `4 NONE 1` se milta hai.

**Python, C aur JavaScript.** In languages me built-in sorted set nahi hai. Inke references har desk ka flag aur flags par ek Fenwick tree rakhte hain. Tree kisi bhi desk tak ki free desks O(log n) me ginta hai, aur tree me neeche chalne se `r`-th free desk O(log n) me milti hai. Agar `x` se neeche `c` free desks hain aur `x` taken hai, to neeche wala padosi `c`-th free desk hai aur upar wala `(c + 1)`-th. Ye wahi `lower_bound` aur `prev` wala idea hai, haath se banaya hua.

## Code likho

Plan saaf hai to code chhota hai. Pehle sanity checks:

- Kya set me **free** desks hain, sheet ke `.` characters se bhari?
- Kya taken desk ka `take` aur free desk ka `free` kuch nahi badalte? (`set::erase`, `set::insert`, `TreeSet.remove` aur `TreeSet.add` pehle se aise hi chalte hain.)
- Kya set khaali hone par kisi lookup se pehle `NONE` print hota hai?
- C++ me kya `*it` kabhi `end()` par nahi padha jaata, aur `prev(it)` kabhi `begin()` par nahi liya jaata?
- Java me kya `floor` aur `ceiling` `Integer` hi rakhe jaate hain aur unboxing se pehle `null` ke liye test hote hain?
- Kya tie `≤` ke saath chhoti desk ko jaata hai?

[[code-tabs]]

C++ aur Java code ka loop same hai. Command aur desk padho. `take` desk ko set se hatata hai, `free` use daalta hai, aur `near` 2 padosi dhoondhta hai. C++ me `lower_bound` upar wala padosi deta hai aur `prev` neeche wala, pehle `end()` aur `begin()` cases ke saath. Java me `floor` aur `ceiling` dono dete hain, `Integer` values ki tarah jo `null` ho sakti hain. Desk numbers zyada se zyada 10^5 hain, to har distance ke liye `int` kaafi hai. Dono jawab 1 string me jama karke ek baar print karte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur free desks ko badalte dekhte hain.

[[visual:desk-dry-run]]

Sheet free desks 1 2 3 7 8 9 10 deti hai. `near 5` 3 aur 7 ke beech aata hai, tie, to 3. `near 6` phir 3 aur 7 ke beech aata hai, aur 7 zyada paas hai. `take 3` desk 3 hatata hai, to `near 5` ab 2 aur 7 ke beech aata hai, aur 7 zyada paas hai. `free 5` desk 5 wapas daalta hai. `near 6` 5 aur 7 ke beech aata hai, tie, to 5. Desk 9 free hai, to `near 9` 9 print karta hai. `take 9` use hatata hai, aur `near 9` 8 aur 10 ke beech aata hai, tie, to 8.

**Time complexity:** O(n + q log n). Sheet se set bharna O(n) hai (C++ hint ke saath `end()` par insert karta hai; Java ka `add` har baar O(log n) hai, jo bhi theek hai). Phir har line 1 add, 1 remove ya 2 lookups hai, har ek O(log n).

**Space complexity:** set ke liye O(n).

Dilchasp baatein:

- **Wahi store karo jiske baare me sawaal hai.** Sawaal free desks ka hai, to set me free desks hain.
- **Sirf `x` ke 2 padosi jeet sakte hain.** Sorted set me wo 1 lookup se aate hain: `lower_bound` aur `prev`, ya `floor` aur `ceiling`.
- **Gayab padosi normal hai, kabhi kabhi wali baat nahi.** Iske liye plan karo: C++ me `end()` aur `begin()`, Java me `null`.

Humne kaise test kiya:

- Brute force, jo har desk check karta hai, ne saare chhote tests jaanche.
- Jin tests me sirf 4 ke multiples free hain wo 2 free desks ke theek beech poochhte hain, jo badi desk ko bheja gaya tie pakadta hai.
- Jin tests me row ke 1 end par ek block taken hai wo sabse paas wali free desk sirf 1 side rakhte hain, jo Java me unbox hua `null` pakadta hai.
- Ek test jisme sirf desk 1 free hai aur har sawaal desk 10^5 ke paas hai, bahar ki taraf walk ko poori row cover karwata hai, jo O(n) scan pakadta hai.
- Jin tests me har desk taken se shuru hoti hai wo `NONE` jaanchte hain.

Aam galtiyan:

- `null` check ke bina `floor(x)` ya `ceiling(x)` ko `int` me unbox karna.
- C++ me `end()` par `*it` padhna ya `prev(begin())` call karna.
- `<` se tie badi desk ko bhejna.
- Flag array par `x` se bahar ki taraf chalna, jo har sawaal O(n) hai.
- Taken desks store karna aur gap dhoondhna.
- `near` par desk le lena, jo statement nahi karta.

Is chapter ke related problems: `token-lookup-trap` (ek aur lookup jahan result use karne se pehle gayab key sambhalni padti hai) aur `rooms-needed-heap` (ek aur revision problem jahan operations heap aur sorted set ke beech faisla karte hain).

Interview follow-ups:

- **Agar `near x` ko print ki hui desk le bhi leni ho?** Print karte hi jawab ko set se erase kar do. Baaki sab same rehta hai.
- **Agar tie badi desk ko jaana chahiye?** `≤` ki jagah `<` use karo.
- **Agar `n` 10^9 ho aur sheet na di gayi ho?** Tum har free desk list nahi kar sakte. Taken desks ek set me rakho, aur sabse paas wali free desk ke liye taken desks ki qataaron ke paar chalo; ya free ranges ko `map` me intervals ki tarah rakho.
- **Agar hamein `k` sabse paas wali free desks chahiye?** 2 padosiyon se shuru karo aur 2 iterators ke saath bahar ki taraf chalo, har baar zyada paas wala chuno, `k` baar.

**Revision card:** `x` ke sabse paas wali free desk, tie par chhoti, desks taken aur dobara free: **free** desks ek ordered set me rakho (C++ `set`, Java `TreeSet`). `lower_bound(x)` aur `prev` dekho (`end()` aur `begin()` check karo), ya `floor(x)` aur `ceiling(x)` `Integer` ki tarah (unboxing se pehle `null` check karo). `≤` se compare karo. Hash set ya flag walk padosi tez nahi dhoondh sakte.

**Free desks ke sorted set me sabse paas wali free desk `x` ke theek bagal me baithti hai, to dono taraf dekho, aur use karne se pehle check karo ki har side maujood hai.**
