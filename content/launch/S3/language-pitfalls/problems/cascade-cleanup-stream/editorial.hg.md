## Samasya

**Records ek forest banate hain, har ek kisi pehle ke record ke neeche ya top par. `m` orders process karo: ek record ko uske neeche ki har cheez ke saath close karo aur print karo kitne close hue, open records ki ginti print karo, ya ek record ke open children ki ginti print karo.**

```
Input:
6 7
0 1 1 2 2 0
3 1
1 2
3 1
2
1 1
1 4
2

Output:
2
3
1
3
2
0
1
```

Record 1 ke subtasks 2 aur 3 hain, record 2 ke 4 aur 5, aur record 6 akela hai. Shuru me record 1 ke 2 open subtasks hain. 2 close karna 4 aur 5 ko bhi close karta hai, to 3 records close hote hain. Ab record 1 ka 1 open subtask hai, aur 3 records open hain: 1, 3 aur 6. 1 close karna 1 aur 3 ko close karta hai. Record 4 pehle hi close hai, to order `1 4` kuch close nahi karta. Aakhir me sirf record 6 open hai.

Algorithm ek subtree par walk hai. Ye problem is chapter me us tareeke ki wajah se hai jisse wo walk aam taur par likha jaata hai. Dimaag me aane wala pehla version records ko ek set se hatata hai jabki ek loop abhi usi set par chal raha hai. Java me ye `ConcurrentModificationException` ke saath crash hota hai. C++ me ye free hui memory padhta hai. `vector` wala uska bhai chupchaap elements skip kar deta hai. Aur recursive walk lambi chain par stack khatam kar sakta hai. Hum har trap se milenge, dekhenge wo theek kaise fail hota hai, aur C++ aur Java me safe form likhenge.

## Samasya samjho

Seedhe code par mat koodo. Pehle pakka karo ki poocha kya gaya hai.

Statement ko hisson me todo:

- **Records ek forest banate hain.** Har record ka zyada se zyada 1 parent hai, aur parent ki id hamesha chhoti hoti hai. To koi cycle nahi, aur parent apne children se pehle padha jaata hai.
- **Close karna ek cascade hai.** `1 v` `v` ko, uske children ko, unke children ko, aur aage sabko close karta hai: `v` ka poora subtree. Hum print karte hain ki is order ne kitne records close kiye.
- **Close matlab close.** Agar `v` pehle se close hai, to `1 v` kuch close nahi karta aur 0 print karta hai.
- **Order 2 saare open records ginta hai. Order 3 sirf `v` ke direct children ginta hai jo open hain,** grandchildren nahi. Close hue `v` ke liye ye 0 hai, kyunki uske children uske saath close ho gaye.

Solution ka shape, use jaanne se pehle:

```
read the parents -> for each order: close a subtree, or read a count -> print all answers at once
```

> **Note:** "Parent ki id hamesha chhoti hoti hai" ek tohfa hai. Ye bina cycle wale forest ki guarantee deta hai, aur iska matlab hai ki `v` ke subtree me sirf `v` se badi ids hain. Neeche ka brute force is baat ko use karta hai.

### Input ke baare me sawaal

- Kitne records aur orders? **Har ek 10^5 tak.** To har order par O(n) kaam, lagbhag 10^10 steps, bahut slow hai. Hame average me har order par lagbhag O(log n) chahiye.
- Forest kitna gehra ho sakta hai? **`n` jitna.** Parents `0 1 2 3 ...` 10^5 records ki 1 lambi chain banate hain. Jo walk har record par 1 level gehra jaata hai wo 10^5 levels gehra jaata hai.
- Wo kitna chauda ho sakta hai? **`n` jitna.** Parents `0 1 1 1 ...` har record ko record 1 ke neeche lagate hain.
- Jawab kitna bada? **Zyada se zyada `n`,** to `int` kaafi hai.

### Output ke baare me sawaal

- Kitni lines? **Theek `m`,** har order ki 1, 0 bhi shaamil.
- Kya ye unique hai? **Haan.** Har jawab sirf apne pehle ke orders par depend karta hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur dekhte hain kya hota hai.

