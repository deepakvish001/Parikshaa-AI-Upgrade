## Samasya

**Numbers ki ek book line by line badalti hai: `add x` ek value likhta hai, `remove x` book me maujood ek value ki 1 copy kaat deta hai, aur `median` abhi ki book ka lower median poochhta hai, ya `EMPTY`. Har `median` line ka jawab do.**

```
Input:
12
add 40
add -10
add 25
median
add 25
median
remove 25
median
remove 40
median
remove -10
median

Output:
25
25
25
-10
25
```

Pehli 3 lines ke baad book me -10, 25 aur 40 hain. Sorted order me beech wala 25 hai. Agla `add 25` 25 ki 2nd copy likhta hai, to book `-10 25 25 40` ho jaati hai. Isme 4 entries hain, ek even number, isliye hum 2 beech wali entries me se lower wali lete hain: 25. Phir `remove 25` 2 copies me se sirf 1 kaat-ta hai, aur book phir se `-10 25 40` hai, beech me 25. `remove 40` ke baad book `-10 25` hai, aur 2 beech wali entries me se lower -10 hai. `remove -10` ke baad sirf 25 bachta hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka kar lete hain ki poochha kya gaya hai.

Statement ko tod kar dekho:

- **Book copies wala numbers ka ek thaila hai.** Same value kai baar likhi ja sakti hai, aur har copy ginti me aati hai. C++ ki bhasha me ye ek `multiset` hai, `set` nahi.
- **`add x` `x` ki 1 aur copy likhta hai.**
- **`remove x` `x` ki theek 1 copy kaat-ta hai.** Statement wada karta hai ki us waqt `x` book me hai, isliye hume kabhi missing value handle nahi karni.
- **`median` lower median poochhta hai.** `k` entries ko chhote se bade sort karo aur 1 se number do. Hume position `(k + 1) / 2` wali chahiye, neeche round karke. 0 se index lein to wo index `(k - 1) / 2` hai. Odd `k` ke liye ye asli beech hai. Even `k` ke liye ye 2 beech wali entries me se lower wali hai.
- **Khaali book `EMPTY` print karti hai.**

Chalo formula ko chhote sizes par check karte hain. `k = 1` par index 0: akeli entry. `k = 2` par index 0: chhoti wali. `k = 3` par index 1: beech wali. `k = 4` par index 1: 2nd sabse chhoti. Badhiya.

Hal pata nahi, par dhaancha pata hai:

```
read q lines -> keep the book in a structure that stays sorted -> at each median, read the entry at index (k - 1) / 2 -> print all answers at once
```

> **Note:** Jawab hamesha book ki 1 asli entry hai. Hum kabhi 2 entries jod kar 2 se divide nahi karte. Ye aage kaam aayega: values 2 · 10^9 tak size ki hain, aur aisi 2 values ka sum 32-bit `int` me fit nahi hota.

### Input ke sawaal

- Kitni lines? **1 se 10^5 tak.** Adds, removes aur medians kisi bhi mix me aa sakte hain. Worst case me book me lagbhag 10^5 entries hoti hain, aur lagbhag 10^5 sawaal hote hain.
- Values kitni badi? **-2 · 10^9 se 2 · 10^9 tak.** 32-bit `int` 2147483647 tak rakhta hai, jo 2 · 10^9 se thoda zyada hai. To har value `int` me fit hoti hai, C++ me bhi aur Java me bhi. 2 values ka sum ya difference hamesha fit nahi hota.
- Kya values repeat ho sakti hain? **Haan.** Samasya ka dil yahi hai. 25 ki 3 entries 3 values hain, aur `remove 25` unme se sirf 1 hatata hai.
- Kya values negative ya 0 ho sakti hain? **Haan.** Loss negative number ke roop me likha jaata hai.
- Kya `median` ke waqt book khaali ho sakti hai? **Haan**, bilkul shuru me, ya jab har entry hata di gayi ho. Tab hum `EMPTY` print karte hain.

