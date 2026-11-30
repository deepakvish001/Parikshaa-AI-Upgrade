## Samasya

**`m` lists di hain, har ek non-decreasing order me sorted; unki saari values ek saath non-decreasing order me print karo.**

```
Input:
3
2 1 4
3 -2 4 10
2 0 7

Output:
-2 0 1 4 4 7 10
```

3 lists hain: 1 4, phir −2 4 10, phir 0 7. Milkar inme 7 values hain. Sorted order me ye −2 0 1 4 4 7 10 hain. Value 4 2 lists me aati hai, isliye wo 2 baar print hoti hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Har list pehle se sorted hai.** 1 list ke andar values kabhi neeche nahi jaati. Ye ek tohfa hai, aur achha hal iska use karta hai.
- **List khaali ho sakti hai.** Jis branch me koi transaction nahi, wo sirf `0` wali line bhejti hai. Ye output me kuch nahi jodti.
- **Values repeat ho sakti hain**, 1 list ke andar bhi aur lists ke beech bhi. Har copy print hoti hai.
- **Values dono taraf badi hain.** Har ek −2 · 10^9 aur 2 · 10^9 ke beech hai.
- **`N` values ki kul ginti hai**, saari lengths ka jod. Ye kam se kam 1 aur zyada se zyada 10^5 hai. Lists ki ginti `m` bhi 10^5 ho sakti hai, jaise 10^5 lists jinme har ek me 1 value ho.

Hal pata nahi, par dhaancha pata hai:

```
read the m lists -> repeatedly pick the smallest value not yet printed -> print them in order
```

> **Note:** Har value 32-bit `int` me aati hai: `int` −2147483648 se 2147483647 tak rakhta hai, aur hamari values ±2 · 10^9 ke andar rehti hain. Par 2 values ka difference `2 · 10^9 − (−2 · 10^9) = 4 · 10^9` ho sakta hai, jo fit nahi hota. Yahan hume difference kabhi nahi chahiye, sirf comparison. Ise waisa hi rakho: jo comparator subtract karta hai wo in values par toot-ta hai.

### Input ke sawaal

- Kitni lists? **1 se 10^5 tak.**
- List kitni lambi? **0 se upar.** Saari lengths ka jod 1 se 10^5 tak hai.
- Value kitni badi? **−2 · 10^9 se 2 · 10^9 tak.** Ye `int` me aati hai.

### Output ke sawaal

- Kitne numbers? **Theek `N`**, 1 line me, ek-ek space se alag.
- Kya jawab unique hai? **Haan.** Numbers ki list ka 1 hi sorted order hota hai, repeats ke saath bhi.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** lists `1 4`, `−2 4 10`, `0 7` → `−2 0 1 4 4 7 10`.

**Kyun ye example?** Lists aapas me guthi hui hain: output list se list par koodta hai. Value 4 2 lists me hai. Aur lists ki lengths alag hain, to 1 list khatam ho jaati hai jabki doosri me abhi values hain.

**Example 2:** lists `−2000000000 2000000000`, `1999999999`, `−1999999999 0` → `−2000000000 −1999999999 0 1999999999 2000000000`.

**Kyun ye example?** Values range ke dono siron ke paas hain. Jo comparator `a − b` nikaalta hai use yahan galat sign milta hai, kyunki difference 2^31 ke paar jaata hai. Ye example Java me wo bug pakadta hai.

**Example 3:** lists `(empty)`, `5 5 5`, `(empty)`, `−3` → `−3 5 5 5`.

**Kyun ye example?** 4 me se 2 lists khaali hain, aur code ko unse head nahi padhna chahiye. List 5 5 5 me 1 hi value ki copies hain. Aur aakhri list, jo input me baaki sab ke baad aati hai, me sabse chhoti value hai.

