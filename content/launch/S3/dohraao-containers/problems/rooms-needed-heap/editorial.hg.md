## Samasya

**`n` meetings, har ek second `s` se second `e` tak (jo meeting `t` par khatam ho wo `t` par shuru hone wali meeting ke liye room khaali kar deti hai). Rooms ke number 1, 2, 3, … hain, aur har meeting, start ke order me li gayi, apne start par khaali sabse chhote number wala room leti hai. Print karo kitne rooms use hue, aur har meeting ka room.**

```
Input:
4
0 60
30 90
60 120
90 150

Output:
2
1 2 1 2
```

1st meeting room 1 leti hai. 2nd 30 par shuru hoti hai, jab room 1 busy hai, to wo room 2 leti hai. 3rd 60 par shuru hoti hai, theek usi second jab 1st khatam hoti hai, to room 1 phir khaali hai. 4th 90 par shuru hoti hai, jab 2nd khatam hoti hai, aur room 2 leti hai. 2 rooms kaafi hain.

## Samasya samjho

Ye revision problem hai, to statement kisi container ka naam nahi leta. Chalo ise dheere padhte hain aur har niyam pakka karte hain.

Statement ko tod kar dekho:

- **Meeting apna room `s` se `e` tak rakhti hai, `e` ko chhod kar.** To meeting `[0, 60)` aur meeting `[60, 120)` kabhi overlap nahi karti. Wo ek room share kar sakti hain.
- **Meetings start ke order me li jaati hain.** Barabar starts par, input me pehle aane wali 1 pehle jaati hai.
- **Meeting apne start par khaali sabse chhote number wala room leti hai.** Room numbers 1, 2, 3, aur aage, bina ant ke. To naya number sirf tab use hota hai jab ab tak use hua har room busy ho.
- **Use hue rooms ki ginti diya gaya sabse bada room number hai.**
- **Rooms input order me print hote hain,** us order me nahi jisme hum meetings process karte hain.

Hal pata nahi, par dhaancha pata hai:

```
sort meetings by start -> for each: free the rooms whose meeting has ended -> give the lowest free room
print the number of rooms, then the rooms in input order
```

> **Note:** Meetings ko start ke order me lena aur khaali room ho to hamesha use dena, sabse kam rooms deta hai. Kisi bhi pal, use me rooms theek wahi meetings hain jo tab chal rahi hain. Naya room sirf tab khulta hai jab har khula room ek chalti meeting rakhta hai, to us second utni meetings overlap karti hain, aur koi bhi plan usse kam rooms use nahi kar sakta.

### Input ke sawaal

- Kitni meetings? **1 se 5 · 10^4 tak.**
- Times kitne bade? **0 se 10^6 seconds tak, `s < e` ke saath.** Hum times compare karte hain aur kabhi jodte nahi, to `int` safe hai.
- Kya input sorted hai? **Nahi.** Meetings kisi bhi order me aa sakti hain, aur bahut si same second par shuru ho sakti hain.

### Output ke sawaal

- Line 1: use hue rooms ki ginti.
- Line 2: `n` room numbers, meeting 1 ka room, meeting 2 ka, aur aage, input order me.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se karte hain.

**Example 1:** upar wala sample → `2`, phir `1 2 1 2`.

**Kyun ye example?** Har reuse theek usi second hota hai jab meeting khatam hoti hai: room 1 60 par khaali hota hai aur 60 par liya jaata hai. Jo program end time ko abhi bhi busy maane, wo 3rd room kholta hai aur `3` print karta hai.

**Example 2:** `[0, 100)`, `[0, 10)`, `[0, 10)`, `[20, 30)`, `[25, 35)` → `3`, phir `1 2 3 2 3`.

**Kyun ye example?** Second 20 par rooms 2 aur 3 dono khaali hain, aur meeting ko room 2 lena hai, chhota wala. 25 par sirf room 3 khaali hai. Lambi meeting ke saath room 1 poore samay busy rehta hai. Jo program sirf *sabse baad me* khatam hone wala room check kare, wo room 1 dekhta hai, abhi bhi busy, aur galti se naye rooms kholta hai.

**Example 3:** `[50, 60)`, `[10, 20)`, `[20, 50)` → `1`, phir `1 1 1`.

**Kyun ye example?** Input time ke order me nahi hai. Start se sort karne par meetings ek chain banati hain: 10 se 20, 20 se 50, 50 se 60. 1 room kaafi hai. Output phir bhi input order me hai.

Hamare haathon ne kya kiya? Hum meetings par start time ke hisaab se chale. Har start par humne 2 sawaal pooche. 1st: "kaunse busy rooms ab tak khatam ho gaye?" Humne **sabse pehle** khatam hone wala room pehle dekha, kyunki agar wo bhi abhi busy hai, to baaki sab bhi hain. 2nd: "khaali rooms me **sabse chhota** number kiska hai?"

