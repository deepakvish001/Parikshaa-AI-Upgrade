## Samasya

**Items ka ek board rakho jinki prices badalti rehti hain, aur har `cheapest` ya `priciest` line ke baad us item ki id print karo, tie hone par chhoti id jeetti hai.**

```
Input:
11
cheapest
set 3 50
set 7 20
cheapest
priciest
set 7 80
cheapest
priciest
set 5 80
priciest
cheapest

Output:
NONE
7
3
3
7
5
3
```

Shuru me board khaali hai, isliye jawab NONE hai. Phir item 3 ki price 50 aur item 7 ki 20 hai: sabse sasta 7 hai aur sabse mehenga 3. Item 7 badh kar 80 ho jaata hai, to ab item 3 sabse sasta aur item 7 sabse mehenga hai. Item 5 bhi 80 par aata hai. Items 5 aur 7 ki top price same hai, aur chhoti id, 5, jeetti hai. 50 wala item 3 abhi bhi sabse sasta hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Ek item ki ek samay par 1 price hoti hai.** `set i p` item `i` ko price `p` deta hai. Agar item `i` ki pehle se price thi, to purani price hamesha ke liye gayi. Agar item `i` board par nahi tha, to wo jud jaata hai.
- **Items kabhi nahi jaate.** Koi line item ko hataati nahi. Ek baar item board par aa gaya, to wahi rehta hai.
- **`cheapest` sabse kam current price poochhta hai.** Ye us item ki id print karta hai, price nahi.
- **`priciest` sabse zyada current price poochhta hai.** Ye bhi ek id print karta hai.
- **Tie chhoti id ko jaata hai, dono sawaalon me.** Agar items 5 aur 7 dono 80 ke hain aur 80 top price hai, to `priciest` 5 print karta hai. Agar items 2 aur 9 dono 4 ke hain aur 4 sabse kam price hai, to `cheapest` 2 print karta hai.
- **Khaali board `NONE` print karta hai.** Ye sirf pehle `set` se pehle ho sakta hai.

Hal pata nahi, par dhaancha pata hai:

```
read q -> for each line: change 1 price, or ask for the smallest / largest -> print the answers in order
```

> **Note:** Ek hi data se 2 alag sawaal poochhe jaate hain. `set` ko item **uski id se** dhoondhna hai. `cheapest` aur `priciest` ko items **price ke hisaab se sorted** chahiye. Koi ek sorted container ek saath dono tarah sorted nahi hota. Is problem ki poori paheli yahi hai.

### Input ke sawaal

- Kitni lines? **1 se 5 · 10^4 tak.**
- Id kitni badi? **1 se 10^5 tak.**
- Price kitni badi? **1 se 10^6 tak.** Dono 32-bit `int` me aaram se aate hain. Hum inhe sirf compare karte hain; kabhi jodte ya guna nahi karte.
- Board par kitne items ho sakte hain? **`set` lines ki ginti tak**, yaani lagbhag 5 · 10^4 tak.
- Kya same item ko same price dobara mil sakti hai? **Haan.** Lagataar 2 baar `set 4 10` allowed hai, aur kuch nahi badalta.

### Output ke sawaal

- Kitni lines? **Har `cheapest` aur `priciest` ki 1**, order me. `set` kuch print nahi karta.
- Line par kya hai? 1 se 10^5 tak ki ek id, ya shabd `NONE`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 11 lines → `NONE 7 3 3 7 5 3`.

**Kyun ye example?** Isme har tarah ki line hai. Ye khaali board par ek sawaal se shuru hota hai. Item 7 apni price sabse saste se top tak badalta hai, to uski purani price bhoolni padegi. Aur items 5 aur 7 top price par tie karte hain, to tie ka rule jawab tay karta hai.

**Example 2:** `set 100000 1000000`, `set 1 1000000`, `cheapest`, `priciest`, `set 1 1`, `priciest`, `cheapest` → `1 1 100000 1`.

**Kyun ye example?** Isme sabse badi id aur sabse badi price hai. Same price wale 2 items ke saath dono sawaal chhoti id 1 print karte hain, kyunki tie ka rule dono ke liye same hai. Phir item 1 price 1 par gir jaata hai, aur 2 jawab alag ho jaate hain.

**Example 3:** `set 4 10`, `set 4 10`, `set 9 10`, `cheapest`, `set 4 11`, `cheapest`, `priciest` → `4 9 4`.

