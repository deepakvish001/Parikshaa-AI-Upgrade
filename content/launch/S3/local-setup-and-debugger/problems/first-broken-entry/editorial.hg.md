## Samasya

**Ek day book me `n` entries hain jo accounts kholti hain, deposit, withdraw aur transfer karti hain. Rule todne wali har entry skip karo, pehli aisi entry batao, aur har open account ka final balance print karo.**

```
Input:
8
O 7
O 3
D 7 500
T 7 3 200
W 3 250
T 3 3 100
D 9 50
W 7 300

Output:
BROKEN 5
2
3 200
7 0
```

Accounts 7 aur 3 khulte hain. Account 7 ko 500 milte hain aur wo 200 account 3 ko bhejta hai, to 7 ke paas 300 aur 3 ke paas 200 hain. Entry 5 account 3 se 250 chahti hai, par uske paas sirf 200 hain: broken. Entry 6 account 3 se account 3 me paisa bhejti hai: broken. Entry 7 account 9 use karti hai, jo kabhi khula hi nahi: broken. Entry 8 account 7 se poore 300 leti hai, jo allowed hai. Pehli broken entry 5 hai, aur 2 accounts 200 aur 0 par khatam hote hain.

Yahan koi chalaak algorithm nahi hai. Balances ka ek map aur 4 dhyaan se likhe checks ise solve karte hain. Ye problem is chapter me isliye hai kyunki aasaan dikhne wale code me ek naye tarah ke bugs hain: na overflow, na crash, na sanitizer ka message. Program chalta hai aur bharose layak dikhne wala galat jawab print karta hai. Yahi wo bugs hain jahan debugger apni jagah kamata hai.

## Samasya samjho

Seedha code par mat kudo. Pehle pakka karo ki poocha kya gaya hai.

Statement ko hisson me todo:

- **Entries order me process hoti hain.** Koi entry broken hai ya nahi, ye us se pehle hui baaton par depend karta hai.
- **Broken entry kuch nahi badalti.** Wo account nahi kholti, aur ek bhi rupee nahi hilati. Book agli entry ke saath aage badhti hai.
- **Hum sirf pehli broken entry batate hain.** Baad ki broken entries bhi skip hoti hain, par unke numbers print nahi hote.
- **Final list sirf open accounts ki hai.** Jo number kisi broken entry me use hua par kabhi khula nahi, wo account nahi hai.

4 tarah ki entries aur unke rules, likh kar:

| Entry | Matlab | Broken kab |
|---|---|---|
| `O x` | account `x` balance 0 ke saath kholo | `x` pehle se open hai |
| `D x v` | account `x` me `v` jodo | `x` open nahi hai |
| `W x v` | account `x` se `v` lo | `x` open nahi hai, ya uska balance `v` se kam hai |
| `T x y v` | `x` se `y` me `v` bhejo | `x` ya `y` open nahi hai, ya `x = y`, ya `x` ka balance `v` se kam hai |

Solution ka shape, use jaanne se pehle:

```
for each entry in order: check its rule -> if fine, apply it; if broken, remember it if it is the first -> print verdict and sorted balances
```

> **Note:** "Pehle check, phir apply" hi poora design hai. Is problem ka har bug in 2 steps ko milaane se aata hai: check karte waqt kuch badal dena, ya badalne ke baad check karna.

### Input ke baare me sawaal

- Kitni entries? **1 se 10^5 tak.** O(n log n) ke aas paas kuch bhi theek hai. O(n^2) lagbhag 10^10 steps hai, bahut slow.
- Account numbers kitne bade hain? **1 se 10^9 tak.** Hum account number se index hone wala array nahi bana sakte. Hume map chahiye, ya numbers compress karne honge.
- Amount kitna bada hai? **1 se 10^9 tak.** Ye `int` me fit hota hai.
- Balance kitna bada ho sakta hai? 10^9 ke 10^5 deposits tak, to **10^14 tak**. Ye `int` me fit nahi hota. Balances C++ me `long long` aur Java me `long` hone chahiye.

