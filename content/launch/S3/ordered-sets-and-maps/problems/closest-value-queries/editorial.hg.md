## Samasya

**`insert v` aur `erase v` ke saath alag integers ka ek board rakho, aur har `closest v` ke liye board par `v` ke sabse paas wali value print karo, tie par chhoti wali, ya board khaali ho to `NONE`.**

```
Input:
10
insert 10
insert 4
insert 20
closest 7
closest 16
closest 11
erase 10
closest 12
closest 13
closest -100

Output:
4
20
10
4
20
4
```

Board par 4, 10 aur 20 hain. 7 ke liye 4 aur 10 dono 3 door hain, to chhoti value 4 jeetti hai. 16 ke liye 20 4 door hai aur 10 6 door. 11 ke liye 10 sabse paas hai. 10 erase hone ke baad 12 4 aur 20 dono se 8 door hai, to tie 4 jeetta hai. 13 ke liye 20 zyada paas hai, aur −100 ke liye sirf 4 paas hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Board ek set hai.** Har value zyada se zyada ek baar aati hai. Jo value pehle se hai uska `insert v` kuch nahi badalta, aur jo value nahi hai uska `erase v` kuch nahi badalta.
- **"Sabse paas" matlab sabse chhota distance `|w − v|`.** Agar `v` khud board par hai to wo bhi ginti hai: uska distance 0 hai.
- **Tie chhoti value ko jaata hai.** Agar 2 values `a < v < b` ke liye `v − a = b − v` ho, to hum `a` print karte hain.
- **`NONE` sirf tab jab board khaali ho.** Agar board par kam se kam 1 value hai, to hamesha ek sabse paas wali value hai.
- **Values negative aur bahut badi ho sakti hain.** Ye −2 · 10^9 se 2 · 10^9 tak jaati hain.

Hal pata nahi, par dhaancha pata hai:

```
read q -> for each line: change the board, or find the nearest value -> print the answers in order
```

> **Note:** Ek akeli value 32-bit `int` me aa jaati hai, jiski range −2147483648 se 2147483647 hai. Par 2 values ke beech ka **distance** `2 · 10^9 − (−2 · 10^9) = 4 · 10^9` jitna bada ho sakta hai. Wo fit nahi hota. Har distance 64-bit type me nikaalo: C++ me `long long`, Java me `long`.

### Input ke sawaal

- Kitni lines? **1 se 5 · 10^4 tak.**
- Value kitni badi? **−2 · 10^9 se 2 · 10^9 tak**, board ki values aur poochhi gayi values dono ke liye.
- Kya `erase` aisi value bata sakta hai jo board par nahi? **Haan.** Tab kuch nahi hota.

### Output ke sawaal

- Kitni lines? **Har `closest` ki 1**, usi order me.
- Kya print hota hai? **Board ki ek value**, kabhi distance nahi, ya shabd `NONE`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 10 lines → `4 20 10 4 20 4`.

**Kyun ye example?** Isme 2 ties hain, 7 par aur 12 par, aur dono chhoti value ko jaane chahiye. Isme board ki har value se neeche ek query hai, −100 par. Aur ye beech ki ek value erase karta hai, to 12 ke padosi 10 aur 20 se badal kar 4 aur 20 ho jaate hain.

**Example 2:** −2000000000 aur 1500000000 insert karo, phir 1000000000, −1999999999 aur 2000000000 poochho → `1500000000 −2000000000 1500000000`.

**Kyun ye example?** Gaps bahut bade hain. 1000000000 se −2000000000 tak distance 3 · 10^9 hai, jo `int` me nahi samata. Agar wo distance `int` me nikala jaaye, to wo ghoom kar negative number ban jaata hai, aur door wali value paas lagti hai. Ye example us bug ko dono taraf se pakadta hai.

**Example 3:** khaali board par `closest 5`, phir do baar `insert 5`, `erase 7`, `closest 100`, `erase 5`, `closest 5` → `NONE 5 NONE`.

