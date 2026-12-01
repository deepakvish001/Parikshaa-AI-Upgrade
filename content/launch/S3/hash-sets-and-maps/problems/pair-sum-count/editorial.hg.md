## Samasya

**Ek ledger me `n` entries `a_1, …, a_n` hain (aane wala paisa positive, jaane wala negative) aur ek target `K`. Positions ke wo pairs `i < j` gino jinke liye `a_i + a_j = K`.**

```
Input:
6 0
500 -500 200 -500 0 0

Output:
3
```

`K = 0` ke saath hum aisi entries dhoondhte hain jo ek doosre ko cancel karein. Entry 500 -500 ki 2 entries me se har ek ko cancel karti hai, jo 2 pairs deta hai. 2 zeros ek doosre ko cancel karte hain, jo 1 aur pair deta hai. 200 ka koi partner nahi. To jawab 3 hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Hum **positions** ke pairs ginte hain, values ke pairs nahi. Value pair (500, -500) yahan 2 baar aata hai, kyunki -500 ki 2 alag entries hain. Har ek 500 ke saath apna pair banati hai.

Statement ko tod kar dekho:

- **Pair 2 alag positions `i` aur `j` hain jahan `i < j`.** Entry khud ke saath pair nahi ban sakti, aur (i, j) aur (j, i) ek hi pair hai, ek baar gina jata hai.
- **Pair tab ginta hai jab `a_i + a_j = K`.**
- **Print karo ki aise kitne pairs hain.**

Hal ka dhaancha:

```
entries + K -> for each entry, "how many earlier entries are its partner?" -> the sum of those counts
```

### Input ke sawaal

- Kitni entries? **1 se 10^5.** 1 entry ho to koi pair nahi, to jawab 0 hai.
- Entries kitni badi? **-10^9 se 10^9.** Har ek `int` me aa jaati hai.
- `K` kitna bada? **-2 · 10^9 se 2 · 10^9.** `K` khud `int` me aa jata hai, jo 2147483647 tak jata hai, par bas mushkil se.
- Partner `K - a_j` kitna bada? Ye 2 · 10^9 + 10^9 = 3 · 10^9 tak ja sakta hai. **Ye `int` me nahi aata.** Hum ise 64 bits me nikaalte hain.

### Output ke sawaal

- Ek integer: pairs ki ginti. Ye kitni badi ho sakti hai? Agar saari `n` entries `v` ke barabar hon aur `K = 2v`, to har pair ginta hai. Ye n(n - 1) / 2 pairs hain. `n = 10^5` ke liye ye 10^5 · 99999 / 2 = 4999950000 hai. Ye 2^31 - 1 = 2147483647 se zyada hai. **Jawab ko C++ me `long long` aur Java me `long` chahiye.**

Ye problem ye poochhne se alag hai ki kam se kam 1 aisa pair hai ya nahi. Haan ya na wala sawaal pehle pair par ruk sakta hai. Ginti wale sawaal ko har pair dhoondhna hai, aur arabon pairs ho sakte hain, to hum unhe ek ek karke list bhi nahi kar sakte.

## Hal tak pahuncho

Chalo kuch ledgers haath se ginte hain. Har example ek galat idea todne ke liye chuna gaya hai.

**Example 1:** `K = 0`, entries 500 -500 200 -500 0 0 → `3`.

**Kyun ye example?** Isme ek value 2 baar aati hai (-500), to ginti positions par depend karti hai, values par nahi. Isme 2 zeros bhi hain, jahan ek entry **same** value wali entry ke saath pair banati hai.

**Example 2:** `K = 10`, entries 5 5 5 5 5 → `10`.

**Kyun ye example?** Har entry theek `K / 2` hai. 5 me se koi bhi 2 entries pair banati hain, to jawab 5 me se 2 chunne ke tareeke hai: 5 · 4 / 2 = 10. Ye example un programs ko pakadta hai jo entry ko khud ke saath pair banane dete hain, aur un programs ko jo "kya partner hai?" ginte hain "kitne partners hain?" ki jagah.

**Example 3:** `K = -2000000000`, entries -1000000000 -1000000000 1000000000 -1000000000 → `3`.

