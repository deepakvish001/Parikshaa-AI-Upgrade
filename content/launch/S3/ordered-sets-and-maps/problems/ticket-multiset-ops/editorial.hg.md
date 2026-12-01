## Samasya

**Ticket prices ki ek desk rakho jisme ek price kai baar aa sakti hai, aur `add x`, `sell x`, `count x` aur `smallest-above x` ka jawab order me do.**

```
Input:
10
add 500
add 300
add 500
count 500
smallest-above 300
sell 500
count 500
sell 400
smallest-above 500
smallest-above 299

Output:
2
500
YES
1
NO
NONE
300
```

3 adds ke baad desk par 300, 500 aur 500 hain. 500 par 2 tickets hain, aur 300 se upar sabse sasta ticket 500 ka hai. 500 ka 1 ticket bechne ke baad 500 par 1 ticket bachta hai. 400 ka ticket kisi ke paas nahi, isliye wo sale NO print karti hai. Koi ticket 500 se mehenga nahi, isliye wo line NONE print karti hai. 299 se upar sabse sasta ticket 300 wala hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Desk ek thaila hai, set nahi.** 2 fans same price ke 2 tickets chhod sakte hain. Dono tickets desk par hain, aur dono bik sakte hain. To desk ko yaad rakhna hoga ki har price ke kitne tickets hain.
- **`add x` kuch print nahi karta.** Ye bas price `x` ka 1 aur ticket desk par rakhta hai.
- **`sell x` ko theek price `x` chahiye.** Agar desk par `x` ka kam se kam 1 ticket hai, to unme se theek 1 jaata hai aur hum `YES` print karte hain. Nahi to hum `NO` print karte hain aur kuch nahi badalta. 450 ka ticket us buyer ke kisi kaam ka nahi jisne 400 maanga.
- **`count x` print karta hai ki theek `x` ke kitne tickets hain.** Ye 0 bhi ho sakta hai.
- **`smallest-above x` sakht roop se upar hai.** Jo ticket theek `x` ka hai wo nahi ginta. Agar koi ticket `x` se mehenga nahi, to hum `NONE` print karte hain.
- **Har line desk par abhi jaisi hai waisi par kaam karti hai.** Jo price pehle bik kar khatam ho gayi, wo baad ke kisi jawab me nahi aani chahiye.

Hal pata nahi, par dhaancha pata hai:

```
read q -> for each line: change the desk, or ask the desk -> print the answers in order
```

> **Note:** 4 me se 3 sawaal 1 exact price ke baare me hain: kya wo hai, kitni copies, 1 copy hatao. Sirf `smallest-above` ko prices **sorted order** me chahiye. Wahi 1 operation wajah hai ki ye problem ordered containers wale chapter me hai, hash maps wale chapter me nahi.

### Input ke sawaal

- Kitni lines? **1 se 6 · 10^4 tak.**
- Price kitni badi? **1 se 10^6 tak.** Ye 32-bit `int` me aaram se aati hai. Hum prices ko sirf compare karte hain; kabhi jodte ya guna nahi karte. To kuch overflow nahi hota.
- 1 price par kitne tickets ho sakte hain? **`q` tak.** Ek test same price hazaaron baar add kar sakta hai. Ye yaad rakho, kyunki yahi tay karta hai ki kaunse tools kaafi tez hain.

### Output ke sawaal

- Kitni lines? **Har `sell`, `count` aur `smallest-above` ki 1**, usi order me. `add` kuch print nahi karta.
- Line kya ho sakti hai? Sale ke liye `YES` ya `NO`, count ke liye 0 se `q` tak ka number, aur `smallest-above` ke liye ek price ya shabd `NONE`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 10 lines → `2 500 YES 1 NO NONE 300`.

**Kyun ye example?** Isme chaaron, yaani 4 operations hain. Isme 2 copies wali ek price hai, ek aisi price ki sale jo kisi ke paas nahi, ek `smallest-above` jise kuch nahi milta, aur ek `smallest-above` jiska `x` ek asli price se 1 kam hai. Jo hal "upar" aur "kam se kam" me gadbad kare, wo line `smallest-above 300` par fail hota hai, kyunki wo 500 ki jagah 300 print karta hai.

**Example 2:** `add 200` teen baar, phir `sell 200`, `sell 200`, `count 200`, `smallest-above 199` → `YES YES 1 200`.