**Kyun ye example?** Ye set ke niyam dikhata hai. 5 ka 2nd insert kuch nahi karta, to 5 ka 1 erase board khaali kar deta hai. 7 ka erase kuch nahi karta. Aur khaali board shuru aur aakhir dono me NONE print karta hai.

Example 1 me `closest 16` ke liye humne haath se kya kiya? Humne har value tak distance nahi naapa. Humne board ko sorted order me dekha, 4, 10, 20, aur dhoondha ki 16 kahan baithega: 10 aur 20 ke beech. Phir sirf un 2 padosiyon ko compare kiya.

Observations:

- Board ko sort karo: `a_1 < a_2 < … < a_m`. `b` wo sabse chhoti value ho jo kam se kam `v` hai, aur `a` wo sabse badi value jo `v` se kam hai.
- `a` ke left ki har value aur bhi chhoti hai, to wo `a` se bhi zyada `v` se door hai. `b` ke right ki har value aur bhi badi hai, to wo `b` se zyada door hai.
- To jawab hamesha `a` ya `b` hai. Agar unme se sirf 1 maujood hai, to wahi jawab hai.
- Agar dono hain, to `v − a` aur `b − v` compare karo. Agar `v − a ≤ b − v`, to `a` print karo; yahi `≤` tie ko chhoti value ki taraf bhejta hai.

Doosra point sach kyun hai? Koi bhi value `w < a` lo. `w` aur `a` dono `v` se neeche hain, to `|w − v| = v − w` aur `|a − v| = v − a`. Kyunki `w < a`, isliye `v − w > v − a`. To `w` `a` se sakht roop se zyada door hai aur kabhi nahi jeet sakta, tie bhi nahi. Yahi tark `b` ke right par bhi chalta hai. Yahi poora proof hai, aur ye is problem ki chaabi hai: **sorted set me `v` ke sabse paas wali value us jagah ke 2 padosiyon me se ek hai jahan `v` jaata.**

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Board ko hash set me rakho. Har `closest v` ke liye saari values par chalo aur sabse achhi rakho.

```
for each closest v:
    best = none
    for w in board:
        if best is none or |w - v| < |best - v| or (|w - v| == |best - v| and w < best):
            best = w
    print best, or NONE
```

Ye saaf sahi hai. Par board par 5 · 10^4 tak values ho sakti hain, aur lagbhag utne hi sawaal. Ye `2.5 · 10^4 · 2.5 · 10^4 ≈ 6 · 10^8` tak distance checks hain. Python me bahut dheema, aur C++ me bhi risky. Hum ise chhote tests par tez hal jaanchne ke liye rakhte hain.

### Optimal

Hume aisa container chahiye jo values aane-jaane ke dauraan board sorted rakhe, aur "wo jagah jahan `v` jaata" tez dhoondhe. Theek yahi ye chapter deta hai: C++ `set<int>` aur Java `TreeSet<Integer>`. Insert, erase aur search sab O(log n) hain.

**C++: `set<int>` aur `lower_bound`.** `board.lower_bound(v)` ek iterator `it` lautata hai us sabse chhoti value par jo **kam se kam** `v` hai. Wahi hamara `b` hai. Usse theek pehle wali value, `*prev(it)`, wo sabse badi value hai jo `v` se **kam** hai. Wahi hamara `a` hai. 3 cases hain:

```
it = board.lower_bound(v)
if it == end():      the answer is *prev(it)        (every value is < v)
elif it == begin():  the answer is *it              (every value is >= v)
else:                compare v - *prev(it) with *it - v
```

`prev(it)` ke saath dhyan rakho. Agar `it` `begin()` hai, to usse pehle koi element nahi, aur `prev(begin())` undefined behaviour hai. Agar `it` `end()` hai, to `it` par koi element nahi, aur `*end()` undefined behaviour hai. Upar ke 3 cases inhi 2 positions ko chhoone se pehle jaanchte hain. Yahan board khaali nahi, to 2 me se kam se kam 1 value maujood hai.

