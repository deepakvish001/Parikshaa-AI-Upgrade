## Samasya

**Har order ek pair `(a, b)` hai: ek order number aur ek delivery day. Orders ko din `b` se sort karke print karo, aur barabar dino ke liye order number `a` se.**

```
Input:
5
104 3
107 2
109 3
102 5
101 2

Output:
101 2
107 2
104 3
109 3
102 5
```

Din 2 sabse pehla hai, aur us din 2 orders due hain: 107 aur 101. Chhota number, 101, pehle jaata hai, bhale hi wo input me aakhir me aaya. Phir din 3, 104 aur 109 ke saath, aur phir din 5, 102 ke saath.

## Samasya samjho

Ye sorting ki samasya hai jisme 1 mod hai: jis field se hum sort karte hain wo har line ka **doosra** number hai, pehla nahi. Yahi mod tay karta hai ki kaunsi container trick fit hoti hai. Pehle dheere padhte hain.

> **Note:** Interview me hamesha poochho: "Jab 2 items ki key same ho to order kaun tay karta hai?" Yahan jawab hai "chhota order number". Us rule ke bina output unique nahi hota, aur is samasya ke zyadatar galat jawab gayab ya galat tie rule se aate hain.

Statement ko tod kar dekho:

- **Ek order 2 numbers hai jo saath chalte hain.** `a` aur `b` 1 parchi ko batate hain. Agar sirf din sort karein, to pata nahi chalega kaunsa din kis order ka hai.
- **Main key din `b` hai.** Pehle wale din pehle aate hain.
- **Tie key order number `a` hai.** Sirf jab 2 din barabar hon tab hum `a` dekhte hain.
- **Order numbers saare alag hain.** To din aur number milkar har order ki jagah tay karte hain.
- **Hum `a b` print karte hain.** Output input ka layout rakhta hai: number pehle, din doosra.

Hal pata nahi, par dhaancha pata hai:

```
read n pairs (a, b)
sort them: by b, then by a
print each as "a b"
```

### Input ke sawaal

- Kitne orders? **1 se 5 · 10^4 tak.**
- Numbers kitne bade? **`a` 10^9 tak, `b` 10^6 tak.** Dono `int` me aate hain, jiski limit lagbhag 2.1 · 10^9 hai.
- Kya 2 orders ka din same ho sakta hai? **Haan, bahut ke.** Tie rule isi ke liye hai.
- Kya 2 orders ka number same ho sakta hai? **Nahi.** Har order number alag hai.

### Output ke sawaal

- Kitni lines? **Theek `n`.**
- Kya ye unique hai? **Haan.** Kisi 2 orders ka number same nahi, isliye koi 2 orders dono keys par tie nahi hote.

Ye samasya containers wale chapter me kyun hai, sorting wale chapter me kyun nahi? Kyunki mushkil hissa sort nahi hai. Library sort pehle se likha hua hai. Mushkil hissa har item ka roop chunna hai, pair, tuple ya record, taaki sort sahi key pehle dekhe. Roop sahi karo aur sort 1 line hai.

To kaam ye hai: pairs ko unke doosre field se sort karo, phir pehle se. Chalo dekhte hain containers ye sabse kam code me kaise karte hain.

## Hal tak pahuncho

Chalo kuch chhote boards haath se sort karte hain.

**Example 1:** `104 3`, `107 2`, `109 3`, `102 5`, `101 2` → `101 2`, `107 2`, `104 3`, `109 3`, `102 5`.

**Kyun ye example?** Dono keys maayne rakhti hain. Din ke hisaab se din 2 din 3 se pehle aata hai, aur wo din 5 se pehle. Din 2 ke andar order numbers 101 ko 107 se pehle rakhte hain, jo input order ka ulta hai. Jo sort ties ko ignore karta hai wo 107 ko pehle rakhta hai aur yahan fail hota hai.

**Example 2:** `30 7`, `10 7`, `40 7`, `20 7` → `10 7`, `20 7`, `30 7`, `40 7`.