**Kyun ye example?** Item 4 ko same price 2 baar milti hai, jisse item 4 ki 2 copies nahi banni chahiye. Phir 4 aur 9 10 par tie karte hain, aur chhoti id hone se 4 jeetta hai. Jab item 4 badh kar 11 hota hai, to item 9 sabse sasta aur item 4 sabse mehenga ban jaata hai.

Humne haath se kya kiya? Humne ek chhoti table "id → price" rakhi aur jab bhi nayi price aayi, purani kaat di. Sawaal ke liye humne price wala column dekha aur sabse chhota ya sabse bada number dhoondha. Jab 2 rows me wo number tha, humne chhoti id wali row li.

Observations:

- Ek `set` line table ki theek 1 row badalti hai. Baaki ko kabhi nahi chhooti.
- Sawaal saari rows dekhta hai, par use sirf 1 ki parwaah hai: sabse chhoti ya sabse badi price, phir sabse chhoti id.
- To hume items **(price, id) ke order me** chahiye: pehle price se, aur same price walon me id se.
- Jab price badle, to item ko us order me apni nayi jagah par **jaana** hoga. Uski purani jagah khaali karni hogi.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Sirf id se price tak ki table rakho, aur har sawaal par poori table par chalo.

```
price = map: id -> price now
set i p:   price[i] = p
cheapest:  walk every (id, p) and keep the smallest (p, id)
priciest:  walk every (id, p) and keep the largest p, with the smallest id among ties
```

Ye saaf sahi hai, kyunki har sawaal har item ki current price dekhta hai. Purani prices bas overwrite ho jaati hain, to wo kabhi dikh nahi sakti.

Kitna tez hai? Ek test pehle 2.5 · 10^4 alag items set kar sakta hai aur phir 2.5 · 10^4 sawaal poochh sakta hai. Har sawaal 2.5 · 10^4 items par chalta hai, to total lagbhag `2.5 · 10^4 · 2.5 · 10^4 ≈ 6 · 10^8` steps hai. C++ `map` par chalna memory me ek tree node se doosre par koodna hai, jo dheema hai. Aise test par humne ye program naapa: lagbhag 3.5 seconds, aur ek doosre test par 8 seconds se zyada, jabki limit 1 second hai.

Phir bhi ye chhota aur saaf sahi hai, isliye hum ise chhote tests par tez hal jaanchne ke liye rakhte hain.

Chapter hume ek sorted container deta hai jisme O(log n) insert, erase aur sabse chhota element hai. To chalo har item ko pair `(price, id)` ki tarah C++ `set<pair<int, int>>` me rakhte hain. Pairs 1st value se compare hote hain, aur tie par 2nd value se. To set price se sorted hai, aur same price walon me id se, jo theek wahi order hai jo hume chahiye tha. `cheapest` hai `board.begin()`. Ye O(1) hai.

`set i p` kya kare? Pehla idea hai naya pair `(p, i)` insert karo aur map me `cur[i] = p` bhi likh do. Chalo Example 1 chalaate hain. `set 3 50` aur `set 7 20` ke baad set hai {(20, 7), (50, 3)}, aur `cheapest` sahi se 7 print karta hai. Phir `set 7 80` (80, 7) insert karta hai. Ab set hai {(20, 7), (50, 3), (80, 7)}. Agla `cheapest` `begin()` dekhta hai aur 7 print karta hai. **Lekin ye galat jawab deta hai!** Item 7 ki price ab 80 hai, 20 nahi. Pair (20, 7) purani price ka bhoot hai, aur wo abhi bhi set me hai. Sahi jawab 3 hai.

Set nahi jaanta ki (20, 7) aur (80, 7) "ek hi item" hain. Set ke liye wo 2 alag values hain. Sirf hum jaante hain ki item 7 ki ek samay par 1 price hoti hai, to sirf hum purana pair hata sakte hain.

> **Note:** Jab container kisi aisi value se sorted ho jo badal sakti hai, to badlaav hamesha 2 steps hai: **purani entry erase karo, phir nayi insert karo.** `set` ke element ko jagah par edit nahi kar sakte; tree me uski position uski value par tiki hai. Purani entry erase karne ke liye purani value pata honi chahiye, isliye hum id se uski current price tak ek doosra map rakhte hain.

### Optimal

To hum 2 structures rakhte hain jo hamesha ek doosre se mel khaate hain:

```
cur   = map: id -> its price now
board = sorted set of (price, id), exactly 1 pair per item
set i p:   if i is in cur: erase (cur[i], i) from board
           cur[i] = p; insert (p, i) into board
cheapest:  board is empty -> NONE, else the id of the first pair
priciest:  board is empty -> NONE, else the id of the first pair whose price is the top price
```

Ab `priciest` ko dhyaan se dekho. Lalchane wala jawab set ka aakhri pair hai, `*board.rbegin()` ya `*prev(board.end())`. Aakhri pair ki price sabse badi hai, haan. Par us price wale pairs me set badi id ko **baad me** rakhta hai. To aakhri pair top price ke saath **sabse badi** id hai. Example 1 me `set 5 80` ke baad set (80, 5), (80, 7) par khatam hota hai, aur aakhri pair 7 kehta hai. Rule 5 chahta hai.

Fix ek bound use karta hai, is chapter ka auzaar. Maan lo `top = board.rbegin()->first`, top price. Tab `board.lower_bound({top, 0})` pehla pair hai jo kam se kam (top, 0) ho. Koi id 0 ya usse kam nahi, to ye price `top` wala pehla pair hai, aur unme iski id sabse chhoti hai. Iski keemat 1 aur O(log n) search hai. Ek aur fix hai `(-price, id)` pairs ka 2nd set, jiska `begin()` sabse chhoti id ke saath top price hai; par wo har `set` par kaam double karta hai, to bound zyada seedha hai.

> **Note:** Pairs ka sorted set dono siron par tie ek hi tarah todta hai. `begin()` sabse chhoti 1st values me sabse chhoti 2nd value deta hai. `rbegin()` sabse badi 1st values me **sabse badi** 2nd value deta hai. Jab tie ka rule top siron par "chhoti id" kahe, to `rbegin()` nahi, `lower_bound({top, smallest possible id})` use karo.

Ye sahi kyun hai? Hum har line ke baad 1 rule sach rakhte hain: "`board` me board ke har item `i` ke liye theek 1 pair `(cur[i], i)` hai, aur kuch nahi". Shuru me dono khaali hain, to rule sach hai. Naye item ka `set` uska pair jodta hai. Purane item ka `set` pehle purani price wala pair erase karta hai, jo rule ke hisaab se board me hai, aur phir nayi price wala pair jodta hai. To har `set` ke baad rule sach rehta hai. Tab `board` ka pehla pair asli current prices me sabse chhota (price, id) hai, jo theek `cheapest` hai. Aur top price wala pehla pair `priciest` hai.

Ab har line O(log n) leti hai: 1 map lookup, zyada se zyada 1 erase, 1 insert, ya 1 ya 2 searches. `n` zyada se zyada 5 · 10^4 ke saath ye har search me lagbhag 16 steps hai.

Ab har language ko dekhte hain, kyunki ye chapter library ko achhe se use karne ke baare me hai.

**C++: `map<int, int>` aur `set<pair<int, int>>`.** Hum `cur.find(i)` se dekhte hain ki item `i` ki pehle se price hai ya nahi. Agar hai, to `board.erase({it->second, i})` purana pair hata deta hai. Yahan value se `erase` theek hai, kyunki `set` har pair zyada se zyada ek baar rakhta hai. Phir `cur[i] = p` aur `board.insert({p, i})`. `cheapest` ke liye hum `board.begin()->second` print karte hain. `priciest` ke liye hum `board.rbegin()` se top price padhte hain aur `board.lower_bound({top, 0})->second` print karte hain.

**Java: `HashMap<Integer, Integer>` aur `TreeSet<Long>`.** Java me pair type nahi hai, isliye reference ek pair ko 1 `long` me pack karta hai: key hai `price · 2^17 + id`. Ids 2^17 = 131072 se chhoti hain, to id neeche ke 17 bits me aa jaati hai aur kabhi price me nahi phailti. Badi price badi key deti hai, aur same prices id se order hoti hain. To `TreeSet` theek C++ ke pairs wale set ki tarah sort karta hai. `cur.put(i, p)` purani price lautaata hai, ya item naya ho to `null`; agar `null` nahi, to hum purani key hataate hain. `board.first() & MASK` sabse sasti id deta hai, jahan `MASK = 2^17 - 1`. `priciest` ke liye `top = board.last() >> 17` top price hai, aur `board.ceiling(top << 17)` us price ki sabse chhoti key hai, to uske neeche ke bits sabse chhoti id hain. Jab kuch utna bada na ho to `ceiling` `null` lautaata hai, par yahan price `top` wali key hamesha hoti hai.