### Output ke sawaal

- Kitni lines? **Har `median` line ke liye 1**, order me. `add` aur `remove` kuch print nahi karte.
- Kya jawab unique hai? **Haan.** Har pal sorted book tay hai, isliye index `(k - 1) / 2` wali entry bhi tay hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur samajhte hain ki kya hota hai.

**Example 1:** upar wala sample, jawab `25 25 25 -10 25`.

**Kyun ye example?** Isme same value, 25, ki 2 copies hain, aur phir unme se 1 hatayi jaati hai. Jo solution book ko 1 `multiset` me rakhe aur 25 ki har copy hata de, wo book ko `-10 40` chhod dega aur 3rd median par 25 ki jagah -10 print karega. Isme 2 baar even size bhi aata hai, to ye check karta hai ki hum **lower** beech wali entry lete hain, upper nahi.

**Example 2:**

```
median
add 7
median
remove 7
median
add -7
median
```

Jawab hain `EMPTY`, `7`, `EMPTY`, `-7`.

**Kyun ye example?** Book 2 baar khaali hoti hai: bilkul shuru me aur akeli entry hatne ke baad. Jo solution khaali ka check kiye bina "low half ka top" padhe, wo yahan crash hoga. Isme ek negative value bhi hai, jo kuch haath se likhe parsers bhool jaate hain.

**Example 3:**

```
add 2000000000
add -2000000000
add 1999999999
add -1999999999
median
remove -2000000000
median
```

Jawab hain `-1999999999` aur `1999999999`.

**Kyun ye example?** Values us kinare par hain jitna samasya allow karti hai. Remove sabse chhoti value hatata hai, aur median book ke lower hisse se upper hisse me kood jaata hai. Jaise hum dekhenge, yahi wo case hai jahan solution ko ek value ek half se doosre me **remove ke baad** bhi le jaani hoti hai, sirf add ke baad nahi.

Hum kya notice karte hain?

- Har line ke baad sirf 1 entry badalti hai. Line se pehle aur baad ki book lagbhag same hoti hai. Har sawaal par shuru se sort karna is baat ko phenk deta hai.
- Lower median sorted book ko 2 hisson me baant-ta hai: median tak ki entries, aur uske baad ki entries. Agar `k` odd hai, to pehle hisse me 1 entry zyada hoti hai. Agar `k` even hai, to dono hisson ka size same hota hai.
- Median pehle hisse ki **sabse badi** entry hai. To agar hum pehle hisse ko aise structure me rakh sakein jo uski sabse badi value jaldi bataye, to kaam ho gaya.

Par pehle ek dheema solution banate hain jis par hume poora bharosa ho.

### Brute force

Har entry ek simple list me rakho. `add` par append karo. `remove` par 1 copy dhoondh kar delete karo. `median` par list ki ek copy sort karo aur index `(k - 1) / 2` padho.

```
book = empty list
for each line:
    if line is "add x":    append x to book
    if line is "remove x": delete 1 copy of x from book
    if line is "median":
        if book is empty: print EMPTY
        else: s = sorted copy of book; print s[(len(s) - 1) / 2]
```

Ye sahi kyun hai? Sorted copy bilkul sorted book hai, aur hum wahi index padhte hain jo statement maangta hai. `remove` 1 copy delete karta hai aur baaki chhod deta hai, jaisa hona chahiye.

Ye kitna tez hai? Socho 5 · 10^4 adds aur phir 5 · 10^4 medians. Har median 5 · 10^4 values sort karta hai, jo lagbhag 5 · 10^4 · 16 = 8 · 10^5 steps hain. 5 · 10^4 medians se guna karo, to lagbhag 4 · 10^10 steps. Bahut zyada dheema, C++ me bhi. Hum is tareeke ko sirf chhote tests ke checker ki tarah rakhte hain.

