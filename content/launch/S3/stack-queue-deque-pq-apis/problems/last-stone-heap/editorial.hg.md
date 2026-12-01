## Samasya

**`n` block weights diye hain; baar baar 2 sabse bhaari lo, `x ≥ y`: barabar hon to dono gaye, warna `x − y` wapas jaata hai. Aakhri weight (ya 0) aur rounds ki ginti print karo.**

```
Input:
6
3 7 2 7 1 8

Output:
0 5
```

2 sabse bhaari blocks 8 aur 7 hain, to 1 wapas jaata hai. Phir 7 aur 3 se 4 bachta hai, phir 4 aur 2 se 2, phir 2 aur 1 se 1. Ab dher me 1 aur 1 hain. Ye barabar hain, to dono chale jaate hain. Ye 5th round tha, aur koi block nahi bacha, to hum 0 aur 5 print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Round hamesha 2 sabse bhaari blocks leta hai.** Input ke pehle 2 nahi, aur 2 sabse halke bhi nahi. Har round ke baad "sabse bhaari" koi alag block ho sakta hai.
- **Barabar weights: dono gaye.** Dher 2 se chhota hota hai.
- **Alag weights: 1 block weight `x − y` ke saath wapas jaata hai.** Dher 1 se chhota hota hai, aur naya block order me kahin bhi ho sakta hai, bhaari ya halka.
- **Rounds 0 ya 1 block par rukte hain.** Har round kam se kam 1 block hataata hai, to zyada se zyada `n − 1` rounds hain.
- **Hum 2 numbers print karte hain:** aakhri weight, ya dher khaali ho to 0, aur rounds ki ginti.

Hal pata nahi, par dhaancha pata hai:

```
read the weights -> keep them in a container that gives the largest fast -> pop 2, maybe push 1 -> print
```

> **Note:** Ek weight 10^12 ho sakta hai. 32-bit `int` zyada se zyada 2147483647 rakhta hai, lagbhag 2 · 10^9, isliye har weight 64-bit number hona chahiye: C++ me `long long`, Java me `long` (ya collection me `Long`). Difference `x − y` kabhi `x` se bada nahi hota, to wo bhi fit hota hai. JavaScript me `Number` 2^53 tak, lagbhag 9 · 10^15 tak, exact hai, to wahan 10^12 safe hai.

### Input ke sawaal

- Kitne blocks? **1 se 10^5 tak.**
- Kitne bhaari? **1 se 10^12 tak.** Isko 64 bits chahiye.

### Output ke sawaal

- Weight: **0 se 10^12 tak.** Ye 0 tabhi hai jab koi block na bache.
- Rounds: **0 se `n − 1` tak.** 1 block ke saath 0 rounds hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** `3 7 2 7 1 8` → `0 5`.

**Kyun ye example?** Sabse bhaari input me pehla nahi hai. 7 ke 2 blocks hain, aur 1st wala toot-ne ke baad round 2 me 2nd 7 use hona chahiye. Har naya block (1, 4, 2, 1) order me alag jagah girta hai. Aur khel tie par khatam hota hai, to print hone wala weight 0 hai.

**Example 2:** `3000000000 1 2` → `2999999997 2`.

**Kyun ye example?** Weights 32-bit `int` ke paar hain. Sabse bhaari aur sabse halke block ka difference bhi. Jo comparator 2 weights subtract karke nateeja `int` me cast karta hai, use yahan galat sign milta hai.

**Example 3:** `6 6 6 6 6` → `6 2`.

**Kyun ye example?** Har round tie hai. 2 rounds 4 blocks hataate hain, aur 6 ka 1 block bach jaata hai, to print hone wala weight 0 nahi hai, halaanki kabhi kuch subtract nahi hua.