Observations:

- Hume meetings start se sorted chahiye, ek baar.
- Busy rooms me hume hamesha wo 1 chahiye jo **sabse pehle** khatam ho.
- Khaali rooms me hume hamesha **sabse chhota** number chahiye.
- Dono hain "mujhe sabse chhota do, baar baar, jab cheezein aati jaati rahein". Wo min-heap hai, 2 baar.

### Kaunsa auzaar aur kyun

Chalo 2 sawaalon ke liye candidates compare karte hain.

| Tool | "who has ended by now?" | "lowest free room" | worst case here |
|---|---|---|---|
| array of room end times, scanned | O(R) per meeting | inside the same scan | about 1.25 · 10^9 checks |
| min-heap of (end, room) + min-heap of free rooms | O(log R) each | O(log R) | fast |
| min-heap of (end, room) + ordered set of free rooms | O(log R) each | O(log R) | fast |
| max-heap of (end, room) | wrong: top is the latest end | | wrong answer |

Yahan `R` rooms ki ginti hai, `n` tak.

- **Saare rooms scan karna** sabse saada sahi idea hai: har room ka end time rakho, aur har meeting ke liye rooms 1, 2, 3, … par chalo jab tak 1 khaali na mile. Par jab saari 5 · 10^4 meetings overlap karein, har walk har room check karta hai. Wo lagbhag 1.25 · 10^9 checks hain.
- **2 min-heaps** dono sawaalon ka jawab O(log R) me dete hain. Busy heap (end, room) pairs rakhta hai, sabse pehle wala end top par. Free heap room numbers rakhta hai, sabse chhota top par.
- **Ordered set** (C++ `set<int>`, Java `TreeSet<Integer>`) khaali rooms ke liye bilkul utna hi achha chalta hai: uska 1st element sabse chhota khaali room hai. Yahan heap kaafi hai, kyunki hume sirf sabse chhota hi chahiye.
- Busy rooms ke liye **max-heap** classic chook hai. Uska top wo meeting hai jo **sabse baad me** khatam hoti hai, jo galat end hai.

> **Note:** "Sabse chhota, baar baar" ke liye heap likhne se pehle bolo ki kaunsa end chahiye. C++ `priority_queue` default me max-heap hai, aur min-heap ke liye `greater<>` chahiye. Java `PriorityQueue` default me min-heap hai. Python `heapq` hamesha min-heap hai.

### Brute force

Pehle kuch aisa jo pakka sahi ho. Meetings start se sort karo. Ek list `ends` rakho, jahan `ends[r]` batata hai ki room `r + 1` ki aakhri meeting kab khatam hoti hai. Har meeting ke liye rooms sabse chhote number se upar chalo, aur pehla wo lo jiska end start se zyada na ho. Koi khaali na ho to naya room jodo.

```
ends = empty list
for each meeting (s, e), in order of start:
    r = the first index with ends[r] <= s, or len(ends) if there is none
    if r == len(ends): append a new room
    ends[r] = e;  the meeting gets room r + 1
print len(ends), then the rooms in input order
```

Ye saaf saaf sahi hai, aur hamara `brute` chhote tests isi se check karta hai. Par har meeting saare `R` rooms par chal sakti hai. Saari overlap karti 5 · 10^4 meetings ke saath ye lagbhag 1.25 · 10^9 checks hain. Hamara `wrong-scan-rooms` theek yahi karta hai aur apni limit se bahut aage chalta hai.

### Optimal

2 min-heaps use karo:

```
sort the meeting numbers by start (equal starts keep input order)
busy = min-heap of (end, room);  free = min-heap of room numbers;  opened = 0
for each meeting i in that order:
    while busy is not empty and top(busy).end <= s[i]: move top(busy).room into free
    if free is not empty: r = pop(free)  else: opened += 1; r = opened
    room[i] = r;  push (e[i], r) into busy
print opened, then room[0..n-1]
```

Ye sahi kyun hai? Meeting `i` rakhne se pehle loop har wo room jiski meeting `s[i]` par ya usse pehle khatam hui, `busy` se `free` me le jaata hai. Ye top par pehle aise room par rukta hai jo abhi chal raha hai. Kyunki `busy` end time par min-heap hai, us top ke neeche har room aur baad me khatam hota hai, to wo bhi abhi chal raha hai. Loop ke baad `free` me theek wahi rooms hain jo `s[i]` par khaali hain, aur `busy` me theek busy wale. `free` pop karne se sabse chhota khaali room milta hai, jo niyam maangta hai. Agar koi nahi, to ab tak use hua har room busy hai, to sabse chhota khaali room agla naya number hai, `opened + 1`.

Pehle khaali hua room `free` me tab tak rehta hai jab tak koi use le na le. Ye theek hai: room ek baar khaali ho jaaye, to dobara diye jaane tak khaali hi rehta hai.