**Example 1:** upar wala sample, jawab 2, 3, 1, 3, 2, 0 aur 1.

**Kyun ye example?** Isme har order type hai. Ye tree ke beech ka ek record close karta hai, to hum dekhte hain ki cascade neeche jaata hai aur kabhi upar nahi: record 1 open rehta hai. Ye ek pehle se close record ko close karta hai. Aur iske record 2 ke close hote waqt 2 open children hain, jo theek wahi case hai jahan natural Java code crash hota hai, jaisa hum dekhenge.

**Example 2:**

```
7 7
0 1 1 1 1 2 6
1 3
1 4
3 1
1 1
2
3 1
1 7
```

Jawab 1, 1, 2, 5, 0, 0 aur 0 hain.

**Kyun ye example?** Record 1 ke 4 children hain, 2, 3, 4 aur 5, isi order me. Hum 3 aur phir 4 close karte hain, us list me 2 padosi. Jo program 1 ki list ko `erase` se saaf karta hai aur phir bhi agle index par chala jaata hai, wo us element ko skip karta hai jo jagah par khisak aaya, aur 2 ki jagah 3 open children batata hai.

**Example 3:** ek chain, parents `0 1 2 ... 99999`, aur order `1 1`.

Jawab 100000 hai: poori chain close hoti hai.

**Kyun ye example?** Recursive close har level par khud ko ek baar call karta hai, to yahan wo 10^5 calls gehra jaata hai. Wo bachta hai ya nahi ye language aur stack size par depend karta hai, algorithm par nahi. Python lagbhag 1000 levels par ruk jaata hai.

**Example 4:** ek star, saare 10^5 records record 1 ke neeche, 1 by 1 close, har close ke baad ek count ke saath.

**Kyun ye example?** Har close chhota hai, har baar 1 record, par orders bahut hain. Jo solution har order ke baad saare records dekh kar dobara ginta hai wo 10^5 · 10^5 = 10^10 steps karta hai.

Hum kya notice karte hain?

- **Poore run me har record zyada se zyada ek baar close hota hai.** Cascade bada ho sakta hai, par jo records wo close karta hai wo kabhi wapas nahi aate. To saare cascades ka total size zyada se zyada `n` hai.
- **Counts sirf tab badalte hain jab records close hote hain.** Agar hum unhe usi pal update karein, to count query O(1) leti hai.
- **Subtree close karne ke liye hame har record ke children chahiye,** aur close hue children bhoolne hain, taaki order 3 sirf open children dekhe.

Par pehle ek slow solution banate hain jis par hame poora bharosa ho.

### Brute force

Har record ka sirf 1 flag rakho: open ya close.

```
close v:
    if v is closed: answer 0
    mark v closed, removed = 1
    for i = v + 1 .. n:
        if i is open and its parent is closed: mark i closed, removed += 1
    answer removed
count open:        look at all n records
count children v:  look at all records whose parent is v
```

Ye sahi kyun hai? Ek record ko theek tab close hona chahiye jab uska koi ancestor close ho. Parents ki ids chhoti hain, to jab sweep `i` tak pahunchta hai, uske parent ka faisla ho chuka hota hai. Agar parent close hai, to `i` bhi close hota hai, aur uske apne children, badi ids ke saath, ye baad me usi sweep me dekhte hain. Counts har record dekhte hain, to definition se sahi hain.

Ye kitna fast hai? Har order O(n) leta hai. `n = 5 · 10^4` aur `m = 10^5` ke saath ye 5 · 10^9 steps hain. Hamara C++ version aise test par 1 second ki limit ke saamne 4.3 seconds chala. Hum ise Python me likh kar chhote tests ke checker ki tarah rakhte hain.

### Optimal

Har record `u` ke liye uske **open** children ka ek set `kids[u]` rakho, aur open records ka ek counter `aliveCount`. Sets parents se ek baar banao.

Phir:

- **Order 2** `aliveCount` print karta hai.
- **Order 3 v** `kids[v]` ka size print karta hai.
- **Order 1 v**, agar `v` open hai:
  1. `v` ko `kids[par[v]]` se hatao, taaki uska parent use ab na gine;
  2. `v` ko stack par rakho;
  3. jab tak stack khaali nahi: `u` pop karo, use close mark karo, `removed` me 1 jodo, `kids[u]` ka har child push karo, aur phir `kids[u]` clear karo;
  4. `aliveCount` se `removed` ghatao, aur use print karo.

Chalo Example 1 ka order `1 2` chalate hain. Sets `kids[1] = {2, 3}` aur `kids[2] = {4, 5}` hain.

| step | pehle stack | pop | push hue | `removed` |
|---|---|---|---|---|
| start | | | 2 | 0 |
| 1 | 2 | 2 | 5, 4 | 1 |
| 2 | 5, 4 | 4 | koi nahi | 2 |
| 3 | 5 | 5 | koi nahi | 3 |

Stack ka top right me hai. Hum bada child pehle push karte hain, to chhota pehle close hota hai. Cascade ke andar ka order jawab nahi badalta.

Walk se pehle 2 ko `kids[1]` se hata diya gaya, jo ab `{3}` hai. To agla order, `3 1`, 1 print karta hai. Counter 6 se 3 par girta hai, aur order `2` 3 print karta hai.

**Ye sahi kyun hai?** Hum 1 promise rakhte hain: har open record `u` ke liye `kids[u]` me theek uske open children hain. Shuru me ye sach hai. Jab hum `v` close karte hain, uska parent open hai, kyunki agar parent close hota, to `v` uske saath close ho chuka hota. To step 1 parent ka set sahi rakhta hai. Subtree ke andar har record close hota hai, to jo sets hum clear karte hain wo close records ke hain, aur unke baare me koi dobara nahi poochta: close record par order 3 khaali set paata hai aur 0 print karta hai, jaisa hona chahiye. Aur walk theek `v` ke neeche ke open records tak pahunchta hai, kyunki har record ke open children uske set me hain.

**Ye kitna fast hai?** Har record ek baar push, ek baar pop aur ek baar close hota hai, aur uska set ek baar clear hota hai. Sets banana aur har close record ko uske parent ke set se hatana ordered set ke saath har record par O(log n) leta hai. To saare cascades milkar O(n log n) lete hain, orders chahe jaise faile hon, aur har count O(1) leta hai. Total O((n + m) log n) hai.

> **Note:** Ye amortised analysis hai. Ek akela order `1 1` 10^5 records close kar sakta hai, jo mehenga lagta hai. Par ye sirf ek baar ho sakta hai, kyunki wo records kabhi reopen nahi hote. Saare orders ka sum hi maayne rakhta hai.

Ab traps. Har ek step 3 likhne ka ek natural tareeka hai.

### Trap 1: jis set par chal rahe ho usi se hatana

Hum me se zyadatar jo pehla version likhte hain wo recursive hai, aur saaf dikhta hai:

```java
static int close(int v) {
    alive[v] = false;
    int removed = 1;
    for (int c : kids[v]) removed += close(c);
    if (par[v] != 0) kids[par[v]].remove(v);
    return removed;
}
```

"Apne children close karo, phir parent ka set chhodo." Par dekho parent kaun hai. Jab `close(v)` `close(c)` ko call karta hai, child `c` khud ko `kids[v]` se hatata hai, wahi set jis par `close(v)` ka for-each loop chal raha hai.

**Java.** For-each loop ek chhupa iterator use karta hai. `HashSet` andar se ek `HashMap` hai, aur uska iterator us map ka `keySet` iterator hai. Set me har badlaav `modCount` naam ke counter me 1 jodta hai. Iterator wo value yaad rakhta hai jisse usne shuru kiya, aur uska `next()` use check karta hai. To `c` ke khud ko hatane ke baad loop ka agla step throw karta hai:

```text
Exception in thread "main" java.util.ConcurrentModificationException
	at java.base/java.util.HashMap$HashIterator.nextNode(HashMap.java:1605)
	at java.base/java.util.HashMap$KeyIterator.next(HashMap.java:1628)
```

Example 1 me ye turant hota hai: record 2 ke children 4 aur 5 hain, to 4 ke khud ko hatane ke baad loop 5 maangta hai aur crash hota hai. Isse bura, jab hata hua child set me aakhri hota hai, `hasNext()` false kehta hai aur loop bas khatam ho jaata hai. To 1 open child wala record chal jaata hai, aur chhote tests pass hote hain.

**C++.** `set` par range-for current node ka iterator pakde rehta hai. `kids[v].erase(c)` us node ko free karta hai. Phir loop ka `++it` free hui memory ke andar pointers follow karta hai. Ye undefined behaviour hai: ye chal sakta hai, elements skip kar sakta hai, hamesha loop kar sakta hai ya crash kar sakta hai, aur ye compiler ya input ke saath badal sakta hai. Is par kabhi bharosa mat karo.

**Safe forms.** 3 hain, aur sab jaanne laayak hain:

- **Pehle collect, phir erase.** Hamara solution yahi karta hai. Pehle children ko stack par copy karo, aur phir set ko `clear()` ki 1 call se khaali karo. Koi set tab nahi badalta jab loop us par chal raha ho.
- **Iterator se erase karo.** C++ me `erase` agle element ka iterator lautata hai, to `it = s.erase(it);` likho aur us step me `++it` bhi mat karo. Java me ek explicit `Iterator` use karo aur `it.remove()` call karo, jo iterator ki apni `modCount` copy update karta hai.
- **Library ko loop karne do.** Java me `s.removeIf(c -> !alive[c])` hai, aur maps ke liye `map.entrySet().removeIf(...)`. C++20 me `std::erase_if(s, ...)` hai.

```cpp
for (auto it = s.begin(); it != s.end(); ) {
    if (!alive[*it]) it = s.erase(it);   // erase gives the next element
    else ++it;                           // move on only when nothing was erased
}
```

```java
Iterator<Integer> it = s.iterator();
while (it.hasNext())
    if (!alive[it.next()]) it.remove();  // the iterator knows about this change
// or, in 1 line: s.removeIf(c -> !alive[c]);
```

> **Note:** Python me bhi yahi rule hai. `set` ya `dict` par `for` loop ke andar uska size badalna `RuntimeError: Set changed size during iteration` raise karta hai. Copy par loop karo, `for c in list(s):`, ya pehle collect karo aur baad me badlo.

### Trap 2: `vector` me `erase`, phir `i++`

Ek aur natural design children ko `vector` me rakhta hai, aur order 3 ka jawab dene se theek pehle close hue children ko aalas se saaf karta hai:

```cpp
for (size_t i = 0; i < k.size(); i++)
    if (!alive[k[i]]) k.erase(k.begin() + i);
```

Yahan koi free hui memory nahi, to bug chupchaap hai. `erase` ke baad har baad wala element 1 jagah left khisakta hai. Jo element `i + 1` par tha wo ab `i` par hai. Phir `i++` use check kiye bina aage nikal jaata hai.

Example 2 chalao. Record 1 ki list `2 3 4 5` hai, aur 3 aur 4 close hain. `i = 1` par loop 3 ko erase karta hai, aur list `2 4 5` ban jaati hai. Phir `i` 2 banta hai aur 5 ko point karta hai. Record 4 kabhi check nahi hua, to wo rehta hai, aur program 2 ki jagah 3 print karta hai.

Ye iterators ke saath `it = v.erase(it); ++it;` wala hi bug hai, jahan `++it` agla element skip karta hai. Iterators ke saath ye aur bura hai: agar erase hua element aakhri tha, to `it` pehle hi `end()` hai, aur `++it` end ke paar jaata hai, jo undefined behaviour hai. Fixes: aage tabhi badho jab erase na kiya ho, ya peeche se loop karo, ya erase-remove idiom use karo:

```cpp
k.erase(remove_if(k.begin(), k.end(), [&](int c) { return !alive[c]; }), k.end());
```

