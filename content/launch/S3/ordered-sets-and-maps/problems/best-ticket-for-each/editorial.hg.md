## Samasya

**`n` rooms hain jinka ek price aur seats ki ek ginti hai, aur `m` families hain jinka ek budget aur ek size hai. Families ko sabse badi se sabse chhoti tak serve karo, aur barabar size par us order me jisme unhone likha. Har family sabse mehenga free room leti hai jiska price ≤ budget aur seats ≥ size ho, tie par sabse chhota room number, ya use kuch nahi milta. Har family ka room, ya -1, us order me print karo jisme unhone likha.**

```
Input:
5 4
3000 4
2500 2
3000 6
1800 3
4200 5
3500 3
5000 5
3000 2
2000 4

Output:
1
5
3
-1
```

Families ke size 3, 5, 2 aur 4 hain. To Raghav pehle family 2 (size 5) ko serve karta hai, phir family 4 (size 4), phir family 1 (size 3), aur sabse aakhir me family 3 (size 2). Family 2 ko 5 seats chahiye: rooms 3 aur 5 kaafi bade hain, aur wo dono ka paisa de sakti hai, to wo mehenga room 5 leti hai, 4200 par. Family 4 ko 4 seats chahiye: rooms 1 aur 3 kaafi bade hain, par dono 3000 ke hain aur family ke paas sirf 2000 hain, to use -1 milta hai. Family 1 ko 3 seats chahiye aur uske paas 3500 hain: rooms 1, 3 aur 4 fit hote hain, aur sabse ooncha price jo wo de sakti hai 3000 hai, jo rooms 1 aur 3 dono ka hai. Chhota number jeet-ta hai, to use room 1 milta hai. Family 3 ko 2 seats chahiye aur uske paas 3000 hain: rooms 2, 3 aur 4 free hain aur fit hote hain, aur room 3, 3000 par, sabse mehenga hai. Hum jawab us order me print karte hain jisme families ne likha: 1, 5, 3, -1.

## Samasya samjho

Turant code par mat koodo. Pehle pakka kar lete hain ki poochha kya gaya hai.

Statement ko tod kar dekho:

- **Rooms.** Room `i` ka price `p_i` aur seats `c_i` hain. Rooms input order me 1 se number kiye jaate hain.
- **Families.** Family `j` ka budget `b_j` aur size `s_j` hai. Families input order me 1 se number ki jaati hain.
- **Serving order.** Sabse badi family pehle serve hoti hai. Barabar size wali families us order me serve hoti hain jisme unhone likha, yaani chhota number pehle. Ye order koi room dene se pehle hi tay hai. Ye sirf families par depend karta hai.
- **1 family ka chunaav.** Sirf un rooms ko dekho jo abhi free hain, jinme `p_i ≤ b_j` (family paisa de sakti hai) aur `c_i ≥ s_j` (sabko bed milta hai). Unme se **sabse bada** price wala lo. Agar kai ka wahi price ho, to **sabse chhota** room number lo. Agar aisa koi room nahi, to family ko kuch nahi milta.
- **Ek room ek hi baar use hota hai.** Jab ek family room le leti hai, to koi aur use nahi le sakta.
- **Output order.** Hum har family ki 1 line us order me print karte hain jisme unhone **likha**, us order me nahi jisme wo serve hui.

To kaam me 2 order hain: hum ek order me serve karte hain aur doosre me print karte hain. Inhe alag rakhna aadhi samasya hai.

Hal pata nahi, par dhaancha pata hai:

```
read rooms and families -> sort the families into the serving order -> for each, find the best free room that fits and mark it taken -> store the answer at the family's own index -> print the answers in input order
```

> **Note:** "Budget se kam ya barabar sabse bada price" ek **floor** query hai: sabse badi key jo `b` se upar nahi. Is chapter me ye C++ me `prev(upper_bound(b))` aur Java me `floorKey(b)` hai. Seats wali shart hi is samasya ko simple floor lookup se mushkil banati hai.

### Input ke sawaal