Example 1 me humne haath se kya kiya? Humne har list ki 1st value par ek ungli rakhi: 1, −2 aur 0. Saari values me sabse chhoti inme se kisi ungli ke neeche honi chahiye, kyunki har list apni sabse chhoti value se shuru hoti hai. To humne −2 liya aur wo ungli 1 step right le gaye, 4 par. Ab ungliyan 1, 4 aur 0 dikhati hain. Humne 0 liya aur uski ungli 7 par le gaye. Phir 1, 4, 7: humne 1 liya, aur 1st list 4 par gayi. Aur aise hi aage, jab tak har ungli apni list ke ant se gir nahi gayi.

Observations:

- **Agli print hone wali value hamesha abhi ke heads me sabse chhoti hai.** Head ek list ki wo pehli value hai jo abhi print nahi hui. Har na-print hui value apni list ke head par ya uske baad hai, aur har list sorted hai, to sabse chhote head se chhota kuch nahi ho sakta.
- Ek head print karne ke baad sirf 1 head badalta hai: usi list ki agli value uski jagah leti hai, ya wo list khatam ho jaati hai.
- To hume aisa container chahiye jo `m` heads tak rakhe, sabse chhota jaldi de, aur 1 naya head jaldi jodne de. Wo hai **min-heap**, jise C++ aur Java priority queue kehte hain.
- Heap entry ko value se zyada batana hoga. "Usi list ki agli value" dhoondhne ke liye use yaad rakhna hoga ki wo kis list se aayi aur us list me uski position kya hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har list ki 1 position rakho. Agli value print karne ke liye har list ka head dekho aur sabse chhota lo.

```
at[i] = 0 for every list i
repeat N times:
    best = the list i with at[i] < length(i) and the smallest lists[i][at[i]]
    print lists[best][at[best]]
    at[best] += 1
```

Ye saaf sahi hai: ye theek wahi karta hai jo hamari ungliyon ne kiya. Par `N` me se har step saari `m` lists dekhta hai. Ye `N · m` checks hain. `m = N = 10^5` par har list me 1 value hai, aur program 10^10 checks karta hai. Humne theek yahi code C++ me us test par chalaya, aur 1 second ki limit ke saamne isme lagbhag 50 seconds lage.

Ek 2nd seedha idea hai jo yahan sach me kaafi tez hai: saari `N` values 1 array me daalo aur sort karo. Ye O(N log N) hai, `N = 10^5` ke liye lagbhag 1.7 · 10^6 steps. Hamara Python brute force theek yahi karta hai, aur wo sahi hai. Par ye is baat ko phenk deta hai ki har list pehle se sorted hai, aur ise saari values ek saath memory me chahiye. Agar lists live streams hoti, jaise har branch ek baar me 1 transaction bhejti, to tum aakhir me sabko sort nahi kar paate. Heap merge har list ko sirf aage se padhta hai, isliye wo streams ke liye bhi chalta hai. Aur ye chapter heap ke baare me hai.

Ab lalchaane wala galat raasta. Hume pata hai ki priority queue "top element" deti hai. C++ me hum entries (value, list, position) ke saath `priority_queue<tuple<int, int, int>> pq;` likhte hain, Example 1 ke 3 heads push karte hain, aur loop chalate hain: `top()`, `pop()`, print, agli value push. 3 heads hain (1, 0, 0), (−2, 1, 0) aur (0, 2, 0). Pehla `top()` (1, 0, 0) hai, to program 1 print karta hai. **Lekin ye galat jawab deta hai!** Pehli value −2 honi chahiye. C++ `priority_queue` default me **max-heap** hai: `top()` sabse bada element hai, sabse chhota nahi. Ant tak chalao to ye program `1 4 0 7 −2 4 10` print karta hai. Ye har baar sabse bada head leta hai, jo kisi bhi disha me sorted order nahi hai.

