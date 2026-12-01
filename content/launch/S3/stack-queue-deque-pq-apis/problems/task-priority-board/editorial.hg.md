## Samasya

**Tasks ek board par jodte jaate hain, aur har `next` sabse oonchi priority, phir sabse pehle time, phir sabse chhote naam wala task leta hai. Uska naam print karo, ya board khaali ho to `IDLE`.**

```
Input:
8
add dishes 3 50
add taxes 9 70
add plants 3 20
next
add rent 9 60
next
next
next

Output:
taxes
rent
plants
dishes
```

taxes ki priority 9 hai, board par sabse oonchi, to 1st `next` use leta hai. Phir rent aata hai, uski priority bhi 9 hai, aur wo agla liya jaata hai. dishes aur plants bachte hain, dono ki priority 3. plants time 20 par post hua aur dishes time 50 par, to plants pehle jaata hai. Dictionary dishes ko pehle rakhti, par naam se pehle time check hota hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **3 rules, hamesha same order me.** Pehle priorities compare karo: badi wali pehle jaati hai. Sirf barabar hon tab times compare karo: chhota pehle jaata hai. Sirf wo bhi barabar hon tab naam compare karo: jo dictionary me pehle aaye wo pehle jaata hai.
- **Priorities negative ho sakti hain.** Priority −5 wala task priority 0 wale task ke peeche intezaar karta hai.
- **Time card par likha hai.** Cards time ke order me nahi jodte, to `add` lines ka order hume kuch nahi batata. Sirf number maayne rakhta hai.
- **Cards bilkul same ho sakte hain.** Same naam, priority aur time wale 2 cards 2 tasks hain. Kisi ko bhi lo, same naam print hota hai.
- **Khaali board par `next` `IDLE` print karta hai** aur kuch nahi badalta.
- **Task liye jaane par board se nikal jaata hai.** Wo kabhi wapas nahi aata.

Hal pata nahi, par dhaancha pata hai:

```
read q -> for each line: add a task, or take the best task and print it -> print the lines of every next
```

> **Note:** Har `next` "sabse achha" task maangta hai, ek aise rule se jo hum khud banate hain. Priority queue koi bhi order serve kar sakti hai, bas hum use comparator se wo order sikha dein. C++ aur Java me wo comparator sahi likhna hi is problem ka asli sabak hai.

### Input ke sawaal

- Kitni lines? **1 se 2 · 10^4 tak.**
- Priority kitni badi? **−2 · 10^9 se 2 · 10^9 tak.** Har ek 32-bit `int` me aati hai, jiski range −2147483648 se 2147483647 hai. Par 2 priorities ka **farq** 4 · 10^9 jitna bada ho sakta hai, jo nahi aata. Ye yaad rakho.
- Time kitna bada? **1 se 10^9 tak.** 2 times ka farq 10^9 se neeche hai, to aata hai. Phir bhi hum subtract nahi karenge.
- Naam kitna lamba? **1 se 8 lowercase letters.** Ek naam doosre ka prefix ho sakta hai, jaise `ab` aur `abc`. Dictionary order me chhota wala pehle aata hai.

### Output ke sawaal

- Kitni lines? **Har `next` ki 1**, order me. `add` kuch print nahi karta.
- Line par kya hai? Ek task ka naam, ya shabd `IDLE`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 8 lines → `taxes`, `rent`, `plants`, `dishes`.

**Kyun ye example?** Ye 3 me se 2 rules use karta hai. 2 tasks priority 9 share karte hain aur 2 priority 3. Priority 3 wale pair ke liye time aur naam ulti dishaon me ishaara karte hain: plants ka time pehle hai, aur dishes ka naam chhota hai. Jo hal time wala rule chhod kar seedha naamon par jaata hai wo plants se pehle dishes print karta hai.

**Example 2:** `next`, phir `add zeta 5 10`, `add alpha 5 10`, phir 3 baar `next` → `IDLE`, `alpha`, `zeta`, `IDLE`.

**Kyun ye example?** Ye khaali board se shuru aur khatam hota hai, to `IDLE` check karta hai. Aur 2 tasks priority aur time par sehmat hain, to sirf naam tay kar sakta hai.

