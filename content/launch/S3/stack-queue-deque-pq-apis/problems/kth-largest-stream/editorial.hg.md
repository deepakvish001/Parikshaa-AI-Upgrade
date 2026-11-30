## Samasya

**Scores ek ek karke aate hain. Har ek ke baad ab tak ka `k`-th sabse bada score print karo, ya `-1` jab tak `k` se kam scores aaye hain.**

```
Input:
7 3
50 20 80 80 10 90 60

Output:
-1
-1
20
50
50
80
80
```

`k = 3` ke saath pehli 2 lines ka abhi koi cutoff nahi. 50, 20 aur 80 ke baad top 3 hain 80, 50 aur 20, to cutoff 20 hai. 2nd 80 20 ko top 3 se bahar karta hai, aur cutoff 50 ban jaata hai. 10 maayne rakhne ke liye bahut chhota hai. 90 50 ko bahar karta hai, to top 3 hain 90, 80 aur 80, aur cutoff 80 hai. Aakhir me 60 80 se neeche hai aur kuch nahi badalta.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **`k`-th sabse bada copies ko ginta hai.** Agar scores 80, 80 aur 50 hain, to 1st sabse bada 80 hai aur 2nd sabse bada bhi 80 hai. Scores ko bade se chhote sort karo, aur `k`-th lo.
- **`k` poore input ke liye fixed hai.** Ye lines ke beech kabhi nahi badalta.
- **`k` scores aane se pehle `-1` print karo.** To lines 1 se `k − 1` hamesha `-1` hain, aur line `k` pehla asli cutoff hai.
- **Har score hamesha rehta hai.** Koi score kabhi hataya nahi jaata. Scores sirf aate hain.
- **Har score 1 line print karta hai.** To output me theek `n` lines hain.

Hal pata nahi, par dhaancha pata hai:

```
read n and k -> for each score: update what we remember -> print the k-th largest or -1
```

> **Note:** "Ab tak ke sab kuch ka `k`-th sabse bada" sunne me lagta hai ki ab tak ka sab kuch chahiye. Aisa nahi hai. Jo score abhi top `k` me nahi hai wo kabhi top `k` me wapas nahi aa sakta, kyunki scores sirf aate hain aur kabhi jaate nahi. To hume sirf `k` scores yaad rakhne hain. Poora hal isi idea par tika hai.

### Input ke sawaal

- Kitne scores? **1 se 10^5 tak.**
- `k` kitna bada? **1 se `n` tak.** Dono ends dilchasp hain. `k = 1` ke saath cutoff ab tak ka sabse achha score hai. `k = n` ke saath sirf 1 asli line hai, aakhri wali, aur wo sabse chhota score hai.
- Score kitna bada? **1 se 10^6 tak.** Hum scores sirf compare karte hain, kabhi jodte nahi, to plain `int` safe hai aur kuch overflow nahi hota.

### Output ke sawaal

- Kitni lines? **Theek `n`**, har score ki 1.
- Line par kya hai? `-1`, ya aa chuke scores me se 1.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** `k = 3`, scores `50 20 80 80 10 90 60` → `-1 -1 20 50 50 80 80`.

**Kyun ye example?** Isme ek repeat score, 80, hai jo top 3 me 2 baar aata hai. Isme ek score, 10, hai jo andar aane ke liye bahut chhota hai, aur ek score, 90, jo bilkul top par aata hai. Cutoff kuch lines par badalta hai aur kuch par wahi rehta hai. Jo program copies kho de, ya scores ka galat end rakhe, wo yahan fail hota hai.

**Example 2:** `k = 1`, scores `4 9 2 9 7` → `4 9 9 9 9`.

**Kyun ye example?** `k = 1` ke saath jawab bas ab tak ka sabse achha score hai. Isse galat kind ka heap dekhna aasaan ho jaata hai: jo program sabse bade ki jagah sabse chhote scores rakhta hai wo 4, 4, 2, 2, 2 print karta hai.