Example 1 me humne haath se kya kiya? Har round se pehle humne poore dher me 2 sabse bhaari blocks dhoondhe. Round 1 ke liye wo 8 aur 7 the. Phir weight 1 ka naya block dher me juda, aur round 2 ke liye humne phir dekha: 7 aur 3. Jo block abhi wapas aaya wo agli baar sabse bhaari ho sakta hai, ya sabse halka.

Observations:

- **Har round sabse bada element 2 baar maangta hai.** Aur phir shayad 1 naya element jodta hai.
- Baaki blocks ka order matter nahi karta. Hume kabhi 3rd sabse bhaari, ya sorted list nahi chahiye; sirf top chahiye.
- Jo container sabse bada element jaldi de, aur inserts ke baad bhi sahi rahe, wo **max-heap** hai. C++ aur Java me ise priority queue kehte hain.
- Zyada se zyada `n − 1` rounds hain, aur har ek zyada se zyada 3 heap operations karta hai. To heap kul lagbhag 3n operations karta hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Blocks ek plain list me rakho. Har round se pehle use sort karo, taaki 2 sabse bhaari ant me hon.

```
while the list has 2 or more blocks:
    sort the list
    x = remove the last; y = remove the last
    rounds += 1
    if x != y: append x - y
print (the last block or 0), rounds
```

Ye saaf sahi hai: sort ke baad aakhri 2 blocks 2 sabse bhaari hain. Par har sort O(n log n) leta hai, aur `n − 1` tak rounds hain. `n = 10^5` ke saath ye lagbhag 10^5 · 10^5 · 17 = 1.7 · 10^11 steps hain. Humne theek yahi C++ me, `vector<long long>` par `std::sort` ke saath, 10^5 blocks wale test par chalaya. Ye 30 seconds me khatam nahi hua. Limit 1 second hai. Hum tez hal ko chhote tests par jaanchne ke liye Python version rakhte hain.

Ab lalchaane wala galat raasta. Is chapter me priority queue hai, to Java me hum `PriorityQueue<Long> pq = new PriorityQueue<>();` likhte hain, saare weights add karte hain, aur loop chalate hain: `x = pq.poll(); y = pq.poll();`. Example 1 chalao. 1st `poll()` 1 lautata hai, 8 nahi. 2nd 2 lautata hai. To `x − y = 1 − 2 = −1`, aur weight −1 ka block dher me wapas jaata hai. **Lekin ye galat jawab deta hai!** Java ka `PriorityQueue` default me **min-heap** hai: `poll()` sabse chhota element deta hai. Hamara code har baar 2 sabse halke blocks todta hai, aur subtraction ulti disha me jaata hai. Ant tak chalao to ye `−26 5` print karta hai, ek negative weight, jo kabhi sahi nahi ho sakta.

> **Note:** 2 main languages me defaults ulte hain. C++ `priority_queue<T>` **max-heap** hai: `top()` sabse bada hai. Java `PriorityQueue<T>` **min-heap** hai: `peek()` aur `poll()` sabse chhota dete hain. Python ka `heapq` bhi min-heap hai. Koi bhi heap use karne se pehle zor se bolo ki wo kaunsa sira deta hai.

### Optimal

Saare blocks ek max-heap me rakho.

```
heap = all n weights (max-heap)
rounds = 0
while heap has 2 or more blocks:
    x = pop the top     # the heaviest
    y = pop the top     # the 2nd heaviest, so x >= y
    rounds += 1
    if x != y: push x - y
print (top of heap, or 0 if empty), rounds
```

Ye sahi kyun hai? Heap me hamesha theek dher ke blocks hain. Max-heap ka top sabse bada element hai. To 1st pop sabse bhaari block hai, aur 2nd pop baaki me sabse bhaari, jo dher ka 2nd sabse bhaari hai. Theek yahi jodi crusher leta hai, `x ≥ y` ke saath. Agar barabar hain, kuch wapas nahi jaata; warna `x − y`, jo kam se kam 1 hai, wapas jaata hai. Har round wahi karta hai jo statement kehta hai, to aakhri round ke baad heap me aakhri block hai ya kuch nahi.