> **Note:** `lower_bound(v)` pehli value `>= v` hai aur `upper_bound(v)` pehli value `> v`. Yahan hume `lower_bound` chahiye, taaki `v` ke barabar wali value `b` ki tarah distance 0 ke saath mile. `upper_bound` ke saath `v` ke barabar wali value `a` ban jaati, jo bhi chalta hai, par tab tumhe dobara sochna padega ki tie kis taraf jaata hai. 1 bound chuno aur uska tark poora karo.

**Java: `floor` aur `ceiling` ke saath `TreeSet<Integer>`.** Java dono padosi naam se deta hai. `board.floor(v)` sabse badi value `≤ v` hai, aur `board.ceiling(v)` sabse chhoti value `≥ v`. Har ek `null` lautata hai jab koi na ho. Agar `v` board par hai, to dono `v` lautate hain, aur distance 0 hai, to jawab `v` hai. Code hai:

```java
Integer lo = board.floor(v), hi = board.ceiling(v);
if (lo == null) best = hi;
else if (hi == null) best = lo;
else best = ((long) v - lo <= (long) hi - v) ? lo : hi;
```

Java ke 4 padosi yaad rakho: `floor` hai `≤`, `ceiling` hai `≥`, `lower` hai `<`, aur `higher` hai `>`. C++ me yahi 4 `lower_bound`, `upper_bound` aur `prev` se 1 kadam peeche jaane se milte hain.

Ab 2 lalchaane wale galat raaste dekhte hain.

**Galat raasta 1: sirf `lower_bound` dekho.** Ye natural lagta hai: "kam se kam `v` wali pehli value dhoondho, wahi sabse paas hai". Board {1, 10} par `closest 2` ke saath try karo. `lower_bound(2)` 10 hai, distance 8 par. **Lekin ye galat jawab deta hai!** Value 1 distance 1 par hai. `v` se theek neeche wali value aksar sabse paas hoti hai, aur sirf upar dekhne wala use kabhi nahi dekhta. Example 1 bhi ye dikhata hai: 7 ke liye `lower_bound` 10 deta hai, par sahi jawab 4 hai.

**Galat raasta 2: distance `int` me.** Example 2 ko `int` distances ke saath chalao. Board hai {−2000000000, 1500000000} aur `v = 1000000000`. Tab `v − a = 3000000000`. Ye 2147483647 se bada hai, to 32-bit `int` me ye ghoom kar `3000000000 − 4294967296 = −1294967296` ban jaata hai. Doosra distance `b − v = 500000000` hai. Comparison `−1294967296 ≤ 500000000` sach hai, to program −2000000000 print karta hai, jo 3 · 10^9 door hai, 1500000000 ki jagah, jo 5 · 10^8 door hai. C++ me signed overflow undefined behaviour hai, to nateeja aur bhi ajeeb ho sakta hai.

Fix ye hai ki subtraction 64 bits me karo. C++ me padosiyon ko pehle `long long` me rakho (`long long lo = *prev(it);`), phir `v − lo` `long long` me nikalta hai. Java me subtract karne se pehle cast karo: `(long) v - lo`. `(long) (v - lo)` likhna galat hai, kyunki cast se pehle hi subtraction `int` me overflow ho chuka.

> **Note:** Cast tabhi kaam aata hai jab wo arithmetic se **pehle** ho. `(long long)(x - y)` aur `(long)(x - y)` ek pehle se toote value ko bada karte hain. C++ me `(long long)x - y` ya `1LL * x - y` likho, aur Java me `(long) x - y`, taaki subtraction khud 64 bits me chale.

Chalo theek kiya hua plan Example 2 par haath se jaanchte hain. `v = 1000000000` ke liye `lower_bound` 1500000000 paata hai, aur usse pehle wali value −2000000000 hai. 64 bits me distances 3000000000 aur 500000000 hain, to jawab 1500000000 hai. `v = −1999999999` ke liye `lower_bound` phir 1500000000 paata hai, distance 3499999999 par, aur usse pehle wali value, −2000000000, sirf 1 door hai, to jawab −2000000000 hai. `v = 2000000000` ke liye har value chhoti hai, `lower_bound` `end()` lautata hai, aur jawab aakhri value, 1500000000, hai. Teeno, yaani 3 expected output se milte hain.