> **Note:** C++ me `priority_queue<T>` max-heap hai: ye `less<T>` use karta hai, aur `top()` sabse bada element hai. Min-heap ke liye `priority_queue<T, vector<T>, greater<T>>` likho. Java me ulta hai: `PriorityQueue<T>` default me min-heap hai, aur `peek()` sabse chhota hai. Max-heap ke liye tum `Collections.reverseOrder()` dete ho.

### Optimal

Saari non-empty lists ke heads ek min-heap me rakho. Har entry (value, list, position) hai.

```
heap = (lists[i][0], i, 0) for every non-empty list i
while heap is not empty:
    (v, i, j) = take the smallest entry out of the heap
    print v
    if j + 1 < length(i): put (lists[i][j + 1], i, j + 1) into the heap
```

Ye sahi kyun hai? Har pal heap me har us list ki theek 1 entry hai jisme abhi values bachi hain: uska abhi ka head. Humne dikhaya ki sabse chhota head sabse chhoti na-print hui value hai. To har step sahi value print karta hai. Phir jis list se wo aayi wo 1 step aage badhti hai, aur uska naya head heap me jaata hai. Har value heap me theek 1 baar aati hai aur theek 1 baar nikalti hai, to saari `N` values print hoti hain.

Ye kitna tez hai? Heap me kabhi `m` se zyada entries nahi hoti. Har push aur har pop O(log m) hai. `N` pops aur zyada se zyada `N` pushes hain, to kul O(N log m) hai. `m = N = 10^5` ke liye ye lagbhag 10^5 · 17 steps hai, scan ke 10^10 se bahut neeche.

Ab har language ko dhyaan se dekhte hain, kyunki ye chapter library ko achhe se use karne ke baare me hai.

**C++: `greater<>` ke saath `priority_queue`.** Reference `typedef tuple<int, int, int> Head;` aur `priority_queue<Head, vector<Head>, greater<Head>> pq;` use karta hai. `tuple` element dar element compare hota hai: pehle value, phir list number, phir position. To `greater<Head>` sabse chhoti value ko top par rakhta hai, aur barabar values me chhote list number ko. Beech ka template argument `vector<Head>` heap ke neeche ka container hai; ise likhna padta hai kyunki `greater<Head>` 3rd argument hai. Padhna aur hataana 2 calls hain, kyunki `pop()` `void` lautata hai:

```
auto [v, i, j] = pq.top();   // read the smallest head
pq.pop();                    // then remove it
```

Khaali `priority_queue` par `top()` bulana undefined behaviour hai, isliye loop pehle `!pq.empty()` jaanchta hai. `pair<int, int>` value aur list rakh leta, par hume position bhi chahiye, to 3-element `tuple` (ya apne `operator>` wala chhota `struct`) sabse sahi baithta hai.

**Java: comparator ke saath `PriorityQueue<int[]>`.** `int[]` ka koi natural order nahi, isliye Java ko comparator chahiye. Reference likhta hai:

```
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) ->
        a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
```

`pq.add(...)` push karta hai, aur `pq.poll()` sabse chhoti entry hata kar lautata hai. Khaali queue par `poll()` exception ki jagah `null` lautata hai, isliye loop `while (!pq.isEmpty())` chalta hai. Bina comparator ke `new PriorityQueue<int[]>()` compile ho jaata hai, par sabse 1st `add` hi `ClassCastException` phenkta hai (Java 21 par, jo humne test kiya), kyunki `int[]` `Comparable` nahi hai.

Bahut log chhota comparator `(a, b) -> a[0] - b[0]` likhte hain. Dekho ye Example 2 me kya karta hai. Heap ko −2000000000 milta hai, phir 1999999999. Nayi entry ko jagah dene ke liye ye `1999999999 − (−2000000000)` nikaalta hai. Sach me nateeja 3999999999 hai, par `int` me ye ghoom kar `3999999999 − 4294967296 = −294967297` ban jaata hai. Negative nateeje ka matlab "pehla chhota hai". To heap tay karta hai ki 1999999999 −2000000000 se chhota hai aur use top par le jaata hai. Program pehle 1999999999 print karta hai. Values `int` me aati hain; unka difference nahi. `Integer.compare(a, b)` sirf compare karta hai, isliye kabhi overflow nahi hota. Max-heap ke liye bhi yahi: `(a, b) -> Integer.compare(b[0], a[0])` likho, kabhi `b[0] − a[0]` nahi.