**Kyun ye example?** Yahan 1 price ki 3 copies hain, aur hum unme se 2 bechte hain. Desk par 3rd ticket abhi bhi hona chahiye. Jo hal copies bhool jaaye, ya saari copies ek saath hata de, wo 2nd sale ke liye `NO` aur count ke liye 0 print karta hai.

**Example 3:** `count 7`, `sell 7`, `add 1000000`, `smallest-above 999999`, `smallest-above 1000000` → `0 NO 1000000 NONE`.

**Kyun ye example?** Ye khaali desk se shuru hota hai, isliye jawab 0 aur NO hain. Phir ye sabse badi price, 10^6, use karta hai. 999999 se upar 1000000 milta hai, aur 1000000 se upar kuch nahi.

Humne haath se kya kiya? `count 500` ke liye humne desk dekhi aur 500 wale tickets gine. `smallest-above 300` ke liye humne prices chhoti se badi tak dekhi aur pehli aisi price par ruke jo 300 se badi thi. `sell 500` ke liye humne 500 ka 1 ticket hataya, aur doosre ko **haath nahi lagaya**.

Observations:

- Sawaalon ko 2 tarah ki jaankari chahiye: 1 price ki copies ki ginti, aur alag-alag prices ka order.
- Order sirf **alag** prices ke beech chahiye. Agar 500 2 baar hai, to bhi `smallest-above` jawab 500 ek hi baar deta hai.
- To desk ki achhi tasveer hai alag prices ki sorted list, aur har price ke saath us price ke tickets ki ginti.
- 0 tickets wali price ko us list se nikalna hoga. Warna `smallest-above` ek bik chuki price print kar sakta hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har ticket ek plain list me rakho, kisi bhi order me.

```
desk = empty list
for each line:
    add x:            append x to desk
    sell x:           if x is in desk: remove 1 copy, print YES; else print NO
    count x:          walk the whole desk and count the x's
    smallest-above x: walk the whole desk, keep the smallest value > x, or NONE
```

Ye saaf sahi hai, kyunki har jawab har ticket ko dekhta hai. Par kitna tez hai? Desk par 6 · 10^4 tak tickets ho sakte hain, aur har line poori desk par chal sakti hai. 3 · 10^4 adds aur phir 3 · 10^4 sawaalon ke saath ye lagbhag `3 · 10^4 · 3 · 10^4 = 9 · 10^8` steps hain. Python me isme minute lagte hain. C++ me bhi ye limit ke itna paas hai ki bharosa nahi kar sakte.

Phir bhi ye kaam ka hai. Chhote tests par ye itna seedha hai ki hum ise maante hain, aur tez hal ko isse jaanchte hain.

Chapter hume ek sorted container deta hai jisme O(log n) insert, find aur erase hain. Pehla idea set hai: C++ `set<int>` ya Java `TreeSet<Integer>`. `add x` ban jaata hai `insert(x)`, `sell x` ban jaata hai `erase(x)`, aur `smallest-above x` ban jaata hai C++ me `upper_bound(x)` ya Java me `higher(x)`. Chalo Example 2 par try karte hain. Hum 200 teen baar add karte hain. Set 2nd aur 3rd insert ko andekha karta hai, kyunki 200 pehle se hai. To set hai {200}. 1st `sell 200` use hata deta hai aur YES print karta hai. 2nd `sell 200` ko kuch nahi milta aur wo NO print karta hai. **Lekin ye galat jawab deta hai!** Desk par 200 ke 3 tickets the, to 2nd sale safal honi chahiye, aur aakhir me count 1 hona chahiye, 0 nahi. Set har value ek baar rakhta hai. Wo thaila nahi rakh sakta.

C++ me ek sorted thaila hai: `multiset<int>`. Ye har copy rakhta hai, sorted order me. Ab ek doosra jaal hai, aur ye mashhoor hai. Koi `sell x` ko `desk.erase(x)` likhta hai. Multiset par `erase(value)` us value ki **har** copy hata deta hai aur batata hai ki kitni hatayi. Example 2 phir chalao: desk hai {200, 200, 200}, aur 1st sale teeno, yaani 3 tickets mita deti hai. 2nd sale NO print karti hai. Phir galat, ek alag wajah se.

