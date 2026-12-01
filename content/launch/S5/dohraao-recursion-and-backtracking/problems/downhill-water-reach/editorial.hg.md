## Samasya

**Tanks `1..n` ek parent list se diye pipes ka tree banate hain, aur bada number matlab neecha tank. Paani tank se child tak tabhi behta hai jab child neeche ho. Tank ki reach ye hai ki us tank me paani daalne par kitne tanks ko paani milta hai. Sabse badi reach aur saari reaches ka jod print karo. Tree `10^5` tanks gehra ho sakta hai.**

```text
Input          Output
5              4 10
2 0 2 3 3
```

Tank 2 main tank hai. Wo tank 1 (upar, koi bahaav nahi) aur tank 3 (neeche) ko pipe deta hai. Tank 3 tanks 4 aur 5 ko deta hai, dono neeche. To reaches 1, 4, 3, 1 aur 1 hain: sabse badi 4 hai aur jod 10.

## Samasya samjho

Seedhe code par mat koodo. Ye revision ki samasya hai, to isme module ke do ideas mile hain: leap of faith (node ki value uske children ki values se) aur recursion ka practical paksh, stack khatam hone se pehle wo **kitni gehri** ja sakti hai. Statement gehraai ke baare me chetata hai; ye nahi batata ki uska kya karein.

> **Note:** Jab statement kahe "tree `10^5` nodes ki ek akeli chain ho sakta hai", to wo sirf time nahi, **stack** ke baare me bata raha hai. Recursive function likhne se pehle tay karo ki tumhari har language `10^5` nested calls kaise jhelegi.

Chalo statement ko uske **key hisson** me todte hain:

- `n` **tanks** hain. Number hi unchai ka kram hai: tank 1 sabse upar, tank `n` sabse neeche.
- Pipes ek **tree** banate hain. Main tank ke alawa har tank ka ek **parent** `p_v` hai. Pipes parent se child ki taraf jaate hain.
- Paani `v` se child `c` tak **sirf tab** behta hai jab `c > v` (child neeche hai). Wo kabhi upar parent tak nahi behta.
- `v` ki **reach** `v` ko khud aur har us tank ko ginti hai jahan paani pahunchta hai.
- Hum **sabse badi** reach aur saari reaches ka **jod** print karte hain.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
pair<long long, long long> waterReach(const vector<int>& parent) {
    // return {largest reach, sum of all reaches}
}
```

Abhi body nahi pata. Par input (ek parent list), output (do numbers) aur unke types pata hain.

### Input ke baare me sawaal

- Kya main tank hamesha tank 1 hai? **Nahi.** Koi bhi tank main tank ho sakta hai; wo hai jiska `p_v = 0`.
- Kya parent ka number hamesha child se chhota hai? **Nahi.** Yahi to poori baat hai: pipe upar ja sakta hai.
- Kya ek tank ke kai children ho sakte hain? **Haan**, `n - 1` tak (ek star).
- Tree kitna gehra ho sakta hai? **`10^5`**, jab wo ek lambi chain ho.

### Numbers ke baare me sawaal

- Ek reach kitni badi hai? Zyada se zyada `n = 10^5`.
- Jod kitna bada hai? Neeche jaati chain `1 → 2 → ... → n` par reaches `n, n - 1, ..., 1` hain, aur jod `n (n + 1) / 2 = 5000050000` hai. Ye `2^31 - 1` paar karta hai, to jod ko 64 bits chahiye.
- Kya jod chhota ho sakta hai? **Haan.** Agar har pipe upar jaaye, har reach 1 hai aur jod `n`.

### Output ke baare me sawaal

- Ek line par do numbers? **Haan**: sabse badi reach, phir jod.

> **Note:** Niyam `c > v` tanks ke **numbers** compare karta hai, kyunki numbers hi unchai ka kram hain. Padhne ke liye koi alag unchai nahi. Tank 7 se tank 3 ka pipe upar jaata hai, chahe input me tank 3 tank 7 se kitna bhi door ho.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle teen examples dekhte hain.

```text
n = 3, parents 0 1 2   (chain 1 -> 2 -> 3)   ->  3 6
```

**Kyun ye example?** Har pipe neeche jaata hai. Tank 1 saare 3 tanks tak pahunchta hai, tank 2 2 tak, tank 3 1 tak. Jod `3 + 2 + 1 = 6` triangle number hai, aur `10^5` tanks ke saath ye `5000050000` ban jaata hai.

```text
n = 4, parents 2 3 4 0   (chain 4 -> 3 -> 2 -> 1)   ->  1 4
```

**Kyun ye example?** Har pipe upar jaata hai. Har tank sirf khud tak pahunchta hai. Jo solution poore subtrees ginta hai (jaise pumps chalu hon), wo yahan `4 10` print karta hai.

```text
n = 4, parents 3 0 2 1   (chain 2 -> 3 -> 1 -> 4)   ->  2 6
```

**Kyun ye example?** Isme dono mile hain. Tank 2 tank 3 tak pahunchta hai, par 3 se 1 ka pipe upar jaata hai, to tank 2 ka paani 3 par ruk jaata hai. Tank 1 tank 2 ke paani se kat gaya hai, phir bhi tank 1 ki apni reach 2 hai, kyunki tank 4 ka uska pipe neeche jaata hai. To hume **har** tank ki reach nikaalni hai, upar jaate pipe ke neeche wale tanks ki bhi.

Kuch observations:

- **Observation 1:** `v` me daala paani `v` tak pahunchta hai, aur phir har neeche jaate pipe `v → c` se, theek un tanks tak jahan `c` me daala paani pahunchta. Wo sets overlap nahi karte, kyunki wo alag subtrees me hain.
- **Observation 2:** to `reach(v) = 1 + the sum of reach(c) over the children c with c > v`.
- **Observation 3:** har tank ki reach sirf uske children ki reaches par depend karti hai. Agar children parents se pehle khatam hon, to har reach ek baar nikalti hai.
- **Observation 4:** sabse bure case me tree ek chain hai, to "parents se pehle children" ka matlab kuch bhi khatam hone se pehle `10^5` levels neeche jaana hai.

### Brute force

Har tank ke liye, ek stack ke saath neeche chalo aur pahunche tanks gino:

```python
for s in range(1, n + 1):
    count = 0
    stack = [s]
    while stack:
        v = stack.pop()
        count += 1
        for c in children[v]:
            if c > v:
                stack.append(c)