### Output ke baare me sawaal

- Kitni lines? 2 lines, phir har open account ki 1 line.
- Kis order me? **Badhte account number me.** C++ me `std::map` apni keys sorted rakhta hai. Java aur JavaScript me hum keys ko numbers ki tarah sort karte hain.
- Kya output unique hai? **Haan.** Rules sab kuch tay karte hain.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur dekhte hain kya hota hai.

**Example 1:** upar wala sample, jawab `BROKEN 5`, phir accounts 3 aur 7, 200 aur 0 ke saath.

**Kyun ye example?** Entry 5 balance se zyada lene ki koshish karti hai. Agar program pehle paisa le aur baad me check kare, to problem dikhne tak account 3 pehle hi -50 par hai. Verdict `BROKEN 5` phir bhi sahi hoga, par balance galat hoga. Ye example dikhata hai ki sirf verdict poora jawab nahi hai.

**Example 2:**

```
7
O 5
D 5 1000000000
D 5 1000000000
D 5 1000000000
T 5 5 1
W 8 1
D 8 70
```

Jawab `BROKEN 5` hai, phir 1 account: `5 3000000000`.

**Kyun ye example?** Isme 3 traps chhupe hain. Pehla, balance 3000000000 2147483647 se bada hai, to use 64 bits chahiye. Doosra, entry 5 account 5 se khud me transfer hai, aur account 5 ke paas kaafi se zyada paisa hai. Sirf rule `x = y` ise broken banata hai. Teesra, entries 6 aur 7 account 8 use karti hain, jo kabhi khula nahi. Jo program account 8 ko sirf dekhne se bana deta hai, wo entry 7 ka deposit accept karega aur ek 2nd account print karega.

**Example 3:**

```
3
O 2
D 2 10
W 2 10
```

Jawab `ALL OK` hai, phir `2 0`.

**Kyun ye example?** Ye theek poora balance leta hai. Rule hai "broken jab balance `v` se kam ho", to `v` ke barabar balance theek hai. Jo program `balance >= v` ki jagah `balance > v` likhta hai, wo entry 3 ko broken kahega.

Hum kya notice karte hain?

- **Har entry ko sirf current state chahiye.** Hume history nahi chahiye, sirf "kaun se accounts open hain" aur "abhi har ek ke paas kitna hai". Account number se balance ka map dono rakhta hai: koi number theek tab open hai jab wo map ki key hai.
- **Checks ko state nahi badalni chahiye.** Rule check karne ke liye account dekhna use kabhi banana nahi chahiye.
- **Pehli broken entry bas ek number hai jo hum ek baar set karte hain.** `first = 0` se shuru karo, aur jab koi entry rule tode aur `first` abhi bhi 0 ho, to `first = i` set karo.

Par pehle ek slow solution banate hain jis par hum poora bharosa karein.

### Brute force

Sirf accepted entries ki list rakho. Nayi entry check karne ke liye jo chahiye wo us list se dobara banao:

```
accepted = empty list
for each entry i:
    is_open(a)  = some accepted entry is "O a"
    balance(a)  = sum over accepted entries: +v for D into a, -v for W from a, -v / +v for T from / to a
    check the rule of entry i with is_open and balance
    if fine: add it to accepted; else if first == 0: first = i
at the end: every "O a" in accepted is an account; print a and balance(a), sorted by a
```

Ye sahi kyun hai? Kisi account ka balance theek un accepted entries ka sum hai jo use chhooti hain. Broken entries list me kabhi nahi judti, to wo kuch nahi badalti. Har check upar ki table ko shabd dar shabd follow karta hai.

Kitna fast hai? Har check `i` tak accepted entries scan karta hai. Saari entries par ye lagbhag `n^2 / 2` steps hai, `n = 10^5` ke liye 5 · 10^9, aur har step kuch comparisons karta hai. Iske hamare C++ version ne hamare sabse bade test par lagbhag 21 seconds liye, jabki limit 1 second hai. Hum ise chhote tests ke checker ki tarah rakhte hain, Python me likha hua.

