## Samasya

**Parcels ek id aur deadline `t` ke saath aate hain, aur kuch intezaar karte hue cancel ho jaate hain. Har `send` ke liye sabse chhote `t` wala waiting parcel bhejo (tie par chhoti id) aur uski id print karo, ya kuch waiting na ho to `IDLE`.**

```
Input:
10
add 7 50
add 3 20
add 9 20
send
cancel 9
add 4 35
send
cancel 3
send
send

Output:
3
4
7
IDLE
```

Parcels 7, 3 aur 9 deadlines 50, 20 aur 20 ke saath intezaar karte hain. 1st `send` sabse pehli deadline, 20, leta hai, aur 3 aur 9 me se chhoti id, 3. Phir parcel 9 cancel hota hai aur parcel 4 deadline 35 ke saath aata hai. 2nd `send` parcel 9 leta, par wo ja chuka hai, to wo parcel 4 leta hai. `cancel 3` kuch nahi karta, kyunki parcel 3 pehle hi nikal chuka hai. 3rd `send` parcel 7 leta hai, aur aakhri ko kuch nahi milta: `IDLE`.

## Samasya samjho

Ye ek revision problem hai, isliye statement kisi container ka naam nahi leta. Chalo ise dheere padhte hain aur likhte hain ki hamare data ko kya karna hai.

Statement ko tod kar dekho:

- **`add id t` ek parcel waiting area me daalta hai.** Har id zyada se zyada ek baar add hoti hai.
- **`send` "sabse chhota" parcel nikaalta hai.** Sabse chhota matlab: pehle sabse chhoti deadline `t`, aur barabar deadlines me sabse chhoti id. To hum pairs `(t, id)` compare karte hain.
- **`cancel id` beech se ek parcel nikaalta hai.** Ye koi bhi waiting parcel ho sakta hai, sirf agla jaane wala nahi. Agar parcel pehle hi bheja ya cancel ho chuka hai, to kuch nahi hota.
- **Deadlines negative aur bahut badi ho sakti hain.** Ye −2 · 10^9 se 2 · 10^9 tak jaati hain.
- **Kuch waiting na ho to `IDLE`.**

Hal pata nahi, par dhaancha pata hai:

```
read q -> for each line: add a parcel, cancel a parcel, or take out the smallest -> print the ids
```

> **Note:** Har deadline 32-bit `int` me aa jaati hai, jiski range −2147483648 se 2147483647 hai. Par 2 deadlines ka **difference** `2 · 10^9 − (−2 · 10^9) = 4 · 10^9` ho sakta hai, aur wo fit nahi hota. Jo bhi comparison `int` me 2 deadlines ghatata hai, wo galat sign de sakta hai. `<` se compare karo, ya Java me `Integer.compare` se.

### Input ke sawaal

- Kitni lines? **1 se 4 · 10^4 tak**, aur unme se kam se kam 1 `send` hai.
- Id kitni badi? **1 se 10^6 tak**, aur saari ids alag hain.
- Kya `cancel` aise parcel ka naam le sakta hai jo waiting nahi? **Haan**, agar wo pehle bheja ya cancel ho chuka ho. Ye hamesha aisi id leta hai jo pehle add hui thi.

### Output ke sawaal

- Kitni lines? **Har `send` ki 1**, order me.
- Kya print hota hai? **Parcel ki id**, uski deadline nahi, ya shabd `IDLE`.

Ab kaam pata hai. Chalo tool chunte hain aur hal dhoondhte hain.

## Hal tak pahuncho

**Kaunsa tool, aur kyun.** Operations ye hain: ek pair daalo, sabse chhota pair nikaalo, aur kahin se bhi 1 pair hatao. Chalo 3 containers parakhte hain.