**Kyun ye example?** Values range ke kinaaron par hain. -10^9 ki 3 entries 3 · 2 / 2 = 3 pairs deti hain. Entry 10^9 ko -2 · 10^9 - 10^9 = -3 · 10^9 ka partner chahiye, ek number jo 32 bits me nahi aata.

Chalo ek aur haath se karte hain: `K = 3`, entries -1 4 4 -1 2. Value -1 ko 4 chahiye, aur 4 ko -1. Positions: -1 0 aur 3 par, 4 1 aur 2 par. `i < j` wale pairs hain (0, 1), (0, 2), (1, 3) aur (2, 3): 4 pairs. Entry 2 ko 1 chahiye, aur koi 1 nahi hai. Jawab 4 hai.

Observations:

- Fixed `j` ke liye, uske partners theek wo pehle wali entries hain jo `K - a_j` ke barabar hain. Hume parwaah nahi ki wo **kaunsi** positions hain, sirf **kitni** hain.
- "Kitni pehle wali entries kisi value `v` ke barabar hain?" ek aisa sawaal hai jiska jawab count map average O(1) me deta hai: `count[v]`.
- Agar hum `j` ko hamesha sirf **pehle wali** entries ke saath pair karein, to har pair ek baar gina jata hai (uski baad wali position par), aur `j` kabhi khud ke saath pair nahi banta, kyunki `j` `j` se pehle nahi hai.

### Brute force

Positions ka har pair try karo.

```
pairs = 0
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        if a[i] + a[j] == K: pairs = pairs + 1
print pairs
```

Ye saaf taur par sahi hai: ye har pair `i < j` ko theek 1 baar check karta hai. Andar wala loop `i + 1` se shuru hota hai, to na `i == j` hai aur na koi pair 2 baar gina jata hai.

Ye kitna dheema hai? Ye n(n - 1) / 2 pairs check karta hai. `n = 10^5` ke liye ye lagbhag 5 · 10^9 checks hain. Is loop ka hamara Java version sabse bade tests par lagbhag 6 seconds leta hai. Java ki limit 2 seconds hai. Bahut tez C++ machine bhi lagbhag 10^9 simple steps per second karti hai, to ye idea `n = 10^5` par nahi chal sakta.

Ye bhi dhyan do ki `a[i] + a[j]` 2 · 10^9 jitna bada ho sakta hai, ya -2 · 10^9. Ye `int` me (bas mushkil se) aata hai, par brute force me `long` values ke saath hume iske baare me sochna nahi padta.

### Optimal

Entries ko ek baar chalo, baayein se daayein. Ek hash map `count` rakho jahan `count[v]` un entries ki ginti hai jo **pehle hi guzar chuki** hain aur `v` ke barabar hain.

```
count = empty map          // value -> how many times seen so far
pairs = 0
for j = 0 .. n-1:
    x = a[j]
    pairs = pairs + count[K - x]    // every earlier partner of x
    count[x] = count[x] + 1         // now x is "earlier" for the entries after it
print pairs
```

**Ye sahi kyun hai?** Koi bhi pair `i < j` lo jahan `a_i + a_j = K`. Jab loop `j` par hai, position `i` pehle hi guzar chuki hai, to `a_i` map me jud chuka hai. Aur `a_i = K - a_j`. To `count[K - a_j]` me ye `i` shaamil hai, aur pair step `j` par gina jata hai. Ye step `i` par nahi gina jata, kyunki step `i` par position `j` abhi guzri nahi thi. To har sahi pair theek 1 baar gina jata hai. Doosri taraf, `count[K - a_j]` sirf wo pehli positions ginta hai jinki value `a_j` ka partner hai. Unme se har ek `j` ke saath sahi pair hai. To kuch extra nahi gina jata. Total theek jawab hai.

**2 lines ka order kyun zaroori hai?** Hum store karne se **pehle** lookup karte hain. Agar hum pehle `x` store karte aur phir `K - x` lookup karte, to `2x = K` wali entry khud ko dhoondh leti. Example 2 me ye 5 me se har step par 1 extra jod deta.