### Optimal

Slow hissa state ko baar baar dobara banana hai. To hum state khud rakhte hain: account number se balance ka ek map `bal`.

- `x` theek tab open hai jab `x` `bal` ki key hai.
- Open account `x` ka balance `bal[x]` hai.

Har entry ke liye hum 2 alag steps karte hain.

**Step 1, check.** Map ko sirf padho:

- `O x`: theek jab `x` key nahi hai.
- `D x v`: theek jab `x` key hai.
- `W x v`: theek jab `x` key hai aur `bal[x] ≥ v`.
- `T x y v`: theek jab `x` aur `y` keys hain, `x ≠ y`, aur `bal[x] ≥ v`.

**Step 2, apply,** sirf tab jab step 1 ne theek kaha:

- `O x`: `bal[x] = 0` set karo.
- `D x v`: `bal[x] += v`.
- `W x v`: `bal[x] -= v`.
- `T x y v`: `bal[x] -= v` aur `bal[y] += v`.

Agar step 1 ne broken kaha, aur `first` abhi bhi 0 hai, to `first = i` set karo. Aakhir me `ALL OK` ya `BROKEN first` print karo, phir map ka size, phir har key aur value badhte key order me.

Chalo Example 1 chalaate hain:

- Entry 1, `O 7`: 7 key nahi hai, theek. `bal = {7: 0}`.
- Entry 2, `O 3`: theek. `bal = {3: 0, 7: 0}`.
- Entry 3, `D 7 500`: 7 open hai, theek. `bal = {3: 0, 7: 500}`.
- Entry 4, `T 7 3 200`: dono open, 7 ≠ 3, 500 ≥ 200, theek. `bal = {3: 200, 7: 300}`.
- Entry 5, `W 3 250`: 200 < 250, broken. `first = 5`. Kuch nahi badalta.
- Entry 6, `T 3 3 100`: `x = y`, broken. `first` 5 hi rehta hai.
- Entry 7, `D 9 50`: 9 open nahi hai, broken.
- Entry 8, `W 7 300`: 300 ≥ 300, theek. `bal = {3: 200, 7: 0}`.

Output `BROKEN 5`, `2`, `3 200` aur `7 0` hai. Sahi.

Ab Example 2: 3 deposits ke baad `bal = {5: 3000000000}`. Entry 5 `T 5 5 1` hai: dono "accounts" open hain aur paisa hai, par `x = y`, to ye broken hai aur `first = 5`. Entry 6 `W 8 1` hai: 8 key nahi hai, broken, aur map ko chhua nahi jaata. Entry 7 `D 8 70` hai: 8 ab bhi key nahi hai, broken. Output `BROKEN 5`, `1` aur `5 3000000000` hai.

**Ye sahi kyun hai?** Har entry ke baad hum 1 promise rakhte hain: `bal` ki keys theek open accounts hain, aur har value theek us account ka balance hai. Shuru me map khaali hai aur kuch open nahi, to promise sach hai. Step 1 sirf padhta hai, to wo promise nahi tod sakta. Step 2 sirf theek entry ke liye chalta hai, aur map ko theek waise badalta hai jaise statement kehta hai ki wo entry accounts badalti hai. Broken entry book me kuch nahi badalti aur map me bhi kuch nahi. To har entry ke baad promise sach rehta hai, har check sachchi state par hota hai, aur final map sachchi final state hai.

**Kitna fast hai?** Har entry kuch map operations karti hai. `std::map` ya `TreeMap` ke saath har ek O(log n) hai, hash map ke saath average O(1). Kul O(n log n), plus printing ke liye accounts sort karne ka O(c log c). 10^5 entries ke liye ye C++ me kuch milliseconds hai.

### Har language ki details