> **Note:** C++ `multiset` par `erase(x)` `x` ki saari copies hata deta hai. Theek 1 copy hataane ke liye pehle use dhoondho aur us 1 position ko erase karo: `auto it = s.find(x); if (it != s.end()) s.erase(it);`. Check ke bina kabhi `s.erase(s.find(x))` mat likho: `end()` ko erase karna undefined behaviour hai aur crash kar sakta hai.

### Optimal

`find` wale fix ke saath multiset 4 me se 3 lines achhe se sambhalta hai. `insert` O(log n) hai. `find` plus `erase(it)` O(log n) hai. `upper_bound(x)` O(log n) me `x` se bada pehla element deta hai, ya `end()` agar koi nahi. Aur `count x`? Multiset me `count(x)` naam ka member hai, to lagta hai kaam ho gaya.

Nahi hua. C++ standard kehta hai ki `multiset::count(x)` O(log n + c) time leta hai, jahan `c` `x` ki copies ki ginti hai. Ye pehli copy dhoondhta hai aur phir copies par ek-ek karke chalta hai. Agar ek test same price 3 · 10^4 baar add kare aur phir 3 · 10^4 baar `count` poochhe, to har count 3 · 10^4 tree nodes par chalta hai. Ye phir se lagbhag 9 · 10^8 steps hain, ab ek library call ke andar chhupe hue. Aise test par us program ki hamari timing 1 second ki limit ke saamne lagbhag 4 seconds aayi.

> **Note:** "Library me iske liye function hai" ka matlab "function tez hai" nahi hai. `multiset::count`, 2 multiset iterators ke beech `distance(lo, hi)`, aur kisi container par `std::count` sab element-dar-element chalte hain. Sirf naam nahi, documentation me complexity padho.

Fix ye hai ki ginne ki jagah ginti store karo. Price se us price ke tickets ki ginti tak ka ek **sorted map** rakho:

```
desk = sorted map: price -> tickets at that price (always >= 1)
add x:            desk[x] += 1
sell x:           if x not in desk: print NO
                  else: desk[x] -= 1; if it became 0, erase key x; print YES
count x:          print desk[x] if x is in desk, else 0
smallest-above x: the first key > x, or NONE
```

Ye sahi kyun hai? Hum har line ke baad 1 niyam sach rakhte hain: "map ki keys theek wahi prices hain jinke desk par kam se kam 1 ticket hai, aur har value un tickets ki ginti hai". Shuru me desk aur map dono khaali hain, to niyam sach hai. `add` 1 value badhata hai, ya value 1 ke saath key banata hai. `sell` 1 value ghatata hai aur value 0 hone par key erase karta hai. To har line ke baad niyam sach rehta hai. Phir `count x` bas key `x` ki value hai, aur `smallest-above x` `x` se upar sabse chhoti key hai. Wo key ek asli price hai jiska kam se kam 1 ticket hai, kyunki 0 tickets wali key map me kabhi nahi rukti.

Ab har line balanced tree me 1 search hai: O(log d), jahan `d` alag prices ki ginti hai, zyada se zyada 6 · 10^4. Ye har line ke lagbhag 16 steps hain.

Ab har language ko dhyan se dekhte hain, kyunki ye chapter library ko sahi tarah use karne ke baare me hai.

**C++: `map<int, int>`.** `desk[x]++` ek ticket jodta hai. Yahan `operator[]` sahi tool hai, kyunki missing key value 0 ke saath banti hai aur phir 1 ho jaati hai. `sell` aur `count` ke liye hum `find` use karte hain, kyunki `desk[x]` sirf dekhne se value 0 wali key bana deta:

```cpp
auto it = desk.find(x);
if (it != desk.end() && --it->second == 0) desk.erase(it);
```

`smallest-above x` ke liye hum `desk.upper_bound(x)` use karte hain. Dono, yaani 2 bounds yaad rakho. `lower_bound(x)` pehli key hai jo **kam se kam** `x` hai. `upper_bound(x)` pehli key hai jo `x` se **badi** hai. Hume sakht roop se badi chahiye, to `upper_bound`. Agar ye `desk.end()` lautaye, to hum NONE print karte hain.