Ek smart brute force list ko hamesha **sorted** rakhta hai: har nayi value ko uski jagah par insert karo, aur median seedha ek index hai. Tab median O(1) hai, par har insert ya delete memory me `k` tak values khiskata hai. 10^5 lines ke saath worst case me ye lagbhag 10^10 moves ho sakte hain. Memory moves tez hote hain, par ye phir bhi risky hai, aur ye wo tool nahi sikhata jiske baare me ye chapter hai.

### Optimal

Chalo observation ka use karte hain: median lower hisse ki sabse badi entry hai. To book ko **hamesha** 2 halves me baant kar rakhte hain:

- `low`: book ka chhota half.
- `high`: book ka bada half.

Hum har line ke baad 2 rules sach rakhte hain. Aise rules ko **invariant** kehte hain:

1. **Order rule:** `low` ki har value `high` ki har value se badi nahi hai. Yaani `max(low) ≤ min(high)`.
2. **Size rule:** `low` me `high` jitni entries hain, ya theek 1 zyada.

Ye 2 rules jawab kyun dete hain? Poori book sort karo. Order rule se poora `low` pehle aata hai aur poora `high` uske baad. Size rule se `low` pehli `(k + 1) / 2` entries rakhta hai, neeche round karke. Check: agar `k = 5`, to `low` me 3 aur `high` me 2. Agar `k = 4`, to `low` me 2 aur `high` me 2. To sorted order me `low` ki aakhri entry 1 se position `(k + 1) / 2` par baithti hai, jo 0 se index `(k - 1) / 2` hai. Yahi to lower median hai. To **jawab `max(low)` hai**, aur khaali book matlab khaali `low`.

Har half ko sorted rehna hai aur copies rakhni hain, aur hume uski sabse badi ya sabse chhoti value jaldi chahiye. Ye sorted container ka kaam hai: C++ me `multiset`. Har insert, erase, smallest aur largest ki cost O(log n) hai.

Ab dekhte hain ki har line rules ko kaise bachaati hai.

**`add x`.** `x` kahan jaaye? Agar `low` khaali hai, ya `x ≤ max(low)`, to `x` ko `low` me daalo. Warna `x > max(low)`, to use `high` me daalo. Kya order rule bachta hai?

- Agar `x` `low` me jaata hai, to `x ≤ max(low) ≤ min(high)`, to `x` `high` ki kisi value se upar nahi hai.
- Agar `x` `high` me jaata hai, to `x > max(low)`, to `x` `low` ki har value se upar hai.

Dono tarah order rule bana rehta hai. Agar `low` khaali tha, to `high` bhi khaali tha (size rule), to compare karne ko kuch nahi hai.

**`remove x`.** `x` ki copy kis half me hai? `max(low)` ko dekho.

- Agar `x < max(low)`, to `x` `low` ki kisi value se chhota hai. `high` ki har value kam se kam `max(low)` hai, to `x` `high` me nahi ho sakta. Wo `low` me hi hona chahiye.
- Agar `x = max(low)`, to `x` `low` me hai, kyunki `max(low)` `low` ki hi ek value hai.
- Agar `x > max(low)`, to `x` `low` me nahi hai, to wo `high` me hai.

To test simple hai: **agar `x ≤ max(low)`, to `low` se 1 copy hatao; warna `high` se 1 copy hatao.** Value hatane se order rule kabhi nahi toot-ta, kyunki bachi hui values pehle se order me thi.

Dono taraf barabar values ho to? Maan lo `low` `3 3` hai aur `high` `3 3` hai. Tab `max(low) = 3`, `remove 3` `low` se 1 copy leta hai, aur bachta hai `low = 3` aur `high = 3 3`. Book `3 3 3` hai, jo sahi hai. Kaunsi copy li, isse values par farak nahi padta. Farak sirf sizes par padta hai, aur agla step sizes theek karta hai.