**Example 3:** `k = 4`, scores `1000000 1 500 1` → `-1 -1 -1 1`.

**Kyun ye example?** Ye `k = n` dikhata hai. Pehli 3 lines `-1` hain, aur akela cutoff sabse chhota score hai. Ye sabse bada score, 10^6, bhi use karta hai.

Example 1 me humne haath se kya kiya? Humne saare 7 scores dimaag me nahi rakhe. Humne ab tak ke 3 sabse achhe scores ki ek chhoti list rakhi. Jab naya score aaya, humne use un 3 me se **sabse chhote** se compare kiya. Agar naya score bada tha, wo list me gaya aur sabse chhota bahar gir gaya. Nahi to humne use ignore kiya. Cutoff hamesha list ka sabse chhota score tha.

Observations:

- Hume sirf ab tak ke `k` sabse bade scores chahiye.
- Un `k` me jawab sabse chhota hai.
- Jab behtar score aata hai, to jo nikalta hai wo bhi sabse chhota hai.
- To wo 1 cheez jis tak hume baar baar jaldi pahunchna hai, wo `k` numbers ke badalte group ka **minimum** hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har score ek list me rakho. Har naye score ke baad poori list bade se chhote sort karo aur position `k` padho.

```
seen = empty list
for each score x:
    append x to seen
    sort seen from high to low
    print seen[k - 1] if seen has at least k scores, else -1
```

Ye saaf sahi hai. Par `i` scores sort karne me lagbhag `i log i` lagta hai, aur hum 10^5 scores me se har ek ke baad sort karte hain. Kul milakar ye 10^10 steps se kahin zyada hai. C++ bhi ise 1 second me nahi kar sakta.

Ek zyada smart dikhne wali koshish heap use karti hai, par galat heap. **Har** score ek max-heap me rakho, to top sabse achha score hai. `k`-th tak pahunchne ke liye `k` baar pop karo, aakhri wala yaad rakho, aur saare `k` wapas push karo. Ab har line lagbhag `2k log n` leti hai. `k` chhota ho to ye theek hai. Par `k = n / 2 = 5 · 10^4` ke saath, pehle `k` ke baad ki 5 · 10^4 lines me se har ek lagbhag 10^5 heap operations karti hai. Ye lagbhag 5 · 10^9 operations hain, jo bahut zyada dheema hai.

Dono koshishein ek hi galti karti hain. Wo aise scores rakhti aur dekhti hain jo kabhi dobara jawab nahi ban sakte.

### Optimal

Hamare haathon ne sirf `k` sabse achhe scores rakhe, aur unse hamesha 1 sawaal poocha: "sabse chhota kaunsa hai?" Jo container apna sabse chhota element jaldi de, aur jaldi jodne aur hataane de, wo **min-heap** hai. Plan ye hai:

```
heap = empty min-heap
for each score x:
    if heap has fewer than k scores: push x
    else if x > top of heap: pop the top, push x
    print top of heap if heap has k scores, else -1
```

Ye sahi kyun hai? Hum har score ke baad 1 rule sach rakhte hain: "jab kam se kam `k` scores aa chuke, heap me theek ab tak ke `k` sabse bade scores hain, copies ginte hue; usse pehle, usme saare hain". Jab tak `k` se kam scores aaye hain, hum har score push karte hain, to rule sach hai. Uske baad naya score `x` aata hai aur heap me theek `k` scores hain, jinka sabse chhota top `m` hai. 2 cases hain.

- Agar `x > m`, to `x` top `k` me se kam se kam 1 ko harata hai, to wo naye top `k` me aata hai. Aur `m` ko ab `k` doosre scores harate hain, to wo sirf `(k + 1)`-th sabse bada hai aur use jaana hoga. `m` ko pop aur `x` ko push karna theek yahi karta hai.
- Agar `x ≤ m`, to kam se kam `k` scores `x` jitne bade to hain hi. To `x` ki zaroorat nahi: top `k` values wahi rehti hain. Hum `x` ko ignore karte hain. Agar `x` `m` ke barabar hai, to `m` rakho ya `x`, values same hain, to jawab nahi badalte.