**Example 3:** `add low -2000000000 1`, `add high 2000000000 2`, `add mid 0 3`, phir 2 baar `next` → `high`, `mid`.

**Kyun ye example?** Priorities allowed me sabse chhoti aur sabse badi hain. Haath se jawab aasaan hai. Par jo comparator priorities subtract karta hai wo 2 · 10^9 − (−2 · 10^9) = 4 · 10^9 nikaalta hai, jo `int` me nahi aata. Neeche dekhenge ki aisa program `mid` aur phir `low` print karta hai.

Humne haath se kya kiya? Har `next` ke liye humne intezaar kar rahe saare cards dekhe aur sabse achha chuna. 2 cards compare karne ke liye humne rules order me use kiye, aur pehle us rule par ruke jahan wo alag the. Hume kabhi saare cards sort nahi karne pade. Hume bas sabse achha chahiye tha, baar baar, jab naye cards aate ja rahe the.

Observations:

- 3 rules milkar tasks par 1 order banate hain, dictionary me shabdon ke order jaisa: 1st field compare karo, aur sirf tie par 2nd dekho, phir 3rd.
- Har `next` ko intezaar karne walon me us order ka pehla task chahiye.
- Tasks hamesha aate aur jaate hain, to order ko sasta update rakhna hoga.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Intezaar kar rahe tasks ek plain list me rakho. Har `next` ke liye poori list par chalo, 3 rules se ab tak ka sabse achha task rakho, phir use hatao.

```
waiting = empty list
add:  append the task to waiting
next: if waiting is empty: print IDLE
      else: best = the task in waiting that goes first by the 3 rules
            remove best from waiting, print its name
```

Ye saaf sahi hai, kyunki har `next` har intezaar karne wale task ko dekhta hai. Kitna tez hai? 10^4 adds aur phir 10^4 nexts ke saath har `next` 10^4 tak tasks scan karta hai, to kul lagbhag 10^8 task comparisons. q = 2 · 10^4 ke saath ye C++ me shayad abhi bhi pass ho jaaye, par Python me bahut dheema hoga. 10^6 tasks wale board par ye har language me fail hoga. Chhote tests ke liye ye phir bhi achha checker hai.

### Optimal

Jo container apna "sabse achha" element O(log n) me wapas de, aur naya element O(log n) me le, wo **priority queue** hai, jiske andar ek binary heap hai. Hamara kaam bas use batana hai ki "sabse achha" ka matlab kya hai. Plan ye hai:

```
board = priority queue ordered by: priority (big first), then time (small first), then name (small first)
add:  push the task
next: if board is empty: print IDLE
      else: print the name of the top, pop it
```

Ye sahi kyun hai? Heap hamesha wo element wapas deta hai jo uske comparator ke hisaab se pehle jaata hai, bas comparator ek sahi order ho: wo kabhi ek saath "a, b se pehle" aur "b, a se pehle" na kahe, aur 3 tasks par consistent ho. Hamare 3 rules ek ke baad ek field compare karte hain, dictionary ki tarah, aur wo hamesha sahi order hai. To heap ka top theek wahi task hai jo hamare haath chunte.

`n` intezaar karte tasks wale heap par har `add` aur har `next` O(log n) leta hai, to saari `q` lines O(q log q) leti hain.

Mushkil hissa sirf comparator hai. Dono, yaani 2 languages sawaal **ulte** tareeke se poochhti hain, aur zyaadatar galtiyan wahin se aati hain.

**C++: `priority_queue` ke liye ek comparator struct.** Hum `priority_queue<Task, vector<Task>, ServeLater>` likhte hain. `priority_queue` ka rule hai: comparator `cmp(a, b)` jawab deta hai "kya `a`, `b` se chhota hai?", aur **sabse bada** element top par aata hai. To hamare liye "chhota" ka matlab "kam urgent" hona chahiye: `cmp(a, b)` `true` return kare jab `a` ko `b` ke **baad** serve hona hai.

```cpp
struct ServeLater {
    bool operator()(const Task& a, const Task& b) const {
        if (a.p != b.p) return a.p < b.p;           // lower priority is served later
        if (a.time != b.time) return a.time > b.time; // later time is served later
        return a.name > b.name;                     // larger name is served later
    }
};
```