Kya remove ke waqt `low` kabhi khaali hota hai? Nahi. Book me `x` hai, to wo khaali nahi, aur size rule se `low` me kam se kam `high` jitni entries hain. To `low` me kam se kam 1 entry hai aur `max(low)` maujood hai.

**Sizes theek karna.** Ek add ya ek remove 1 size ko 1 se badalta hai. Line se pehle `size(low) - size(high)` 0 ya 1 tha. Uske baad ye -1 se 2 ke beech hai. To sirf 2 bure cases hain:

- `size(low) = size(high) + 2`: `max(low)` ko `high` me le jao.
- `size(high) = size(low) + 1`: `min(high)` ko `low` me le jao.

Har case ko 1 move theek kar deta hai. Kya move order rule bachata hai? `max(low)` ko `high` me le jaana `low` ki sabse badi value ko us half me rakhta hai jahan har value kam se kam utni badi hai, aur naya `max(low)` aur chhota hai. Doosra move iska ulta roop hai. To dono rules phir se sach hain.

Chalo sample ko line by line chalate hain. Hum `low | high` likhte hain, dono sorted order me.

- `add 40`: `low` khaali hai, to 40 `low` me. `40 | -`. Sizes 1 aur 0: theek.
- `add -10`: `-10 ≤ 40`, to `low` me. `-10 40 | -`. Sizes 2 aur 0: `low` me bahut zyada. 40 ko `high` me le jao. `-10 | 40`.
- `add 25`: `25 > -10`, to `high` me. `-10 | 25 40`. Sizes 1 aur 2: `high` me bahut zyada. 25 ko `low` me le jao. `-10 25 | 40`.
- `median`: `max(low) = 25`. 25 print karo.
- `add 25`: `25 ≤ 25`, to `low` me. `-10 25 25 | 40`. Sizes 3 aur 1. 25 ko `high` me le jao. `-10 25 | 25 40`.
- `median`: 25 print karo.
- `remove 25`: `25 ≤ max(low) = 25`, to `low` se 1 copy lo. `-10 | 25 40`. Sizes 1 aur 2. 25 ko `low` me le jao. `-10 25 | 40`.
- `median`: 25 print karo.
- `remove 40`: `40 > 25`, to `high` se lo. `-10 25 | -`. Sizes 2 aur 0. 25 ko `high` me le jao. `-10 | 25`.
- `median`: -10 print karo.
- `remove -10`: `-10 ≤ -10`, to `low` se. `- | 25`. Sizes 0 aur 1. 25 ko `low` me le jao. `25 | -`.
- `median`: 25 print karo.

Jawab hain `25 25 25 -10 25`. Sahi.

**Ye sahi kyun hai?** Humne 3 baatein dikhayi. Har `add` order rule bachata hai. Har `remove` `x` ki asli copy dhoondhta hai aur order rule bachata hai. Size fix 1 move se size rule wapas laata hai aur order rule bachata hai. To har line ke baad dono rules sach hain, aur tab `max(low)` lower median hai. Lines par induction se har print hua jawab sahi hai.

**Ye kitna tez hai?** Har line ek half me zyada se zyada 1 insert ya erase karti hai, phir zyada se zyada 1 move, jo 1 erase aur 1 insert hai. Balanced tree me inme se har ek O(log q) hai. To poora run O(q log q) hai, worst case me lagbhag 10^5 · 17 · 4 ≈ 7 · 10^6 tree steps. C++ me ye kuch milliseconds hai.

**C++: `multiset`, `rbegin` aur `erase(find(x))`.**

```cpp
multiset<int> low, high;
if (low.empty() || x <= *low.rbegin()) low.insert(x);
else high.insert(x);
// remove 1 copy:
if (x <= *low.rbegin()) low.erase(low.find(x));
else high.erase(high.find(x));
// move the largest of low:
auto it = prev(low.end());
high.insert(*it);
low.erase(it);
```