C++ ya Java me sorted array ki jagah tree kyun? Sorted `vector` bhi O(log n) me `lower_bound` deta hai. Par beech me insert ya erase ko baad ke har element ko khiskaana padta hai, jo har line ka O(n) hai. `set` ya `TreeSet` ek balanced binary search tree hai: ye har insert ya erase par sirf kuch links badalta hai, to har line O(log n) rehti hai, value chahe kahin bhi jaaye.

Ek chhota jaal tie ka niyam hai. Agar tum `≤` ki jagah `v − a < b − v` likho, to tie `b` ko jaata hai, badi value ko. Example 1 ise turant pakadta hai: 7 ke liye ye 4 ki jagah 10 print karta hai.

**Python: sorted list aur `bisect_left`.** Python me sorted set nahi hai. Reference `vals` rakhta hai, ek sorted list. `bisect_left(vals, v)` pehli value `≥ v` ki position hai, bilkul `lower_bound` jaisa. Insert `vals.insert(i, v)` use karta hai aur erase `vals.pop(i)`, dono sirf ye jaanchne ke baad ki kya `v` pehle se position `i` par hai. Baad ke items khiskaana har insert ka O(n) hai, par wo tez memory copy hai, aur zyada se zyada 5 · 10^4 values ke saath ye limit ke kaafi andar rehta hai. Python integers kabhi overflow nahi hote, to distances ki koi fikar nahi.

**JavaScript: sorted array.** Wahi plan, haath se likhe binary search aur `splice` ke saath. Values aur distances 2^53 se neeche rehte hain, to plain numbers exact hain.

**C: pehle sort, phir Fenwick tree.** C me sorted set nahi hai. C reference pehle har line padhta hai, jo bhi values aati hain unhe sort karta hai, aur board par wali values ko Fenwick tree me mark karta hai. Agar board ki `t` values `v` se kam hain, to unme se `t`-th `a` hai aur `(t + 1)`-th `b` hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya board par pehle se maujood value ka `insert` board ko waisa hi chhodta hai? (`set::insert` aur `TreeSet.add` ye pehle se karte hain.)
- Kya missing value ka `erase` bina crash ke kuch nahi karta? (`set::erase(value)` 0 lautata hai; `TreeSet.remove` `false` lautata hai.)
- Kya hum kabhi `end()` dereference nahi karte aur kabhi `prev(begin())` nahi bulaate?
- Kya dono distances 64 bits me nikalte hain?
- Kya tie `≤` ke saath chhoti value ko jaata hai?
- Kya khaali board ka jawab kisi search se pehle NONE diya jaata hai?

[[code-tabs]]

C++ aur Java code ka loop same hai: operation aur value padho, phir insert, erase, ya jawab. C++ me padosi subtraction se pehle `long long` variables me copy hote hain, to comparison exact hai. Jawab 1 `string` me jaate hain jo ek baar print hoti hai. Java me `floor` aur `ceiling` `Integer` objects lautate hain jo `null` ho sakte hain; code unbox karne se pehle dono jaanchta hai, aur subtract karne se pehle `long` me cast karta hai. `StringBuilder` output jamaa karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur sorted board dekhte hain.

[[visual:closest-dry-run]]

3 inserts sorted list 4, 10, 20 banate hain. 7 ke liye kam se kam 7 wali pehli value 10 hai, aur usse pehle wali 4. Dono 3 door hain, to 4 jeetta hai. 16 ke liye padosi 10 aur 20 hain; 20 4 door hai aur 10 6 door, to 20. 11 ke liye padosi phir 10 aur 20 hain, aur 10 sirf 1 door hai. Phir 10 erase hota hai aur board 4, 20 hai. 12 ke liye padosi 4 aur 20 hain, dono 8 door: 4. 13 ke liye 20 7 door hai aur 4 9 door: 20. −100 ke liye kam se kam −100 wali pehli value position 0 par 4 hai, aur usse pehle kuch nahi, to jawab 4 hai.