- **`(t, id)` se sorted list (`vector`, `ArrayList`).** Sabse chhota pair aage hai. Par har `add` ko list sorted rakhne ke liye beech me insert karna padta hai, aur wo tail khisakata hai: har `add` O(n). Cancel ek aur O(n) shift hai.
- **Pairs ka ordered set (C++ `set<pair<int,int>>`, Java `TreeSet`).** Ye teeno 3 operations O(log n) me karta hai: `insert`, `begin()` aur erase. `cancel` par erase ke liye hamein har parcel ki deadline ek map me bhi yaad rakhni padti hai, kyunki set pair se keyed hai. Ye achha chalta hai.
- **Ek min-heap (C++ `priority_queue`, Java `PriorityQueue`).** "Hamesha sabse chhota nikaalo" ke liye ye classic tool hai: `push` aur `pop` O(log n) hain, aur ye tree se halka aur tez hai. Iski kamzori: ye beech se element nahi hata sakta. C++ `priority_queue` me aisa koi method hai hi nahi, aur Java ka `PriorityQueue.remove(Object)` ek dheema O(n) scan hai.

Agar heap ki kamzori theek ho sake to heap jeetta hai. Aur iska ek standard fix hai: **lazy deletion.** `cancel` par heap ko chhoo mat. Bas parcel ko "ab waiting nahi" mark karo. `send` par heap ka top dekho; jab tak top wala parcel waiting nahi hai, use pop karke phenk do. Tab top sahi parcel hai. Har pair ek baar push aur zyada se zyada ek baar pop hota hai, to kul kaam O(q log q) rehta hai.

> **Note:** Lazy deletion ek pattern hai, sirf is problem ki trick nahi. Jab bhi heap ko beech se kuch "delete" karna ho, ek side table rakho jo batati hai ki kya abhi zinda hai, aur top ko tabhi saaf karo jab zaroorat ho. Heap me kuch mare hue entries reh sakti hain, par top check hone ke baad wo top ke baare me kabhi galat nahi hota.

Ordered set bhi yahan sahi choice hai. Hum heap sikhaate hain kyunki zyada log pehle wahi uthaate hain, aur kyunki uske 2 jaal, default order aur lazy deletion, jaanne laayak hain.

Chalo kuch chhote cases haath se hal karte hain aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 10 lines → `3 4 7 IDLE`.

**Kyun ye example?** Isme deadline me tie hai, 20 aur 20, jise id todti hai. Ye ek abhi waiting parcel (9) cancel karta hai, aur wahi agla bheja jaane wala tha, to code ko use skip karna hai. Ye ek pehle hi nikal chuke parcel (3) ko cancel karta hai, jo kuch nahi badalna chahiye. Aur ye khaali waiting area par khatam hota hai.

**Example 2:** `add 1 2000000000`, `add 2 -2000000000`, `add 3 0`, phir 3 sends → `2 3 1`.

**Kyun ye example?** Deadlines range ke dono siron par hain. 2 · 10^9 aur −2 · 10^9 ka difference 4 · 10^9 hai, jo `int` nahi rakh sakta. Ghatane wala comparator yahan galat sign paata hai, aur heap ka order bigad jaata hai.

**Example 3:** khaali area par `send`, phir parcels 5, 2 aur 8 sab deadline −10 ke saath, `cancel 2`, phir 3 sends → `IDLE 5 8 IDLE`.

**Kyun ye example?** Ye `IDLE` se shuru hota hai. Saari deadlines barabar hain, to sirf id faisla karti hai, aur sabse chhoti id, 2, kuch bhejne se pehle cancel ho jaati hai. Ye ye bhi dikhata hai ki negative deadline bas ek number hai.

Hamare haathon ne kya kiya? Har `send` par humne abhi waiting parcels me sabse chhota pair `(t, id)` dhoondha. Cancel hua parcel hamare liye bas wahan tha hi nahi.

Observations:

- Order hai "sabse chhota `(t, id)` pehle". Pairs bilkul aise hi compare hote hain: pehle `t` se, phir `id` se.
- Hamein baar baar sabse chhota element chahiye, jabki naye elements aate rehte hain: ye heap ka kaam hai.
- Cancel ko bas ye pakka karna hai ki cancel hua parcel kabhi na bheja jaaye. Use turant hatane ki zaroorat nahi.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hamein pakka bharosa ho. Waiting parcels ko id se deadline ke map me rakho. Har `send` ke liye sab ko dekho.