**Kyun ye example?** Har din same hai, to main key kabhi kuch tay nahi karti. Poora order tie key se aata hai.

**Example 3:** `1 900000`, `2 500000`, `3 1` → `3 1`, `2 500000`, `1 900000`.

**Kyun ye example?** Order numbers badhte hain jabki din ghatte hain. To galat field se sort karna sahi jawab ka bilkul ulta deta hai. Yahan `a` se sort list ko waisa hi chhod deta hai, aur wo galat hai.

Har baar haath se humne kya kiya? Humne 2 parchiyan dekhi aur poocha: **inme pehle kaun aata hai?** Humne din compare kiye. Alag the to kaam khatam. Same the to order numbers compare kiye. Dictionary bhi shabdon ko aise hi lagati hai: pehla akshar pehle, doosra akshar sirf tie par. Ise pair (din, number) par **lexicographic order** kehte hain.

Observations:

- Rule `b` ko pehle aur `a` ko doosra compare karta hai.
- Input `a` pehle aur `b` doosra deta hai.
- To rule 2 fields ko unke aane ke order ke **ulte** order me dekhta hai.

Yahi aakhri point neeche wali C++ trick ki chaabi hai.

### Brute force

Seedha tareeka wahi hai jaise kaagaz ki parchiyan sort karte hain. Jo parchi pehle aati hai use dhoondho, board par rakho, aur baaki ke saath dohrao:

```
while slips are left:
    best = first slip left
    for each slip s left:
        if s.b < best.b, or (s.b == best.b and s.a < best.a):
            best = s
    write best on the board, remove it
```

Ye **selection sort** hai, aur saaf taur par sahi hai: har round wahi parchi likhta hai jo agli aani chahiye. Par har round har bachi parchi dekhta hai. Kul milake ye lagbhag n · (n − 1) / 2 comparisons hain, n = 5 · 10^4 ke liye lagbhag 1.25 · 10^9. C++ me ye kai seconds hai aur Python me usse bahut zyada.

> **Note:** Brute force phir bhi kaam ka hai. Uska rule saaf shabdon me likha hai, isliye hum uspar bharosa karte hain. Hum use chhote tests par tez hal jaanchne ke liye chalate hain, jo apna rule ek container ke andar chhupa deta hai.

### Optimal

Har library me ek sort hai jo lagbhag n · log2(n) comparisons karta hai: yahan lagbhag 5 · 10^4 · 16 = 8 · 10^5. Humein bas apna rule batana hai. Mazedaar baat ye hai ki C++ me ek container pehle se lagbhag hamara rule jaanta hai.

**C++: kaam `pair` ko karne do.** `pair<int, int>` ke 2 fields hain, `.first` aur `.second`. Uska `<` lexicographic hai: wo `.first` compare karta hai, aur sirf tie par `.second`. Ye hamara rule hai, bas hamari main key din hai. To hum din pehle rakhte hain:

```cpp
vector<pair<int, int>> orders(n);
orders[i] = {b, a};                     // day first, order number second
sort(orders.begin(), orders.end());     // by b, then by a
for (const auto& [b, a] : orders) print(a, b);   // swap back for the output
```

Hum `a` aur `b` jaise aate hain waise padhte hain, unhe `(b, a)` ke roop me rakhte hain, aur seedha `sort()` call karte hain. Koi compare function nahi. Print karte waqt hum pair ko `[b, a]` ke roop me wapas padhte hain aur `a` pehle likhte hain. `const auto& [b, a]` wali line ek **structured binding** hai: wo har pair ke 2 fields ko apne naam deti hai, aur `&` ka matlab hai kuch copy nahi hota.

Chalo Example 1 jaanchte hain. Pairs hain (3, 104), (2, 107), (3, 109), (5, 102) aur (2, 101). Sorted: (2, 101), (2, 107), (3, 104), (3, 109), (5, 102). Print ke liye wapas palatne par ye bilkul expected board hai.