```

Ye sahi hai aur isme recursion bilkul nahi. Par har walk utni keemat leta hai jitni reach wo dhoondhta hai, aur kul kaam **reaches ka jod** hai. Neeche jaati chain par ye `5 · 10^9` steps hai. **Seekh: jab har node ka ek walk wo kaam dohraata hai jo children kar chuke, to ilaaj hai children ke jawab yaad rakhna.**

### Optimal

Observation 2 ek recursive definition hai. Leap of faith use code me badalta hai:

```cpp
long long reachOf(int v) {
    long long r = 1;
    for each child c of v:
        long long sub = reachOf(c);   // every tank needs its own reach
        if (c > v) r += sub;          // only downhill pipes carry water
    reach[v] = r;
    return r;
}
```

**Vaada:** `reachOf(v)` `v` ki reach lautata hai aur `v` ke subtree ke har tank ki reach store karta hai. Bina children wale tank ke liye ye 1 lautata hai. Kisi aur tank ke liye children par calls par bharosa karo: har ek apna poora subtree store karta hai aur child ki reach lautata hai; hum sirf neeche wale children ki reaches jodte hain (Observation 1). Dhyaan do ki hum upar wale children par bhi `reachOf` **call** karte hain: jod ke liye unki apni reaches chahiye, chahe wo `v` me na judein.

`reachOf(root)` call karna har tank par ek baar jaata hai, to time `O(n)` hai. Phir ek loop sabse badi reach aur jod deta hai.

Poora algorithm yahi hai. Is samasya ka baaki hissa stack ke baare me hai.

#### Ye kitna gehra jaata hai, aur har language kya karti hai?

`10^5` tanks ki chain par `reachOf(root)` agle tank par `reachOf` call karta hai, jo agle ko call karta hai, aur aage: ek saath stack par `10^5` frames. Tab kya hota hai, ye language par depend karta hai:

```text
language     usual stack          10^5 frames?
C / C++      8 MB (Linux)         yes, if a frame is small (here about 48 to 80 bytes)
Java         512 KB to 1 MB       no: StackOverflowError near 10^4 frames on many judges
Python       limit of 1000 calls  no: RecursionError, and a raised limit can crash the process
JavaScript   about 1 MB           no: "Maximum call stack size exceeded" near 10^4 frames
```

To ek hi seedhe function ko har language me alag ilaaj chahiye.

**C++.** Hum recursion rakhte hain, aur frame chhota rakhte hain. Reference children ko do flat arrays (`start` aur `kids`) me rakhta hai aur seedhe index se loop karta hai, to frame me kuch integers aur ek return address hota hai. Humne naapa ki `10^5` frames 8 MB stack me compiler optimisation ke bina bhi aa jaate hain. `vector<vector<int>>` par `for (int c : children[v])` se loop karne wala version `-O2` ke saath chala par uske bina crash hua, kyunki iterators har frame ko bada banate hain. Jab gehraai seema ke paas ho, frame ka size matter karta hai.

**Java.** Aam ilaaj hai kaam ko ek naye thread me chalana jiska stack size hum chunte hain:

```java
Thread worker = new Thread(null, () -> { /* read, solve, print */ }, "main", 1 << 27);
worker.start();
worker.join();
```

Chautha argument `1 << 27` bytes, 128 MB, ka stack maangta hai. Main thread worker ko shuru karta hai aur `join()` se uska intezaar karta hai. Hamara runner Java ko pehle se bade stack ke saath chalata hai, par kai doosre judges nahi, to reference us par nirbhar nahi.

**Python, C aur JavaScript.** Hum recursion ko loop me badalte hain. Iske liye ek idea chahiye: ek **kram** jisme har tank apne parent ke baad aaye. Main tank se breadth-first kram me ye khoobi hai: hum main tank likhte hain, phir uske children, phir unke children, aur aage.

```python
order = [root]
for v in order:              # the list grows while we walk it
    order.extend(children[v])