`*low.rbegin()` `low` ki sabse badi value hai: `rbegin` set ko peeche se chalta hai. `prev(low.end())` usi value ka iterator hai, aur `low.erase(it)` theek wahi 1 element erase karta hai. `*high.begin()` `high` ki sabse chhoti value hai.

Sabse zaroori line `low.erase(low.find(x))` hai. `multiset` par **value** ke saath `erase(x)` `x` ki **har** copy erase karta hai aur batata hai kitni erase hui. **Iterator** ke saath `erase(it)` theek 1 element erase karta hai. `find(x)` 1 copy ka iterator deta hai. To `erase(find(x))` 1 copy hatata hai, jaisa hume chahiye. Yahan ye safe hai kyunki half me `x` pakka hai. Agar shayad na ho, to pehle `find(x) != end()` check karo, kyunki `end()` ko erase karna undefined behaviour hai.

> **Note:** `multiset::erase(value)` saari copies hatata hai; `multiset::erase(iterator)` 1 hatata hai. Code me 2 calls lagbhag ek jaisi dikhti hain. Jab bhi `multiset` se erase karo, khud se poochho ki 2 me se kaunsi chahiye.

**Java: multiset nahi hai, to counts ka `TreeMap`.**

Java ka `TreeSet` har value sirf ek baar rakhta hai. 2nd `add(25)` kuch nahi karta. Isliye hum har half ke liye `TreeMap<Integer, Integer>` use karte hain, value se uski copies ki ginti tak ka map. Kyunki map ko nahi pata ki usme kul kitni copies hain, hum 2 counters rakhte hain, `nlow` aur `nhigh`.

```java
TreeMap<Integer, Integer> low = new TreeMap<>(), high = new TreeMap<>();
low.merge(x, 1, Integer::sum);          // add 1 copy
int c = low.get(x);                     // remove 1 copy
if (c == 1) low.remove(x); else low.put(x, c - 1);
int med = low.lastKey();                // the largest value of low
int y = high.firstKey();                // the smallest value of high
```

`lastKey()` aur `firstKey()` sabse badi aur sabse chhoti key dete hain. Khaali map par ye exception throw karte hain, isliye median poochhne se pehle hum `nlow == 0` check karte hain. Jab kisi key ka count 0 ho jaaye, to use map se nikalna zaroori hai. Agar wo count 0 ke saath reh jaaye, to `lastKey()` aisi value de sakta hai jo ab book me nahi hai.

Ek aur Java trap: map `Integer` objects rakhta hai. 2 `Integer` objects ko `==` se compare karna references compare karta hai, values nahi, aur -128 se 127 ke bahar ki values par ye fail hota hai. Hum compare karne se pehle values ko `int` variables me copy karte hain, to comparison hamesha numbers par hota hai.

**Python: lazy deletion ke saath 2 heaps.** Python ki standard library me sorted multiset nahi hai. `heapq` module ek min-heap deta hai. Hum `low` ko negated values rakh kar max-heap banate hain, aur `high` ko min-heap. Heap sirf apna top jaldi hata sakta hai, isliye `remove x` heap ko nahi chhoota: wo `x` ko ek dict me ginta hai, `gone_low` ya `gone_high`, aur live size kam karta hai. Jab baad me kaati hui value apne heap ke top par pahunchti hai, tab hum use pop karte hain. Har half ki apni dict hai, to `low` se kaati copy galti se `high` se kabhi pop nahi hoti. Har line zyada se zyada 2 values push karti hai, aur har push hui value zyada se zyada ek baar pop hoti hai, to cost phir bhi O(q log q) hai.

**C aur JavaScript: pehle sab padho.** Dono me sorted multiset nahi hai. Kyunki hum jawab dene se pehle saari lines padh sakte hain, hum alag values ko ek baar sort karte hain aur har value ki copies Fenwick tree me ginte hain. Tab lower median 1 se rank `(k + 1) / 2` wali entry hai, jo tree me neeche chal kar milti hai. Ye bhi O(q log q) hai.