Har meeting `busy` me ek baar push hoti hai aur usse zyada se zyada ek baar pop. Har room number `free` me har us meeting ke liye zyada se zyada ek baar aata hai jisne use use kiya, aur har us meeting ke liye zyada se zyada ek baar nikalta hai jo use leti hai. To poora loop O(n log n) hai, plus O(n log n) sort.

Ab lalchaane wala galat mod. "Meeting `s` se `e` tak chalti hai" ko closed interval padho aur loop ka test `top(busy).end < s[i]` likho. Ise Example 1 par chalao. 3rd meeting 60 par shuru hoti hai, aur room 1 ki meeting 60 par khatam hoti hai. Kya 60 < 60? Nahi, to room 1 "busy" rehta hai, aur program room 3 kholta hai. **Lekin ye galat jawab deta hai!** Jawab 2 rooms hai, `1 2 1 2`. Program 3 rooms print karta hai. Statement kehta hai ki pehli meeting khatam hone wale second par hi room khaali hai, to test `<=` hona chahiye.

2nd galat mod heap ka default hai. C++ me `priority_queue<pair<int, int>> busy;` natural lagta hai. Example 2 ise ke saath chalao. Second 20 par busy rooms 100, 10 aur 10 par khatam hote hain. Max-heap ka top (100, 1) hai, wo meeting jo **sabse baad me** khatam hoti hai. 100 20 se zyada hai, to loop kuch khaali nahi karta, jabki rooms 2 aur 3 khaali hain. Program room 4 aur phir room 5 kholta hai. Fix hai `priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>>`, ya C++14 se `greater<>`.

Ab har language ko dekhte hain.

**C++.** Dono heaps ko `greater<>` chahiye: `busy` `pair<int, int>` (end, room) rakhta hai, aur pairs pehle end se compare hote hain, jo hume chahiye. `freeRooms` `int` rakhta hai. `top()` padhta hai, `pop()` hataata hai aur `void` lautata hai, to pop karne se pehle top padh lo. Khaali heap par `top()` kabhi mat bulao: dono loops pehle `empty()` check karte hain. Meeting numbers ko start se sort karne aur barabar starts par input order rakhne ke liye index array par `stable_sort` use karo (ya pairs `(s, i)` sort karo). Reference `ios::sync_with_stdio(false)` ke baad `cin` se padhta hai aur output 1 `string` me banata hai.

**Java.** `PriorityQueue` default me min-heap hai. `busy` ke liye hum `int[]{end, room}` rakhte hain aur comparator `(a, b) -> Integer.compare(a[0], b[0])` dete hain. Khaali rooms ke liye plain `PriorityQueue<Integer>` pehle se min-heap hai. Khaali queue par `peek()` aur `poll()` `null` lautate hain, aur us `null` ko `int` me unbox karna `NullPointerException` phenkta hai, to pehle `isEmpty()` check karo. Meeting numbers sort karne ke liye reference `Integer[]` ko `Arrays.sort` aur ek comparator ke saath use karta hai. Objects ke liye `Arrays.sort` stable hai, to barabar starts input order rakhte hain. Comparator ko `s[a] - s[b]` mat likho: yahan sanyog se safe hai, par values door hon to subtraction overflow karta hai, aur `Integer.compare` kabhi nahi karta.

**Python.** `heapq` plain lists par min-heap hai. Tuples `(end, room)` pehle end se compare hote hain. `sorted(range(n), key=...)` stable hai, to barabar starts input order rakhte hain.

**JavaScript aur C.** Dono me heap type nahi hai. JavaScript reference me "less" function wali ek chhoti `Heap` class hai, 2 baar use hui. Iska sort comparator number lautata hai, `S[a] - S[b] || a - b`, kabhi boolean nahi. C reference me 2 array heaps hain aur wo meeting numbers ko `qsort` se sort karta hai, ties meeting number se todte hue.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya meetings start ke order me li jaati hain, barabar starts input order me?
- Kya room tab khaali hota hai jab uska end naye start se **zyada na ho**, strictly kam nahi?
- Kya busy heap end time par **min**-heap hai?
- Kya meeting **sabse chhota** khaali room leti hai, aur naya room sirf tab kholti hai jab koi khaali na ho?
- Kya 2nd line input order me print hoti hai?
- Kya har heap ka top sirf tab padha jaata hai jab heap khaali na ho?

[[code-tabs]]

C++ aur Java code plan ko line by line follow karte hain. Wo meeting numbers ko start se sort karte hain, phir har meeting ke liye khatam hue rooms `busy` se free heap me le jaate hain, sabse chhota khaali room lete hain ya naya 1 kholte hain, aur meeting ka end `busy` me push karte hain. C++ `greater<>` ke saath 2 `priority_queue` use karta hai, aur Java 2 `PriorityQueue`, 1 end-time comparator ke saath. Python version dono heaps ke liye `heapq` use karta hai.

