## Samasya

**`n` values aur window size `k` diye hain; `k` lagataar values ki har window ke liye sabse badi value minus sabse chhoti value print karo.**

```
Input:
7 3
4 -2 4 7 4 1 1

Output:
6 9 3 6 3
```

3 dinon ki 5 windows hain. 1st window hai 4, −2, 4: sabse badi 4 aur sabse chhoti −2 hai, to spread 6 hai. Phir −2, 4, 7 se 9, phir 4, 7, 4 se 3, phir 7, 4, 1 se 6, aur aakhri window 4, 1, 1 se 3.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Window matlab `k` values ek line me.** 1st window din 1 se shuru hoti hai, 2nd din 2 se, aur aakhri din `n` par khatam hoti hai. To `n − k + 1` windows hain.
- **Window ka spread uska maximum minus uska minimum hai.** Ye kabhi negative nahi hota. Jab window ki har value same ho to ye 0 hai, aur `k = 1` par hamesha 0.
- **Values repeat ho sakti hain, 1 window ke andar bhi.** Window 4, 7, 4 me value 4 do baar hai. Jab un 4s me se 1st nikalta hai, to doosra abhi bhi andar hai.
- **Values negative ho sakti hain.** Nuksaan ek negative number hai, aur jis window me munafa aur nuksaan dono hon uska spread dono, yaani 2 sizes jodta hai.

Hal pata nahi, par dhaancha pata hai:

```
read the values -> keep the window in some sorted container -> move it 1 step at a time -> print max - min
```

> **Note:** Har value 32-bit `int` me aati hai: ye −2 · 10^9 aur 2 · 10^9 ke beech hai, aur `int` −2147483648 se 2147483647 tak rakhta hai. Par spread `max − min` `2 · 10^9 − (−2 · 10^9) = 4 · 10^9` ho sakta hai. Wo fit nahi hota. Har spread 64-bit number ki tarah nikaalo aur rakho: C++ me `long long`, Java me `long`.

### Input ke sawaal

- Kitni values? **1 se 10^5 tak.**
- `k` kitna bada? **1 se `n` tak.** Window 1 din ki bhi ho sakti hai ya saare dinon ki.
- Value kitni badi? **−2 · 10^9 se 2 · 10^9 tak.** Har ek `int` me aati hai; unka difference shayad nahi.

### Output ke sawaal

- Kitne numbers? **`n − k + 1`**, 1 line me, ek-ek space se alag.
- Number kitna bada ho sakta hai? **0 se 4 · 10^9 tak.**

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** `n = 7`, `k = 3`, values `4 −2 4 7 4 1 1` → `6 9 3 6 3`.

**Kyun ye example?** Value 4 teen baar, yaani 3 baar aati hai, aur window 4, 7, 4 me uski 2 copies hain. Jab window 4, 7, 4 se 7, 4, 1 par jaati hai, to ek 4 nikalta hai par doosra 4 rehta hai. Aur aakhri window 4, 1, 1 me uske minimum ki 2 copies hain. Jo idea copies bhoole, wo yahan toot-ta hai.

**Example 2:** `n = 4`, `k = 2`, values `2000000000 −2000000000 2000000000 −1999999999` → `4000000000 4000000000 3999999999`.

**Kyun ye example?** Har spread lagbhag 4 · 10^9 hai. 32-bit `int` me `2000000000 − (−2000000000)` ghoom kar −294967296 ban jaata hai. To jo program spread `int` me rakhe, wo yahan negative numbers print karta hai.

**Example 3:** `n = 5`, `k = 5`, values `−7 0 −7 12 0` → `19`.

**Kyun ye example?** Yahan `k = n`, to sirf 1 window hai aur sirf 1 number print karna hai. Minimum −7 aur maximum 12 list me door door hain, aur minimum 2 baar aata hai.

Example 1 me humne haath se kya kiya? 1st window ke liye humne teeno, yaani 3 values dekhi. 2nd window ke liye dobara shuru nahi kiya. Humne kaha: "din 1 wala 4 nikla, din 4 wala 7 aaya". Phir poochha: ab sabse badi aur sabse chhoti values kya hain?

Observations:

- Window ko 1 step right le jaana 2 events hain: left end wali value nikalti hai, aur right end par 1 nayi value aati hai.
- Agar window ki values ek **sorted** container me rakhein, to maximum aakhri element hai aur minimum pehla. Dono 1 kadam door hain.
- Container ko **copies** rakhni hongi. Jab 4 ki 1 copy nikalti hai, window me doosri copy abhi bhi hai, aur container ko use dikhana chahiye.
- To hume ek sorted thaila chahiye jo "1 value insert karo", "ek value ki 1 copy hatao", "sabse chhoti" aur "sabse badi" de. Theek yahi C++ me `multiset` hai, ya Java me count map.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har window ke liye uski `k` values par chalo aur maximum aur minimum dhoondho.