**Time complexity:** O(q log q). Har line 1 search karti hai, plus zyada se zyada 1 insert ya 1 erase, har ek balanced tree me O(log q). (Python aur JavaScript versions insert aur erase par list items khiskaane ka O(q) dete hain, par wo tez memory copy hai.)

**Space complexity:** board ke liye O(q).

Dilchasp baatein:

- **Sorted set me sabse paas wali value bagal me hi hai.** Sirf us jagah ke 2 padosi jeet sakte hain jahan `v` jaata.
- **`lower_bound` 1 padosi deta hai; `prev` doosra.** Java me `floor` aur `ceiling` dono dete hain, `null` ya ek value ki tarah.
- **Values 32 bits me aati hain, differences shayad nahi.** Jab bhi 2 inputs subtract karo, sabse bada mumkin nateeja jaancho.

Humne kaise test kiya:

- Brute force ne, jo har value try karta hai, saare chhote tests jaanche, −10 se 10 tak ki values ke saath taaki ties aur repeats aam hon.
- Barabar steps wale grid ke tests theek 2 values ke beech me poochhte hain, jo badi value ko bheja gaya tie pakadta hai.
- −2 · 10^9 aur 2 · 10^9 ke paas ki values aur beech ke sawaalon wale tests gaps ko `int` ki kshamta se bada banate hain, jo 32-bit distances pakadta hai.
- Random tests sirf `lower_bound` dekhne wale hal ko pakadte hain, kyunki neeche wali value aksar zyada paas hoti hai.
- Tests pehle se maujood values insert karte hain aur na maujood values erase karte hain, jo set ke niyam jaanchta hai.

Aam galtiyan:

- Sirf `lower_bound(v)` ya sirf `ceiling(v)` se compare karna.
- `v − a` `int` me nikaalna, ya subtraction ke baad cast karna.
- `≤` ki jagah `<` se tie badi value ko bhejna.
- `end()` dereference karna ya `prev(begin())` bulaana.
- `floor` ya `ceiling` ka Java `null` `int` me unbox karna.
- Value ki jagah distance print karna.

Is chapter ke related problems: `floor-price-lookup` (ek fixed list par sirf zyada se zyada `v` wali sabse badi value) aur `k-nearest-after-updates` (1 ki jagah `k` sabse paas wali values, badalte board par).

Interview follow-ups:

- **Agar tie badi value ko jaana chahiye?** Comparison me `≤` ko `<` karo. Baaki sab waisa hi.
- **Agar board par same value kai baar ho sake?** C++ me `multiset<int>` use karo, ya Java me value se count tak ka `TreeMap`. Sabse paas wali value is par nirbhar nahi ki uski kitni copies hain, to search wahi hai; sirf erase ko 1 copy hataani hai.
- **Agar hume `v` se sakht roop se alag sabse paas wali value chahiye?** Java me `lower` aur `higher` use karo, ya C++ me `prev(lower_bound(v))` aur `upper_bound(v)`, taaki `v` khud chhoot jaaye.
- **Agar value ki jagah sabse paas wali value tak distance chahiye?** `min(v − a, b − v)` 64-bit number ki tarah lautao. Proof wahi hai.
- **Agar saare sawaal saare inserts aur erases ke baad aayein?** Tab board fixed hai. Use ek baar array me sort karo aur har sawaal ka jawab 1 binary search se do; tree ki zaroorat nahi.

**Revision card:** badalte set me `v` ke sabse paas wali value: C++ `set` `it = lower_bound(v)` aur `prev(it)` ke saath, Java `TreeSet` `floor(v)` aur `ceiling(v)` ke saath; sirf wo 2 padosi jeet sakte hain. Dono distances 64 bits me nikaalo (`long long`, `(long) v - lo`), `≤` se tie chhoti value ko bhejo, aur `begin()`, `end()` aur `null` ko use karne se pehle jaancho.

**Sabse paas wali value hamesha us jagah ke theek bagal me baithti hai jahan `v` jaata, isliye dono taraf dekho aur 64 bits me subtract karo.**