`<` in me se 2 pairs ke beech faisla kaise karta hai? (2, 107) aur (2, 101) lo. Pehle fields dono 2 hain, to wo doosre fields par jaata hai: 101 < 107, to (2, 101) chhota hai. Ab (3, 104) aur (2, 107) lo. Pehle fields alag hain, 2 < 3, to (2, 107) chhota hai, aur doosre fields kabhi dekhe hi nahi jaate. Ye shabd ba shabd hamara rule hai: din faisla karta hai, aur number sirf tie par bolta hai.

Ab lalchane wala galat mod. Bahut log pair waise hi rakhte hain jaise input deta hai:

```cpp
orders[i] = {a, b};                     // as read
sort(orders.begin(), orders.end());
```

**Lekin ye galat jawab deta hai!** Ab pair `.first` compare karta hai, jo order number hai. To board `a` se sort hota hai, aur din tab tak ignore hote hain jab tak 2 numbers tie na hon, jo yahan kabhi nahi hota. Example 3 me ye `1 900000`, `2 500000`, `3 1` print karta hai, yani input order, jabki sahi board `3 1` se shuru hota hai. Container ne wahi kiya jo humne kaha. Humne use galat field bataya.

> **Note:** C++ me pairs sort karte waqt `sort()` call karne se pehle poochho "`.first` kaunsa field hai?" Pair ka default order lexicographic hai: pehla field, phir doosra. Agar tumhari main key pehli nahi hai, to fields ko rakhte waqt palto, compare karte waqt nahi.

**Java: ek record aur 1 chhota comparator.** Java me iske liye koi `pair` class nahi hai. `record` iski swabhavik jagah hai: ek chhoti class jiske naam wale fields kabhi nahi badalte, aur Java hamare liye constructor aur getters `a()` aur `b()` likh deta hai:

```java
record Order(int a, int b) {}
Order[] orders = new Order[n];
orders[i] = new Order(a, b);
Arrays.sort(orders, Comparator.comparingInt(Order::b).thenComparingInt(Order::a));
```

Record khud ko compare karna nahi jaanta, isliye hum rule `Arrays.sort` ko dete hain. Aakhri line ko ek vaakya ki tarah padho: "int `b` se compare karo, aur phir, tie par, int `a` se". `Order::b` ka matlab hai "order par `b()` call karo". Ye comparators ki pehli jhalak hai. Agla chapter unhe poora banata hai; yahan bas ye 1 line chahiye. Ek achha side effect: Java me hum fields ko unke swabhavik order me rakhte hain, `a` aur phir `b`, kyunki comparator batata hai ki kaunsa pehle ginta hai.

Kya iski jagah `int[][]` le sakte hain, har row `{a, b}`? Haan: `Arrays.sort(rows, (x, y) -> ...)` use compare function se sort karta hai. Par tab code `x[1]` aur `x[0]` kehta hai, aur padhne wale ko yaad rakhna padta hai ki din kaunsa index hai. Record ke saath wo `b()` aur `a()` kehta hai. 2 keys wale rule ke liye naam jitna kharcha karte hain usse zyada madad karte hain.

Doosra galat mod pehle hisse ke baad ruk jaana hai:

```java
Arrays.sort(orders, Comparator.comparingInt(Order::b));   // no tie rule
```

Alag dino par ye sahi hai. Barabar dino par ye koi jawab nahi deta, aur sort orders ko us kisi bhi order me chhodne ko azaad hai jo uska tareeka banata hai. Objects ke liye Java ka sort **stable** hai: barabar items apna input order rakhte hain. To Example 1 me ye `107 2` ko `101 2` se pehle print karta hai, kyunki input me 107 pehle aaya. C++ ka `std::sort` stable bhi nahi hai, to tie wale orders kisi bhi order me nikal sakte hain. Dono tarah, ek level gayab wala rule galat rule hai.