```
for start = 0 to n - k:
    hi = max of a[start .. start + k - 1]
    lo = min of a[start .. start + k - 1]
    print hi - lo
```

Ye saaf sahi hai. Par `n − k + 1` windows hain aur har ek `k` values par do baar chalti hai. Ye lagbhag `2 · (n − k + 1) · k` steps hain. Sabse bura case `k` lagbhag `n / 2` hai: `n = 10^5` aur `k = 5 · 10^4` ke saath ye lagbhag `2 · 5 · 10^4 · 5 · 10^4 = 5 · 10^9` steps hain. Humne theek yahi code C++ me, `max_element` aur `min_element` ke saath, chalaya, aur 1 second ki limit ke saamne isme 3 seconds se zyada lage. Hum ise chhote tests par tez hal jaanchne ke liye rakhte hain.

Ab lalchaane wala galat raasta. Hum C++ `multiset<int>` slide karne ka faisla karte hain: nayi value insert karo, purani erase karo, aur `*begin()` aur `*rbegin()` padho. Erase ke liye hum `w.erase(a[i - k])` likhte hain. Example 1 chalao. 1st window {−2, 4, 4} aur spread 6 deti hai. Ab din 1 wala 4 nikalta hai. `w.erase(4)` **dono** 4 hata deta hai, kyunki multiset par `erase(value)` har copy hataata hai. Phir 7 aata hai: {−2, 7}, spread 9. Ye sanyog se sahi hai, kyunki din 3 wala 4 na max tha na min. Par aage chalo. Window 4, 7, 4 banti hai → −2 ke erase aur 4 ke insert ke baad {4, 7}: spread 3, phir sahi. Phir 7, 4, 1: erase(4) bacha hua akela 4 hata deta hai, insert 1 → {1, 7}: spread 6, sahi. Phir 4, 1, 1: erase(7), insert 1 → {1, 1}. Spread 0 hai. **Lekin ye galat jawab deta hai!** Window 4, 1, 1 hai, aur sahi spread 3 hai. Din 5 wala 4 aane ke 1 step baad hi phenk diya gaya, jab din 3 wala 4 nikla. Bug 4 windows tak chhupa raha aur sirf aakhir me dikha, isiliye bahut copies wale tests zaroori hain.

> **Note:** C++ `multiset` par `erase(value)` saari copies hataata hai aur `erase(iterator)` 1. `y` ki theek 1 copy hataane ke liye `w.erase(w.find(y))` likho. Yahan `y` pakka window me hai, kyunki wo `k` steps pehle aaya tha aur abhi nikla nahi, to `find` kabhi `end()` nahi lautata. Agar pakka nahi ki value hai, to pehle `find(y) != end()` jaancho.

### Optimal

Values par ek sorted thaila slide karo. Har index `i` ke liye left se right:

```
w = empty sorted bag
for i = 0 to n - 1:
    if i >= k: remove 1 copy of a[i - k] from w      # the value that leaves
    insert a[i] into w                               # the value that joins
    if i >= k - 1: print largest(w) - smallest(w)    # as a 64-bit number
```

Index `i` window ka right end hai. Jab `i ≥ k`, window 1 zyada lambi ho jaati, to `i − k` wali value pehle nikalti hai. Jab `i = k − 1` window 1st baar bhar jaati hai, to tab se hum print karte hain. `k = 3` ke saath jaancho: `i = 3` par index 0 wali value nikalti hai, aur window indexes 1, 2, 3 hai. Sahi.

Ye sahi kyun hai? Har step ke baad `w` me theek current window ki values hain, har copy ek baar. Shuru me dono khaali hain. Har step nikalne wali value ki 1 copy hataata hai aur aane wali value ki 1 copy jodta hai, jo theek waise hi hai jaise window badalti hai. To `w` ka pehla element window ka minimum hai aur aakhri element uska maximum.

Ye kitna tez hai? Har step balanced tree me 1 erase aur 1 insert hai, dono O(log k), aur 2 ends padhna O(1). To total O(n log k) hai: lagbhag 10^5 · 17 steps.

Ab har language ko dhyan se dekhte hain, kyunki ye chapter library ko sahi tarah use karne ke baare me hai.