### Trap 3: chain par recursion

Maan lo hum recursion ke andar trap 1 theek kar dete hain: har child ke liye `close(c)` call karo, aur sirf uske baad `kids[v]` clear karo. Ab loop ke dauraan kuch erase nahi hota. Par Example 3 ki chain par `close(1)` `close(2)` ko call karta hai, jo `close(3)` ko call karta hai, aur aage, 10^5 calls gehra. Har call stack par apna frame rakhti hai: return address, saved registers aur loop ka iterator.

Kya hota hai ye is par depend karta hai ki code kahan chalta hai:

- **Python** lagbhag 1000 ki recursion limit par ruk jaata hai aur `RecursionError` raise karta hai. 1500 records ki chain kaafi hai.
- **C++** me depth ki koi limit nahi, sirf stack size ki. 8 MB stack par, jaisa hamari test machine par hai, hamara recursive C++ version 10^5 ki chain se bach gaya. 4 MB stack ke saath wahi program segmentation fault ke saath crash hua. Kai judges aur machines 1 MB ya 8 MB dete hain, to wahi code 1 site par pass aur doosri par fail ho sakta hai.
- **Java** `StackOverflowError` throw karta hai. Ye judge Java ko 64 MB stack ke saath shuru karta hai, jo yahan 10^5 ke liye kaafi hai. Ek saadharan thread ko bahut chhota default stack milta hai, aksar 512 KB se 1 MB.

Safe form hai is par kabhi depend na karna: apna stack rakho, Java me `ArrayDeque` ya C++ me `vector`. Wo heap par rehta hai, aur saare 10^5 records aaram se rakh sakta hai.

> **Note:** Gehri recursion ka crash hamesha crash jaisa nahi dikhta. Kuch judges signal se maare gaye C++ program ko wrong answer ya runtime error batate hain, bina kisi message ke. Agar koi tree problem sirf bade tests par fail ho, to pehle depth check karo.

### Trap 4: sab kuch dekh kar ginna

Sets aur counter chhod dena lalchata hai: order 2 ke liye open flags gino; order 3 ke liye har record dekho aur unhe gino jinka parent `v` hai aur jo open hain. Har ek sahi hai. Har ek O(n) leta hai. 10^5 orders ke saath ye phir se brute force hai, aur star ya bahut saare chhote closes wale flat forest par time khatam ho jaata hai.

Ek related C++ trap: agar tum children ko `map<int, set<int>> kids` me rakhte ho, to bina children wale record ke liye `kids[v].size()` `v` ki ek khaali entry **bana** deta hai. Jawab phir bhi 0 hai, par aise har sawaal ke saath map badhta hai. Bina insert kiye dekhne ke liye `kids.find(v)` ya `kids.count(v)` use karo. Yahan hum id se indexed sets ke `vector` se isse poori tarah bachte hain.

### Apne machine par cleanup ko test karna

Ye bugs achhe se chhupte hain. `ConcurrentModificationException` ko 2 open children wala record chahiye. Skip ko 1 list me 2 close padosi chahiye, uske baad unke parent par ek count. Gehri recursion ko lambi chain chahiye. Kuch haath se bane tests me shaayad hi saare 3 hote hain, to unhe jaan boojh kar banao.

**Sirf numbers nahi, tree ka shape banao.** Har record ka random parent ek uthla, ghana tree deta hai. Ek chain (`p_i = i - 1`), ek star (`p_i = 1`) aur ek flat forest bhi generate karo, jahan aadhe records top par hain. Chain recursion pakadti hai, star skip pakadta hai, aur flat forest timing ke liye bahut saare chhote closes deta hai.

**Brute force se compare karo.** Sweep slow hai par bharosa karne laayak simple hai. Dono ko kuch sau chhote random inputs par chalao aur pehle fark par ruko:

```
for i in $(seq 1 300); do
    python3 gen.py $i > in.txt
    ./main < in.txt > a.txt
    python3 brute.py < in.txt > b.txt
    cmp -s a.txt b.txt || { echo "differs on seed $i"; break; }
done
```

