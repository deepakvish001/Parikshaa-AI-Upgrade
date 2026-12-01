## Samasya

**Booking requests `[l, r)` 1-1 karke aati hain; request tabhi accept karo jab wo ab tak accept hui kisi booking se overlap na kare, aur har ek ke liye `ACCEPT` ya `REJECT` print karo.**

```
Input:
6
10 20
15 25
20 30
5 10
0 6
25 28

Output:
ACCEPT
REJECT
ACCEPT
ACCEPT
REJECT
REJECT
```

[10, 20) pehli booking hai, to wo accept hoti hai. [15, 25) uske saath 15 se 20 tak ka time share karti hai, to reject hoti hai. [20, 30) theek tab shuru hoti hai jab [10, 20) khatam hoti hai, jo allowed hai. [5, 10) theek tab khatam hoti hai jab [10, 20) shuru hoti hai, ye bhi allowed. [0, 6) [5, 10) ke saath 5 se 6 share karti hai. [25, 28) [20, 30) ke andar hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **`[l, r)` matlab `l` se `r` tak, par `r` shaamil nahi.** Booking har us pal `t` ko use karti hai jahan `l ≤ t < r`. To [10, 20) aur [20, 30) koi pal share nahi karti: 1st 20 par khatam ho chuki hai, aur 2nd 20 par shuru hoti hai.
- **2 bookings `[l, r)` aur `[a, b)` theek tab overlap karti hain jab `l < b` aur `a < r`.** Shabdon me: har ek doosri ke khatam hone se pehle shuru hoti hai. Agar koi bhi test fail ho, to unme se ek poori tarah doosri se pehle hai.
- **Sirf accept hui bookings ginti hain.** Reject hui request turant bhula di jaati hai. Wo baad me kuch nahi rok sakti.
- **Jawab online hai.** Request `j` ko requests 1 se `j − 1` me se accept hui bookings ke against, isi order me, jaanchna hai. Hum requests ko pehle sort nahi kar sakte, kyunki order hi tay karta hai ki time kise milega.

Hal pata nahi, par dhaancha pata hai:

```
read n -> for each request: does it clash with an accepted booking? -> if not, remember it -> print
```

> **Note:** Accept hui bookings aapas me kabhi overlap nahi karti. Ye extra kismat nahi; unhe chuna hi aise gaya hai. Yahi baat tez hal mumkin banati hai, kyunki overlap na karne wali bookings time line par ek saaf line me baithti hain, aur unhe start se sort karna unhe end se bhi sort kar deta hai.

### Input ke sawaal

- Kitni requests? **1 se 4 · 10^4 tak.**
- Times kitne bade? **`0 ≤ l < r ≤ 10^9`.** Ye 32-bit `int` me aate hain. Hum times sirf compare karte hain; kabhi jodte nahi. To kuch overflow nahi hota.
- Kya request khaali ho sakti hai? **Nahi:** `l < r`, to har request kam se kam 1 pal use karti hai.

### Output ke sawaal

- Kitni lines? **Theek `n`**, har request ki 1, input ke order me.
- Kya print hota hai? `ACCEPT` ya `REJECT`, capitals me.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 6 requests → `ACCEPT REJECT ACCEPT ACCEPT REJECT REJECT`.

**Kyun ye example?** Isme chhoone ke dono tarah ke case hain: [20, 30) [10, 20) ke end ko chhooti hai, aur [5, 10) uske start ko. Dono accept honi chahiye. Isme ek aisi request bhi hai jo ek **pehle** shuru hone wali booking se takraati hai ([15, 25) vs [10, 20)), aur ek jo booking ke **andar** baithti hai ([25, 28) [20, 30) ke andar).

**Example 2:** [100, 200), phir [50, 300), phir [150, 160) → `ACCEPT REJECT REJECT`.

**Kyun ye example?** 2nd request poori 1st booking ko nigal leti hai. 3rd request uske andar baithti hai. Jo hal sirf `l` ke baad shuru hone wali booking jaanche, wo 2nd request pakad leta hai par 3rd chook jaata hai: 150 par ya uske baad koi accept hui booking shuru nahi hoti, phir bhi [100, 200) 150 par chal rahi hai.