- Kitne rooms aur families? **Dono 1 se 5 · 10^4 tak.** Har family ke liye har room check karna 2.5 · 10^9 checks hai. Ye bahut dheema hai. Hume lagbhag O((n + m) log n) chahiye.
- Prices aur budgets kitne bade? **1 se 10^9 tak.** Ye 32-bit `int` me fit hote hain, kyunki `int` 2147483647 tak rakhta hai. Hum prices ko sirf compare karte hain, kabhi jodte nahi, to main idea me koi overflow nahi.
- Seats aur sizes kitne bade? **1 se 1000 tak.**
- Kya 2 rooms ka price same ho sakta hai? **Haan**, aur tab chhota number jeet-ta hai. Kya 2 families ka size same ho sakta hai? **Haan**, aur tab jisne pehle likha wo pehle serve hoti hai.
- Kya kisi family ko koi room na mile? **Haan.** Shayad har room jiska wo paisa de sakti hai bahut chhota hai, ya har fit hone wala room bahut mehenga hai, ya achhe rooms pehle hi le liye gaye.

### Output ke sawaal

- Kitni lines? **Theek `m`**, har family ki 1, input order me.
- Line par kya hai? 1 se `n` tak ka ek room number, ya -1.
- Kya jawab unique hai? **Haan.** Serving order tay hai, aur har family ka chunaav price rule aur number rule se tay hai. To har step majboori me hota hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur samajhte hain ki kya hota hai.

**Example 1:** upar wala sample, jawab `1 5 3 -1`.

**Kyun ye example?** Isme same price, 3000, ke 2 rooms hain: rooms 1 aur 3. Family 1 dono use kar sakti hai, aur number rule ko room 1 chunna chahiye. Agar koi solution room 3 chune, to baad me family 3 ko room 1 milta hai, aur output `3 5 1 -1` ban jaata hai. Is example me ek family, family 4, bhi hai jo 2nd serve hoti hai par use koi aisa room nahi milta jiska wo paisa de sake.

**Example 2:**

```
3 3
900 2
700 6
800 1
1000 4
850 1
1000 2
```

Jawab hain `2 3 1`.

**Kyun ye example?** Family 1 me 4 members hain aur 1000 rupaye. Sabse mehenga room jiska wo paisa de sakti hai room 1 hai, 900 par, par room 1 me sirf 2 log so sakte hain. Ek sasta room, room 2, 700 par, 6 logon ko sulaata hai. To sahi jawab room 2 hai. Jo solution pehle "budget ke andar sabse mehenga room" dhoondhe aur sirf uske baad uski seats check kare, wo haar maan kar -1 print karega. Seats wali shart search ka hissa hai, uske baad ka check nahi.

**Example 3:**

```
2 2
500 3
650 1
600 1
600 3
```

Jawab hain `-1 1`.

**Kyun ye example?** Family 1 ne pehle likha, par family 2 badi hai, to family 2 pehle serve hoti hai aur room 1 leti hai, 3 seats wala akela room. Phir family 1 ke paas 600 rupaye hain, aur room 2 650 ka hai, to use kuch nahi milta. Agar hum families ko input order me serve karte, to family 1 room 1 le leti aur family 2 ko kuch nahi milta. Serving order jawab badal deta hai, aur print order phir bhi input order hai.

Hum kya notice karte hain?

- Serving order kisi room ko dekhne se pehle pata hai. Hum families ko ek baar `(size down, number up)` se sort kar sakte hain.
- 1 family ke liye, jo rooms wo use kar sakti hai unhe 2 test paas karne hote hain: price aur seats. Price test sorted container par ek floor query hai. Seats test mushkil hissa hai.
- Ye rahi key baat. **Serving order me sizes kabhi badhte nahi.** Jis room me current family ke liye `c ≥ s` hai, usme har baad wali family ke liye bhi `c ≥ s'` hai, kyunki `s' ≤ s`. To jo room ek baar fit hota hai wo baaki run ke liye fit hota rehta hai.

Yahi aakhri baat ise is chapter ke tools ki samasya banati hai. Par pehle ek dheema solution banate hain jis par hume poora bharosa ho.

### Brute force

Families ko serving order me serve karo. Har family ke liye saare rooms par chalo aur sabse achha free fit hone wala room rakho.

```
order = families sorted by (size down, number up)
taken = all false
for j in order:
    best = none
    for i in 1 .. n:
        if not taken[i] and c[i] >= s[j] and p[i] <= b[j]:
            if best is none or p[i] > p[best]:
                best = i
    if best is none: ans[j] = -1
    else: taken[best] = true; ans[j] = best
print ans[1], ans[2], ..., ans[m]
```