**Java: `TreeMap<Integer, Integer>`.** Java me multiset nahi hai, isliye count map sorted thaila rakhne ka standard tareeka hai. `desk.merge(x, 1, Integer::sum)` ek ticket jodta hai. Sale ke liye hum `desk.get(x)` bulaate hain, jo price na ho to `null` lautata hai; phir ya to `remove(x)` ya `put(x, c - 1)`. `desk.getOrDefault(x, 0)` `count` ka jawab deta hai. `smallest-above` ke liye hum `desk.higherKey(x)` bulaate hain. Java 4 padosiyon ke naam saaf rakhta hai: `floorKey` zyada se zyada `x` hai, `ceilingKey` kam se kam `x`, `lowerKey` sakht roop se chhoti, aur `higherKey` sakht roop se badi. Har ek `null` lautata hai jab aisi koi key na ho.

> **Note:** Java me `Integer up = desk.higherKey(x); out.append(up)` jawab na hone par shabd `null` print karta hai, aur `int up = desk.higherKey(x)` `NullPointerException` phenkta hai. Hamesha pehle `null` check karo, phir NONE print karo.

**Python: `dict` plus ek sorted list.** Python me built-in sorted map nahi hai. Reference `cnt` rakhta hai, price se tickets tak ka dict, aur `keys`, un prices ki sorted list jinka kam se kam 1 ticket hai. Price ka 1st ticket aane par wo `insort` se `keys` me aati hai, aur aakhri ticket bikne par `pop` se nikalti hai. `bisect_right(keys, x)` `x` se badi pehli key ki position hai, jo theek `upper_bound` hai. Python list ke beech me insert karne se baad ke items khisakte hain, par wo khisakna ek tez memory copy hai, aur zyada se zyada 6 · 10^4 prices ke saath ye limit ke kaafi andar rehta hai.

**JavaScript: `Map` plus ek sorted array.** Wahi plan: counts ke liye ek `Map`, aur keys ka sorted array, jisme `x` se upar pehli key ke liye haath se likha binary search. Prices zyada se zyada 10^6 hain, to plain numbers exact hain.

**C: pehle sort, phir Fenwick tree.** C me sorted map bilkul nahi hai. C reference pehle har line padhta hai, jo bhi prices aati hain unhe sort karta hai, aur har price ko us sorted list me uski position deta hai. Ek count array `count` ka jawab deta hai. Positions par ek Fenwick tree `x` tak ya usse neeche ke tickets ginta hai; agar wo `t` hai aur desk par `total` tickets hain, to `smallest-above` ka jawab sorted order me ticket number `t + 1` ki price hai, ya NONE jab `t = total`.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `add` missing key ko count 1 ke saath banata hai, aur maujood key ko 1 badhata hai?
- Kya `sell` theek 1 ticket hataata hai, aur key ko sirf tab erase karta hai jab count 0 ho?
- Kya missing price ka `sell` NO print karta hai aur kuch nahi badalta?
- Kya missing price ka `count` 0 hai, aur kya wo key **nahi** banata?
- Kya `smallest-above` "se bada" (`upper_bound`, `higherKey`) use karta hai, "kam se kam" nahi?
- Kya har jawab 1 output string me judta hai jo ek baar print hoti hai?

[[code-tabs]]

C++ aur Java code ka loop same hai: operation aur price padho, phir 4 me se 1 chhota kaam karo. C++ me operation ek `string` me padha jaata hai aur `"add"`, `"sell"` aur `"count"` se compare hota hai; baaki sab `smallest-above` hai. Jawab 1 `string` me jaate hain jo 1 `cout` se likhi jaati hai. Java me `BufferedReader` ek baar me 1 line padhta hai aur `StringTokenizer` use 2 shabdon me todta hai. `StringBuilder` 1 `print` ke liye output jamaa karta hai. Python version yahi kaam dict aur `bisect` module se karta hai, aur har jawab list `out` me jaata hai, jo aakhir me join hoti hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har line ke baad map aur sorted prices dekhte hain.

[[visual:desk-dry-run]]

Line 1 500 add karti hai, to map hai {500: 1}. Line 2 300 add karti hai, aur sorted prices ban jaati hain 300, 500. Line 3 ek aur 500 add karti hai; map hai {300: 1, 500: 2}, aur key list nahi badalti, kyunki 500 pehle se key hai. Line 4 2 print karti hai. Line 5 300 se upar pehli key dhoondhti hai aur 500 paati hai. Line 6 500 ka 1 ticket bechti hai; uska count 1 par aata hai, to key rehti hai. Line 7 1 print karti hai. Line 8 400 maangti hai, jo key nahi hai, to wo NO print karti hai. Line 9 500 se upar dekhti hai aur kuch nahi paati: NONE. Line 10 299 se upar dekhti hai aur 300 paati hai. Output hai 2, 500, YES, 1, NO, NONE, 300.