**Example 3:** [0, 1), phir [999999999, 1000000000), phir [1, 999999999) → `ACCEPT ACCEPT ACCEPT`.

**Kyun ye example?** Ye sabse chhota aur sabse bada time use karta hai. 3rd request gap ko theek bhar deti hai aur dono padosiyon ko chhooti hai. Har request accept hoti hai, to jo hal chhoone ko takraav maane wo aakhri line par fail hota hai.

[15, 25) ke liye humne haath se kya kiya? Humne use har booking se compare nahi kiya. Humne time line dekhi, wo jagah dhoondhi jahan 15 girta hai, aur left aur right dekha. Left me [10, 20) 15 par abhi chal rahi hai. REJECT kehne ke liye itna kaafi tha.

Observations:

- Accept hui bookings ko start se sorted rakho. Kyunki wo overlap nahi karti, wo ek line banati hain: har ek agli ke shuru hone par ya usse pehle khatam hoti hai.
- `N` wo pehli accept hui booking ho jo `l` par ya uske baad shuru hoti hai, aur `B` usse theek pehle wali booking ho, yaani `l` se pehle shuru hone wali aakhri.
- `N` `[l, r)` se theek tab takraati hai jab `N.start < r`. (Ye `l` par ya baad me shuru hoti hai, to `l` se pehle khatam nahi ho sakti.)
- `B` `[l, r)` se theek tab takraati hai jab `B.end > l`. (Ye `l` se pehle shuru hoti hai, to `r` se bhi pehle shuru hoti hai.)
- **Koi aur booking nahi takra sakti.** Yahi chaabi hai, aur iska proof chahiye.

Ye raha proof. Line me `N` ke baad ki koi bhi accept hui booking `X` lo. Wo `N` ke khatam hone par ya baad me shuru hoti hai, aur `N` apne start ke baad khatam hoti hai, to `X.start > N.start`. Agar `N` nahi takraati, to `N.start ≥ r`, to `X.start > r` aur `X` hamari request khatam hone ke baad shuru hoti hai: koi takraav nahi. Ab line me `B` se pehle ki koi bhi accept hui booking `Y` lo. `Y` `B` ke shuru hone par ya pehle khatam hoti hai, aur `B` `l` se pehle shuru hoti hai. To `Y.end < l`: `Y` hamari request shuru hone se pehle khatam ho chuki, koi takraav nahi. To sirf `N` aur `B` ko jaanchna hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har accept hui booking plain list me rakho. Har request ko overlap test se un sab se compare karo.

```
booked = empty list
for each request [l, r):
    if some [a, b) in booked has l < b and a < r: print REJECT
    else: append [l, r) to booked; print ACCEPT
```

Ye saaf sahi hai; ye definition hi hai. Par jab bahut requests accept hon to ye dheema hai. Agar saari 4 · 10^4 requests fit ho jaayein, to request `j` `j − 1` bookings se compare hoti hai, jo lagbhag `4 · 10^4 · 4 · 10^4 / 2 = 8 · 10^8` comparisons hain. Python me ye bahut dheema hai: aise test par humne ise 15 seconds baad rok diya, 3 seconds ki limit ke saamne. Hum ise chhote tests par tez hal jaanchne ke liye rakhte hain.

Ab ek lalchaane wala shortcut. Koi bookings ko start se sorted rakhta hai aur sirf `N` jaanchta hai, `l` par ya baad me shuru hone wali pehli booking: "agar agli booking `r` se pehle shuru hoti hai to reject, warna accept". Example 1 chalao. [10, 20) accept hoti hai. [15, 25) ke liye 15 par ya baad me shuru hone wali koi booking nahi, to code accept kar deta hai. **Lekin ye galat jawab deta hai!** [10, 20) 15 par abhi chal rahi hai. `l` se **pehle** shuru hone wali booking hamari request me ghus sakti hai, aur ye sirf uska end batata hai. Hume aage ke saath peeche bhi dekhna hai.