**2 arrays kyun nahi?** Tum numbers `A[]` aur `B[]` me padh sakte ho. Par akele `B[]` ko sort karna rishta tod deta hai: sort ke baad tumhe pata nahi rehta ki kaunsa `a` kis din ka hai. Pair ya record ka poora matlab yahi hai ki 1 order 1 value hai, aur sort dono numbers ko saath khiskata hai.

**Value ya reference?** `vector<pair<int, int>>` saare pairs vector ke andar rakhta hai, har ek 8 bytes, ek ke bagal ek. 2 pairs swap karna 8 bytes copy karta hai. Java me `Order[]` heap par `Order` objects ke **references** rakhta hai; sort references swap karta hai aur objects wahin rehte hain. 5 · 10^4 orders ke liye dono tez hain.

> **Note:** Ek purani trick hai jo Java me objects se bachati hai: har order ko 1 `long` me pack karo, din upar ke bits me aur number neeche ke bits me, `key = (long) b << 30 | a`. Kyunki a ≤ 10^9 < 2^30, numbers kabhi overlap nahi karte. Tab `long[]` sort karna din se aur phir number se sort karta hai. Cast par dhyaan do: `int` me `b << 30` overflow karega, kyunki 10^6 · 2^30 lagbhag 10^15 hai. Ye tez hai, par record batata hai ki uska matlab kya hai, isliye hum record rakhte hain.

## Code likho

Code likhne se pehle ye points jaancho:

- C++ me kya har pair **`(b, a)`** ke roop me rakha gaya, din pehle?
- C++ me kya pair wapas padhte waqt tum **`a` phir `b`** print karte ho?
- Java me kya comparator ke **dono** hisse hain: `comparingInt(Order::b)` aur `thenComparingInt(Order::a)`?
- Kya input tez padha jaata hai? 5 · 10^4 tak lines hain. C++ reference poora input 1 `fread` se padhta hai; Java reference bytes padhta hai aur `Scanner` se bachta hai.
- Kya output 1 string me bana aur ek baar print hua?

[[code-tabs]]

C++ aur Java ka code sirf 1 idea me alag hai. C++ fields palat deta hai taaki `pair` ka built-in order hamara rule ho. Java fields rakhta hai aur rule comparator ke roop me deta hai. C ek `struct` aur ek `qsort` compare function use karta hai jo `b`, phir `a` compare karta hai, aur minus kiye bina −1, 0 ya 1 lautata hai. Python tuples `(b, a)` rakhta hai aur `sort()` call karta hai: tuple field by field compare hota hai, bilkul C++ pair ki tarah, to ye wahi trick hai. JavaScript ek compare function deta hai jo minus karta hai; wahan ye safe hai, kyunki values 2^53 se bahut neeche hain.

## Jaancho aur seekho

Chalo Python reference ko 4 orders par chalate hain: `42 3`, `17 1`, `35 3` aur `28 1`. Har order ko din pehle wale pair ke roop me andar jaate dekho, aur board order me bahar aate.

[[visual:tailor-board-dry-run]]

Pairs (3, 42), (1, 17), (3, 35) aur (1, 28) ke roop me andar jaate hain. Sort ke baad wo (1, 17), (1, 28), (3, 35), (3, 42) hain. Din 1 pehle aata hai, aur din 1 ke andar number 17 28 ko harata hai. Din 3 baad me, 35 42 se pehle. Print karte waqt har pair wapas palta jaata hai, to board `17 1`, `28 1`, `35 3`, `42 3` padhta hai.

Dekho sort ne asal me kya compare kiya. Din 1 par pairs (1, 17) aur (1, 28) pehle field par tie the, to doosre field ne faisla kiya. (1, 28) aur (3, 35) ke beech pehle field ne turant faisla kiya. Aakhir me wapas palatna kuch kharcha nahi karta: ye bas wo order hai jisme hum 2 numbers likhte hain.

**Time complexity:** sort ke liye O(n log n), n = 5 · 10^4 ke liye lagbhag 8 · 10^5 comparisons, plus padhne aur print karne ke liye O(n). Har comparison 2 se zyada fields nahi dekhta.