```

Ab is list ko **ulta** chalo. `order` me har tank apne parent ke baad aata hai, to ulte walk me har tank apne parent se **pehle** aata hai, matlab jab hum us tak pahunchte hain uske saare children khatam ho chuke hote hain. Jab pipe neeche jaata hai, har tank apni reach apne parent ke chalte jod me daalta hai:

```python
downhill = [0] * (n + 1)
for v in reversed(order):
    r = 1 + downhill[v]
    reach[v] = r
    par = parent[v]
    if par != 0 and v > par:
        downhill[par] += r
```

Ye recursion wala hi formula hai; sirf hisaab-kitaab stack se array `downhill` me aa gaya. Isme recursion bilkul nahi, to koi language stack khatam nahi kar sakti.

#### Java thread wali line, tukda-tukda

Line `new Thread(null, () -> { ... }, "main", 1 << 27)` pehli baar jaadu lagti hai, to ise dheere padhte hain:

- `null` thread group hai. Hume uski zaroorat nahi; `null` ka matlab "current thread jaisa hi group".
- `() -> { ... }` kaam hai: ek lambda jo input padhta hai, `waterReach` call karta hai, aur print karta hai. Jo bhi gehra recurse kar sakta hai wo sab iske **andar** hona chahiye, kyunki sirf is thread ko bada stack milta hai.
- `"main"` thread ka sirf ek naam hai. Ye error messages me dikhta hai.
- `1 << 27` bytes me stack size hai, `134217728`, yaani 128 MB. Java machine ise ek request maanti hai; aam judges par ye maani jaati hai.

Phir `worker.start()` lambda ko naye thread me chalata hai, aur `worker.join()` main thread ko uske khatam hone tak rokta hai, taaki program jaldi khatam na ho. `IOException` jaisa checked exception is tarah ke lambda se bahar nahi ja sakta, isiliye reference use `UncheckedIOException` me lapet deta hai.

#### Stack khud naapo

Ek baar apni aankhon se seemayen dekhna faydemand hai. Seedha recursive `reachOf` likho aur use ek neeche jaati chain do, har baar lambai double karte hue: `10^3`, `2 · 10^3`, `4 · 10^3`, aur aage. JavaScript me program kahin `10^4` ke paas fail hota hai. Thread ke bina Java chhote default stack par lagbhag usi gehraai par fail hota hai. C++ chhote frame ke saath `10^5` jhel leta hai, aur function me ek bada local array rakhne par kahin pehle fail hota hai, kyunki tab har frame wo array saath le jaata hai. Paanch minute ka aisa experiment "kitna gehra bahut gehra hai" ke baare me kisi table se zyada sikhata hai.

#### Teesra tareeka: apna stack

Breadth-first kram par ulta walk ek loop rewrite hai. Doosra hai tanks ke ek explicit stack se call stack ki nakal: main tank push karo; jab tank pehli baar pop ho, use ek nishaan ke saath dobara push karo aur phir uske children push karo; jab wo doosri baar (nishaan ke saath) pop ho, uske saare children khatam hain, to uski reach nikaalo. Recursion theek yahi karti hai, bas stack call stack ki jagah heap par ek array me rehta hai, jahan `10^5` entries ki keemat lagbhag kuch nahi. Ye breadth-first version se thoda lamba hai, par recursion ki shakal rakhta hai, aur tree par kisi bhi post-order calculation ke liye chalta hai.

#### Index 0 se haath se chalao

Pehla sample loop version se chalate hain. Parents: tank 1 → 2, tank 2 main tank hai, tank 3 → 2, tank 4 → 3, tank 5 → 3. Children: tank 2 ke `[1, 3]`, tank 3 ke `[4, 5]`.

Breadth-first kram `[2, 1, 3, 4, 5]` hai. Ise ulta chalte hue:

```text
v = 5: r = 1 + 0 = 1, reach[5] = 1; parent 3, 5 > 3: downhill[3] = 1
v = 4: r = 1 + 0 = 1, reach[4] = 1; parent 3, 4 > 3: downhill[3] = 2
v = 3: r = 1 + 2 = 3, reach[3] = 3; parent 2, 3 > 2: downhill[2] = 3
v = 1: r = 1 + 0 = 1, reach[1] = 1; parent 2, 1 < 2: uphill, nothing added
v = 2: r = 1 + 3 = 4, reach[2] = 4; main tank
```

Reaches `1, 4, 3, 1, 1` hain. Sabse badi 4 hai aur jod 10.

Recursive C++ aur Java references yahi kaam alag kram me karte hain. Call tree:

```text
reachOf(2)
  reachOf(1)          no children: returns 1; 1 < 2, not added
  reachOf(3)
    reachOf(4)        returns 1; 4 > 3, added: r = 2
    reachOf(5)        returns 1; 5 > 3, added: r = 3
    returns 3; 3 > 2, added to tank 2: r = 4
  returns 4