> **Note:** List number par tie-break output nahi badalta: barabar values same digits print karti hain chahe kisi bhi list se aayi hon. Hum ise isliye rakhte hain taaki pops ka order poori tarah tay rahe, jisse program trace aur test karna aasaan ho. Akele `Integer.compare(a[0], b[0])` se bhi jawab same hai.

**Python: tuples ke saath `heapq`.** `heapq` plain list par min-heap hai. Tuples element dar element compare hote hain, C++ tuples ki tarah, to `(value, list, position)` seedha chalta hai, aur Python ints kabhi overflow nahi hote. Reference pehle heads ki list banata hai aur ek baar `heapify` bulata hai, jo O(m) hai, `m` pushes ki jagah. Phir `heappop` aur `heappush` baaki kaam karte hain.

**C aur JavaScript: chhota binary heap.** Dono languages me priority queue nahi hai. Dono references heads ko binary heap ki tarah bichhe array me rakhte hain: slot `c` ke bachche `2c + 1` aur `2c + 2` hain. Push naya head ant me rakhta hai aur jab tak wo parent se chhota hai use upar swap karta hai. Pop aakhri head ko root par laata hai aur use uske chhote bachche ki taraf neeche swap karta hai. Dono O(log m) hain, library heaps jaise hi.

## Code likho

Agar plan saaf hai to code chhota hai. Pehle sanity checks:

- Kya heap **min**-heap hai: C++ me `greater<Head>`, Java me default order ya comparator?
- Kya comparator `Integer.compare` use karta hai, subtraction nahi?
- Kya pehle heads daalte waqt khaali lists chhodi gayi?
- Kya har heap entry list number aur position le kar chalti hai, taaki agli value mil sake?
- C++ me, kya `pop()` se pehle `top()` padha gaya?
- Kya output 1 string me banakar ek baar print hua?

[[code-tabs]]

C++ aur Java code ke wahi 3 hisse hain: lists padho, heap chalao, print karo. C++ me reader poora input 1 `fread` se leta hai aur minus sign haath se sambhalta hai. Values 1 `string` me jaati hain jo 1 `fwrite` se likhi jaati hai. Java me `DataInputStream` bytes padhta hai aur har number banata hai, phir se minus sign ka dhyaan rakh kar, aur `StringBuilder` 1 `print` ke liye output jama karta hai. Dono me har loop step 1 entry pop karta hai aur zyada se zyada 1 push karta hai, to heap kabhi lists ki ginti se bada nahi hota.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur heap dekhte hain.

[[visual:merge-dry-run]]

3 heads (1, 0, 0), (−2, 1, 0) aur (0, 2, 0) andar jaate hain. Sabse chhota list 2 ka −2 hai; wo print hota hai, aur list 2 4 deti hai. Ab heads 1, 4 aur 0 hain: list 3 ka 0 print hota hai, aur list 3 7 deti hai. Heads 1, 4 aur 7: 1 print hota hai, aur list 1 4 deti hai. Heads 4, 4 aur 7: tie list 1 ko milta hai, to uska 4 print hota hai, aur list 1 khatam. Phir list 2 ka 4 print hota hai, aur list 2 10 deti hai. Heads 7 aur 10: 7 print hota hai, list 3 khatam, aur aakhri value 10 print hoti hai. Output −2 0 1 4 4 7 10 hai.

**Time complexity:** O(N log m). `N` me se har value ek baar push aur ek baar pop hoti hai, zyada se zyada `m` entries wale heap par. Padhna aur print karna O(N + m) hai.