Ye sahi kyun hai? Ye statement ko shabd ba shabd follow karta hai. Bahar ka loop families ko sahi order me serve karta hai. Andar ka loop har room dekhta hai, liye gaye rooms skip karta hai, aur dono shartein check karta hai. Test `p[i] > p[best]` strict `>` use karta hai, aur `i` chhote se bade jaata hai, to barabar price par sabse chhota number rehta hai. Jawab index `j` par rakha jaata hai, to print order input order hai.

Ye kitna tez hai? Andar ka loop har `m` family ke liye `n` baar chalta hai: `n · m` checks. `n = m = 5 · 10^4` ke saath ye 2.5 · 10^9 checks hain. Hamara C++ version aise test par lagbhag 9 seconds chalta hai. Hum ise chhote tests ke checker ki tarah rakhte hain.

### Optimal

Hum key baat ka use karte hain. Families ko serving order me sort karo, aur rooms ko seats se sort karo, **sabse bade pehle**. Phir families par chalo aur sorted rooms me ek pointer rakho.

Size `s` wali family ko serve karne se pehle hum har wo room **kholte** hain jisme `c ≥ s` ho aur jo abhi tak khula na ho. Kyunki rooms seats ke hisaab se bade se chhote sort hain, ye pointer ke baad wale agle rooms hain, aur pointer sirf aage badhta hai. Khula room tab tak khula rehta hai jab tak koi family use le na le.

**Open set bilkul sahi hai.** Chalo prove karte hain. Jab hum size `s` wali family ko serve karte hain:

- Har khule room me `c ≥ s` hai. Wo kisi pehle wali size `s0 ≥ s` ki family ke liye khula tha, `c ≥ s0 ≥ s` ke saath, ya abhi `c ≥ s` ke saath khula.
- Har free room jisme `c ≥ s` hai, khula hai. Pointer sirf pehle `c < s` wale room par rukta hai. Usse pehle ke saare rooms me `c ≥ s` hai, aur wo sab kabhi na kabhi khule. Agar unme se koi ab khula nahi, to wo le liya gaya.

To open set "is family me fit hone wale free rooms" hai. Seats wali shart chali gayi. Jo bacha wo hai: **khule rooms me, `b` se kam ya barabar sabse bada price, aur us price par sabse chhota number.** Ye sorted container par ek floor query hai.

**Tie trick: `(price, -number)` rakho.** C++ me hum khule rooms ek `set<pair<int, int>>` me rakhte hain. Pairs pehli value se sort hote hain, phir doosri se. Agar hum `(price, number)` rakhein, to same price wale rooms me **sabse bada** number aakhir me hota hai. Hume chahiye ki sabse chhota number wo ho jo hume mile. Isliye hum `(price, -number)` rakhte hain: barabar price par chhota number bada `-number` deta hai, to sabse chhota number ab apne price group me **aakhir** me aata hai.

Ab floor query. Hume aakhri pair chahiye jo `≤ (b, +∞)` ho. C++ me:

```cpp
auto it = open.upper_bound({b, INT_MAX});   // first pair > (b, INT_MAX)
if (it == open.begin()) answer = -1;          // no pair <= (b, INT_MAX)
else { --it; answer = -it->second; open.erase(it); }
```

`(b, INT_MAX)` kyun? Price `≤ b` wala har pair `(b, INT_MAX)` se chhota hai, kyunki uska price chhota hai, ya uska price `b` hai aur uski 2nd value `-number` zyada se zyada -1 hai. Price `> b` wala har pair bada hai. To `upper_bound` pehle bahut mehenge room par point karta hai, aur usse theek pehle wala pair aakhri affordable pair hai. Us pair ka price `b` se kam ya barabar sabse bada hai, aur us price ke andar wo aakhri hai, jo sabse chhota number hai. Theek wahi room jo hume chahiye.

Chalo Example 1 chalate hain. Seats ke hisaab se bade se chhote rooms: room 3 (6), room 5 (5), room 1 (4), room 4 (3), room 2 (2). Serving order me families: 2, 4, 1, 3.