**C++: `multiset<int>`.** `w.insert(a[i])` 1 copy jodta hai. `w.erase(w.find(a[i - k]))` 1 copy hataata hai. `*w.begin()` sabse chhoti value hai aur `*w.rbegin()` sabse badi; dono safe hain kyunki padhte waqt window kabhi khaali nahi hoti. Spread hai `(long long)*w.rbegin() - *w.begin()`. Cast 1st operand par hai, to subtraction 64 bits me chalta hai. `(long long)(*w.rbegin() - *w.begin())` likhne par pehle `int` me subtract hota aur phir ek pehle se toote value ko bada kiya jaata.

**Java: count map ki tarah `TreeMap<Integer, Integer>`.** Java me multiset nahi hai. Value se window me copies ki ginti tak ka `TreeMap` wahi kaam karta hai. `w.merge(a[i], 1, Integer::sum)` 1 copy jodta hai. `y` ki 1 copy hataane ke liye `c = w.get(y)` padho; agar `c == 1`, to `w.remove(y)`, warna `w.put(y, c - 1)`. Key sirf apni aakhri copy ke saath nikalti hai, to keys theek window ki alag values hain. `w.firstKey()` sabse chhoti hai aur `w.lastKey()` sabse badi. Spread hai `(long) w.lastKey() - w.firstKey()`.

> **Note:** Java `TreeSet<Integer>` multiset nahi hai. 4 ko 2nd baar jodna kuch nahi karta, aur 4 ko ek baar hataana use poora hata deta hai, bilkul C++ `erase(value)` jaisa. Jab values repeat ho sakti hain, to value se count tak ka `TreeMap` use karo, aur key tabhi hatao jab uska count 0 ho.

Agar koi spread `int` me rakhe to? Example 2 ko Java me `int spread = w.lastKey() - w.firstKey();` ke saath chalao. 1st window me 2000000000 aur −2000000000 hain. Asli spread 4000000000 hai. `int` me ye ghoom kar `4000000000 − 4294967296 = −294967296` ban jaata hai, aur program negative spread print karta hai, jo kabhi sahi nahi ho sakta. 2 values `int` me aati hain; unka difference nahi.

**Python: count dict aur 2 heaps.** Python me multiset nahi hai. Reference `cnt` rakhta hai, value se window me copies tak ka dict, plus ek min-heap `low` aur ek max-heap `high` (values negate karke). Value dono heaps par tab push hoti hai jab uska count 0 se 1 hota hai. Jab value nikalti hai, sirf `cnt` badalta hai. Ends padhne se pehle code wo heap tops pop karta hai jo ab `cnt` me nahi: wo pehle hi window se nikal chuke. Ise lazy deletion kehte hain. Har value seemit baar push aur pop hoti hai, to total O(n log n) hai.

**JavaScript aur C: monotonic deques.** Dono languages me sorted thaila nahi hai, to ye 2 references alag tool use karte hain: indexes ki 2 double-ended queues, ek jiski values aage se peeche girti hain (uska front maximum hai) aur ek jiski values badhti hain (uska front minimum hai). Har index ek baar push hota hai aur zyada se zyada ek baar pop, to ye O(n) hai. Ye "monotonic deque" course ke ek baad wale chapter ka topic hai, aur yahan iski zaroorat nahi. Hum ise side note ki tarah batate hain: multiset wala tareeka O(n log k) hai aur sahi likhna aasaan hai, aur yahi is chapter ka tool hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya nikalne wali value `a[i − k]` hai, aur kya wo sirf `i ≥ k` par nikalti hai?
- Kya hum theek 1 copy hataate hain: C++ me `erase(find(y))`, Java me count minus 1?
- Kya hum `i = k − 1` se print shuru karte hain, taaki theek `n − k + 1` numbers hon?
- Kya spread 64-bit number hai, subtraction se pehle cast ke saath?
- Kya output 1 string me banta hai aur ek baar, 1 line me print hota hai?

[[code-tabs]]

C++ aur Java code ke same 3 hisse hain: padho, slide karo, print karo. C++ me reader poora input 1 `fread` se leta hai aur minus sign haath se sambhalta hai. Jawab 1 `string` me jaate hain jo 1 `fwrite` se likhi jaati hai. Java me `DataInputStream` bytes padhta hai aur har number banata hai, phir se minus sign ka dhyan rakh kar, aur `StringBuilder` 1 `print` ke liye output jamaa karta hai. Dono me nikalne wali value ka removal nayi value ke insert se pehle aata hai, to thaile me kabhi `k` se zyada values nahi hoti.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur window ka count map dekhte hain.

[[visual:spread-dry-run]]