Chalo example 2 trace karte hain (`K = 10`, entries 5 5 5 5 5). Har step par `K - x = 5`.

| step `j` | pehle `count[5]` | jude pairs | pairs total | baad me `count[5]` |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 2 |
| 2 | 2 | 2 | 3 | 3 |
| 3 | 3 | 3 | 6 | 4 |
| 4 | 4 | 4 | 10 | 5 |

Total 0 + 1 + 2 + 3 + 4 = 10 hai. Aam taur par, n barabar entries 0 + 1 + … + (n - 1) = n(n - 1) / 2 deti hain, wahi formula jo humne sabse bade jawab ke liye nikala.

**Keemat:** har step 1 lookup aur 1 update karta hai, dono average O(1), to poora walk O(n) hai. Map me zyada se zyada `n` keys hoti hain, to memory O(n) hai. Worst case me bahut saari keys hash table ke ek hi slot me gir sakti hain aur har operation O(n) ban jata hai. Iske liye hash function ke khilaaf jaan boojhkar banaye inputs chahiye. Aage ka ek chapter dikhata hai ki wo inputs kaise kaam karte hain aur unse kaise bachein; hamare tests par average case chalta hai.

- **C++:** `unordered_map<long long, int> count;`. `long long need = k - x;` nikaalo, phir `auto it = count.find(need); if (it != count.end()) pairs += it->second;`. Phir `count[x]++`. Lookup ke liye `find` use karo: `count[need]` har us partner value ko insert kar dega jiske baare me hum poochhte hain, wo bhi jo kabhi aati hi nahi, jo map ka size bekaar me double kar deta hai. `pairs` `long long` hai. Pehle `count.reserve(2 * n)` call karne se baar baar rehashing nahi hoti.
- **Java:** `HashMap<Long, Integer> count = new HashMap<>();`. `pairs += count.getOrDefault(need, 0);` phir `count.merge(x, 1, Integer::sum);`. Yahan `need` aur `x` `long` hain, to wo `Long` keys me box hote hain. `Integer` aur `Long` keys mix mat karo: `int` argument ke saath `count.get(5)` `Integer` me box hota hai, aur `Integer` kabhi `Long` ke barabar nahi hota, to lookup chupchaap `null` lautata hai. `pairs` ek `long` hai. Har boxed key lagbhag 16 bytes ka object hai plus map entry, to 10^5 keys kuch megabytes leti hain: yahan theek hai.

Ab lalchaane wala galat mod. "Pehle saari entries gino, phir har `i` ke liye `count[K - a_i]` jodo, aur 2 se bhaag do, kyunki har pair dono siron se dikhta hai." **Lekin ye galat jawab deta hai!** 2 se bhaag dena double count theek karta hai, par self pairs theek nahi karta. Jab `2 · a_i = K`, `count[K - a_i]` me position `i` khud shaamil hai. Example 2 me 5 me se har entry 5 jodti hai, total 25 hai, aur integer division me 25 / 2 = 12. Sahi jawab 10 hai. Extra 5 5 self pairs se aaye, aur unhe aadha karne se extra 2 milta hai.

Tum ise theek kar sakte ho: aadha karne se pehle `2 · a_i = K` wali entries ki ginti ghatao, jo (25 - 5) / 2 = 10 deta hai. Ye chalta hai, par ye patch par patch hai. One-pass tareeka galat pairs pehle se banata hi nahi.

> **Note:** "Pehle lookup, phir store" map se pairs `i < j` ginne ka standard tareeka hai. Sirf pehle wali entries dekhna dono dikkatein ek saath hata deta hai: na self pairs, na double counts.

Doosra galat mod counter ke type ka hai. Tareeka sahi hai, par `pairs` ek `int` hai. Jis test me saari 10^5 entries barabar hain, wahan asli jawab 4999950000 fit nahi hota, aur `int` ghoom jata hai. Hamara galat program 704982704 print karta hai, jo 4999950000 - 2^32 hai. C++ me signed overflow undefined behaviour hai, to compiler ko ghoomna bhi zaroori nahi; Java me ye hamesha ghoomta hai.