- Family 2, size 5, budget 5000. Room 3 `(3000, -3)` aur room 5 `(4200, -5)` kholo. `(5000, INT_MAX)` se kam ya barabar aakhri pair `(4200, -5)` hai: room 5. Use hatao. Set `{(3000, -3)}` hai.
- Family 4, size 4, budget 2000. Room 1 `(3000, -1)` kholo. Set `{(3000, -3), (3000, -1)}` hai. Koi pair `(2000, INT_MAX)` se kam ya barabar nahi, to `upper_bound` `begin()` deta hai: -1.
- Family 1, size 3, budget 3500. Room 4 `(1800, -4)` kholo. Set `{(1800, -4), (3000, -3), (3000, -1)}` hai. `(3500, INT_MAX)` se kam ya barabar aakhri pair `(3000, -1)` hai: room 1. Use hatao.
- Family 3, size 2, budget 3000. Room 2 `(2500, -2)` kholo. Set `{(1800, -4), (2500, -2), (3000, -3)}` hai. `(3000, INT_MAX)` se kam ya barabar aakhri pair `(3000, -3)` hai: room 3.

Hum har jawab family ke apne index par rakhte hain: `ans[1] = 1`, `ans[2] = 5`, `ans[3] = 3`, `ans[4] = -1`. Hum `1 5 3 -1` print karte hain. Sahi.

**Ye sahi kyun hai?** Har family par open set me theek wahi free rooms hain jo fit hote hain, jaisa humne prove kiya. Floor query unme se `b` se kam ya barabar sabse bada price aur us price par sabse chhota number deti hai. Yahi statement ka rule hai. Hum room hata dete hain, to wo kabhi do baar nahi diya jaata. Families statement ke order me serve hoti hain. To har step brute force jaisa hi chunaav karta hai, aur jawab same hain.

**Ye kitna tez hai?** Rooms aur families ko sort karne ki cost O(n log n + m log m) hai. Har room zyada se zyada ek baar khulta hai: inserts ke liye O(n log n). Har family 1 `upper_bound` aur zyada se zyada 1 erase karti hai: O(m log n). Kul O((n + m) log n), sabse bade tests ke liye lagbhag 10^5 · 16 ≈ 1.6 · 10^6 tree steps.

**C++: `set<pair<int, int>>`, `upper_bound` aur `prev`.** Code upar dekh liya. 3 details:

- `--it` se **pehle** `it == open.begin()` check karo. `begin()` se peeche jaana undefined behaviour hai.
- `INT_MAX` ke liye `<climits>` chahiye, jo `<bits/stdc++.h>` pehle se include karta hai.
- Iterator se erase karna, `open.erase(it)`, theek wahi room hatata hai. Har pair unique hai, kyunki room number uska hissa hai, to yahan `set` kaafi hai. Hume `multiset` ki zaroorat nahi.

**Java: `TreeMap<Integer, TreeSet<Integer>>`.** Java me built-in order wala pair type nahi hai. Ek saaf tareeka hai price se us price ke khule room numbers ke set tak ka map:

```java
TreeMap<Integer, TreeSet<Integer>> open = new TreeMap<>();
open.computeIfAbsent(price, key -> new TreeSet<>()).add(room);   // open a room
Integer best = open.floorKey(b);                                 // largest price <= b, or null
if (best == null) answer = -1;
else {
    TreeSet<Integer> rooms = open.get(best);
    answer = rooms.pollFirst();                                  // smallest number at that price
    if (rooms.isEmpty()) open.remove(best);
}
```

`floorKey(b)` `b` se kam ya barabar sabse badi key deta hai, ya koi na ho to `null`. Hum use `int` me unbox karne se pehle `null` se compare karte hain. `pollFirst()` set ka sabse chhota number hata kar deta hai. Jab kisi price ke koi khule rooms na bachein, hum uski key hata dete hain, to `floorKey` kabhi khaali price nahi deta.

Java me ek aur tareeka dono values ko 1 `long` me pack karta hai: `price * 100000 + (99999 - number)`, ek `TreeSet<Long>` me rakha hua. Tab `floor(b * 100000 + 99999)` room dhoondhta hai. Ye kaam karta hai, par size dekho: `10^9 · 10^5 = 10^14`, `int` limit se bahut upar. C++ me ye `long long` hona chahiye, aur Java me `long`, multiplication usi type me karke (`1L * price * 100000`). Sets ka map is risk se poori tarah bachata hai.