**Jaan boojh kar stack chhota karo.** Linux par apna C++ program chalane se pehle `ulimit -s 1024` use 1 MB stack deta hai. Agar ab 10^5 ki chain crash hoti hai, to tumhara code recurse karta hai, aur kahin koi judge bhi crash karega.

### Lalchane wale galat raaste

**Galat raasta 1: recursive close jo apne parent ka set chhodta hai.** Ye achha padhta hai, aur har us test ko pass karta hai jahan kisi close record ke 2 open children nahi.

**Lekin ye galat jawab deta hai!** Java me ye jawab bhi nahi deta: Example 1 par ye `ConcurrentModificationException` throw karta hai aur program runtime error ke saath ruk jaata hai. C++ me wahi code undefined behaviour hai.

**Galat raasta 2: children ka `vector`, `i++` ke saath `erase`.** Chupchaap aur galat: Example 2 2 ki jagah 3 print karta hai.

**Galat raasta 3: safe par recursive close.** Sahi hai, aur is judge par C++ version bach bhi jaata hai. Python me ye 1500 ki chain par crash hota hai, aur kisi bhi language me ye stack size ke bharose hai.

**Galat raasta 4: har order ke baad dobara ginna.** Sahi aur simple, har order par O(n): 10^5 orders wale hamare test par 4.3 seconds.

**Galat raasta 5: `v` ko uske parent ke set se hatana bhool jaana.** Cascade khud sahi hai, par parent par order 3 abhi bhi `v` ko ginta hai. Example 1 me `1 2` ke baad `3 1` 1 ki jagah 2 print karega.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `kids[u]` parents se ek baar bana hai, sirf `u` ke children ke saath?
- Kya `v` pehle se close hone par `1 v` turant 0 lautata hai?
- Kya walk se pehle `v` ko uske parent ke set se hataya gaya hai, aur sirf `v` ko?
- Walk me kya children `kids[u]` clear hone se **pehle** stack par copy hote hain, aur kya kisi set par loop ke andar usse kuch nahi hataya jaata?
- Kya walk iterative hai, bina recursion ke?
- Kya `aliveCount` `removed` se kam hota hai, aur kya saare jawab ek baar print hote hain?

[[code-tabs]]

C++ aur Java code line by line match karte hain. C++ ek `vector<set<int>>` aur stack ki tarah ek `vector<int>` rakhta hai, aur har set ke children `rbegin()` se peeche se push karta hai, to sabse chhota child pehle close hota hai. Java `TreeSet<Integer>` ka ek array, stack ki tarah ek `ArrayDeque<Integer>` rakhta hai, aur numbers `DataInputStream` se byte by byte padhta hai. Cascade ke andar ka order hum sirf isliye fix karte hain taaki 3 languages same dry run banayein. Python `set` aur stack ki tarah ek list use karta hai. JavaScript `Set` use karta hai. C ke paas ready set nahi, to wo children ki fixed linked lists aur har record ka open-children counter rakhta hai, jo kul O(n + m) deta hai.

## Jaancho aur seekho

Chalo Python reference ko Example 1 par chalate hain aur har close ke dauraan stack dekhte hain.

[[visual:cascade-close-dry-run]]

Pehla order, `3 1`, 1 ke set ka size padhta hai: 2. Order `1 2` 2 pop karta hai aur 4 aur 5 push karta hai, phir 4 aur 5 pop karta hai, jinke koi children nahi: 3 close, aur 3 records abhi open hain. Order `1 1` 1 pop karta hai aur sirf 3 push karta hai, kyunki 2 pehle hi 1 ka set chhod chuka: 2 close. Order `1 4` 4 ko close paata hai aur kuch nahi karta, aur aakhri count 1 hai.

**Time complexity:** O((n + m) log n). Har record 1 set me insert hota hai, usse zyada se zyada ek baar hatta hai, ek baar push aur pop hota hai. Har count O(1) hai. Brute force O(n · m) hai, 10^10 tak.