Ye kitna tez hai? `n` weights se heap banana O(n) hai. Har round 2 pops aur zyada se zyada 1 push hai, har ek O(log n). Zyada se zyada `n − 1` rounds hain, to kul O(n log n) hai: `n = 10^5` ke liye lagbhag 3 · 10^5 · 17 steps.

Kya sorted container yahi kaam kar sakta hai? Haan. C++ `multiset<long long>` ya weight se count wala Java `TreeMap` blocks sorted rakhta hai, aur uska aakhri element sabse bhaari hai. Har round aakhri element 2 baar erase karta aur 1 insert, sab O(log n). To ye bhi O(n log n) hai. Par ye zaroorat se zyada kaam karta hai: ye poora dher order me rakhta hai, jabki hum sirf top maangte hain. Heap uske liye bas utna order rakhta hai. Ye 1 seedhe array me rehta hai, isliye kam memory leta hai aur asal me tez hai. Jab sirf sabse bada (ya sirf sabse chhota) element matter kare, to pehle heap uthao.

Chalo "zyada se zyada `n − 1` rounds" wala daava bhi examples par jaanchte hain. Example 1 me 6 blocks aur 5 rounds hain: 4 rounds jo har ek 1 block hataate hain, aur 1 tie jo 2 hataata hai. Example 3 me 5 blocks aur sirf 2 rounds hain, kyunki dono tie hain. Har round 1 ya 2 blocks hataata hai, to rounds ki ginti `n / 2` aur `n − 1` ke beech hai. Isse ye bhi pata chalta hai ki heap kabhi badhta nahi: sirf ghatta hai.

Ab har language ko dhyaan se dekhte hain, kyunki ye chapter library ko achhe se use karne ke baare me hai.

**C++: `priority_queue<long long>`.** Yahan default theek wahi hai jo hume chahiye: max-heap. Reference ise seedha vector se banata hai, `priority_queue<long long> pq(w.begin(), w.end());`, jo O(n) me chalta hai, `n` pushes se tez. Phir har round 2 steps me padhta aur hataata hai, kyunki `pop()` `void` lautata hai:

```
long long x = pq.top();   // read the heaviest
pq.pop();                 // then remove it
```

Khaali heap par `top()` bulana undefined behaviour hai. Loop condition `pq.size() >= 2` dono pops ko safe banati hai. Ant me `pq.empty()` tay karta hai ki `pq.top()` print ho ya 0. Type par dhyaan do: `priority_queue<int>` compile ho jaayega aur 10^12 galat padhega, isliye element type `long long` hona chahiye.

**Java: `Collections.reverseOrder()` ke saath `PriorityQueue<Long>`.** Max-heap paane ke liye reference ek comparator deta hai jo natural order ulta karta hai: `new PriorityQueue<>(Collections.reverseOrder())`. Ab `poll()` sabse bhaari block hata kar lautata hai, aur `peek()` use padhta hai. Khaali queue par dono `null` lautate hain, aur us `null` ko `long` me unbox karna `NullPointerException` phenkta hai. Loop condition `pq.size() >= 2` hume usse door rakhti hai, aur ant me `pq.isEmpty() ? 0 : pq.peek()` use hota hai.

Bahut log max-heap comparator haath se `(a, b) -> b - a` likhte hain. `Long` values ke saath ye compile nahi hota: `b - a` ek `long` hai, aur comparator ko `int` lautana hota hai. To wo cast jodte hain: `(a, b) -> (int) (b - a)`. Example 2 dekho. Heap 3000000000 aur 1 compare karta hai. Difference 2999999999 hai. `int` me cast karne par sirf neeche ke 32 bits bachte hain: `2999999999 − 4294967296 = −1294967297`. Sign palat gaya. Ab heap maanta hai ki uske order me 1 3000000000 se "bada" hai, to top galat hai. Example 2 me ye program galat jodiyan leta hai aur `−2999999999 2` print karta hai. Ilaaj hai compare karo, subtract nahi: `Collections.reverseOrder()`, ya `(a, b) -> Long.compare(b, a)`.