> **Note:** Jab bhi 2 numbers ko 1 key me pack karo, packed key ki sabse badi value check karo. Yahan 10^14 ko 64 bits chahiye. `int` operands ke saath `price * 100000` likhna result ke `long` me jaane se pehle hi overflow ho jaata hai.

**Python: sorted slots par Fenwick tree.** Python ki standard library me sorted set nahi hai, par yahan hum sab pehle se taiyaar kar sakte hain. Hum rooms ko ek baar `(price, -number)` se sort karte hain aur room `order[k]` ko slot `k` dete hain. Ek Fenwick tree mark karta hai ki kaunse slots khule hain. Budget `b` ke liye `bisect_right(keys, b)` batata hai ki kitne slots ka price `b` se kam ya barabar hai. Agar unme se `have` khule hain, to hume chahiye wala room `have`-th khula slot hai: unme aakhri khula. Fenwick tree me neeche chal kar wo O(log n) me milta hai. Room kholna uske slot par 1 jodta hai, aur use lena 1 ghataata hai.

**C aur JavaScript** Python jaisa hi Fenwick idea use karte hain, `qsort` aur `Array.prototype.sort` se sorted arrays ke saath.

### Lalchaane wale galat mod

**Galat mod 1: floor query ke baad seats check karna.** Ye lalchata hai ki har room shuru me hi set me daal do, `b` ka floor maango, aur sirf uske baad mile room ki seats check karo:

```cpp
// every room is in the set from the start
--it;
int room = -it->second;
if (c[room - 1] < s[j]) { ans[j] = -1; continue; }   // gives up too early
```

**Lekin ye galat jawab deta hai!** Example 2 me family 1 (size 4, budget 1000) ko room 1 milta hai, 900 par, sabse mehenga room jiska wo paisa de sakti hai. Room 1 me 2 log sote hain, to ye code -1 print karta hai. Par room 2, 700 par, 6 logon ko sulaata hai aur free hai. Sahi jawab room 2 hai. Saste rooms ki taraf peeche jaate rehna jab tak koi fit na ho, sahi jawab deta hai, par ye har family ke liye kai chhote rooms ke upar se guzar sakta hai, jo O(n · m) cost wapas le aata hai. Sweep chhote rooms ko set se hamesha query se pehle hi door rakhta hai.

**Galat mod 2: `(price, number)` rakhna.** Minus sign ke bina, price group ke aakhri pair ka number **sabse bada** hota hai. Example 1 me tab family 1 ko room 1 ki jagah room 3 milta hai, aur family 3 ko room 1. Output `3 5 1 -1` hai. Fix hai `(price, -number)`, ya `first()` ke saath sets ka map.

**Galat mod 3: Java me price se room tak `TreeMap<Integer, Integer>`.** Ye natural lagta hai: `open.put(price, room)` aur `floorKey(b)`. Par map har key ki 1 value rakhta hai. Jab same price ka 2nd room khulta hai, to `put` 1st wale ko replace kar deta hai, aur wo room hamesha ke liye kho jaata hai. Example 1 me rooms 1 aur 3 dono 3000 ke hain, aur code room 3 kho deta hai: tab family 3 ko room 3 ki jagah room 2 milta hai, 2500 par. Value rooms ka ek **set** honi chahiye.

**Galat mod 4: families ko input order me serve karna.** Serving rule ko jaldi me padh kar chhod dena aasaan hai. Example 3 me isse family 1 ko room 1 milta aur family 2 ko kuch nahi: `-1 1` ki jagah `1 -1`. Hamesha pehle families sort karo, aur har jawab family ke original index par rakho.

**Galat mod 5: galat pair ke saath `lower_bound`.** Agar tum `lower_bound({b, INT_MIN})` likh kar peeche jaao, to tumhe `(b, INT_MIN)` se chhota aakhri pair milta hai, jo har us room ko skip karta hai jiska price **theek** `b` hai. 700 rupaye wali family 700 ka room miss kar degi. Shart price ≤ budget hai, to bound ko price `b` andar aane dena chahiye: `upper_bound({b, INT_MAX})`.