**Space complexity:** sets, flags aur stack ke liye O(n).

Dilchasp baatein:

- **"Har item ek baar marta hai" ek darawne worst case ko chhote total me badal deta hai.** Jab bhi ek order ek saath bahut cheezein delete kar sake, ise dhoondho.
- **Container ko kabhi mat badlo jab loop us par chal raha ho.** Pehle collect karo aur baad me badlo, ya badlaav iterator ko karne do.
- **Recursion depth time aur memory jaisa ek resource hai.** Jo tree chain ho sakta hai us par apna stack rakho.
- **Cheezein badalte waqt counters up to date rakho,** koi pooche tab dobara ginne ki jagah.

Humne ise kaise test kiya:

- Brute force ne, jo saare records sweep karta hai, har chhota test check kiya.
- Dono samples me 2 open children wala close record hai, jo for-each ke dauraan hatane wale Java version ko crash karta hai.
- 1 by 1 close hue padosi children, stars par aur samples me, `i++` wala `erase` pakadte hain.
- Top se close hui 1500 aur 10^5 records ki chains har us recursion ko pakadti hain jise Python ya chhota stack sambhaal nahi sakta.
- 4 · 10^4 se 10^5 orders wale flat forests aur stars dobara ginne wale solution ka time khatam karte hain.
- Record ko do baar close karna, aur close record ke children ginna, 0 jawab check karte hain.

Aam galtiyan:

- `HashSet`, `TreeSet` ya `ArrayList` par for-each ke andar usse hatana.
- C++ me range-for ke andar `s.erase(*it)` ya `s.erase(it)`.
- Same step me `erase` ke baad `i++` ya `++it`.
- Aise tree par recursive DFS jo chain ho sakta hai.
- Close record ko uske parent ke set se na hatana.
- Har query ke liye saare records dobara ginna.
- Sirf size padhne ke liye C++ `map` par `kids[v]`.

Is chapter ke related problems: `purge-while-scanning` (list par chalte hue usse items hatana) aur `lookup-without-insert` (entries banaye bina C++ `map` padhna).

Interview follow-ups:

- **Agar order 3 sirf children nahi, saare open descendants poochta to?** Har record ka subtree size rakho. Close `v` ke har open ancestor se `removed` ghatata hai, jo har close par O(depth) hai. Chain par ye slow hai; Fenwick tree ke saath Euler tour ise O(log n) banata hai.
- **Agar close records reopen ho sakte to?** Tab "har record ek baar marta hai" fail hota hai, aur cascade repeat ho sakta hai. Close ka mark sirf us record par rakho jise order ne close kiya, aur "kya `u` open hai?" ka jawab uske ancestors check karke do, ya range structure ke saath Euler tour use karo.
- **Kya hame sets chahiye bhi?** Is exact problem ke liye nahi: har record ka open children counter aur fixed child lists kaafi hain, jo C version O(n + m) me karta hai. Sets natural pehla design hain, aur traps wahin rehte hain. Sabse chhota open child poochne wala follow-up ordered set maangta hai.
- **Java har baar throw kyun nahi karta?** Check `next()` me chalta hai. Jab hata hua element aakhri tha, `hasNext()` pehle hi false kehta hai, to `next()` kabhi call nahi hota. Isiliye bug chhote tests par chhupta hai.

**Revision card:** har record ke open children ka set aur 1 open counter; `v` ko uske parent ke set se hata kar close karo, phir apne stack se records pop karo, unke children push karo, aur sirf uske baad unke sets clear karo; set par for-each ke andar usse kabhi mat hatao (Java me `ConcurrentModificationException`, C++ me dangling iterator), `it = s.erase(it)`, `it.remove()`, `removeIf` ya pehle collect phir erase use karo; `erase` ke baad `i++` ek element skip karta hai; chain par recursion nahi; har record ek baar close hota hai, to O((n + m) log n).

**Clear karne se pehle copy karo, apne stack se chalo, aur records close hote waqt counts update karo: tab 10^5 gehra cascade bas ek chhota loop hai.**