Doosri lalchaane wali chook chhoone wala case hai. Agar tum tests ko `N.start ≤ r` aur `B.end ≥ l` likho, to [20, 30) reject hoti hai kyunki [10, 20) 20 par khatam hoti hai, aur 20 ≥ 20. Par [10, 20) 20 par khatam ho chuki. Half-open intervals ke saath sahi tests strict hain: `<` aur `>`.

> **Note:** Half-open intervals `[l, r)` isliye popular hain kyunki chhoona saaf hai: `[a, b)` aur `[b, c)` kuch share nahi karte, aur length bas `r − l` hai. Keemat ye hai ki tumhe strict comparisons likhne padte hain. Submit karne se pehle apne overlap test ka har `<` ek baar aur padho.

### Optimal

Hume aisa container chahiye jo accept hui bookings ko start se sorted rakhe, O(log n) me booking jode, aur O(log n) me `N` aur `B` dhoondhe. Ye start se end tak ka sorted map hai: C++ `map<int, int>` aur Java `TreeMap<Integer, Integer>`. Accept hui bookings me ek start zyada se zyada ek baar aa sakta hai, kyunki same start wali 2 bookings overlap karengi. To start achhi key hai.

```
booked = sorted map start -> end
for each request [l, r):
    N = first entry with start >= l          (may not exist)
    B = the entry just before N              (may not exist)
    clash = (N exists and N.start < r) or (B exists and B.end > l)
    if clash: print REJECT
    else: booked[l] = r; print ACCEPT
```

Chalo plan ko Example 2 par haath se jaanchte hain. [100, 200) ko khaali map milta hai: ACCEPT, aur map hai {100: 200}. [50, 300) ke liye `N` 100 par shuru hone wali booking hai, aur 100 < 300, to REJECT; koi `B` nahi, kyunki 50 se pehle kuch shuru nahi hota. [150, 160) ke liye koi `N` nahi, kyunki 150 par ya baad me kuch shuru nahi hota. Par `B` 100 par shuru hone wali booking hai, uska end 200 hai, aur 200 > 150, to REJECT. Yahan 2nd check hi hume bachata hai. Output hai ACCEPT, REJECT, REJECT, jaisa expected.

**C++: `lower_bound` aur `prev` ke saath `map<int, int>`.** `auto it = booked.lower_bound(l);` `N` deta hai: kam se kam `l` wali pehli key. Agar `it != booked.end()`, to `it->first` uska start hai. Usse pehle wali booking `prev(it)` hai, jo sirf tab maujood hai jab `it != booked.begin()`. Iterator chhoone se pehle dono checks aane chahiye, kyunki `*end()` aur `prev(begin())` undefined behaviour hain. Accept karte waqt `booked.emplace_hint(it, l, r)` nayi booking theek usi jagah daalta hai jo hum pehle hi dhoondh chuke, to tree ko dobara search nahi karna padta. Seedha `booked[l] = r` bhi theek hai aur phir bhi O(log n) hai.

**Java: `ceilingEntry` aur `lowerEntry` ke saath `TreeMap`.** `booked.ceilingEntry(l)` wo entry hai jiski key kam se kam `l` wali sabse chhoti hai, hamara `N`. `booked.lowerEntry(l)` wo entry hai jiski key `l` se sakht roop se kam wali sabse badi hai, hamara `B`. Har ek `null` lautata hai jab koi na ho, to code `getKey()` ya `getValue()` bulaane se pehle `null` jaanchta hai. Ek `Entry` 1 search me start aur end dono deti hai, isiliye hum `Entry` methods use karte hain, `ceilingKey` plus doosra `get` nahi.

`floorEntry` ki jagah `lowerEntry` kyun? `floorEntry(l)` aisi booking lauta sakta hai jo theek `l` par shuru hoti hai, jo wahi booking hai jo `ceilingEntry(l)` deta hai. Yahan phir bhi sahi jawab aata hai, kyunki aisi booking pakka takraati hai, par "sakht roop se pehle" ke liye `lower` aur "par ya baad me" ke liye `ceiling` time line ko saaf 2 hisson me baant dete hain, bilkul C++ ke `prev(it)` aur `it` jaise.