Comparator ke saath `TreeSet<int[]>` bhi chalta hai: `new TreeSet<>((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]))`. `TreeSet` "barabar" comparator se tay karta hai, `equals` se nahi, isliye `remove(new int[]{old, i})` purana pair dhoondh leta hai, bhale hi wo alag array object ho. `long` key bas chhoti aur tez hai, aur har item par 1 chhota array bachaati hai.

> **Note:** Java me packed keys wale `TreeSet<Long>` par `board.last()` top price ke saath **sabse badi** id deta hai, C++ ke `rbegin()` wala hi jaal. Top price par sabse chhoti id ke liye `ceiling(top << 17)` use karo. Aur `p << 17` nahi, `(long) p << 17` likho: `int` par shift overflow karega, kyunki 10^6 · 2^17 lagbhag 1.3 · 10^11 hai.

**Python: ek dict aur 2 heaps.** Python me built-in sorted set nahi hai. Reference `price` rakhta hai, id se uski abhi ki price tak ek dict, aur `heapq` module ke 2 heaps. `lo` me `(price, id)` hain, to uska top sabse chhoti id ke saath sabse chhoti price hai. `hi` me `(-price, id)` hain, to uska top sabse chhoti id ke saath sabse badi price hai. Heap beech se element erase nahi kar sakta. To `set` sirf naya pair push karta hai, aur purane pairs peeche reh jaate hain. Jab sawaal heap ka top dekhta hai, to wo jaanchta hai ki wo pair abhi bhi `price[id]` se mel khaata hai ya nahi. Agar nahi, to pair bhoot hai, aur use pop kar dete hain. Ise **lazy deletion** kehte hain. Har push hua pair zyada se zyada ek baar pop hota hai, to total kaam O(q log q) hai.

**JavaScript aur C: wahi 2 heaps.** Dono me sorted set nahi hai, to dono haath se ek chhota binary heap likhte hain aur Python ki tarah lazy deletion use karte hain. C me size 10^5 + 1 ka array `price[id]` map ki jagah leta hai, aur 0 ka matlab "board par nahi".

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya board par pehle se maujood item ka `set` naya pair insert karne se pehle uska purana pair erase karta hai?
- Kya naye item ka `set` bas insert karta hai, kuch erase karne ki koshish kiye bina?
- Kya pehle jaisi hi price wala `set` us item ka theek 1 pair chhodta hai?
- Kya `cheapest` pehla pair leta hai, aur `priciest` top price wala **pehla** pair?
- Kya khaali board dono sawaalon ke liye `NONE` print karta hai?
- Java me, kya packed key `long` shift se bani hai?
- Kya har jawab 1 output string me judta hai jo ek baar print hoti hai?

[[code-tabs]]

C++ aur Java loops pehle operation ka shabd padhte hain. `set` 2 aur numbers padhta hai, erase aur insert karta hai. Sawaal khaali board check karta hai, phir 1 ya 2 searches karta hai. C++ jawab 1 `string` me jama karta hai, aur Java `BufferedReader` se lines padhta hai aur unhe `StringBuilder` me jama karta hai. Python dict aur 2 heaps rakhta hai, aur aakhir me list `out` ko join karta hai.

## Jaancho aur seekho

Chalo Python reference ko Example 1 par chalaate hain aur har line ke baad dict aur dono heaps dekhte hain.

[[visual:price-dry-run]]

Line 1 ko khaali board milta hai aur wo NONE print karti hai. Lines 2 aur 3 item 3 ko 50 par aur item 7 ko 20 par dict aur dono heaps me daalti hain. Line 4 `lo` ka top dekhti hai, jo (20, 7) hai; wo dict se mel khaata hai, to 7 print hota hai. Line 5 `hi` ka top dekhti hai, jo (-50, 3) hai, aur 3 print karti hai. Line 6 item 7 ko 80 par set karti hai. Dict badalta hai, aur dono heaps ko naya pair milta hai; purana pair (20, 7) abhi bhi `lo` ke andar hai. Line 7 phir `lo` dekhti hai. Uska top (20, 7) hai, par `price[7]` ab 80 hai, to bhoot pop hota hai. Naya top (50, 3) hai, jo mel khaata hai, aur 3 print hota hai. Line 8 ko `hi` ke top par (-80, 7) milta hai aur wo 7 print karti hai. Line 9 item 5 ko 80 par jodti hai. Line 10 `hi` dekhti hai: ab uska top (-80, 5) hai, kyunki -80 wale pairs me 5 7 se chhota hai. Ye 5 print karti hai. Line 11 phir 3 print karti hai. Output hai NONE, 7, 3, 3, 7, 5, 3.