**C++: `bal[x]` read nahi hai.** `std::map` ke liye `operator[]` `x` ki value ka reference deta hai, aur agar `x` missing hai to pehle `x` ko value 0 ke saath **insert** karta hai. To unknown `x` par `if (bal[x] >= v)` account `x` bana deta hai. Checks ke liye `bal.count(x)` ya `bal.find(x)` use karo, jo kabhi insert nahi karte. Hamara reference `count` aur `find` se check karta hai, aur `bal[x]` sirf step 2 me use karta hai, jahan `x` pakka open hai (ya khul raha hai).

**C++ aur Java: 64-bit balances.** C++ me `map<int, long long>`, Java me `HashMap<Integer, Long>`. 10^9 ke 3 deposits hi `int` range ke paar chale jaate hain.

**Java: order me print karna.** `HashMap` ka koi order nahi hota. Hum keys ko ek `Integer[]` me copy karke sort karte hain. `TreeMap` bhi chalega, aur wo hamesha sorted rehta hai.

**Kaunsa map: sorted ya hashed?** Yahan dono chalte hain. `std::map` ya `TreeMap` keys order me rakhta hai, to final printing ko sort nahi chahiye, aur 10^5 keys ke liye har operation lagbhag 17 steps leta hai. `unordered_map` ya `HashMap` average me har operation par tez hai, par uska koi order nahi, to hum aakhir me keys ek baar sort karte hain, jo `c` accounts ke liye O(c log c) hai. 10^5 entries ke saath farak kuch milliseconds ka hai. Wo chuno jo tumhari language me code sabse simple banaye. C++ me wo `std::map` hai: wo sorted hai, aur uske `count` aur `find` bina insert kiye padhte hain. Dhyaan do ki `unordered_map` me bhi `std::map` jaisa hi `operator[]` trap hai: wo bhi missing key insert karta hai.

**C: koi map hi nahi.** C reference pehle poori book padhta hai, har account number jama karta hai, unhe sort karta hai aur copies hataata hai. Phir har number ko binary search se ek index milta hai, aur 2 saade arrays "open hai" aur balance rakhte hain. Ise coordinate compression kehte hain.

**JavaScript: numbers ki tarah sort karo.** `Map.has` bina insert kiye padhta hai. Balances 2^53 se neeche rehte hain, to `Number` exact hai. Par keys ko `(a, b) => a - b` se sort karna hoga. Default `sort()` text compare karta hai, aur wo 100 ko 20 se pehle rakh dega.

> **Note:** Python me `x in bal` bina insert kiye padhta hai, aur `bal.get(x)` bhi. Par `collections.defaultdict` `bal[x]` par insert karta hai, bilkul C++ jaisa. Agar tum use use karo, to `in` se check karo.

### Lubhaane wale galat raaste

**Galat raasta 1: pehle apply, baad me check.** Withdrawal ko `bal[x] -= v; if (bal[x] < 0) broken` likhna natural lagta hai. Test sahi hai: entry theek tab broken hai jab result negative ho.

**Lekin ye galat jawab deta hai!** Paisa pehle hi hil chuka hai, aur use koi wapas nahi hilata. Example 1 me entry 5 account 3 ko -50 par chhod deti hai, aur program `3 200` ki jagah `3 -50` print karta hai. Verdict line ab bhi `BROKEN 5` hai, to output par jaldi ki nazar bug nahi dikhati. Transfer me ye aur bura hai: paisa `y` me bhi pahunch jaata hai.

**Galat raasta 2: `x ≠ y` bhool jaana.** Account se khud me transfer, jab account ke paas kaafi paisa ho, baaki har check pass kar leta hai, aur use apply karne se kuch nahi badalta. To program ko kuch galat nahi dikhta. Example 2 me wo entry 5 skip karta hai aur `BROKEN 6` print karta hai.