```
for each line:
    add id t:   waiting[id] = t
    cancel id:  remove id from waiting, if it is there
    send:       if waiting is empty: print IDLE
                else: pick the id with the smallest (waiting[id], id), print it, remove it
```

Ye saaf sahi hai. Ek `send` O(n) leta hai, to poora run O(q²) hai: sabse bade size par lagbhag 4 · 10^8 steps tak, Python me bahut dheema. Ise hum chhote tests par heap jaanchne ke liye rakhte hain.

### Optimal

Pairs `(t, id)` ka ek min-heap, plus ek table `waiting[id]` jo batati hai ki parcel abhi waiting hai ya nahi:

- `add id t`: `(t, id)` push karo, `waiting[id] = true` set karo.
- `cancel id`: `waiting[id] = false` set karo. Aur kuch nahi.
- `send`: jab tak heap khaali nahi aur top ki id waiting nahi, use pop karo. Phir, agar heap khaali hai, `IDLE` print karo; warna top pop karo, uska `waiting` false karo, aur uski id print karo.

Ids zyada se zyada 10^6 hain, to table 10^6 + 1 flags ka ek plain array ho sakti hai. Python me waiting ids ka ek `set` yahi kaam karta hai.

Cleaning loop dheema kyun nahi? Ek akela `send` ek saath kai mare hue pairs pop kar sakta hai, to 1 `send` O(log q) se zyada le sakta hai. Par 1 line ki jagah poora run dekho. Har `add` theek 1 pair push karta hai, to heap me kul zyada se zyada `q` pairs aate hain, aur har pair sirf ek baar pop ho sakta hai, ya to mare hue pair ki tarah ya bheje gaye parcel ki tarah. To saare cleaning loops milkar zyada se zyada `q` pairs pop karte hain, aur kul time O(q log q) hai. 1 step ki jagah poore run par ginna amortised analysis kehlata hai.

Java `heap.remove(entry)` deta hai, par wo entry dhoondhne ke liye pehle poora array chalta hai, jo har cancel par O(n) hai. 4 · 10^4 lines ke saath ye shayad pass ho jaaye, par ye galat aadat hai, aur bade heap par bahut cancels ke saath ye bahut dheema ho jaata hai.

Ab 3 lalchaane wale galat raaste dekhte hain. Har ek is module ka asli jaal hai.

**Galat raasta 1: C++ ka default heap.** `priority_queue<pair<int,int>>` ek **max**-heap hai. Uska `top()` sabse bada pair hai. Ise Example 1 par chalao: 1st `send` sabse bada pair, `(50, 7)`, leta hai aur 7 print karta hai. **Lekin ye galat jawab deta hai!** Sahi jawab 3 hai. Min-heap ke liye 3rd template argument do:

```cpp
priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> heap;
```

`greater` order ulat deta hai, to `top()` sabse chhota pair hai. Ek aam alternative hai max-heap me `(-t, -id)` push karna, par −2 · 10^9 ko negate karna theek hai jabki −2147483648 ko negate karna overflow karega, isliye `greater` zyada safe aadat hai.

> **Note:** 2 languages ke defaults ulte hain. C++ `priority_queue` max-heap hai jab tak tum `greater<>` na do. Java `PriorityQueue` natural order me min-heap hai jab tak tum `Collections.reverseOrder()` ya apna comparator na do. Declaration likhne se pehle order zor se bolo.

**Galat raasta 2: Java comparator jo ghatata hai.** Ye likhna bahut aam hai:

```java
PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
```

Comparator ko sirf sign chahiye: negative matlab "a pehle". Par `a[0] - b[0]` `int` me nikalta hai. Example 2 lo. Jab parcel 2 (`t = −2 · 10^9`) ko parcel 1 (`t = 2 · 10^9`) se compare kiya jaata hai, code `−2000000000 − 2000000000 = −4000000000` nikalta hai. Ye −2147483648 se neeche hai, to ye ghoom kar `−4000000000 + 4294967296 = 294967296` ban jaata hai, ek **positive** number. Heap ab maanta hai ki parcel 2 parcel 1 ke baad aata hai. Order toot jaata hai, aur 1st `send` 2 ki jagah 3 print karta hai. Fix hai `Integer.compare(a[0], b[0])`, jo compare karta hai aur kabhi ghatata nahi:

```java
PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) ->
        a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
```

Ghatana sirf tab safe hai jab tumhe pata ho ki difference fit hota hai. 10^6 tak ki ids ke saath `a[1] - b[1]` theek hota, par har jagah `Integer.compare` use karne se tumhe kabhi check nahi karna padta.

**Galat raasta 3: lazy deletion bhool jaana.** Kyunki heap beech se hata nahi sakta, `cancel` ko ignore karna lalchata hai. Ise Example 1 par chalao. 1st `send` ke baad heap me `(20, 9)`, `(35, 4)` aur `(50, 7)` hain. Parcel 9 cancel hai, par 2nd `send` `(20, 9)` pop karke 9 print karta hai, wo parcel jo customer ne cancel kiya. Sahi code `waiting[9]` check karta hai, false dekhta hai, use pop karke hata deta hai, aur phir parcel 4 bhejta hai.

Isi jagah ek chhoti chook: top ko `while` ki jagah `if` se sirf ek baar check karna. Agar top par 2 cancel hue parcels baithe hon, to 1 `if` sirf pehla hatata hai, aur doosra bhej diya jaata hai.

Chalo plan ko Example 1 par haath se jaanchte hain. 3 adds ke baad heap me `(20, 3)`, `(20, 9)`, `(50, 7)` hain, sab waiting. `send`: top `(20, 3)` waiting hai, to 3 print karo. `cancel 9`: `waiting[9] = false`. `add 4 35`: `(35, 4)` push karo. `send`: top `(20, 9)` waiting nahi, use pop karo; naya top `(35, 4)` waiting hai, to 4 print karo. `cancel 3`: parcel 3 pehle hi nikal chuka, aur uska flag dobara false karna kuch nahi badalta. `send`: 7 print karo. `send`: heap khaali hai, `IDLE` print karo. Ye `3 4 7 IDLE` se milta hai.

**Python: `heapq`.** `heapq` ek plain list par min-heap hai, aur Python tuples element dar element compare hote hain, to `(t, id)` bilkul hamara order deta hai. Python integers kabhi overflow nahi hote.

**C aur JavaScript.** Dono me built-in heap nahi hai, to inke references ek chhota haath se likha binary heap rakhte hain, ek `less` function ke saath jo pehle `t` ko `<` se compare karta hai aur phir id ko.

## Code likho

Plan saaf hai to code chhota hai. Pehle sanity checks:

- Kya heap ek **min**-heap hai: C++ me `greater<>`, Java me natural order ya sahi comparator?
- Kya deadlines ke liye comparison `<` ya `Integer.compare` use karta hai, kabhi `a - b` nahi?
- Kya tie chhoti id se tootta hai?
- Kya `cancel` sirf ek flag saaf karta hai, aur kya `send` top par bharosa karne se pehle use `while` loop se saaf karta hai?
- Kya saaf karne ke baad heap khaali hone par `IDLE` print hota hai?

[[code-tabs]]

C++ aur Java code ka loop same hai: command padho, phir push aur mark, unmark, ya saaf karo aur pop. C++ me heap `greater<>` ke saath `pair<int,int>` ka `priority_queue` hai, aur `waiting` size 10^6 + 1 ka `vector<char>` hai. Java me heap ek `PriorityQueue<int[]>` hai jiska comparator dono fields ke liye `Integer.compare` use karta hai, aur `waiting` ek `boolean[]` hai. Dono saare jawab 1 string me banakar ek baar print karte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur heap aur waiting set ko dekhte hain.

[[visual:dispatch-dry-run]]

3 adds heap bharte hain, top par `(20, 3)`. 1st `send` 3 print karta hai. 9 ka cancel sirf 9 ko waiting set se hatata hai; pair `(20, 9)` heap me rehta hai aur ab top par hai. 4 ka add `(35, 4)` push karta hai. 2nd `send` par loop dekhta hai ki 9 waiting nahi aur `(20, 9)` pop karke hata deta hai, aur phir parcel 4 bheja jaata hai. 3 ka cancel kuch nahi badalta. Agla parcel 7 jaata hai, aur aakhri `send` heap khaali paata hai aur `IDLE` print karta hai.