```

Dono versions same reaches store karte hain.

#### Doosre sample par haath se chalao

Parents `3 0 2 1`: tank 2 main tank hai, phir `2 → 3`, `3 → 1`, `1 → 4`. Kram `[2, 3, 1, 4]` hai; ulta:

```text
v = 4: r = 1; parent 1, 4 > 1: downhill[1] = 1
v = 1: r = 2; parent 3, 1 < 3: uphill, nothing added
v = 3: r = 1; parent 2, 3 > 2: downhill[2] = 1
v = 2: r = 2
```

Reaches `2, 2, 1, 1`: sabse badi 2 hai aur jod 6. Tank 1 ki reach 2 hai, jabki upar se uske paas kabhi paani nahi aata: reaches tank **me** paani daalne ke baare me hain, main tank se jo aata hai uske baare me nahi.

#### Galat raaste jo dekhne layak hain

**Galat raasta 1: har tank ka ek walk.** Brute force sahi hai aur use recursion nahi chahiye, jo use surakshit mehsoos karata hai. Neeche jaati chain par ye `5 · 10^9` steps karta hai. **Seekh: har value ek baar, children se nikaalo, children ka kaam dobara ginne ki jagah.**

**Galat raasta 2: upar wale children ginna.** Har child ke liye `reach[parent] += reach[v]`, `v > parent` check ke bina, subtree sizes nikaalta hai. Pehle sample par ye kehta hai ki tank 2 4 ki jagah 5 tanks tak pahunchta hai. **Seekh: samasya ka niyam edges par baitha hai; har judne wali edge par use jaancho.**

**Galat raasta 3: `int` jod.** Har reach `int` me aa jaati hai, to jod ko bhi `int` banana aasaan hai. `10^5` tanks ki neeche jaati chain par jod `5000050000` hai aur ghoom jaata hai. **Seekh: `n` tak ki `n` values ka jod `n^2 / 2` tak ja sakta hai. Use `2^31` se jaancho.**

**Galat raasta 4: JavaScript (ya Python) me seedhi recursion.** Ye sabse saaf code hai aur har chhota test pass karta hai. Chain par ye stack overflow se mar jaata hai. Python me `sys.setrecursionlimit(10**6)` error message hata deta hai, par interpreter phir bhi apna asli stack khatam karke bina message ke crash kar sakta hai. **Seekh: `10^5` ke paas ki gehraai ke liye Java me bade stack wala thread aur Python aur JavaScript me ek saaf kram (ya apna stack) use karo.**

#### Hamare tests har galat idea ke saath kya karte hain

Tests aise bane hain ki upar ki har galti kahin dikh jaaye. `10^5` tanks ki neeche jaati chain sabse mushkil akela test hai: ye `10^5` gehri hai, to JavaScript ki seedhi recursion overflow karti hai; iska jod `5000050000` hai, to `int` jod ghoom jaata hai; aur iski reaches `5 · 10^9` tak judti hain, to har tank ka walk time se bahar ho jaata hai. Broom yahi alag shakal me karta hai, to sirf chains ke liye tune kiya solution bhi pakda jaata hai. Upar jaati chain utni hi gehri hai par har reach 1 hai: ye jod ki madad ke bina recursion ki gehraai pakadti hai. Mile-jule pipes wale chhote trees, dono samples se shuru, upar wale children jodne wale solutions pakadte hain. Aur shuffled numbers wale random gehre trees har us code ko pakadte hain jo maanta hai ki parent ka number hamesha child se chhota hai, jaise `n` se 1 tak ka loop jo har tank ko uske parent me jodta hai.

#### Ulta walk sahi kyun hai

Daava: jab ulta walk tank `v` tak pahunchta hai, `downhill[v]` me pehle se `v` ke saare neeche wale children ki reaches ka jod hai.

`v` ka har child `c` `order` me tab daala gaya jab `v` faila, to `c` `order` me `v` ke **baad** aata hai, aur isliye ulte walk me `v` se **pehle**. Jab walk `c` tak pahuncha, uske paas (wahi daava, ek level neeche) sahi `reach[c]` tha, aur usne use `downhill[v]` me theek tab joda jab `c > v`. Koi aur tank `downhill[v]` me nahi jodta, kyunki sirf children ka parent `v` hai. To jab `v` tak pahunchte hain, `downhill[v]` neeche wale children par `reach(c)` ka jod hai, aur `r = 1 + downhill[v]` theek Observation 2 ka formula hai. Bina children wale tank ka `downhill[v] = 0` hai aur use 1 milta hai, base case.

Ye phir se leap of faith hai, loop ke roop me likha: recursive call par bharosa karne ki jagah, hum bharosa karte hain ki kram ne children pehle hi khatam kar diye.

#### Jod ko dekhne ka doosra tareeka

Jod par ek badhiya jaanch hai. Tank `w` tank `u` ki reach me tab gina jaata hai jab `u` me daala paani `w` tak pahunche, yaani jab `u` se neeche `w` tak raaste ka har pipe neeche jaaye. To saari reaches ka jod ye bhi hai: har tank `w` ke liye, uske upar ke (`w` khud samet) un tanks `u` ki ginti jinse `w` tak neeche ka raasta poora dhalaan wala hai. `w` se upar jaate hue, ye wo tanks hain jo tab tak milte hain jab tak har parent ka number apne child se chhota ho. Neeche jaati chain ke liye ye `1 + 2 + ... + n` hai, wahi triangle number. Ye nazariya ek doosra `O(n)` tareeka deta hai, upar se neeche: parent chhota ho to `up(w) = 1 + up(parent)`, warna 1. Humne ise expected outputs ko cross-check karne ke liye use kiya.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya main tank parent 0 wale tank ke roop me dhoondha gaya, tank 1 maana nahi gaya? Haan.
- Kya child ki reach parent me **sirf** tab judti hai jab `child > parent`? Haan.
- Kya har tank ko apni reach milti hai, upar jaate pipe ke neeche bhi? Haan: recursion upar wale children ko bhi call karti hai, aur loop har tank par jaata hai.
- Kya jod 64-bit hai? Haan.
- C++: kya frame chhota hai (flat child arrays, index loop)? Haan.
- Java: kya kaam `1 << 27` stack wale thread me chalta hai, start aur join ke saath? Haan.
- Python, C, JavaScript: kya recursion bilkul nahi? Haan: ulta chalaya breadth-first kram.

Python, C++ aur Java references `v`, `r` aur `par` (ya child ki reach) ko naam wale variables me rakhte hain, taaki dry run har khatam tank aur har neeche jaata pipe dikha sake.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: ek formula, aur gehraai ke liye har language ka ek plan.

## Jaancho aur seekho

Chalo pehle sample par loop chalte dekhte hain. Tanks 5 aur 4 pehle khatam hote hain aur apni reaches tank 3 ko dete hain; tank 3 3 ko tank 2 tak deta hai; tank 1 khatam hota hai par kuch nahi deta, kyunki uska pipe upar jaata hai.

[[visual:water-dry-run]]

### Time complexity kya hai?

Child lists banana `O(n)` hai, breadth-first kram `O(n)`, aur ulta walk `O(n)`. Recursive version har tank par ek baar jaata hai. To Time complexity `O(n)` hai, har tank ke ek walk ke `O(n^2)` (reaches ka jod) ke muqable.

### Space complexity kya hai?

Child lists, kram aur reaches ke liye `O(n)`. Recursive versions `O(depth)` stack bhi use karte hain, `10^5` frames tak; loop versions bilkul nahi.

### Dilchasp observations

- Formula aasaan hissa tha; gehraai asli samasya thi. Contests me ek sahi recursive solution jo gehre test par crash ho, utne hi marks laata hai jitne galat.
- Jo bhi recursion sirf children ke results jodti hai ("post-order"), use parent-pehle kram par ulte walk me likha ja sakta hai. Ye trick tum `10^5` aur zyada nodes wale trees ke liye phir use karoge.
- Loop version kabhi nahi poochhta ki tree kitna gehra hai. Uski keemat chain, star ya random tree ke liye same hai, jo theek wahi hai jo hum aise code se chahte hain jise har test jhelna hai.
- Tank numbers ka kram unchai rakhta hai. Samasyaen aksar numbering ke andar aise doosra data chhupati hain.
- Reaches ka jod jodiyan (`u`, `w`) ginta hai jahan `u` ka paani `w` tak pahunchta hai. Jodiyon ko doosri taraf se ginna, jaise upar ke cross-check me, aksar aasaan raasta hota hai.

### Aam galtiyan

- Har tank ka ek walk (`O(n^2)`).
- Upar wale children ki reaches jodna.
- Sirf un tanks ki reaches nikaalna jahan main tank ka paani pahunchta hai, aur upar jaate pipe ke neeche ke tanks chhod dena.
- `int` jod.
- `10^5`-gehre tree par Java, Python ya JavaScript me seedhi recursion.
- Ye maanna ki tank 1 main tank hai, ya parent ka number hamesha child se chhota hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek tank; ek neeche jaata pipe; ek upar jaata pipe; sabse upar aur sabse neeche wale tank se stars; neeche aur upar jaati chhoti chains; poora neeche jaata ek shaakhaon wala tree; upar aur neeche jaate pipes ka mel; `10^5` tanks ki neeche jaati chain (jod `5000050000`, gehraai `10^5`); `10^5` tanks ki upar jaati chain (gehraai `10^5`, har reach 1); ek broom (`5 · 10^4` tanks ki neeche jaati chain aur baaki uske sire se latke, jod `3750075000`); shuffled numbers wale random gehre trees; aur ek random tree jahan numbers zyadatar main tank se door badhte hain.

### Interview follow-ups

- "Har tank ki reach print karo." `reach` array pehle se hai; use print karo. `10^5` tanks ke liye output lagbhag `7 · 10^5` characters hai.
- "Kuch pipes par pumps chalte hain." Tab pipe paani le jaata hai agar wo neeche jaaye **ya** uska pump chal raha ho. Sirf edge ka niyam badalta hai.
- "Paani parent tak bhi upar beh sakta hai agar parent neeche ho." Tab graph ab rooted tree nahi balki directed bahaav wala undirected tree hai; tum reaches ek doosre, upar se neeche wale pass (rerooting technique) se nikaaloge, phir bhi `O(n)` me.
- "Sirf number nahi, sabse badi reach wala tank dhoondho." Loop karte waqt sabse achhi reach ke saath tank number rakho; barabari par statement ko batana hoga kaunsa tank jeetega, jaise chhota number.
- "Parents ek-ek karke aate hain, aur har ek ke baad ab tak ka jod print karna hai." Cross-check wale nazariye se, naya leaf `w` jod me `up(w)` jodta hai, aur `up(w)` uske parent se turant pata hai: har naye tank ke liye `O(1)`.

**Reflection: is samasya ne module ke do tools jode. Leap of faith ne children ki reaches se ek line ka formula diya, aur recursion kitni gehri ja sakti hai ye jaanne ne bataya ki har language me use kaise chalayein: C++ me chhota frame, Java me bade stack wala thread, aur Python, C aur JavaScript me parent-pehle kram par ulta walk.**