> **Note:** Saare 5 programs book ki 1 asli entry se jawab dete hain aur kabhi 2 values nahi jodte. Order rule `x <= max(low)` se check hota hai, ek simple comparison, to 2 · 10^9 par bhi kuch overflow nahi ho sakta.

### Lalchaane wale galat mod

**Galat mod 1: `erase(x)` se remove karna.** C++ me "remove x" likhne ka ye sabse chhota tareeka hai:

```cpp
if (x <= *low.rbegin()) low.erase(x);   // erases every copy of x
else high.erase(x);
```

**Lekin ye galat jawab deta hai!** `add 1, add 5, add 5, add 5, add 9, remove 5, median` lo. Remove ke baad asli book `1 5 5 9` hai, aur lower median 5 hai. Remove se pehle halves `1 5 5 | 5 9` hain. `low.erase(5)` `low` ki dono copies erase karta hai, to `low` `1` hai aur book ab `1 | 5 9` dikhti hai. Size fix 5 ko wapas laata hai, `1 5 | 9` banta hai, aur program 5 print karta hai. Kismat! Par agli line, `remove 5, median`, ko `1 5 9` chhodna chahiye jiska median 5 hai. Galat program ab `low` se apna aakhri 5 erase karta hai, `1 | 9` par khatam hota hai, aur 1 print karta hai. Poori book 1 `multiset` me ho, to yahi bug Example 1 ko pakadta hai: `erase(25)` 25 ki dono copies mita deta hai, book `-10 40` ban jaati hai, aur 3rd median 25 ki jagah -10 print karta hai.

**Galat mod 2: sirf add ke baad balance karna.** Ye sochna aasaan hai ki "remove book ko chhota karta hai, to wo kisi half ko bahut bada nahi bana sakta". Par wo **doosre** half ko bahut bada bana sakta hai. `add 10, 20, 30, 40, 50` lo. Halves `10 20 30 | 40 50` hain. Ab `remove 50` aur `remove 40`. Size fix ke bina halves `10 20 30 | -` hain, aur `max(low) = 30`. Par book `10 20 30` hai, jiska median 20 hai. Size rule toot gaya: `low` me 3 aur `high` me 0. Example 3 me yahi galti 1999999999 ki jagah -1999999999 print karti hai, aur `low` se remove `low` ko khaali bhi chhod sakta hai jab `high` khaali nahi, to program khaali set se padhta hai aur crash hota hai.

**Galat mod 3: Java me `TreeSet`.** `TreeSet<Integer>` `last()` aur `first()` ke saath ek sorted set jaisa dikhta hai, to har half ke liye use use karna lalchata hai. Par wo har value ki 1 copy rakhta hai. Example 1 me 2nd `add 25` set me kuch nahi badalta, jabki size counter badhta hai. Tab se counters aur sets alag baat karte hain, aur jawab ya program hi toot jaata hai. Counts ka `TreeMap` use karo.

**Galat mod 4: har median par sort karna.** Ye brute force hai. Ye sahi hai, par 5 · 10^4 adds ke baad 5 · 10^4 medians wala test ise 5 · 10^4 values ko 5 · 10^4 baar sort karwata hai. Hamara C++ version us test par 10 seconds se zyada chalta hai. 2 halves har median ka jawab O(1) me aur har badlaav O(log q) me dete hain.