Dono cases me rule phir sach hai. Tab sab kuch ka `k`-th sabse bada top `k` ka sabse chhota hai, jo heap ka top hai.

Har score size `k` ke heap par zyada se zyada 1 pop aur 1 push karta hai, to O(log k). Saare `n` scores O(n log k) lete hain, aur heap me kabhi `k` se zyada scores nahi hote.

Ab wo jaal jo is problem ko chapter me jagah deta hai. C++ me natural pehli koshish hai `priority_queue<int> heap;`, is plan ke saath "score push karo, aur agar heap me `k` se zyada hain to pop". Ise Example 2 par chalao, `k = 1` ke saath. 4 push karo: heap {4} hai, aur ye 4 print karta hai. 9 push karo: heap {4, 9} hai, jo 1 se zyada hai, to ye top pop karta hai. **Lekin ye galat jawab deta hai!** C++ `priority_queue<int>` ek **max-heap** hai: uska top sabse bada hai, to `pop()` 9 ko bahar phenkta hai aur 4 rakhta hai. Program 4, 4, 2, 2, 2 print karta hai, jahan sahi jawab 4, 9, 9, 9, 9 hai. Ye `k` sabse chhote scores rakhta hai, `k` sabse bade nahi.

> **Note:** C++ aur Java ke defaults ulte hain. C++ `priority_queue<int>` max-heap hai: `top()` sabse bada hai. Java `PriorityQueue<Integer>` min-heap hai: `peek()` sabse chhota hai. Dono me se koi bhi use karne se pehle zor se bolo ki top kaunsa end hai, aur tumhe kaunsa end chahiye.

Ab har language ko dhyaan se dekhte hain, kyunki ye chapter library ko achhe se use karne ke baare me hai.

**C++: `priority_queue<int, vector<int>, greater<int>>`.** Min-heap paane ke liye tumhe 3 template arguments dene padte hain: value type, heap rakhne wala container, aur comparator. `greater<int>` sabse chhoti value ko top par laata hai. Tum sirf comparator nahi de sakte, kyunki wo 3rd argument hai. C++14 se tum `greater<>` bhi likh sakte ho. Calls hain `push(x)`, `top()`, `pop()` aur `size()`. `stack` aur `queue` ki tarah `pop()` `void` return karta hai, aur khaali heap par `top()` undefined behaviour hai. Hamare loop me hum `top()` sirf tab call karte hain jab heap me pehle se `k ≥ 1` scores hain.

Kuch log `-x` push karke aur top ko negate karke max-heap se min-heap banate hain. Yahan ye chal jaata hai, kyunki scores chhote aur positive hain. Par ye value `INT_MIN` par toot jaata hai, jiska negation `int` me nahi aata, aur code padhna mushkil karta hai. `greater<int>` wahi kehta hai jo tumhara matlab hai.

**Java: `PriorityQueue<Integer>`.** Iska default order `Integer` ka natural order hai, to ye pehle se min-heap hai. Theek wahi jo hume chahiye, bina kisi comparator ke. Calls hain `offer(x)`, `peek()`, `poll()` aur `size()`.

- Khaali queue par `peek()` aur `poll()` `null` return karte hain. Hamara loop sirf tab peek karta hai jab heap me `k` scores hain. Par khaali heap par `x > heap.peek()` `null` ko unbox karke `NullPointerException` throw karega.
- Max-heap ke liye comparator do: `new PriorityQueue<>(Collections.reverseOrder())`, ya `(a, b) -> Integer.compare(b, a)`.
- Comparator ko `(a, b) -> b - a` **mat** likho. Ye chhota aur sahi dikhta hai, par jab values door hon, jaise 2 · 10^9 aur `-2 · 10^9`, to `b - a` overflow hota hai, tab sign galat hota hai aur heap chupchaap toot jaata hai. Yahan scores zyada se zyada 10^6 hain, to ye sanyog se chal jaata, par ye aadat agle problem me tumhe nuksaan degi.
- `PriorityQueue` print karna ya for-each se uspar loop karna sorted order **nahi** deta. Ye andar ka heap array dikhata hai. Sirf baar baar `poll()` values ko order me deta hai.