**Time complexity:** O(q log q). `q` me se har line balanced tree me, jisme zyada se zyada `q` keys hain, constant number of searches, inserts ya erases karti hai, aur har ek O(log q) ka hai. Padhna aur print karna O(q) hai.

**Space complexity:** worst case me map ke liye O(q), jab har price alag ho.

Dilchasp baatein:

- **Set jawab deta hai "kya ye yahan hai?", thaile ko chahiye "yahan kitne hain?".** Value se count tak ka sorted map ek sorted thaila hai jo "kitne?" ka jawab bhi O(log n) me deta hai.
- **Order sirf alag values ke beech chahiye.** Isiliye `smallest-above` ke liye har price ki 1 key kaafi hai.
- **Count 0 par key erase karo.** Tab har key desk par ek asli price hai, aur padosi dhoondhne wale searches keys par bharosa kar sakte hain.

Humne kaise test kiya:

- Brute force ne, jo har ticket plain list me rakhta hai, har chhota test jaancha.
- Sirf 5 alag prices aur bahut saari copies wale tests multiset par `erase(x)` aur copies girane wale `TreeSet` ko pakadte hain.
- Jo tests 1 price par 3 · 10^4 tickets jamaa karke baar baar `count` poochhte hain, wo dheema `multiset::count` pakadte hain.
- Bahut saari sales wale tests jaanchte hain ki bik chuki prices key list se nikalti hain, taaki `smallest-above` unhe kabhi print na kare.
- Sabse badi price ke paas wale tests jaanchte hain ki `smallest-above` top par NONE print kare.

Aam galtiyan:

- Set use karna, jisse ek price ki copies kho jaati hain.
- Multiset par `erase(x)` bulaana aur har copy hata dena.
- `x` na hone par `erase(find(x))` bulaana.
- Jab 1 price ki hazaaron copies hon tab `multiset::count` par bharosa karna.
- `lower_bound` ya `ceilingKey` use karna aur theek `x` wala ticket print kar dena.
- C++ me count ke liye `desk[x]` padhna, jo chupke se count 0 wali key jod deta hai jise baad me `upper_bound` lauta sakta hai.
- NONE ki jagah Java ka `null` print karna.

Is chapter ke related problems: `top-and-bottom-board` (bids ka thaila jisme sabse chhoti aur sabse badi chahiye) aur `price-update-board` (sorted map jiski values badalti hain).

Interview follow-ups:

- **Agar hume `largest-below x` bhi chahiye?** C++ me `it = desk.lower_bound(x)` lo, kam se kam `x` wali pehli key. Agar `it` `begin()` nahi hai, to jawab theek usse pehle wali key hai, `prev(it)->first`; warna koi nahi. Java me `desk.lowerKey(x)` bulao.
- **Agar `sell x` koi bhi aisa ticket de sake jo kam se kam `x` ka ho?** Aisi sabse sasti price dhoondhne ke liye `lower_bound(x)` (Java me `ceilingKey(x)`) use karo, aur uska count ghatao. Ye wahi map hai, bas alag search.
- **Agar print karna ho ki `x` se mehenge kitne tickets hain?** Plain map ye tez nahi bata sakta, kyunki use `x` se upar ke saare counts jodne padenge. C reference ka Fenwick tree ye O(log n) me batata hai: total minus `x` tak ya usse neeche ke tickets.
- **Agar sirf `add`, `sell` aur `count` hon, `smallest-above` nahi?** Tab order ki zaroorat nahi, aur price se count tak ka hash map kaafi hai, har line ke liye average O(1) time.

**Revision card:** exact-value sawaalon aur "x se upar agli value" wala values ka sorted thaila: sorted map value → count rakho (C++ `map<int, int>`, Java `TreeMap`), count 0 par key erase karo, aur sakht roop se upar ke liye `upper_bound(x)` / `higherKey(x)` use karo. Set (copies kho jaati hain), multiset par `erase(x)` (saari copies hat jaati hain) aur `multiset::count` (har copy par chalta hai) se bacho.

**Jab koi value repeat ho sakti hai, to store karo ki wo kitni baar aati hai, aur sirf wahi values rakho jo sach me maujood hain.**