> **Note:** Yahi jaal ±2 · 10^9 ke paas wale `int` weights ke saath bhi hai: `(a, b) -> b - a` wahan bhi overflow hota hai. Hamare weights positive hain, to 2 · 10^9 tak ki `int` values ke liye difference phir bhi fit hota. Yahan `int` me cast todta hai, kyunki weights 2^31 ke paar jaate hain. `Integer.compare` aur `Long.compare` hamesha safe hain.

**Python: negate kiye weights ke saath `heapq`.** `heapq` sirf min-heap deta hai. Aam trick hai har weight ko uske negative ki tarah rakhna. Tab sabse chhota rakha number sabse bhaari block hai. Reference `h` me har weight negate karke banata hai, ek baar O(n) me `heapify(h)` bulata hai, aur har pop hui value ko minus se wapas palat-ta hai: `x = -heappop(h)`. Ye `-(x - y)` push karta hai. Dry run me tum heap me negative numbers dekhoge; wajah yahi hai.

**C aur JavaScript: chhota binary max-heap.** Dono languages me priority queue nahi hai. Dono references weights ko binary heap ki tarah bichhe array me rakhte hain: slot `c` ke bachche `2c + 1` aur `2c + 2` hain, aur har parent apne bachchon jitna bhaari ya zyada hai. Ye ise O(n) me banate hain, beech se root tak sift down karke. Push naye weight ko upar swap karta hai; pop aakhri weight ko root par laata hai aur neeche swap karta hai. C `long long` use karta hai; JavaScript `Float64Array`, jo 2^53 tak ka har integer exact rakhta hai.

## Code likho

Agar plan saaf hai to code chhota hai. Pehle sanity checks:

- Kya heap **max**-heap hai: C++ me default, Java me `reverseOrder()`, Python me negate ki values?
- Kya weights 64-bit hain: `long long`, `long` / `Long`?
- Kya comparator subtract ki jagah compare karta hai?
- Kya loop sirf tab chalta hai jab 2 ya zyada blocks bache hon, taaki dono pops safe hon?
- Jab heap khaali khatam ho, kya 0 print hota hai?
- Kya `x − y` sirf tab push hota hai jab wo 0 na ho?

[[code-tabs]]

C++ aur Java code ke wahi 3 hisse hain: padho, rounds chalao, print karo. C++ me reader poora input 1 `fread` se leta hai aur har weight `long long` me banata hai; heap vector se 1 step me banta hai. Java me `DataInputStream` bytes padhta hai aur har weight `long` me banata hai, jo queue me jaate waqt `Long` me box hota hai. Dono ant me 1 chhoti line print karte hain, to output ki speed yahan matter nahi karti; input ki karti hai, 10^5 tak weights ke saath.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur heap dekhte hain. Python heap negate kiye weights rakhta hai, to sabse bada block sabse negative number ki tarah dikhta hai.

[[visual:crusher-dry-run]]

Round 1 8 aur 7 leta hai, aur 8 − 7 = 1 wapas jaata hai. Round 2 doosra 7 aur 3 leta hai, aur 4 wapas jaata hai. Round 3 4 aur 2 leta hai, aur 2 wapas jaata hai. Round 4 2 aur 1 leta hai, aur 1 wapas jaata hai. Round 5 1 aur 1 leta hai: ye barabar hain, to kuch wapas nahi jaata, aur heap khaali hai. Output 0 5 hai.

**Time complexity:** O(n log n). Heap banana O(n) hai; zyada se zyada `n − 1` rounds me se har ek 2 pops aur zyada se zyada 1 push karta hai, har ek O(log n).