> **Note:** C++ me jodi `lower_bound(l)` aur `prev(lower_bound(l))` wahi hai jo Java ki `ceilingEntry(l)` aur `lowerEntry(l)`: "par ya baad me" aur "sakht roop se pehle". Jab 2 languages ke beech translate karo, to inhe jodi ki tarah translate karo, taaki koi key 2 hisson ke beech na gire ya dono par na aaye.

**Python: 2 sorted lists.** Python me sorted map nahi hai. Reference `starts` aur `ends` rakhta hai, start se sorted accept hui bookings. Kyunki wo kabhi overlap nahi karti, `ends` bhi sorted hai, aur dono lists me position `i` ek hi booking hai. `bisect_left(starts, l)` `N` ki position hai, bilkul `lower_bound` jaisi, aur position `i − 1` `B` hai. Accept hui booking dono lists me position `i` par daali jaati hai. Baad ke items khiskaana O(n) hai, par wo tez memory copy hai; hamare sabse bade test par, jahan saari 4 · 10^4 requests accept hoti hain, poora program lagbhag 0.2 seconds me chala.

**JavaScript: wahi 2 sorted arrays**, haath se likhe binary search aur `splice` ke saath.

**C: pehle starts sort karo, phir Fenwick tree.** C me sorted map nahi hai. C reference pehle saari requests padhta hai aur unke start times sort karta hai. Ek Fenwick tree mark karta hai ki kaunse starts accept hui bookings ke hain, aur ek array har ek ka end rakhta hai. Agar `t` accept hui bookings `l` se pehle shuru hoti hain, to `B` unme se `t`-th hai aur `N` `(t + 1)`-th. Ye online kaam karta hai, halaanki starts pehle se sort kiye gaye, kyunki start tabhi ginta hai jab wo mark ho.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya takraav ka test strict hai, `N.start < r` aur `B.end > l`, taaki chhooti bookings accept hon?
- Kya hum `N` aur `B` dono jaanchte hain, sirf 1 nahi?
- Kya hum entry use karne se pehle C++ me `end()` aur `begin()`, aur Java me `null` jaanchte hain?
- Kya reject hui request map se bahar rehti hai?
- Kya har jawab 1 output string me judta hai jo ek baar print hoti hai?

[[code-tabs]]

C++ aur Java code ka loop same hai: `l` aur `r` padho, 2 padosi dhoondho, unhe test karo, aur safal hone par insert karo. C++ me 2 tests 2 alag `if` lines me likhe hain, har ek ke apne guard ke saath, taaki koi iterator valid hue bina use na ho. Jawab 1 `string` me jaate hain. Java me `ceilingEntry` aur `lowerEntry` `Map.Entry` objects ya `null` lautate hain, aur poora test 1 boolean expression me aa jaata hai kyunki `&&` pehle `false` par ruk jaata hai. `StringBuilder` output jamaa karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur 2 sorted lists dekhte hain.

[[visual:booking-dry-run]]

[10, 20) ke liye lists khaali hain, to kuch nahi takra sakta: ACCEPT. [15, 25) ke liye `bisect_left` 15 ko position 1 par rakhta hai, start 10 ke baad. Position 1 par koi booking nahi, par usse pehle wali 20 par khatam hoti hai, aur 20 > 15: REJECT. [20, 30) ke liye phir position 1; usse pehle wali booking 20 par khatam hoti hai, aur 20 > 20 jhooth hai: ACCEPT, aur lists ban jaati hain starts 10, 20 aur ends 20, 30. [5, 10) ke liye position 0; wahan ki booking 10 par shuru hoti hai, aur 10 < 10 jhooth hai: ACCEPT. [0, 6) ke liye position 0; wahan ki booking 5 par shuru hoti hai, aur 5 < 6: REJECT. [25, 28) ke liye position 3, start 20 ke baad; usse pehle wali booking 30 par khatam hoti hai, aur 30 > 25: REJECT.