> **Note:** Counter ka type likhne se pehle sabse bada possible jawab dhoondho. Yahan ye `n = 10^5` ke liye n(n - 1) / 2 hai, lagbhag 5 · 10^9. 2^31 - 1 se upar kuch bhi ho to `long long` / `long` chahiye.

Teesra galat mod container ka hai. Student ko is problem ka haan ya na wala version yaad hai, jo set use karta hai: "agar `K - x` set me hai, to pair hai". Counter me badalne par ye ban jata hai `if (K - x in seen) pairs += 1`. **Ye har entry par zyada se zyada 1 jodta hai**, chahe `K - x` pehle kai baar aaya ho. Example 2 par ye 10 nahi, 4 print karta hai. Set yaad rakhta hai ki value **dekhi gayi ya nahi**; map yaad rakhta hai ki **kitni baar**.

Chautha jaal khud partner value hai. `x = -10^9` aur `K = 2 · 10^9` ke saath, `K - x = 3 · 10^9`, jo 32-bit `int` ko overflow karta hai. Yahan ghooma hua value sanyog se entries ki range ke bahar girta hai, to `int need` wala program aksar phir bhi sahi jawab print karega, par wo C++ me undefined behaviour par tika hai. `need` ko `long long` me nikaalna kuch nahi leta aur sawaal hi hata deta hai.

### A second correct method: sort and use 2 pointers

Ek aur tareeka hai jisme hashing nahi chahiye. Entries sort karo. Ek pointer `lo` shuru me aur `hi` aakhir me rakho. Agar `a[lo] + a[hi] < K`, to `lo` ko daayein le jao; agar `K` se zyada hai, to `hi` ko baayein. Agar barabar hain, to dono siron par barabar values ka block gino: `a[lo]` ki `p` copies aur `a[hi]` ki `q` copies p · q pairs banati hain. Agar `a[lo] == a[hi]`, to poora beech ka block 1 value hai `m` copies ke saath, aur wo m(m - 1) / 2 pairs banata hai. Ye sort ke liye O(n log n) aur walk ke liye O(n) hai. Ye sahi hai, par barabar values ke blocks me galti aasaan hai, aur map wala tareeka chhota hai. Phir bhi jab memory kam ho ya hashing allowed na ho, tab ise jaanna kaam aata hai.

## Code likho

Pehle sanity checks:

- Kya `need = K - x` 64 bits me nikla hai?
- Kya lookup store se **pehle** hai?
- Kya `pairs` 64-bit counter hai?
- C++ me kya lookup `find` (ya `count`) se hai aur `[]` se nahi?
- Java me kya saari keys `Long` hain (`Integer` aur `Long` ka mix nahi)?
- Kya `n = 1` 0 print karta hai?

[[code-tabs]]

C++ padhne ke liye `find` aur store ke liye `count[x]++` ke saath `unordered_map<long long, int>` use karta hai, aur `long long` jawab. Java `getOrDefault` aur `merge` ke saath `HashMap<Long, Integer>` use karta hai, aur `long` jawab; yahan `StreamTokenizer` theek hai kyunki har input value zyada se zyada 2 · 10^9 ki hai, us 2^53 ke kaafi andar jise `double` exactly rakhta hai. Python `dict` use karta hai; uska `int` kabhi overflow nahi hota. JavaScript plain Numbers ka `Map` use karta hai: sabse badi value, lagbhag 5 · 10^9, 2^53 se bahut neeche hai, to `BigInt` ki zaroorat nahi. C ki library me hash map nahi hai, to wo 2^18 slots par open addressing ke saath ek chhota sa banata hai, jo sabse bade `n` ke 2 guna se zyada hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain. Dekho map baayein se daayein kaise bharta hai, aur `pairs` har -500 par (partner 500 pehle dikh chuka) aur 2nd 0 par (partner 0 pehle dikh chuka) kaise badhta hai.

[[visual:pair-sum-count-dry-run]]

Trace 6 lookups aur 6 stores dikhata hai. 3 pairs steps 1, 3 aur 5 par milte hain, hamesha har pair ki **baad wali** entry par.