**Space complexity:** heap ke liye O(m), plus lists aur output ke liye O(N + m).

Dilchasp observations:

- **Bachi hui sabse chhoti value hamesha ek head hai.** Isiliye `m` candidates kaafi hain, `N` nahi.
- **Heap entry ek chhota record hai.** Value order tay karti hai; list aur position batate hain ki agla kya push karna hai.
- **Default heap language ke hisaab se alag hai.** C++ sabse bada deta hai, Java aur Python sabse chhota. `top()` ya `peek()` bulane se pehle jaano ki tumhare haath me kaunsa hai.
- **Compare karo, kabhi subtract nahi.** Jo values `int` me aati hain unka difference shayad na aaye.

Humne kaise test kiya:

- Brute force, jo saari values sort karta hai, ne har test jaancha.
- Kai lists me ±2 · 10^9 ke 1000 ke andar wali values ke tests comparator `a[0] − b[0]` pakadte hain.
- Jin tests me lists girte order me aati hain wo max-heap turant pakadte hain.
- 1 value wali 10^5 lists ka test, aur 2 values wali 5 · 10^4 lists ka test, saare heads ka scan pakadte hain.
- Bahut khaali lists, sirf 1 list, aur saari barabar values wale tests edges cover karte hain.

Aam galtiyan:

- C++ me `greater<T>` ke bina `priority_queue<T>`: max-heap.
- ±2 · 10^9 ke paas ki values ke saath Java comparator me `a[0] − b[0]`.
- Khaali list ka head push karna, jo uske ant ke paar padhta hai.
- Abhi pop hui list ki agli value push karna bhoolna, jisse wo list apni 1st value ke baad ruk jaati hai.
- C++ me `int x = pq.pop();`, jo compile nahi hota, kyunki `pop()` `void` lautata hai.

Is chapter ke related problems: `smallest-token-heap` (push aur pop wala min-heap) aur `kth-largest-stream` (stream par fixed size ka heap).

Interview follow-ups:

- **Agar lists disk par badi files hon, aur har ek ki sirf 1 value memory me aaye?** Heap merge pehle se aise hi chalta hai: use har list ka sirf abhi ka head chahiye. External sorting sorted tukdon ko aise hi merge karti hai.
- **Agar hume merged order ki sirf pehli `t` values chahiye?** `t` pops ke baad ruk jao. `heapify` ke saath kharcha O(m + t log m) hai.
- **Agar har value sirf ek baar chahiye?** Aakhri print hui value yaad rakho aur uske barabar pop ko chhod do.
- **Agar har list non-increasing order me sorted ho aur hume merged list sabse bade se sabse chhote tak chahiye?** Max-heap lo: plain C++ `priority_queue`, ya `(a, b) -> Integer.compare(b[0], a[0])` ke saath Java ka `PriorityQueue`.
- **Kya heap ke bina kar sakte hain?** Haan: lists ko jodiyon me merge karo, merge sort ke merge step ki tarah, round dar round. Har round lists ki ginti aadhi karta hai aur O(N) leta hai, to ye bhi O(N log m) hai.

**Revision card:** `m` sorted lists merge karo: (value, list, position) ka min-heap, har non-empty list ka 1 head. Sabse chhota pop karo, print karo, us list ki agli value push karo. C++: `priority_queue<tuple<int,int,int>, vector<...>, greater<...>>`, `pop()` se pehle `top()` padho. Java: `Integer.compare` ke saath `PriorityQueue<int[]>`. O(N log m). Jaal: C++ default max-heap hai, `a[0] − b[0]` overflow hota hai, aur saare heads scan karna O(N · m) hai.

**Agli sabse chhoti value hamesha abhi ke heads me se ek hai, to min-heap me sirf heads rakho aur har pop ko apni hi list ki agli value laane do.**