**Time complexity:** O(n log n). Har request balanced tree me 1 search aur zyada se zyada 1 insert karti hai, har ek O(log n). (Python aur JavaScript versions har insert par list items khiskaane ka O(n) dete hain, tez memory copies ki tarah.)

**Space complexity:** accept hui bookings ke liye O(n).

Dilchasp baatein:

- **Overlap na karne wali bookings ek sorted line banati hain.** Start se sort karna end se bhi sort karta hai, to nayi request ko sirf uske 2 padosi chhoo sakte hain.
- **Map ki key start hai, value end.** Search starts par chalta hai; end wo extra baat hai jo pehle wali booking ke liye chahiye.
- **Dono taraf dekho.** "`l` par ya baad me" request ke andar shuru hone wali bookings pakadta hai; "`l` se sakht roop se pehle" usme ghusne wali bookings pakadta hai.

Humne kaise test kiya:

- Brute force ne, jo har request ko har accept hui booking se compare karta hai, har chhota test jaancha, 0 se 30 tak ke times ke saath taaki har tarah ka takraav ho.
- 10 ke grid wale tests bookings ko theek unke ends par milaate hain, jo non-strict comparisons pakadta hai.
- Lambi bookings aur unke andar chhoti requests wale tests, aur pehle ki booking ke andar shuru hone wali requests, sirf agli booking jaanchne wale hal ko pakadte hain.
- Ek test time line ko random order me 4 · 10^4 tukdon me kaatta hai aur har request accept karta hai, jo saari bookings ka scan jitna ho sake utna dheema banata hai.

Aam galtiyan:

- Sirf agli booking jaanchna, ya sirf pehle wali.
- `≤` ya `≥` use karna, jisse chhooti bookings reject hoti hain.
- Reject hui request ko map me jodna.
- Requests ko jaanchne se pehle sort karna, jisse badal jaata hai ki time kise milta hai.
- `it` `begin()` hone par `prev(it)` bulaana, ya `it` `end()` hone par `it->first` padhna.

Is chapter ke related problems: `merge-bookings-online` (chhooti ya overlap karti bookings reject hone ki jagah 1 me jud jaati hain) aur `timeline-map-events` (times ka sorted map jisme tum events order me chalte ho).

Interview follow-ups:

- **Agar booking cancel bhi ho sake?** Uska start map se erase karo. Line saaf rehti hai, to wahi 2-padosi test phir bhi chalta hai.
- **Agar chhooti bookings ko takraav maana jaaye?** Tests ko `N.start ≤ r` aur `B.end ≥ l` karo. Ye theek is problem ka "galat" code hai, ab naye niyam ke liye sahi.
- **Agar `k` rooms hon aur request kisi bhi khaali room me ja sake?** Har room ka 1 map rakho aur unhe order me try karo; bade `k` ke liye smart structure chahiye, kyunki har request O(k log n) ki padegi.
- **Agar reject karne ki jagah wo booking print karni ho jisse takraav hai?** Agar `B` takraati hai to `B` print karo, warna `N`. Zyada se zyada yahi 2 takra sakti hain, to kabhi teesri report karne ko nahi hoti.
- **Agar saari requests pehle se pata hon aur sirf overlap na karne wali bookings ki maximum ginti chahiye?** Wo alag problem hai: end se sort karo aur greedy chuno. Yahan aane ka order tay karta hai, to greedy order laagu nahi hota.

**Revision card:** bina overlap ki online interval booking: sorted map start → end (C++ `map`, Java `TreeMap`). `[l, r)` ke liye sirf `l` par ya baad me shuru hone wali pehli booking jaancho (`lower_bound` / `ceilingEntry`: takraav agar uska start `< r`) aur usse pehle wali (`prev` / `lowerEntry`: takraav agar uska end `> l`). Strict comparisons chhooti bookings accept karte hain; kabhi sirf 1 taraf mat jaancho; har request O(log n).

**Jab rakhe gaye intervals kabhi overlap nahi karte, to naya interval sirf apne 2 padosiyon se takra sakta hai, isliye jagah dhoondho aur dono taraf dekho.**