**Time complexity:** average O(n): har entry par 1 lookup aur 1 update. Brute force O(n²) tha; sort aur 2 pointers wala tareeka O(n log n) hai.

**Space complexity:** map ke liye O(n), jisme zyada se zyada `n` alag values hoti hain.

Jo test ideas humne use kiye, aur har ek kya pakadta hai:

- **Saari entries barabar aur `K = 2v`, `n = 10^5`.** Jawab 4999950000 `int` counter ko pakadta hai. Ye double loop se uske saare 5 · 10^9 checks bhi karwata hai.
- **Bahut saari entries `K / 2` ke barabar.** Self pairs aur "sab gino, phir aadha karo" wale idea ko pakadta hai.
- **Bahut saari repeat values.** Wahan set pakadta hai jahan count chahiye.
- **±10^9 par values `K = ±2 · 10^9` ke saath.** 32 bits ke kinaaron par partner ka hisaab check karta hai.
- **`K` odd, saari entries even.** Jawab 0 hai, aur program ko phir bhi 0 print karna hai.

Dilchasp observations:

- **Count map "kitne pehle wale `v`?" ko 1 lookup bana deta hai.** Yahi ek idea O(n²) se O(n) tak ki poori speed-up hai.
- **Walk ki disha tay karti hai ki kya gina jata hai.** Har entry ko sirf past ke saath pair karna har pair ko theek 1 baar deta hai.
- **Jawab input se bahut bada ho sakta hai.** 10^5 numbers lagbhag 5 · 10^9 pairs bana sakte hain. Counter ka size hamesha jawab se tay karo, input se nahi.

Aam galtiyan:

- Har pair try karna: O(n²), bahut dheema.
- `int` counter: jawab 2^31 - 1 paar karne par ghoom jata hai.
- Pehle saari entries ginna, taaki entry khud ke saath pair ban sake, aur phir aadha karna.
- Set use karna, jo har entry ke liye zyada se zyada 1 partner ginta hai.
- C++ me `count[need]` se lookup, jo har poochhi gayi partner value ko insert karta hai.

Is chapter ke related problems: `two-pair-sum-exists` (ek aur pair search jise map tez banata hai) aur `subarray-sum-count` (wahi "pehle lookup, phir store" walk, prefix sums par chalaya gaya).

Interview follow-ups:

- **Iski jagah pairs `i < j` gino jahan `a_i - a_j = K`.** Ab `a_j` ka partner `a_j + K` hai. Wahi walk chalta hai: `count[a_j + K]` jodo, phir `a_j` store karo. Sirf partner ka formula badalta hai. `K = 0` ke saath dhyan do: tab partner khud `a_j` hai, aur walk barabar entries ke pairs ginta hai, jo sawaal poochhta hai.
- **Sirf alag value pairs `{u, v}` gino jahan `u + v = K`, position pairs nahi.** Alag values ka set banao. Har value `u` ke liye jahan `u < K - u`, 1 gino agar `K - u` set me hai. `u = K / 2` (jab `K` even ho) tabhi gino jab `u` kam se kam 2 baar aaye, jiske liye phir count map chahiye.
- **Triples `i < j < l` gino jahan `a_i + a_j + a_l = K`.** Beech wala index `j` fix karo. Baayein ki values ka ek count map aur daayein ki values ka ek count map rakho. Baayein ki har value `v` ke liye, daayein partner `K - a_j - v` hai. Ye `d` alag values ke liye O(n · d) hai; triples ke liye koi general O(n) tareeka nahi hai.
- **Agar entries pehle se sorted hon?** Tab 2 pointers wala tareeka bina extra memory ke O(n) hai, aur map ko hara deta hai.

**Revision card:** pairs `i < j` jahan `a_i + a_j = K`: 1 walk, `pairs += count[K - x]` **phir** `count[x]++`. `need` aur `pairs` `long long` / `long` me. Average O(n). Har pair (TLE); `int` counter (4999950000 par WA); sab gino phir aadha karo (`K / 2` values par WA); count ki jagah set (WA).

**Pehle partner lookup karo, phir khud ko store karo, aur 64 bits me gino.**