`i = 2` par 1st window bhar jaati hai: counts hain {−2: 1, 4: 2}, to sabse chhoti −2, sabse badi 4, aur spread 6. `i = 3` par din 1 wala 4 nikalta hai, to 4 ki 1 copy rehti hai; 7 aata hai, aur spread 7 − (−2) = 9 hai. `i = 4` par −2 hamesha ke liye nikalta hai aur ek aur 4 aata hai: {4: 2, 7: 1}, spread 3. `i = 5` par 4 ki 1 copy nikalti hai aur 1 aata hai: {1: 1, 4: 1, 7: 1}, spread 6. `i = 6` par 7 nikalta hai aur 2nd 1 aata hai: {1: 2, 4: 1}, spread 3. Output hai 6 9 3 6 3.

**Time complexity:** O(n log k). `n` me se har step zyada se zyada `k` values wale balanced tree me zyada se zyada 1 erase aur 1 insert karta hai, aur 2 ends padhta hai. Padhna aur print karna O(n) hai. (Python version heaps ki wajah se O(n log n) hai, aur JavaScript aur C versions O(n) hain.)

**Space complexity:** thaile ke liye O(k), plus values aur output ke liye O(n).

Dilchasp baatein:

- **Sorted thaila window ke dono ends ek saath deta hai.** C++ me `begin()` aur `rbegin()`, Java me `firstKey()` aur `lastKey()`.
- **Slide matlab 1 bahar aur 1 andar.** Padosi windows `k − 1` values share karti hain, to update karna dobara banane se behtar hai.
- **Copies maayne rakhti hain, tab bhi jab sirf extremes chahiye.** `erase(value)` ka bug kai windows tak chhupa reh sakta hai aur bahut baad me dikhta hai.

Humne kaise test kiya:

- Brute force ne, jo har window ka max aur min leta hai, har chhota test jaancha, −5 se 5 tak ki values ke saath taaki copies aam hon.
- Sirf 4 alag values wale tests window me uske max aur min ki bahut copies rakhte hain, jo `erase(value)` pakadta hai.
- −2 · 10^9 aur 2 · 10^9 ke paas ki values wale tests har spread ko 2^31 se paar le jaate hain, jo `int` spreads pakadta hai.
- `n = 10^5` aur `k = 5 · 10^4` wale tests har window ka dobara hisaab pakadte hain.
- `k = 1`, `k = n` aur pehle badhti phir girti list wale tests edges cover karte hain.

Aam galtiyan:

- Multiset par `erase(value)`, jo har copy hataata hai.
- Java `TreeSet`, jo har value ki 1 copy rakhta hai.
- Spread ke liye `int`, ya subtraction ke baad cast.
- Har position ke liye window dobara banana.
- `n − k` ya `n − k + 2` numbers print karna kyunki loop galat index se shuru hota hai.

Is chapter ke related problems: `ticket-multiset-ops` (single-copy removal aur counts wala sorted thaila) aur `running-median-sets` (2 sorted thaile jo badhti list ka beech rakhte hain).

Interview follow-ups:

- **Agar hume saari windows me sirf sabse bada spread chahiye?** Wahi loop chalao aur har spread print karne ki jagah unka maximum rakho.
- **Agar spread ki jagah window ka median chahiye?** Ek multiset bhi ye kar sakta hai, beech ke liye ek iterator rakh kar aur har insert aur erase par use 1 step khiska kar; 2 multisets, neeche ka aadha aur upar ka aadha, sahi likhne me aasaan hain.
- **Agar window ka spread zyada se zyada `d` hona chahiye, aur hume aisi sabse lambi window chahiye?** Right end badhao; jab tak spread `d` se zyada hai, left end se values hatao. Wahi multiset har badlaav ke baad spread deta hai.
- **Agar values 1-1 karke aayein aur list kabhi memory me fit na ho?** Aakhri `k` values multiset ke saath ek queue me rakho. Jab queue me `k` se zyada hon, sabse purani pop karo aur multiset se uski 1 copy hatao.
- **Kya O(n log k) se behtar ho sakta hai?** Haan: JavaScript aur C references ka monotonic deque O(n) hai. Wo course me baad me padhaya jaata hai; is chapter ke liye multiset saaf aur surakshit tool hai.

**Revision card:** `k` ki har window ka max − min: ek sorted thaila slide karo (C++ `multiset`, Java `TreeMap` value → count). `a[i]` insert karne se pehle `a[i − k]` ki 1 copy `erase(find(y))` ya count minus 1 se hatao; `*begin()` / `*rbegin()` ya `firstKey()` / `lastKey()` padho. Spread 64 bits me rakho. O(n log k). Jaal: `erase(value)` aur `TreeSet` copies kho dete hain, `int` spreads ghoom jaate hain, har window dobara nikaalna O(n · k) hai.

**Jab window slide ho, theek wahi copy bahar nikaalo jo gayi, aane wali value andar daalo, aur sorted thaile ke 2 ends padho.**