**Time complexity:** O(q log q). C++ aur Java me har line zyada se zyada 1 lookup, 1 erase, 1 insert aur 2 searches karti hai, har ek O(log q). Python me har `set` 2 pairs push karta hai, aur poore run me har pair zyada se zyada ek baar pop hota hai, to total heap kaam bhi O(q log q) hai.

**Space complexity:** O(q). C++ aur Java sets har item ka 1 pair rakhte hain. Python heaps har `set` line ke 2 tak pairs rakh sakte hain, bhoot milaakar.

Dilchasp observations:

- **Ek sorted container 2 cheezon se sorted nahi ho sakta.** Hum items ko map me id se dhoondhte hain aur set me price se order karte hain, aur dono ko saath-saath chalaate hain.
- **Key badalna erase plus insert hai.** Set nahi dekh sakta ki 2 pairs 1 item ke hain. Sirf hamara map use bata sakta hai ki kaunsa purana pair hataana hai.
- **Pairs dono siron par tie ek hi tarah todte hain.** Neeche isse chhoti id muft me mili. Upar isse badi id mili, aur ek `lower_bound` ne use theek kiya.

Humne kaise test kiya:

- Brute force, jo har sawaal par ek plain dict par chalta hai, ne har chhota test jaancha.
- Aise tests jahan 30 items baar-baar apni price badalte hain, us hal ko pakadte hain jo purana pair kabhi erase nahi karta: jaldi hi ek bhoot price kisi sire par baith jaati hai.
- Sirf 4 alag prices wale tests top aur bottom price par kai ids rakhte hain, jo top par `rbegin()` aur `last()` ko pakadta hai.
- Jo tests pehle 2.5 · 10^4 alag items set karte hain aur phir 2.5 · 10^4 sawaal poochhte hain, wo har sawaal par poori walk ko pakadte hain.
- 10^5 ke paas ki ids aur 10^6 ke paas ki prices wale tests sabse badi values, aur Java me `long` packing, jaanchte hain.

Aam galtiyan:

- Purana pair erase kiye bina naya pair insert karna.
- `priciest` ke liye aakhri pair lena aur tie me sabse badi id print karna.
- `(p, i)` ko purani ki jagah **nayi** price ke saath erase karna, jo kuch erase nahi karta.
- Java me `int` shift karna aur negative ya galat key paana.
- Har sawaal par har item par chalna.
- Pehle `set` se pehle wala `NONE` case bhool jaana.

Is chapter ki related problems: `top-and-bottom-board` (ek thaile ka sabse chhota aur sabse bada, updates ke bina) aur `count-in-range-map` (2 bounds ke beech sorted map par chalna).

Interview follow-ups:

- **Agar `remove i` bhi ho to?** `cur[i]` dekho, set se pair `(cur[i], i)` aur map se key erase karo. Python heaps me dict key delete karo; us id ka har pair apne aap bhoot ban jaata hai, kyunki id ki ab koi price nahi.
- **Agar `priciest` ko tie badi id se todna ho to?** Tab `rbegin()` bilkul sahi hai, aur `lower_bound` wale step ki zaroorat nahi.
- **Agar hume 3rd sabse sasta item print karna ho to?** Chhote fixed number ke liye `begin()` se 3 steps chalna theek hai. Kisi bhi `k` ke liye order statistics tree chahiye; `rank-on-insert` dekho.
- **Agar sawaal kam se kam `x` price wala sabse sasta item maange to?** Wo C++ me `board.lower_bound({x, 0})` aur Java me `board.ceiling((long) x << 17)` hai, wahi set ek alag search ke saath.

**Revision card:** aise items jinki price badalti hai, aur sabse kam ya sabse zyada price ke sawaal: map me `id → price` aur sorted set me `(price, id)` pairs rakho; badlaav par purana pair erase karo, phir naya insert karo. Sabse sasta `begin()` hai. Tie par chhoti id wale sabse mehenge ke liye `rbegin()` (Java: `last()`) nahi, `lower_bound({top, 0})` (Java: `ceiling`) use karo.

**Jab sorted value badle, to naya daalne se pehle purana nikaalo.**