**Galat mod 5: half ko `max(low)` ki jagah median se tay karna.** Kuch log `x` ko "current median" se compare karte hain aur uske liye alag variable rakhte hain. Agar wo variable har move ke baad update na ho, to remove galat half me jaata hai, aur tab `find(x)` `end()` deta hai. Hamesha container se taaza padhe `max(low)` se compare karo.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `add` `x` ko `max(low)` se compare karta hai, aur khaali `low` handle karta hai?
- Kya `remove` `x ≤ max(low)` par `low` chunta hai, warna `high`?
- Kya theek 1 copy hatti hai: C++ me `erase(find(x))`, Java me 1 se ghat-ta count?
- Kya size fix **har** add aur har remove ke baad hota hai?
- Kya `median` `max(low)` padhne se pehle khaali book check karta hai?
- Kya saare jawab 1 string me jama hokar ek baar print hote hain?

[[code-tabs]]

C++ aur Java code line by line milte hain: ek line padho, pehle `median` handle karo, phir `add` ya `remove`, phir wo 1 move jo sizes theek karta hai. C++ 2 `multiset<int>` use karta hai aur `max(low)` ko `*low.rbegin()` se padhta hai. Java 2 `TreeMap<Integer, Integer>` counters `nlow` aur `nhigh` ke saath use karta hai, aur `lastKey()` aur `firstKey()` se padhta hai. Java lines ko `BufferedReader` aur `StringTokenizer` se padhta hai, jo negative numbers ko bina extra code ke sambhal leta hai. Python lazy deletion ke saath 2 heaps use karta hai. C aur JavaScript pehle sab padhte hain aur sorted values par Fenwick tree use karte hain.

> **Note:** C++ me khaali `multiset` par `*low.rbegin()` undefined behaviour hai: wo kachra print kar sakta hai ya crash ho sakta hai. Pehle `low.empty()` check karo. Java me khaali `TreeMap` par `lastKey()` `NoSuchElementException` throw karta hai. Dono languages me check ka idea same hai.

## Jaancho aur seekho

Chalo Python reference ko ek chhoti book par chalate hain: khaali book par ek median, phir `add 40`, `add -10`, `add 25`, ek median, `remove 40` aur aakhri median. 2 sizes aur paar jaati values ko dekho.

[[visual:median-dry-run]]

1st median `EMPTY` print karta hai. Phir 40 `low` me jaata hai. -10 bhi `low` me jaata hai, to `low` bahut bada hai aur 40 `high` me chala jaata hai. 25 -10 se bada hai, to wo `high` me jaata hai, jo ab bahut bada hai, aur 25 `low` me chala jaata hai. Median `low` ka top hai, 25. Phir 40 `high` se kaata jaata hai, `low` phir bahut bada hai, aur 25 wapas `high` me jaata hai. Aakhri median -10 hai.

**Time complexity:** O(q log q). Har line zyada se zyada 1 insert ya erase aur 1 move karti hai, aur inme se har ek balanced tree me O(log q) ka hai (ya Python me heap, ya C aur JavaScript me Fenwick tree). Halves sahi hon to C++ aur Java me median O(1) hai. 10^5 lines ke liye ye kuch million steps hai. Brute force ko sabse bure tests par lagbhag 4 · 10^10 chahiye.

**Space complexity:** O(q). Har entry theek 1 half me rehti hai. Python heaps kaati hui copies ko top tak pahunchne tak rakh sakte hain, par wo kabhi adds ki ginti se zyada nahi hoti.

Dilchasp observations:

- **Median ek split hai, sort nahi.** Hume poori book kabhi order me nahi chahiye. Hume sirf ye pata hona chahiye ki kaunsi entries beech se neeche hain aur kaunsi upar, aur neeche walon me sabse badi.
- **Invariants code ko chhota banate hain.** 2 rules theek bataate hain ki kahan add karna hai, kahan se remove karna hai, aur kab 1 value le jaani hai. Khaali book ke alawa koi special case nahi.
- **Copies sab badal deti hain.** Alag values hoti to `set` kaafi hota. Copies ke saath C++ me `multiset` aur Java me count map chahiye, aur "1 copy hatao" wali call sahi honi chahiye.
- **Removes ko bhi adds jitni care chahiye.** Remove bhi add ki tarah halves ka balance bigaad sakta hai, aur kisi bhi taraf se.