Java reference `DataInputStream` par ek chhote haath se likhe reader se numbers padhta hai, kyunki 1 line par 10^5 numbers ko `StringTokenizer` se todna dheema hai.

**Python: `heapq`.** Ye plain list par kaam karta hai aur hamesha min-heap hai: `heap[0]` sabse chhota hai. `heapq.heappush(heap, x)` jodta hai. `heapq.heapreplace(heap, x)` sabse chhota pop karta hai aur phir `x` push karta hai, 1 step me. Jab `x` top ko harata hai, hume yahi chahiye. Iska bhai `heappushpop(heap, x)` pehle push karta hai aur phir pop, to jab `x` sabse chhota ho to wo `x` khud return karta hai. Python me max-heap ke liye `-x` push karo.

**JavaScript aur C: ek chhota haath se likha heap.** Dono me heap type nahi. Dono references ek array `h` rakhte hain jahan `h[0]` sabse chhota hai, aur `h[i]` ke children `h[2i + 1]` aur `h[2i + 2]` hain. `up` nayi value ko upar le jaata hai jab tak wo parent se chhoti hai, aur `down` value ko neeche le jaata hai jab tak koi child chhota hai. Jab `x` top ko harata hai, dono references `x` ko `h[0]` par likhte hain aur `down` call karte hain. Ye 1 walk me pop ke baad push jaisa hi hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya heap **min**-heap hai, taaki uska top uske rakhe scores me sabse chhota ho?
- Jab tak usme `k` se kam scores hain, kya har score push hota hai?
- Uske baad, kya score top ki jagah sirf tab leta hai jab wo **sakht roop se** bada ho?
- Kya `-1` theek tab tak print hota hai jab tak heap me `k` se kam scores hain?
- Kya top sirf tab padha jaata hai jab heap khaali nahi?
- Kya har jawab 1 output buffer me judta hai jo ek baar print hota hai?

[[code-tabs]]

C++ aur Java code plan ko line by line follow karte hain. Har score ke liye wo ya to use push karte hain, ya score bada ho to top ki jagah rakhte hain, ya kuch nahi karte. Phir wo `-1` ya top print karte hain. C++ me heap `greater<int>` ke saath declare hota hai, aur jawab 1 `string` me jaate hain. Java me default `PriorityQueue<Integer>` pehle se wahi min-heap hai jo hume chahiye, aur `StringBuilder` 1 `print` ke liye output jamaa karta hai. Python version `heapreplace` ke saath `heapq` use karta hai, aur har line list `out` me jamaa karta hai.

## Jaancho aur seekho

Chalo code ko ek chhote input par chalaate hain, scores 30, 10, 50, 20 aur 40 `k = 2` ke saath, aur har step ke baad heap dekhte hain.

[[visual:cutoff-dry-run]]

30 heap me jaata hai, aur sirf 1 score ke saath line `-1` hai. 10 bhi andar jaata hai. Ab heap me 2 scores hain, uska top 10 hai, aur line 10 hai. 50 10 se bada hai, to wo 10 ki jagah leta hai. Heap me 30 aur 50 hain, aur line 30 hai. 20 30 se bada nahi, to kuch nahi badalta, aur line phir 30 hai. 40 30 se bada hai, to wo uski jagah leta hai. Heap me 40 aur 50 hain, aur line 40 hai. Output -1, 10, 30, 30, 40 hai.

**Time complexity:** O(n log k). Har score zyada se zyada `k` scores wale heap par zyada se zyada 1 pop aur 1 push karta hai, aur har ek O(log k) hai. Padhna aur print karna O(n) hai.

**Space complexity:** heap ke liye O(k), aur output.

Dilchasp observations:

- **`k`-th sabse bada top `k` ka sabse chhota hai.** To "sabse bada" wale sawaal ko **min**-heap chahiye. Ye ulat-pher har baar logon ko chaunkata hai.
- **Jo score top `k` se bahar gira wo kabhi wapas nahi aata,** kyunki scores kabhi jaate nahi. Isiliye `k` yaad rakhe scores kaafi hain.
- **C++ aur Java ke defaults ulte hain.** Same plan ko C++ me `greater<int>` chahiye aur Java me koi comparator nahi.
- **Chhota heap tez heap hai.** Har score O(log n) ki jagah O(log k), aur O(n) ki jagah O(k) memory.

Humne kaise test kiya:

- Brute force ne, jo har naye score ke baad har score sort karta hai, har chhota test check kiya.
- `k = 1`, `k = n`, badhte scores, girte scores aur bahut repeats wale tests top ke hilne ka har tareeka check karte hain.
- Lagbhag har test max-heap wali galti pakadta hai, kyunki wo scores ka galat end rakhta hai. Sirf wo tests use chhupate hain jinme saare scores barabar hain.
- 10^5 scores wale tests har-baar-sort wale program ko uski limit se bahut aage chalaate hain.
- 10^5 scores aur `k = n / 2` wale tests "sab kuch wale heap se `k` baar pop" wale program ko uski limit se bahut aage chalaate hain.

Aam galtiyan:

- "Sabse bada" wale sawaal ke liye, jise min-heap chahiye, C++ `priority_queue<int>`, yaani max-heap, use karna.
- `priority_queue` ko sirf 2 template arguments dena aur `vector<int>` bhool jaana.
- Java comparator ko `b - a` likhna.
- Naya score top ke barabar ho tab bhi top badalna. Yahan ye galat nahi, par bekaar kaam hai.
- Khaali heap par `top()` ya `peek()` padhna.
- Ye ummeed karna ki Java `PriorityQueue` par for-each values ko sorted order me dekhega.
- Har score rakhna aur har baar `k`-th dhoondhna.

Is chapter ke related problems: `smallest-token-heap` (ek seedha min-heap: baar baar sabse chhota lo) aur `last-stone-heap` (ek max-heap jo kai baar pop aur push hota hai).

Interview follow-ups:

- **Agar iski jagah `k`-th sabse chhota chahiye to?** Sab kuch ulta karo. `k` sabse chhote ek max-heap me rakho: C++ `priority_queue<int>`, Java `new PriorityQueue<>(Collections.reverseOrder())`. Naya score top ki jagah tab leta hai jab wo chhota ho.
- **Agar end me poora top `k` order me print karna ho to?** Heap ko `k` baar pop karo. Ye scores chhote se bade deta hai, to unhe ulta karo. Iski keemat O(k log k) hai, ek baar.
- **Agar lines ke beech `k` badal sake to?** Size `k` ka akela heap ab kaam nahi karta. 2 heaps rakho: top `k` ke saath ek min-heap aur baaki ke saath ek max-heap, aur `k` badalne par top ko unke beech khiskao. Yahi 2-heap idea running median bhi nikalta hai.
- **Agar scores hataaye bhi ja sakein to?** Heap beech se value sasti nahi hata sakta. Ordered multiset use karo (C++ `multiset`, Java `TreeMap` score se count tak), ya "lazy deletion" ke saath 2 heaps, jahan hataayi values top par pahunchne par skip ho jaati hain.

**Revision card:** badhti stream ke `k`-th sabse bade ke liye ab tak ke `k` sabse bade ek min-heap me rakho: C++ `priority_queue<int, vector<int>, greater<int>>`, Java `new PriorityQueue<Integer>()`. Jab tak `k` se kam hain push karo; baad me, agar `x` top se bada hai, to pop karke `x` push karo. Top jawab hai, har score O(log k) me. C++ ka default max-heap hai aur galat end rakhta hai; Java comparator kabhi `b - a` mat likho.

**`k`-th sabse bada track karne ke liye sirf top `k` rakho aur unme sabse chhote par nazar rakho.**