## Jaancho aur seekho

Chalo Python code ko ek chhote input par chalaate hain: `[0, 30)`, `[10, 20)`, `[20, 40)`, `[30, 50)`, `[15, 25)`. 2 heaps aur rooms dekho.

[[visual:rooms-dry-run]]

Start se order hai 0, 10, 15, 20, 30. 0 wali meeting room 1 kholti hai, 10 wali room 2, aur 15 wali room 3, kyunki abhi kuch khatam nahi hua. 20 par room 2 ki meeting khatam hoti hai, to room 2 khaali hokar phir liya jaata hai. 30 par room 3 (jo 25 par khatam hua) aur room 1 (jo 30 par khatam hota hai) dono khaali hote hain, aur chhota wala, room 1, liya jaata hai. Jawab 3 rooms hai, aur input order me rooms `1 2 2 1 3` hain.

**Time complexity:** O(n log n). Sorting O(n log n) hai. Har meeting har heap me zyada se zyada ek baar push aur pop hoti hai, har baar O(log n).

**Space complexity:** arrays aur 2 heaps ke liye O(n).

Dilchasp baatein:

- **Start time wala greedy optimal hai.** Naya room sirf tab khulta hai jab har khula room ek chalti meeting rakhta hai, to rooms ki ginti ek hi pal me chal rahi meetings ki sabse badi ginti ke barabar hai.
- **Half-open intervals touching case tay karte hain.** Example 1 me `<=` aur `<` hi 2 aur 3 rooms ka poora farq hai.
- **Dono heaps min-heaps hone chahiye.** 1 "kaun pehle khatam hota hai" ke liye, 1 "sabse chhota number" ke liye. C++ ka default 1st ko tod deta.
- **Khaali rooms ke liye heap kaafi hai,** kyunki hum hamesha sabse chhota hi lete hain. Ordered set bhi chalta, aur tab zaroori hota jab hume, maan lo, kisi number se upar ka sabse chhota khaali room chahiye hota.

Humne kaise test kiya:

- Brute force ne, jo har meeting ke liye rooms order me chalta hai, har chhota test check kiya.
- Back-to-back meetings wale tests closed-interval wali galti pakadte hain.
- Chhoti meetings ke saath ek lambi meeting wale tests max-heap wali galti pakadte hain, kyunki lambi wali top par baithkar freeing loop rok deti hai.
- Jin tests me saari 5 · 10^4 meetings overlap karti hain, wo room-scanning program ko uski limit se bahut aage le jaate hain.
- Bahut barabar starts aur unsorted input wale tests processing order aur output order check karte hain.

Aam galtiyan:

- Meeting ko uske end second par busy maanna.
- End times ke liye `greater<>` ke bina C++ `priority_queue` use karna.
- Start se sort karna bhoolna, ya sort karte waqt input order kho dena.
- Rooms ko input order ki jagah processing order me print karna.
- Khaali heap par `top()` ya `peek()` bulana.
- Chhote number wala room khaali hone par bhi naya room kholna.

Is chapter ke related problems: `min-first-dispatch` (ek aur min-heap jo sabse chhota pehle dena chahiye) aur `nearest-free-desk` (kai khaali jagahon me se sahi jagah dena).

Interview follow-ups:

- **Agar sirf rooms ki ginti poochi jaaye to?** Starts aur ends alag alag sort karo aur sweep karo: har start par +1, har end par −1, same second par ends starts se pehle. Sabse bada running total jawab hai.
- **Agar har room ko meeting ke baad `g` seconds safai chahiye to?** `busy` me `(e, room)` ki jagah `(e + g, room)` push karo. Aur kuch nahi badalta.
- **Agar times 10^18 tak ho sakein to?** Plan wahi hai, par times ko C++ me `long long` aur Java me `long` chahiye. JavaScript me 10^18 2^53 se aage hai, to `BigInt` use karo ya times ko barabar lambai ki strings ki tarah compare karo.

**Revision card:** "sabse kam rooms, sabse chhota khaali room pehle" ke liye start se sort karo aur 2 min-heaps rakho: busy (end, room) aur khaali room numbers. Har meeting se pehle `end <= s` wala har busy room free me pop karo; sabse chhota khaali room lo ya `opened + 1` kholo. C++ me dono heaps par `greater<>` chahiye, Java ka `PriorityQueue` pehle se min-heap hai, Python `heapq` hamesha hai. `[s, e)` ka matlab hai ki `t` par khatam hone wala room `t` par khaali hai: `<=` se test karo.

**Ek line likhne se pehle bolo ki heap ka kaunsa end chahiye, aur ki end second busy hai ya nahi.**