Humne kaise test kiya:

- Brute force, jo har median par ek copy sort karta hai, ne har chhota test check kiya.
- Edge tests me median value ki kai copies hain, split ke dono taraf copies hain, aur aise removes hain jo ek half khaali kar dete hain. Ye `erase(x)` aur remove ke baad chhoote size fix ko pakadte hain.
- Sirf kuch alag values (kam se kam 2) wale tests bahut si barabar copies banate hain, jo Java `TreeSet` ko todte hain.
- Jo tests book bharte hain aur phir lagbhag sab hata dete hain, wo median ko `EMPTY` tak neeche le jaate hain.
- Badhte aur ghat-te adds ki dhara har value ko pehle ek hi half me bhejti hai, to lagbhag har add ke baad ek move hota hai.
- -2 · 10^9 aur 2 · 10^9 ke paas values wale tests check karte hain ki kuch overflow nahi hota.
- 5 · 10^4 adds aur phir 5 · 10^4 medians wale tests sort-per-median tareeke ka time khatam kar dete hain.

Aam galtiyan:

- `multiset::erase(x)` se har copy hata dena.
- Sizes sirf add ke baad theek karna.
- Java me `TreeSet` use karna, jo copies kho deta hai.
- Java `TreeMap` me count 0 wali key chhod dena, jisse `lastKey()` aisi value deta hai jo ja chuki hai.
- Khaali half par `*low.rbegin()` ya `lastKey()` padhna.
- Even size par upper beech wali entry print karna.
- Jab samasya asli median maange tab 2 beech wali entries ka average `int` me nikaalna: 2 · 10^9 + 2 · 10^9 fit nahi hota.

Is chapter ke related problems: `window-max-multiset` (sliding window ki values ka ek sorted thaila, har step par 1 copy jaati hai aur 1 aati hai) aur `ticket-multiset-ops` (multiset ki tarah ek count map, jisme `remove 1 copy` sahi tareeke se hota hai).

Interview follow-ups:

- **Agar samasya asli median maange, even size par 2 beech wali entries ka average?** `max(low)` aur `min(high)` padho, aur unhe 64-bit type me jodo: C++ me `long long`, Java me `long`, jaise `long a = ...` ke baad `(a + b) / 2.0`. `int` ke saath 2 · 10^9 + 2 · 10^9 overflow hokar negative number ban jaata hai.
- **Agar beech ki jagah 75 percent wali entry chahiye?** Wahi 2 halves rakho, par size rule badlo: `low` me pehli `(3k + 3) / 4` entries honi chahiye, neeche round karke, ya aisi hi koi exact ginti. Order rule aur moves same rehte hain.
- **Agar sawaal sirf aakhri `w` values ka median maangein?** Ye sliding window median hai. Har step 1 add aur 1 remove hai, to yahi structure ise har step O(log w) me solve karta hai.
- **Agar saari values chhoti hon, maan lo 0 se 1000?** Tab 1001 size ka count array aur uspar ek walk, ya values par Fenwick tree, 2 halves se aasaan hai.
- **Agar median ko hi baar baar hatana ho?** `max(low)` padho, uski 1 copy `low` se hatao, aur sizes theek karo. Wahi 2 steps hain.

**Revision card:** copies wale 2 sorted halves; har `low` value ≤ har `high` value; `size(low)` `size(high)` ya 1 zyada; jawab `max(low)`; `x ≤ max(low)` ho to `low` me add, warna `high` me; `x ≤ max(low)` ho to `low` se remove, warna `high` se; phir 1 value paar le jao; C++ `erase(find(x))`, Java `TreeMap` counts; har line O(log q).

**Book ko beech se baanto, dono halves sorted rakho, aur har badlaav ke baad zyada se zyada 1 value paar le jao: lower median hamesha low half ka top hai.**