**Time complexity:** O(q log q). Har pair ek baar push aur zyada se zyada ek baar pop hota hai, har ek O(log q), aur har `cancel` O(1) hai.

**Space complexity:** heap ke liye O(q), plus 10^6 + 1 flags ki table.

Dilchasp baatein:

- **"Hamesha sabse chhota lo" matlab heap.** Pairs `(t, id)` tie rule muft me dete hain.
- **Heap beech se delete nahi kar sakta; lazy deletion se ye theek hai.** Parcel mark karo, aur top ko tabhi saaf karo jab use padho.
- **Comparators ko sign chahiye, difference nahi.** `Integer.compare` bina overflow ke khatre ke sign deta hai.

Humne kaise test kiya:

- Brute force, jo har waiting parcel dekhta hai, ne saare chhote tests jaanche, −5 se 5 tak ki deadlines ke saath taaki ties aam hon.
- −2 · 10^9 aur 2 · 10^9 ke paas deadlines wale tests ghatane wala comparator pakadte hain.
- Jin tests me cancels aksar wahi parcel maarte hain jo agla `send` leta, wo gayab ya sirf 1-step wali lazy deletion pakadte hain.
- Jin tests me har deadline same hai wo jaanchte hain ki id tie todti hai.
- Koi bhi test C++ ka default max-heap pakadta hai, kyunki sabse badi deadline pehle nikalti hai.

Aam galtiyan:

- `greater<>` ke bina `priority_queue<pair<int,int>>` use karna.
- Values door door ho sakti hon tab Java comparator me `a[0] - b[0]` likhna.
- `cancel` ignore karna, ya top ko `while` ki jagah `if` se saaf karna.
- Har cancel ke liye `PriorityQueue.remove(Object)` call karna, jo har baar O(n) hai.
- Id ki jagah deadline print karna.
- Pehle bheje gaye parcel ke cancel ko kuch bhi badalne dena.

Is chapter ke related problems: `rooms-needed-heap` (ek aur revision problem jahan min-heap "kaunsa pehle khatam hota hai?" ka jawab deta hai) aur `top-k-frequent` (2-part order wala sorted set, jahan tie rule comparator me banana padta hai).

Interview follow-ups:

- **Agar parcel ki deadline badal sakti ho?** Naya pair push karo aur har id ki current deadline yaad rakho. Jab pair top par pahunche, to wo stale hai agar uski deadline current wali nahi; use pop karo, bilkul cancel hue parcel ki tarah.
- **Agar `send` ko sabse late deadline leni ho?** C++ me default max-heap use karo, ya Java me `Collections.reverseOrder()` jaise comparators, aur dobara socho ki tie kaunsi id jeetti hai.
- **Ordered set kab behtar hai?** Agar program ko sabse bada pair bhi chahiye, ya `k`-th pair, ya asli removal taaki memory turant ghate, to `set<pair<int,int>>` ya `TreeSet` ye sab O(log n) me karta hai.
- **Agar ids bheje jaane ke baad dobara add ho sakti hon?** Har id ka ek version number rakho aur use heap entry me daalo; entry sirf tab zinda hai jab uska version match kare.

**Revision card:** baar baar sabse chhota `(t, id)` nikaalo, cancels ke saath: pairs ka min-heap plus ek `waiting` table, lazy deletion ke saath (cancel sirf flag saaf karta hai; send mare hue tops ko `while` loop me pop karta hai). C++ ko `greater<>` chahiye kyunki `priority_queue` max-heap hai; Java comparators ko `Integer.compare` use karna chahiye, kyunki jab `t` −2 · 10^9 se 2 · 10^9 tak jaata hai to `a − b` overflow karta hai.

**Heap hamesha apna sabse chhota element jaanta hai, par sirf tum jaante ho ki kaunse elements abhi zinda hain: top par bharosa karne se pehle check karo.**