Har line "ulti" lagti hai. Wahi sahi hai. Ab lalchane wali chook: comparator ko natural tareeke se likho, "`a` pehle jaata hai" ki tarah: `a.p > b.p`, phir `a.time < b.time`, phir `a.name < b.name`. Example 1 chalao. 1st `next` dishes (3, 50), taxes (9, 70) aur plants (3, 20) dekhta hai. "a pehle jaata hai" ko "chhota" maanne par, jo element "sabse bada" hai wo wahi hai jo **sabse baad** jaata hai: sabse neechi priority, aur phir sabse baad ka time. Program dishes print karta hai. **Lekin ye galat jawab deta hai!** Sahi jawab taxes hai. Poora output dishes, plants, taxes, rent aata hai, sahi order ka bilkul ulta.

> **Note:** C++ `priority_queue` comparator ek "less than" hai, aur top sabse bada hai. `less<int>` ke saath top sabse bada number hai. Apne struct ke saath, top wo element hai jise tumhara function kabhi kisi doosre se "less" nahi kehta. To comparator ko "`a`, `b` ke baad serve hota hai" ki tarah likho. Phir bharosa karne se pehle use haath se 2 tasks par test karo.

Comparator ko **strict** order bhi hona chahiye: 2 tasks barabar hon to use `false` return karna hai. Uske andar kabhi `<=` ya `>=` use mat karo. Jo comparator "`a`, `a` se pehle" kahe wo heap ke vaade todta hai, aur `sort` ke saath wo undefined behaviour hai.

Tum yahi comparator lambda ki tarah likh kar `decltype` se bhi de sakte ho, ya `Task` par `operator<` define kar sakte ho. Kuch log iski jagah chaalak signs ke saath `tuple`, jaise `tuple<int, int, string>`, try karte hain. Numbers ke liye ye `-time` use karke chalta hai, par string ko negate nahi kar sakte. To mili-juli dishaon ke liye struct comparator sabse saaf tool hai.

**Java: `PriorityQueue` ke liye ek `Comparator`.** Java ulta sawaal poochhta hai. `PriorityQueue` **sabse chhota** element pehle deta hai, aur `compare(a, b)` negative number return karta hai jab `a` pehle aata hai. To Java comparator seedha "`a` pehle jaata hai" kehta hai, bina kisi ulat-pher ke:

```java
(a, b) -> {
    if (a.p != b.p) return Integer.compare(b.p, a.p); // bigger priority first
    if (a.time != b.time) return Integer.compare(a.time, b.time); // earlier time first
    return a.name.compareTo(b.name); // smaller name first
}
```

Dekho `Integer.compare(b.p, a.p)` me `b` pehle hai: isi tarah hum **badi** priority pehle maangte hain.

Ab Java ka mashhoor jaal. Bahut log `return b.p - a.p;` likhte hain kyunki ye chhota hai. Maths me iska sign sahi hai. `int` me nahi. 2 · 10^9 wale high ko `a` aur −2 · 10^9 wale low ko `b` lo. Tab `b.p − a.p` −4 · 10^9 hai. Wo nahi aata, aur Java use 2^32 se ghuma kar 294967296 bana deta hai, ek **positive** number. To comparator kehta hai "high, low ke baad jaata hai", jo ulta hai. Isse bhi bura, ab ye consistent order bhi nahi rehta, to heap cheezon ko aise milata hai jinka andaaza lagana mushkil hai. Example 3 par program `mid` aur phir `low` print karta hai, jahan jawab `high` aur phir `mid` hai.

> **Note:** Java comparators me compare karne ke liye kabhi subtract mat karo. `Integer.compare(x, y)`, `Long.compare(x, y)`, ya `Comparator.comparingInt` use karo. Subtraction sirf tab safe hai jab tum saabit kar sako ki farq hamesha aata hai, aur jo agla insaan limits badlega wo wo saboot check nahi karega.

Java me comparator chains ke liye ek builder bhi hai:

```java
Comparator.comparingInt((Task t) -> t.p).reversed()
          .thenComparingInt(t -> t.time)
          .thenComparing(t -> t.name)
```

Yahan 2 baatein maayne rakhti hain. `reversed()` **ab tak bana sab kuch** ulta karta hai, to use priority wale hisse ke turant baad aana hai, time aur naam wale hisson se pehle. Agar tum use end me rakho, to times aur naam bhi ulte ho jaate hain. Aur lambda ko type `(Task t)` chahiye, warna Java `reversed()` se pehle type nahi nikaal paata. Hamara ek wrong solution aisi chain use karta hai par `thenComparingInt(t -> t.time)` bhool jaata hai. Tab Example 1 me plants aur dishes naam se order hote hain, aur dishes pehle nikalta hai.

Baaki Java API is chapter ke doosre problems jaisa hi hai. `offer` jodta hai, aur `poll` pehla task hata kar return karta hai, ya queue khaali ho to `null`. Reference us `null` ko `IDLE` print karne ke liye use karta hai. `PriorityQueue` par for-each loop tasks ko order me nahi dekhta.

**Python: `heapq` me tuples.** Python tuples ko field by field compare karta hai, bilkul dictionary order ki tarah, aur `heapq` min-heap hai. To reference `(-p, time, name)` push karta hai. Minus sign badi priority ko pehle nikalta hai. Python integers kabhi overflow nahi hote, to `-p` hamesha safe hai. Time aur naam pehle se "chhota pehle" order me hain.

**JavaScript aur C: `first(a, b)` function ke saath haath se likha heap.** Ye `true` return karta hai jab `a` ko `b` se pehle serve hona hai, 3 rules order me. Heap pehle jaane wala task `h[0]` par rakhta hai. C me priorities `long long` me padhi jaati hain, aur naam `strcmp` se compare hote hain. JavaScript me 2 · 10^9 tak ke numbers exact hain, aur `a.name < b.name` strings ko dictionary order me compare karta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya badi priority pehle jaati hai, tab bhi jab priorities −2 · 10^9 aur 2 · 10^9 hon?
- Barabar priorities par, kya pehle wala time pehle jaata hai?
- Barabar priorities aur times par, kya chhota naam pehle jaata hai, `abc` se pehle `ab`?
- C++ me, kya comparator `true` return karta hai jab `a`, `b` ke **baad** serve ho?
- Java me, kya comparator `Integer.compare` use karta hai aur kabhi subtraction nahi?
- Kya khaali board par `next` heap ko chhuye bina `IDLE` print karta hai?
- Kya har jawab 1 output buffer me judta hai jo ek baar print hota hai?

[[code-tabs]]

C++ aur Java code ka loop same hai. `add` naam, priority aur time padhta hai, aur 1 `Task` push karta hai. `next` ya to `IDLE` print karta hai, ya top task ka naam print karke use hataata hai. C++ me struct `ServeLater` `priority_queue` ka 3rd template argument hai, aur jawab 1 `string` me jaate hain. Java me `BufferedReader` ek baar me 1 line padhta hai, `StringTokenizer` use todta hai, aur khaali board par `poll()` `null` return karta hai. Python version tuples `(-p, time, name)` push karta hai aur har line list `out` me jamaa karta hai.

## Jaancho aur seekho

Chalo code ko ek chhote board par chalaate hain: priority 9 aur times 40 aur 10 ke saath mail aur bill, priority 5 aur time 30 ke saath cook aur dust, phir 5 `next` lines.

[[visual:board-dry-run]]

4 tasks 1 by 1 board par jaate hain. Heap pehle jaane wale task ko front par rakhta hai: bill aane ke baad bill front par hai, kyunki uski priority 9 hai aur time pehle, 10. 1st `next` bill leta hai. 2nd mail leta hai, priority 9 wala doosra task. cook aur dust ki priority aur time same hain, to naam tay karta hai, aur cook dust se pehle jaata hai. 5th `next` ko board khaali milta hai aur wo `IDLE` print karta hai. Output bill, mail, cook, dust, IDLE hai.