**Galat mod 6: har family ke liye har room scan karna.** Ye brute force hai: sahi, par sabse bade tests par 2.5 · 10^9 checks.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya families size se **ghat-te** order me sort hain, aur barabar size par number se **badhte** order me?
- Kya rooms seats se **ghat-te** order me sort hain, ek aise pointer ke saath jo sirf aage badhta hai?
- Kya size `s` wali family ke serve hone se **pehle** har `c ≥ s` wala room khul jaata hai?
- Kya key barabar price par sabse chhote number ko aakhir me rakhti hai: `(price, -number)`?
- Kya query budget ke barabar price ko andar aane deti hai: `upper_bound({b, INT_MAX})`, ya `floorKey(b)`?
- Kya `--it` se pehle `begin()` check hota hai, aur Java me unboxing se pehle `null`?
- Kya jawab family ke apne index par rakha jaata hai aur input order me print hota hai?

[[code-tabs]]

C++ aur Java code line by line milte hain: padho, 2 index arrays sort karo, phir serving order me families par 1 loop jisme andar ek `while` rooms kholta hai, 1 floor query, aur 1 erase. C++ ek `set<pair<int, int>>` rakhta hai aur `sync_with_stdio(false)` ke baad `cin` se padhta hai. Java ek `TreeMap<Integer, TreeSet<Integer>>` rakhta hai aur ek chhote `DataInputStream` parser se bytes padhta hai. Python, C aur JavaScript sorted slots aur Fenwick tree use karte hain.

> **Note:** Java me comparator ke saath indices ke `Integer[]` ko sort karna 5 · 10^4 items ke liye theek hai. Comparator `a - b` ki jagah `Integer.compare(a, b)` se likho. Yahan values chhoti hain, par jab values badi ho sakti hain to `a - b` overflow hota hai, aur tab sort order galat hota hai.

## Jaancho aur seekho

Chalo Python reference ko ek chhote case par chalate hain: 3 rooms (400 rupaye aur 2 seats, 650 aur 4, 400 aur 3) aur 4 families (700 aur 3 members, 500 aur 1, 600 aur 2, 300 aur 1). Dekho har family se pehle kaunse rooms khulte hain aur wo kaunsa room leti hai.

[[visual:rooms-dry-run]]

Family 1 me 3 members hain, to wo pehle serve hoti hai. Rooms 2 aur 3 me kaafi seats hain aur wo khulte hain. Sabse mehenga room jiska wo paisa de sakti hai room 2 hai, 650 par. Family 3 me 2 members hain: room 1 bhi khulta hai. Rooms 1 aur 3 dono 400 ke hain, aur chhota number jeet-ta hai, to family 3 ko room 1 milta hai. Family 2 me 1 member hai aur wo room 3 leti hai, 400 par. Family 4 ke paas 300 rupaye hain, aur koi khula room nahi bacha, to use -1 milta hai. Input order me jawab `2 3 1 -1` hain.

**Time complexity:** O((n + m) log n), plus families sort karne ke liye O(m log m). Har room ek baar khulta hai aur zyada se zyada ek baar liya jaata hai, aur har family 1 floor query karti hai. `n = m = 5 · 10^4` ke liye ye lagbhag 1.6 · 10^6 tree steps hai. Brute force ko 2.5 · 10^9 chahiye.

**Space complexity:** arrays, 2 orders aur open set ke liye O(n + m).

Dilchasp observations:

- **2 shartein, 1 container.** Sorted container 1 shart (price) ka jawab achhe se deta hai. Humne 2nd shart (seats) ko kaam ka order chun kar hata diya: jab sizes sirf ghat-te hain, to fit hone wale rooms ka set sirf badhta hai, to ek sweep use sambhal sakta hai.
- **Ek order me serve, doosre me print.** Families ki jagah indices sort karna har family ka original number bachata hai, to `ans[j]` rakhna aasaan hai.
- **Tie rules key me reh sakte hain.** `(price, -number)` "sabse bada price, phir sabse chhota number" ko "aakhri pair" bana deta hai. Yahi trick kai "sabse bada A, phir sabse chhota B" rules ke liye kaam karti hai.
- **Sirf compare karo, kabhi jodo mat.** 10^9 tak ke prices `int` me fit hote hain kyunki hum unhe sirf compare karte hain. Jis pal tum unhe 1 key me pack karte ho, tumhe 64 bits chahiye.