**Galat raasta 3: check me `bal[x]`.** Lubhaane wala khayal ye hai: "unknown account ka balance 0 hai, to wo kabhi pay nahi kar sakta, to mujhe check karne ki zaroorat nahi ki wo exist karta hai". Us 1 entry ke liye verdict sahi bhi hai, kyunki har `v ≥ 1` ke liye `0 ≥ v` false hai. Par `bal[x]` ne abhi account `x` bana diya. Example 2 me entry 6 `W 8 1` account 8 banati hai, phir entry 7 `D 8 70` accept hoti hai, aur program 2 accounts print karta hai, `8 70` ke saath.

**Galat raasta 4: `int` balances.** Java me `HashMap<Integer, Integer>` natural lagta hai, kyunki amount `int` me fit hota hai. Example 2 me 3 deposits 3000000000 banate hain, jo -1294967296 me wrap ho jaata hai.

**Galat raasta 5: history se balance dobara banana.** Ye brute force hai. Sahi hai, par O(n^2) hai aur TLE milta hai.

**Galat raasta 6: doosre `O` par reset.** Agar open bina check ke apply hota hai, to open account par `O 4` uska balance wapas 0 kar deta hai. Hamara ek test deposit ke baad theek yahi karta hai.

### Tools ise kaise pakadte hain

Is problem ka surprise ye hai. Har galat C++ program ko is chapter ke sabse mazboot flags ke saath build karo:

```
g++ -std=c++17 -g -O0 -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in.txt
```

Compile time par koi warning nahi, aur chalte waqt koi message nahi. Har program bas apna galat jawab print karta hai. Tools ka ye sahi behaviour hai: na overflow hai, na galat index, na free hui memory. Code theek wahi karta hai jo wo kehta hai. Bas wo galat baat kehta hai. Logic ke bugs ke liye tool debugger hai: tum program ko sahi line par rokte ho aur state dekhte ho.

**Galat raasta 1: broken branch par breakpoint.** `-g -O0` ke saath build karo, taaki debugger har variable dekhe, aur har baar ruko jab koi entry broken paayi jaaye. Hamare galat program me wo line 43 hai, to hum conditional breakpoint use karte hain:

```
(gdb) break 43 if !ok
(gdb) run < in.txt
Breakpoint 1, main () at main.cpp:43
43	        if (!ok && first == 0) first = i;
(gdb) print i
$1 = 5
(gdb) print bal
$2 = std::map with 2 elements = {[3] = -50, [7] = 300}
```

Program entry 5 par ruka, pehli broken entry. Usne abhi kuch print nahi kiya, par map pehle hi -50 keh raha hai. Broken entry ko kuch nahi badalna tha. Output likhe jaane se pehle hi bug mil gaya. `print bal` poore `std::map` par chalta hai kyunki GDB standard containers dikhana jaanta hai.

**Galat raasta 3: map ko badhte dekho.** Example 2 ko `in.txt` ki tarah use karo. Entry 6 se aage har entry se pehle ruko, map dekho, aur check par step over karo:

```
(gdb) break 40 if i >= 6
(gdb) run < in.txt
Breakpoint 1, main () at main.cpp:40
40	        if (allowed(op, x, y, v)) {
(gdb) print op
$2 = 87 'W'
(gdb) print bal
$3 = std::map with 1 element = {[5] = 3000000000}
(gdb) next
42	        } else if (first == 0) {
(gdb) print bal
$4 = std::map with 2 elements = {[5] = 3000000000, [8] = 0}
```

Check se pehle map me 1 element hai. Ek aise function ke baad jise sirf **padhna** tha, usme 2 hain: account 8 balance 0 ke saath aa gaya. Jab bhi koi check state badle, check hi bug hai.

**Galat raasta 2: condition ke saath function par breakpoint.** Tum function ke andar sirf tab ruk sakte ho jab uske arguments shak wale dikhein, aur `finish` call ke end tak chalata hai aur dikhata hai ki usne kya return kiya:

```
(gdb) break allowed if x == y
(gdb) run < in.txt
Breakpoint 1, allowed (op=84 'T', x=5, y=5, v=1) at main.cpp:8
(gdb) print bal
$3 = std::map with 1 element = {[5] = 3000000000}
(gdb) finish
Value returned is $4 = true
```