**Space complexity:** pairs aur output ke liye O(n).

Dilchasp observations:

- **Fields ka order hi keys ka order hai.** Pair ya tuple me jo field tum pehle rakhte ho, wahi pehle ginta hai.
- **C++ me humne koi compare function nahi likha.** Data ko sahi roop me rakhna kaafi tha.
- **Stable ka matlab sahi nahi.** Stable sort ties ko input order me rakhta hai. Ye tabhi sahi hai jab samasya aisa kahe.

Humne kaise test kiya:

- Brute force, yani seedha selection sort, ne har chhota test jaancha, sirf 5 alag dino ke saath taaki ties har jagah hon.
- Edge tests jahan input pehle se sorted hai, ulta hai, `a` se sorted par `b` se ulta hai, aur sab 1 din par hai.
- Bade tests jahan order numbers badhte hain aur din ghatte hain, jo `(a, b)` pair ko pakadte hain. Ek aur bade test me har din ka group ghatte number order me hai, jo gayab tie rule ko pakadta hai.

Aam galtiyan:

- C++ me `(a, b)` rakhna aur default sort call karna.
- Java me `thenComparingInt` chhod dena.
- Sort ke liye fields palatna aur output ke liye wapas palatna bhool jaana.
- 2 alag arrays sort karna aur pairs ko tod dena.
- Java me door door ho sakne wali values par `x[0] - y[0]` jaise compare functions likhna; `comparingInt` ke saath wo khatra khatam.

Is chapter ki related samasyayein: `best-pair-score` (pairs 1 value ke roop me) aur `three-key-ranking` (3 keys ke saath wahi idea, jahan tuple ya lambe comparator wala record kaam karta hai).

Interview follow-ups:

- **Agar sabse baad wala din pehle chahiye, par ties ab bhi chhote number se?** C++ me `(-b, a)` rakho: bada din chhoti key ban jaata hai. Yahan ye safe hai, kyunki b ≤ 10^6. Java me `Comparator.comparingInt(Order::b).reversed().thenComparingInt(Order::a)` likho. `reversed()` sirf ab tak bane hisse ko palatta hai, yani din; uske baad joda gaya tie hissa badhte order me rehta hai.
- **Agar har din kitne orders due hain wo print karna ho?** Sort ke baad barabar din ek doosre ke bagal me hote hain. Barabar dino ki har run ginne wala 1 pass O(n) me jawab deta hai.
- **Agar `b` zyada se zyada 10^6 ho aur `n` 10^7 ho?** Tab har din ke liye ek bucket tez hai: 10^6 + 1 lists banao, har order number ko uske din ki list me daalo, aur sirf har list ke andar sort karo. Din tab free me order me hain.
- **Agar dukaan chahe ki ties parchiyon ke aane ke order me rahein?** Tab input order hi tie rule hai, aur upar wali "galat" Java line sahi ban jaati hai. Java me sirf `comparingInt(Order::b)` wala `Arrays.sort` stable hai, to wo bilkul yahi karta hai. C++ me `std::sort` stable nahi hai, to `std::stable_sort` use karo ek aise compare function ke saath jo sirf din dekhe. Wahi data, alag rule, alag call.
- **Agar order numbers repeat ho sakte?** Tab 2 orders dono keys par tie ho sakte hain aur ek hi line print karte hain, to output phir bhi unique hai. Hal me kuch nahi badalta.

**Revision card:** C++: `pair (b, a)` + seedha `sort()`, `a b` print karo. Java: `record Order(a, b)` + `comparingInt(Order::b).thenComparingInt(Order::a)`. O(n log n). Kabhi `(a, b)` ko default se sort mat karo, kabhi tie rule mat chhodo.

**Jo key pehle ginti hai use pehle field me rakho, aur container ka apna order tumhare liye sort kar deta hai. Phir tie rule jaancho, kyunki galat jawab wahin chhupe hote hain.**