Humne kaise test kiya:

- Brute force, jo families ko order me serve karta hai aur har room scan karta hai, ne har chhota test check kiya.
- Edge tests me price ke barabar budget, size ke barabar seats, 1 price par saare rooms, aur barabar size ki families hain jo ek hi room chahti hain.
- Jin tests me sabse mehenge rooms chhote hain, wo us code ko pakadte hain jo floor query ke baad hi seats check karta hai.
- Sirf 2 se 5 alag prices wale tests bahut se ties banate hain, jo `(price, number)` aur har price ka 1 room rakhne wale Java map ko pakadte hain.
- Jin tests me sabse aakhir me likhne wali family sabse badi hai, wo serving order check karte hain.
- Rooms se kahin zyada families wale tests -1 ki lambi lines check karte hain.
- 10^9 ke paas prices wale tests limits check karte hain.
- 5 · 10^4 rooms aur 5 · 10^4 families wale tests har room scan karne wale tareeke ka time khatam kar dete hain.

Aam galtiyan:

- Floor query se mile room ki hi seats check karna.
- `(price, number)` rakhna, jisse tie par sabse bada number jeet-ta hai.
- Java `TreeMap` me har price ka 1 room rakhna.
- Families ko input order me serve karna, ya unhe serving order me print karna.
- Galat bound se theek budget ke price wala room miss karna.
- `begin()` se `--it` karna, ya `floorKey` se mila `null` unbox karna.
- Price aur number ko ek `int` key me pack karna, jo overflow hota hai.

Is chapter ke related problems: `greedy-price-match` (har buyer ko prices ke sorted set se match karo aur jo use ho jaaye use hatao) aur `floor-price-lookup` (simple floor query: x se kam ya barabar sabse badi key).

Interview follow-ups:

- **Agar har family sabse mehenga nahi, sabse sasta fit hone wala room chahe?** Set ka doosra sira use karo. Har khula room seats me pehle se fit hai, to pehla pair, `open.begin()`, sabse kam price ka hai, aur hum sirf check karte hain ki wo `b` se kam ya barabar hai. Tie par sabse chhote number ke liye key tab `(price, number)` hai. Agar family ka ek sabse kam price bhi ho jo wo maanegi, `a_j`, to ceiling query `lower_bound({a_j, INT_MIN})` use karo aur check karo ki wo `b_j` se kam ya barabar hai.
- **Agar families ko bina size rule ke input order me serve karna ho?** Tab fit hone wale rooms sirf badhte nahi, aur sweep fail hota hai. Ek tareeka hai price se sorted rooms par ek segment tree, jahan har node apne khule rooms me sabse badi seat ginti rakhta hai. Tab tum kaafi seats wale sabse mehenge affordable room tak O(log n) me chal sakte ho. Ye aage ke chapter ka topic hai.
- **Agar koi family chali jaaye aur uska room phir free ho jaaye?** Room ko open set me wapas daal do. Open set sahi rehta hai, kyunki room ab bhi har baad wali family me fit hota hai.
- **Agar size `s` wali family zyada se zyada 2 rooms le sake jinki seats milkar `s` hon?** Ye bahut mushkil matching sawaal hai. Greedy rule ab unique jawab nahi deta, aur alag tareeka chahiye.
- **Agar prices barabar ho sakte hain aur tie par sabse bada number chahiye?** `(price, number)` rakho. Galat mod sahi jawab ban jaata hai, jo dikhata hai ki key kitna kuch tay karti hai.

**Revision card:** families ko (size down, number up) se aur rooms ko seats down se sort karo; har family se pehle har `c ≥ s` wala room kholo; khule rooms `(price, -number)` ke `set` me; jawab `prev(upper_bound({b, INT_MAX}))`, ya agar wo `begin()` ho to -1; Java: `TreeMap` price → `TreeSet`, `floorKey(b)`, `pollFirst()`; use erase karo; family ke index par rakho; O((n + m) log n).

**Jab sizes sirf ghat-te hain, to fit hone wale rooms sirf badhte hain: unhe sweep me kholo, aur har family ka chunaav sorted set par 1 floor query ban jaata hai.**