**Time complexity:** O(q log q). Har `add` 1 push hai aur har `next` zyada se zyada 1 pop, dono zyada se zyada `q` tasks wale heap par O(log q). Har comparison 2 numbers aur zyada se zyada 8 letters dekhta hai, to wo O(1) hai.

**Space complexity:** board ke tasks ke liye O(q).

Dilchasp observations:

- **Priority queue koi bhi order serve kar sakti hai jo tum comparator ki tarah likh sako.** Numbers, pairs, naam wale records: use bas ek sahi "pehle jaata hai" rule chahiye.
- **C++ aur Java sawaal ulte tareeke se poochhte hain.** C++ chahta hai "kya `a`, `b` se kam urgent hai?", kyunki uska top sabse bada hai. Java chahta hai "kya `a` pehle aata hai?", kyunki uska top sabse chhota hai.
- **Compare karo, kabhi subtract nahi.** 2 values jo `int` me aati hain, unka farq shayad na aaye.
- **Ties wale rules dictionary orders hain.** 1st field compare karo, aur agla sirf tie par dekho.

Humne kaise test kiya:

- Brute force ne, jo har `next` ke liye har intezaar karne wala task scan karta hai, har chhota test check kiya.
- Sirf 3 priorities aur 4 times wale tests tie rules ko bahut baar faisla karne dete hain. Wo time chhodne wali chain pakadte hain.
- Jin tests me har task ki priority aur time same hai, unme sirf naam bachte hain, `ab` aur `abc` jaise prefixes ke saath.
- ±2 · 10^9 par aur uske paas priorities wale tests subtract karne wala comparator pakadte hain.
- Koi bhi `next` jo alag naamon wale 2 intezaar karte tasks dekhe, ulta likha C++ comparator pakad leta hai.
- Bahut saari `next` lines wale tests khaali board par `IDLE` check karte hain.

Aam galtiyan:

- C++ comparator ko "`a` pehle jaata hai" ki tarah likhna.
- Comparator ke andar `<=` use karna.
- Java me priorities ko `b.p - a.p` se compare karna.
- Java comparator chain ke end me `reversed()` rakhna.
- Koi tie rule chhod dena, ya rules galat order me check karna.
- Khaali C++ heap par `top()` call karna, ya Java ke `poll()` se aaye `null` ko ignore karna.
- Ye sochna ki `add` lines ka order hi time ka order hai.

Is chapter ke related problems: `kth-largest-stream` (ek heap jiska default order pehle se fit hai, ya ulta karna padta hai) aur `merge-sorted-streams` (pairs ka heap, jahan phir comparator tay karta hai ki pehle kya nikalta hai).

Interview follow-ups:

- **Agar sabse neechi priority pehle serve karni ho to?** Sirf 1st rule ulta karo: C++ struct me `a.p > b.p`, Java me `Integer.compare(a.p, b.p)`. Time aur naam ke rules jaise hain waise rehte hain.
- **Agar `peek` agla task bina liye dikhaye to?** Wo C++ me `top()` aur Java me `peek()` hai. Dono O(1) hain.
- **Agar intezaar karte hue kisi task ki priority badal sake to?** Heap apne andar task jaldi nahi dhoondh sakta. Ya to nayi priority ke saath naya card push karo aur purane cards top par aane par skip karo ("lazy deletion", har task ke version number ke saath), ya tasks ko same comparator ke saath C++ `set` ya Java `TreeSet` me rakho, jahan 1 task ko O(log n) me erase karke dobara daal sakte ho.
- **Agar `next` ek saath sabse achhe 3 tasks le to?** 3 baar pop karo, ya kam agar board khatam ho jaaye. Har pop O(log n) hai.

**Revision card:** "kai rules se sabse achha record" ke liye priority queue use karo jiska 1 comparator rules ko order me check kare. C++ me comparator `true` return karta hai jab `a`, `b` ke **baad** serve ho, kyunki sabse bada top par aata hai. Java me ye negative number return karta hai jab `a` pehle aaye, `Integer.compare` se bana, kabhi subtraction se nahi. Python me `(-p, time, name)` jaise tuples push karo.

**Heap ko apna order 1 dhyaan se likhe comparator se sikhao, phir bharosa karne se pehle use haath se 2 tasks par test karo.**