5 se 5 ka transfer allowed ho gaya. Statement kehta hai ki nahi hona chahiye.

**Java me galat raasta 4: `java -ea` aur 1 assert.** Java me sanitizer nahi hai, par har badlaav ke baad ek assert wo kehta hai jo hamesha sach hona chahiye. Testing ke waqt jodo:

```java
bal.put(x, bal.get(x) + (int) v);
assert bal.get(x) >= 0 : "account " + x + " has balance " + bal.get(x);
```

Deposit kabhi balance negative nahi kar sakta, to ye assert kabhi fail nahi hona chahiye. Example 2 par `java -ea Main < in.txt` chalao:

```
Exception in thread "main" java.lang.AssertionError: account 5 has balance -1294967296
	at Main.apply(Main.java:20)
```

`-ea` ke bina assert skip hota hai aur program `5 -1294967296` print karta hai. `-ea` ke saath wo theek line par, theek account ke saath ruk jaata hai. C++ me `int` balances aur `int` amount ke saath `-fsanitize=undefined` wahi bug signed overflow ki tarah pakad leta, kyunki wahan addition khud `int` me hota hai.

> **Note:** Assert state ke baare me code me likha ek rule hai: "balance kabhi negative nahi hota", "broken entry map ko jaisa tha waisa chhodti hai". Tum 2nd wala bhi likh sakte ho: check se pehle map copy karo, aur broken entry ke baad assert karo ki map copy ke barabar hai. Wo 1 assert galat raaste 1, 3 aur 6 ek saath pakadta hai. Wo slow hai, to wo local testing ki cheez hai, submission ki nahi.

**Galat raasta 5 aur `time`.** Generator se sabse bada input banao aur program time karo:

```
python3 gen.py > big.txt
time ./main < big.txt
```

History se dobara banane wale program ne 10^5 entries par lagbhag 21 seconds liye. Reference ne kuch milliseconds liye.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya har rule kisi bhi balance ke badalne se pehle check hota hai?
- Kya checks map ko sirf padhte hain (C++ me `count` ya `find`, Java me `containsKey`, Python me `in`, JavaScript me `has`)?
- Kya transfer ke liye `x ≠ y` check hota hai?
- Kya "kaafi paisa" `bal[x] >= v` likha hai, `>` nahi?
- Kya balances 64-bit hain?
- Kya accounts badhte numeric order me print hote hain, count wali line pehle?

[[code-tabs]]

C++ aur Java ka code line by line milta hai: balances ka map, ek function `allowed` jo sirf padhta hai, ek function `apply` jo sirf likhta hai, aur ek loop jo `allowed` ke haan kehne par `apply` call karta hai aur warna pehli broken entry note karta hai. C++ `std::map` use karta hai, jo printing ke liye pehle se sorted hai. Java `HashMap` use karta hai aur aakhir me keys sort karta hai. Python `dict` use karta hai, JavaScript `Map`, aur C account numbers ko indexes me compress karta hai.

## Jaancho aur seekho

Chalo Python reference ko Example 1 par chalaate hain aur map, entry number aur `first` dekhte hain.

[[visual:broken-entry-dry-run]]

1st 4 entries apply hoti hain, aur map `{7: 300, 3: 200}` ban jaata hai. Entry 5 pehli broken entry hai, to `first` 5 ban jaata hai aur map nahi badalta. Entries 6 aur 7 bhi broken hain, par `first` 5 hi rehta hai. Entry 8 account 7 ka sab le leti hai. Aakhir me 2 accounts order me print hote hain: 3 ke saath 200, phir 7 ke saath 0.

**Time complexity:** O(n log n). Har entry constant number of map operations karti hai, tree map me har ek O(log n), aur final printing zyada se zyada `n` accounts sort karti hai. Brute force O(n^2) hai.

**Space complexity:** map ke liye O(n).

Dilchasp observations:

- **Pehle check, phir apply.** 2 steps ko 2 alag functions me rakho, aur pehle 3 galat raaste likhna mushkil ho jaata hai.
- **Read ko state nahi badalni chahiye.** C++ me `bal[x]` bhes badla hua write hai. Java me `get` aur Python me `in` sachche reads hain.
- **Verdict line sahi ho sakti hai jabki jawab galat ho.** Galat raaste 1 aur 3 sahi `BROKEN i` print karte hain aur phir bhi balances par fail hote hain. Hamesha poora output compare karo.
- **Sanitizers toota code dhoondhte hain, tooti logic nahi.** Logic ke liye program ko wahan roko jahan rule tay hota hai aur state dekho.

Humne ise kaise test kiya:

- History se har balance dobara banane wale brute force ne har chhota test check kiya.
- Balance se thoda upar ke withdrawals aur transfers wale tests "pehle apply, baad me check" pakadte hain.
- Kaafi paise wale self-transfers ke tests missing `x ≠ y` pakadte hain.
- Jo tests kabhi na khule account ko chhoote hain aur baad me usi number me deposit karte hain, wo check me `bal[x]` pakadte hain.
- 10^9 ke bahut deposits wale tests 2^31 se bahut upar ke balances dete hain.
- 10^9 tak ke account numbers wale tests, aur numbers 3, 20, 100 aur 1000000000 wala test, numeric order check karte hain.
- 10^5 entries wale tests history rebuild ka time khatam kar dete hain.

Aam galtiyan:

- Check se pehle balance badalna, aur use undo na karna.
- Bhool jaana ki usi account me transfer broken hai.
- C++ me check me `bal[x]` use karna.
- "`v` ke barabar balance" ko kaafi na maanna.
- Doosre `O` par open account reset karna.
- Kabhi na khule accounts print karna.
- JavaScript me account numbers ko text ki tarah sort karna.
- Balances `int` me rakhna.

Is chapter ki related problems: `overflowing-area-total` (ek overflow jise UBSan 1 line me bata deta hai) aur `checked-schedule-gaps`.

Interview follow-ups:

- **Agar hume sirf pehli nahi, har broken entry batani ho?** 1 variable ki jagah numbers ek list me jama karo. Baaki sab same hai.
- **Agar broken entry book ko rok de?** Tab pehli broken entry par loop se bahar niklo, aur final balances wo hain jo uske theek pehle the.
- **Agar accounts band ho sakte hain, aur band account ka balance 0 hona chahiye?** Ek rule `C x` jodo: broken agar `x` open nahi hai ya `bal[x] ≠ 0`; warna `x` erase karo. Uske baad `O x` phir se allowed hai.
- **Agar transfer ek credit limit tak overdraw kar sakta hai?** Sirf check badalta hai: `bal[x] - v ≥ -limit`. Tab balances negative ho sakte hain, to 64-bit type aur bhi zaroori hai.
- **Agar entries ek saath kai branches se aayein?** Tab 2 entries ek hi balance padh sakti hain isse pehle ki koi bhi likhe, aur check-then-apply order threads ke beech toot jaata hai. Ye concurrent programming ki race condition hai, aur ise locks ya transactions se solve kiya jaata hai.

**Revision card:** har entry ke liye rule ko aise lookups se check karo jo insert nahi karte, sirf pass hone par apply karo, sirf pehla broken index rakho; O ko `x` open nahi chahiye, D ko `x` open, W ko `x` open aur `bal[x] ≥ v`, T ko dono open, `x ≠ y` aur `bal[x] ≥ v`; balances 64-bit hain; accounts numeric order me print karo; logic bugs par sanitizers chup rehte hain, to debugger me broken branch par ruko aur map print karo; O(n log n).

**Pehle check, baad me badlaav, aur kisi check ko kabhi likhne mat do: tab pehli broken entry aur har balance sahi nikalte hain, aur debugger tumhe wo pal dikhata hai jab wo sahi na nikalte.**