**Space complexity:** heap ke liye O(n).

Dilchasp observations:

- **Sirf top matter karta hai.** Hum dher kabhi sort nahi karte; heap bas utna order rakhta hai jitna sabse bada dene ke liye chahiye.
- **Heap inserts ke baad bhi sahi rehta hai.** Jo block wapas aata hai wo agla sabse bhaari ho sakta hai, aur heap use poore sort ke bina dhoondh leta hai.
- **Apna default jaano.** C++ sabse bada deta hai, Java aur Python sabse chhota. Yahan galti crash nahi karti; chupchaap negative weights print karti hai.
- **Comparator `int` lautata hai; difference shayad usme na aaye.** `Long.compare` se compare karo ya `reverseOrder()` lo.

Humne kaise test kiya:

- Brute force, jo har round se pehle sort karta hai, ne har chhota test jaancha.
- Lagbhag har test Java min-heap pakadta hai, kyunki wo galat jodi todta hai.
- 1 ke paas aur 3 · 10^9 ke paas wale weights ke tests comparator `(int) (b - a)` pakadte hain.
- 10^5 blocks wale tests har round se pehle ka sort pakadte hain.
- Barabar weights ki jodiyon, akele block, 2 barabar blocks aur baaki se bahut bhaari 1 block wale tests edges cover karte hain.

Aam galtiyan:

- Max-heap problem ke liye Java me `new PriorityQueue<>()`.
- Max-heap comparator ki tarah `(a, b) -> (int) (b - a)`.
- 10^12 tak ke weights ke saath C++ me `priority_queue<int>`.
- Jab sirf 1 block bacha ho tab 2 baar pop karna.
- Jab koi block na bache tab kuch print na karna, ya khaali heap ka top print karna.
- Tie ke baad 0 wapas push karna, jo baad me ek nakli round jod deta hai.

Is chapter ke related problems: `kth-largest-stream` (ek heap jo stream ki k sabse badi values rakhta hai) aur `task-priority-board` (custom order wali priority queue).

Interview follow-ups:

- **Agar tie `x` weight ka 1 block chhode, 0 blocks nahi?** Kuch nahi ki jagah `x` wapas push karo. Wahi heap ye karta hai.
- **Agar har round 2 sabse halke blocks le aur unka jod push kare?** Ab tumhe min-heap chahiye: plain Java `PriorityQueue`, ya `greater<long long>` ke saath C++. Jod bada ho sakta hai, to 64 bits aur bhi zaroori hain.
- **Kya bina simulate kiye jawab mil sakta hai?** Aasaani se nahi: kaunse blocks milte hain ye har pichhle round par nirbhar hai. O(n log n) wala heap simulation saaf raasta hai.
- **Agar `n` 10^6 ya zyada ho?** Heap phir bhi theek hai: lagbhag 6 · 10^7 steps. Ise 1-1 push karne ki jagah array se 1 step me banao, aur input tez padho; itne numbers ke saath padhna rounds se zyada time le sakta hai.
- **Agar har round me wapas jaane wala weight bhi print karna ho?** Push karte waqt `x − y` ek string me jama karo; kharcha O(n log n) plus output rehta hai.

**Revision card:** 2 sabse bhaari tab tak todo jab tak zyada se zyada 1 block bache: max-heap lo. C++ `priority_queue<long long>` default me max-heap hai; `pop()` se pehle `top()` padho. Java ko `new PriorityQueue<Long>(Collections.reverseOrder())` chahiye; default min-heap hai. Python: negate kiye weights ke saath `heapq`. 2 pop karo, 0 na ho to `x − y` push karo, rounds gino. O(n log n). Jaal: Java ka default min-heap, 2^31 ke paar comparator `(int) (b - a)`, aur har round sort karna.

**Heap se sirf uska top maango, jaano ki tumhari language default me kaunsa sira deti hai, aur weights subtract karne ki jagah compare karo.**
