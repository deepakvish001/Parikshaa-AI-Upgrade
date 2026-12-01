## Samasya

**`n` gaano ki ids `a[1..n]` ki ek playlist aur numbers `k` aur `d` diye hain. `k` lagaataar gaanon ke wo slots gino jinme theek `d` alag gaane hain.**

```
Input:
8 4 3
7 3 7 5 5 3 3 9

Output:
4
```

4 gaanon ke 5 slots hain `7 3 7 5` (gaane 7, 3, 5: 3 alag), `3 7 5 5` (3), `7 5 5 3` (3), `5 5 3 3` (sirf 5 aur 3: 2) aur `5 3 3 9` (3). 4 slots me theek 3 alag gaane hain.

## Samasya samjho

Turant code par mat koodo. Pehle un 3 shabdon ko pakka karo jin par problem tiki hai: slot, alag aur theek.

- **Ek slot** lagaataar `k` gaane hai: positions `s` se `s + k - 1`. `n` gaanon ki playlist me theek `n - k + 1` slots hain, har start `s` ke liye 1, 1 se `n - k + 1` tak.
- **Alag gaane** ka matlab alag ids. Jo gaana slot me 3 baar bajta hai wo 1 gaana hai. To har slot ke liye hum jo number dekhte hain wo uski ids ke set ka size hai.
- **Theek `d`** ka matlab `d` ke barabar. Kam alag gaanon wala slot nahi ginta, aur zyada wala bhi nahi.

Jawab 1 number hai: `n - k + 1` slots me se kitne pass hote hain.

Ye raha Sample 1 ek table me, har slot ki 1 row:

| start (0-based) | slot ke gaane | alag gaane | ginta? |
|---|---|---|---|
| 0 | 7 3 7 5 | 7, 3, 5 → 3 | haan |
| 1 | 3 7 5 5 | 3, 7, 5 → 3 | haan |
| 2 | 7 5 5 3 | 7, 5, 3 → 3 | haan |
| 3 | 5 5 3 3 | 5, 3 → 2 | nahi |
| 4 | 5 3 3 9 | 5, 3, 9 → 3 | haan |

4 rows haan kehti hain, to jawab 4 hai. Rows 2 aur 3 dekho: slot 1 se chalta hai, gaana 7 nikalta hai, gaana 3 aata hai, aur ginti 3 se 2 par gir jaati hai. Kyun? Kyunki jo 7 nikla wo slot ka **aakhri** 7 tha, jabki jo 3 aaya wo **naya nahi** tha: ek 3 pehle se tha. Yahi 1 observation poora hal hai.

> **Note:** Same order me same gaanon wale 2 slots phir bhi 2 slots hain agar wo alag positions se shuru hote hain. Sample 2 me slot `6 6` 2 baar aata hai, aur dono ginte hain. Hum positions ginte hain, patterns nahi.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k, d and a[1..n] -> slide 1 window of k songs -> keep the number of different songs -> count the full windows where it is d
```

### Input ke sawaal

- Kitne gaane? **1 se 2 · 10^5 tak.**
- Slot kitna lamba? **1 se `n` tak.** `k = n` par theek 1 slot hai.
- `d` kya hai? **1 se `k` tak.** `k` gaanon ke slot me kabhi `k` se zyada alag gaane nahi ho sakte, to `d > k` ka koi matlab nahi aur aisa hota bhi nahi.
- Id kitni badi? **1 se 10^9 tak.** Seedhe array index ki tarah use karne ke liye bahut badi, to ya map chahiye ya compression ka step.
- Kya same id door-door aa sakti hai? **Haan.** Gaana slot chhod kar bahut baad wapas aa sakta hai.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Kitna bada ho sakta hai? Zyada se zyada `n - k + 1`, yaani zyada se zyada `2 · 10^5`. Ye `int` me aata hai; phir bhi aadat se hum 64-bit counter use karte hain, aur iski koi keemat nahi.
- Kya ye 0 ho sakta hai? **Haan,** jab kisi slot me theek `d` alag gaane na hon, jaise Sample 3 me.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain. Yahan se hum 0-based positions use karte hain, kyunki code wahi use karta hai: gaana 1 index 0 hai, aur index `s` par shuru hone wala slot index `s` se `s + k - 1` tak hai.

**Example 1:** Sample 1, `a = 7 3 7 5 5 3 3 9`, `k = 4`, `d = 3` → `4`.

**Kyun ye example?** Alag gaanon ki ginti 3, 3, 3, 2, 3 chalti hai. Ye tab girti hai jab 7 ki aakhri copy nikalti hai, aur tab wapas aati hai jab ek bilkul naya gaana (9) aata hai. Gaane ka nikalna hamesha ginti kam nahi karta: doosre slot par pehla 7 nikalta hai, par ek aur 7 abhi bhi andar hai.

**Example 2:** `a = 5 5 6 6 6 5`, `k = 2`, `d = 1` → `3`.

**Kyun ye example?** Isme 2 barabar slots hain (`6 6`, starts 2 aur 3 par), jo dono ginne chahiye. Ye sabse chhota case bhi hai jahan keys kabhi na hataane wala map galat ho jaata hai: start 2 par gaana 5 nikalne ke baad, 5 ki count 0 wali key map me baithi rehti, aur size 1 ki jagah 2 batata.

**Example 3:** `a = 4 4 4 4 4`, `k = 3`, `d = 3` → `0`.

**Kyun ye example?** Koi slot 3 alag gaanon tak nahi pahunchta. Har slot me `d` se kam hain, to jo hal "zyada se zyada `d`" ginta hai wo saare 3 slots ginta hai aur 3 print karta hai.

**Example 4:** `a = 1 2 3 2 1`, `k = 5`, `d = 3` → `1`.

**Kyun ye example?** `k = n` hai, to akela slot bilkul pehla wala hai. Jo hal slot ko sirf gaana nikalne ke baad check karta hai (sirf jab `i ≥ k`) wo kuch check hi nahi karta aur 0 print karta hai.

Chalo index 0 se shuru karke Example 1 haath se nikaalte hain. Hum 2 cheezein rakhte hain: `cnt`, har gaana window ke andar kitni baar bajta hai, aur `distinct`, kitne gaanon ki ginti 0 se upar hai.

- Index 0, gaana 7 andar: `cnt = {7: 1}`, `distinct = 1`. Window bhari nahi.
- Index 1, gaana 3 andar: `cnt = {7: 1, 3: 1}`, `distinct = 2`. Bhari nahi.
- Index 2, gaana 7 andar: uski ginti 1 → 2, naya nahi: `cnt = {7: 2, 3: 1}`, `distinct = 2`. Bhari nahi.
- Index 3, gaana 5 andar: naya, `distinct = 3`. Window pehli baar bhari (`i = k - 1 = 3`): slot 0 se 3 me 3 alag gaane. **Gino: 1.**
- Index 4, gaana 5 andar (ginti 1 → 2, naya nahi). Index 0 ka gaana, ek 7, bahar: ginti 2 → 1, abhi bhi andar. `distinct = 3`. Slot 1 se 4. **Ginti: 2.**
- Index 5, gaana 3 andar (1 → 2). Index 1 ka gaana, ek 3, bahar (2 → 1). `distinct = 3`. Slot 2 se 5. **Ginti: 3.**
- Index 6, gaana 3 andar (2 → 3). Index 2 ka gaana, ek 7, bahar: ginti 1 → 0. **Gaana 7 window chhod chuka hai: use erase karo**, `distinct = 2`. Slot 3 se 6 me 2 alag gaane. Nahi gina. Abhi bhi 3.
- Index 7, gaana 9 andar: naya, `distinct = 3`. Index 3 ka gaana, ek 5, bahar (2 → 1). Slot 4 se 7. **Ginti: 4.**

Jawab 4 hai, aur humne har gaane ko theek 2 baar chhua: ek baar jab wo aaya, ek baar jab wo gaya.

Observations:

- **Alag ginti sirf 2 palon me badalti hai.** Ye tab badhti hai jab kisi gaane ki ginti 0 se 1 jaati hai (naya gaana aaya), aur tab ghatti hai jab koi ginti 1 se 0 jaati hai (aakhri copy gayi). Baaki har +1 ya -1 use nahi chhoota.
- **Window `i = k - 1` se bhari hai.** Usse pehle andar `k` se kam gaane hain aur kuch check nahi hota. `i = k` se har step `a[i]` jodta hai aur `a[i - k]` hataata hai.
- **Bhari window ki ginti ke liye 1 step ke andar order maayne nahi rakhta.** Chahe naya gaana pehle jodo ya purana pehle hatao, dono ke baad window me theek index `i - k + 1` se `i` hain.
- **Map ka size tabhi distinct count hai jab mari hui keys hataayi jaayein.** Count 0 wali key ek aisa gaana hai jo ab window me nahi, par wo phir bhi `size()` me 1 jodti hai.

**Pehle ek galat mod.** Pehla natural program ek map aur uska size use karta hai, jo sahi hai, par ek line bhool jaata hai: jab nikalne wale gaane ki ginti 0 ho jaaye, key rakh li jaati hai. Example 2 par start 2 ke baad map `{5: 0, 6: 2}` rakhta hai, to `size()` 2 hai, aur slot `6 6` nahi ginta. **Par ye galat jawab deta hai!** Wo program 1 print karta hai, aur jawab 3 hai. **Seekh: frequency map me "count 0" aur "maujood nahi" ek hi cheez honi chahiye. Key ko usi pal erase karo jab uski ginti 0 ho (C++ `erase`, Java `remove`, Python `del`), ya apna `distinct` counter rakho jo sirf 0 → 1 aur 1 → 0 par hile.**

**Doosra galat mod.** Kisi ko variable-size windows ki ek trick yaad aati hai aur wo `if distinct <= d: good += 1` likhta hai. Example 3 par har slot me 1 alag gaana hai, `1 ≤ 3`, to wo 3 slots ginta hai. **Par ye galat jawab deta hai!** Jawab 0 hai. **Seekh: statement ki comparison shabd dar shabd padho. "Theek" ka matlab `==` hai. "Zyada se zyada" wala roop ek alag problem ka hai, jahan windows badh aur ghat sakti hain.**

**Teesra galat mod, indexes ke baare me.** Ek program window ko `if (i >= k)` block ke andar check karta hai, `a[i - k]` hataane ke theek baad. Ye saaf dikhta hai, par pehli bhari window `i = k - 1` par khatam hoti hai, kuch bhi hataane se pehle. Example 4 par, `k = n = 5`, loop kabhi `i = 5` tak nahi pahunchta, aur program 0 print karta hai. **Par ye galat jawab deta hai!** Jawab 1 hai. **Seekh: `n - k + 1` windows hain, jo `i = k - 1, k, ..., n - 1` par khatam hoti hain. Unhe apne alag `if (i >= k - 1)` me check karo, hataane wale step ke baad.**

### Brute force

Seedha tareeka: har slot ke liye uske gaane ek naye set me daalo aur size ko `d` se milao.

```
good = 0
for s = 0 .. n - k:
    songs = empty set
    for j = s .. s + k - 1:
        add a[j] to songs
    if size(songs) == d: good += 1
print good
```

Ye saaf taur par sahi hai: har slot ko akele, shuru se dekha jaata hai, to ek slot se agle me kuch nahi rista.

Kitna slow hai? `n - k + 1` slots hain aur har ek `k` insertions leta hai, to kul `(n - k + 1) · k`. Ye sabse bada tab hai jab `k` lagbhag `n / 2` ho: `n = 2 · 10^5` aur `k = 10^5` ke saath ye ek hash set me lagbhag `10^10` insertions hain, aur C++ version 1 second ki limit ke saamne 5 seconds se zyada chalta hai. Chhote `k` ke saath ye tez hota, isiliye bade hidden tests `n / 2` ke paas `k` use karte hain. Chhote tests ke checker ke roop me ye theek hai.

Barbaadi kahan hai? Slot `s` aur slot `s + 1` `k - 1` gaane share karte hain, phir bhi brute force set phenk kar dobara banata hai. Sirf 1 gaana gaya aur 1 gaana aaya.

### Optimal

1 window slide karo aur jo andar hai uski frequency table rakho.

**State.** `cnt[x]` = gaana `x` window ke andar kitni baar bajta hai, aur `distinct` = kitne gaanon ka `cnt[x] > 0` hai.

**Step `i` (0 se `n - 1` tak):**

1. **Gaana `a[i]` andar aata hai.** Agar `cnt[a[i]]` 0 tha, to ye naya gaana hai: `distinct += 1`. Phir `cnt[a[i]] += 1`.
2. **Agar `i ≥ k`, to gaana `a[i - k]` bahar jaata hai.** `cnt[a[i - k]] -= 1`. Agar ye 0 ho gaya, to aakhri copy chali gayi: `distinct -= 1`, aur map me key erase karo.
3. **Agar `i ≥ k - 1`, to window bhari hai.** Ye `i - k + 1` se `i` tak ka slot hai. Agar `distinct == d`, to jawab me 1 jodo.

Chalo Example 2 chalaate hain, `a = 5 5 6 6 6 5`, `k = 2`, `d = 1`:

| i | andar | bahar | baad me cnt | distinct | slot | ginta? |
|---|---|---|---|---|---|---|
| 0 | 5 | - | {5: 1} | 1 | bhara nahi | - |
| 1 | 5 | - | {5: 2} | 1 | 0 se 1 | haan, 1 |
| 2 | 6 | 5 | {5: 1, 6: 1} | 2 | 1 se 2 | nahi |
| 3 | 6 | 5 | {6: 2} | 1 | 2 se 3 | haan, 2 |
| 4 | 6 | 6 | {6: 2} | 1 | 3 se 4 | haan, 3 |
| 5 | 5 | 6 | {6: 1, 5: 1} | 2 | 4 se 5 | nahi |

`i = 3` par 5 ki ginti 1 → 0 jaati hai aur key erase hoti hai, to map sach me `{6: 2}` hai aur uska size 1 hai. `i = 4` par same gaana aata bhi hai aur jaata bhi: uski ginti upar-neeche hoti hai aur `distinct` nahi hilta. Jawab 3 hai.

**Map ya array?** Ids `10^9` tak jaati hain, to `cnt` id se index hone wala seedha array nahi ho sakta. 2 achhe tareeke hain:

- **Ek hash map** (C++ me `unordered_map`, Java me `HashMap`, Python me `dict`). Aasaan, har step expected O(1). Java me, agar `size()` use karte ho to 0 par `remove(key)` yaad rakho.
- **Compression, phir array.** Ids copy karo, sort karo, duplicates hatao; phir har id ko us sorted list me uski position se badlo, binary search se. Ab har id 0 se `m - 1` tak ka number hai, jahan `m ≤ n` alag gaanon ki ginti hai, aur `cnt` size `m` ka ek `vector<int>` hai. Iski keemat ek baar O(n log n) hai, aur phir har step seedha array access hai, jo hashing se tez hai. Array me "erase" nahi hota, to `distinct` counter khud rakho.

> **Note:** C++ me `map` ya `unordered_map` par `cnt[x]` key `x` ko value 0 ke saath bana deta hai agar wo nahi hai. Sirf `if (cnt[x] == 0)` poochhna bhi ek key jod deta hai! Agar `size()` tumhara distinct count hai, to ye wahi bug hai jo kabhi erase na karna. Poochhne ke liye `cnt.count(x)` ya `cnt.find(x)` use karo, ya alag `distinct` counter.

**C++.**

```cpp
// a[i] already compressed to 0..m-1
vector<int> cnt(m, 0);
int distinct = 0;
long long good = 0;
for (int i = 0; i < n; i++) {
    if (cnt[a[i]] == 0) distinct++;          // song i comes in
    cnt[a[i]]++;
    if (i >= k) {
        cnt[a[i - k]]--;                     // song i - k goes out
        if (cnt[a[i - k]] == 0) distinct--;
    }
    if (i >= k - 1 && distinct == d) good++;
}
```

Is loop se pehle compression 4 lines ka hai: `a` ko `ids` me copy karo, `sort`, `erase(unique(...))`, aur `a[i] = lower_bound(...) - ids.begin()`. Poora program neeche tabs me hai.

**Java.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
long good = 0;
for (int i = 0; i < n; i++) {
    cnt.merge(a[i], 1, Integer::sum);        // song i comes in
    if (i >= k) {
        int y = a[i - k];                    // song i - k goes out
        int c = cnt.get(y) - 1;
        if (c == 0) cnt.remove(y);
        else cnt.put(y, c);
    }
    if (i >= k - 1 && cnt.size() == d) good++;
}
```

Yahan map ka size hi distinct count hai, to `remove` optional nahi hai. `merge(a[i], 1, Integer::sum)` 1 jodta hai, ya key nayi ho to 1 rakhta hai. Java bhi compress karke `int[]` use kar sakta hai, jo `Integer` objects ki boxing bachata hai; 2 · 10^5 gaanon par map kaafi tez hai.

**Ye sahi kyun hai?** Step `i` ke baad window me theek index `max(0, i - k + 1)` se `i` tak ke gaane hain: har index ek baar juda jab `i` us tak pahuncha, aur ek baar hata jab `i` us plus `k` tak pahuncha. To `cnt[x]` theek utni baar hai jitni baar `x` us range me bajta hai. `distinct` theek tab +1 badalta hai jab koi `cnt[x]` positive banta hai aur theek tab -1 jab koi 0 banta hai, to ye hamesha un `x` ki ginti ke barabar hai jinka `cnt[x] > 0` hai, yaani alag gaanon ki ginti. Step 3 har `i` ke liye `k - 1` se `n - 1` tak ek baar chalta hai, yaani `n - k + 1` slots me se har ek ke liye ek baar, aur use theek tab ginta hai jab usme `d` alag gaane hon.

**Theek banaam zyada se zyada.** Jin problems me window ka size azaad hai (jaise "theek `d` alag values wale subarrays gino"), wahan ek classic trick `exactly(d) = atMost(d) - atMost(d - 1)` hai, kyunki "zyada se zyada" windows 2 pointers se gini ja sakti hain. Fixed `k` ke saath iski zaroorat nahi: har window dekhi jaati hai, aur hum seedhe `== d` test kar sakte hain. Ye jaanna kaam ka hai ki kaunsa tool kis problem ka hai, taaki "zyada se zyada" ki aadat galat problem me na ghuse.

**Complexity ke dabbe.** Brute force O(n · k) hai. Behtar kya ho sakta hai? Slide ka har step O(1) kaam karta hai (hash map ke saath expected, compressed array ke saath theek), to slide ke liye O(n). Compression ek baar O(n log n) sort jodta hai. Hum O(n) se neeche nahi ja sakte, kyunki har gaana padhna hi padta hai.

## Code likho

Agar 3 steps aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `distinct` sirf tab badhta hai jab koi ginti 0 → 1 jaaye, aur sirf tab ghatta hai jab koi ginti 1 → 0 jaaye?
- Agar map ka size use karte ho, to kya ginti 0 hote hi key erase hoti hai?
- C++ me, kya tum map par `x` ke baare me sirf poochhne ke liye `cnt[x]` se bachte ho?
- Kya hataana sirf tab hota hai jab `i ≥ k`, taaki tum kabhi `a[-1]` na padho?
- Kya check apne alag `if (i >= k - 1)` me hai, taaki `i = k - 1` wali pehli window gini jaaye?
- Kya comparison `== d` hai, `<= d` nahi?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 gaane aur lagbhag 800 KB tak input hai, to C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath). Output 1 number hai.

**Brute force ke saath test karo.** `n` 12 tak, ids 1 se 4 tak aur har legal `k` aur `d` ke saath stress test har galat mod jaldi pakad leta hai. Yahan chhoti id range maayne rakhti hai: ids 1 se 1000 aur `n = 12` ke saath lagbhag har slot poora alag hota hai aur bugs chhup jaate hain. Ids 1 se 4 ke saath gaane baar-baar jaate aur aate hain, to bhoola hua `remove` pehli kuch koshishon me dikh jaata hai. `d` bhi random rakho, taaki "zyada se zyada" aur "theek" alag ginti dein.

**Bade tests me `n / 2` ke paas `k` kyun.** Brute force ki keemat `(n - k + 1) · k` hai. `k = 10` ke liye ye sirf `2 · 10^6` hai, aaraam se tez. `k = 10^5` ke liye ye `10^10` hai. Jis test suite me sirf chhota `k` hota wo slow hal ko pass hone deta, isliye bade hidden tests `6 · 10^4` aur `10^5` ke beech `k` use karte hain.

[[code-tabs]]

C++ version ids compress karta hai aur phir `vector<int>` aur apne `distinct` counter ke saath slide karta hai. Java version `HashMap` ke saath slide karta hai aur `size()` use karta hai, 0 par `remove` ke saath. C version `qsort` aur haath se likhe binary search se compress karta hai. JavaScript `Map` aur 0 par `delete` use karta hai; uski ids seedhe numbers hain, jo `10^9` tak theek hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Map dekho: ye har step par badalta hai, par keys ki ginti sirf tab badalti hai jab koi gaana pehli baar aaye ya uski aakhri copy jaaye.

[[visual:exact-d-dry-run]]

Pehle 3 bhare slots me se har ek me 3 alag gaane hain. Index 6 par aakhri 7 nikalta hai, uski key erase hoti hai aur 3 se 6 wale slot me sirf 2 gaane bachte hain. Gaana 9 index 7 par aata hai aur ginti wapas 3 ho jaati hai. Jawab 4 hai.

**Time complexity:** slide ke liye O(n) (har hash map operation expected O(1), ya har array access theek O(1)), plus agar compress karo to ek baar O(n log n). `n = 2 · 10^5` ke liye ye kuch million seedhe steps hain, brute force ke `10^10` tak ke saamne.

**Space complexity:** gaanon ke liye O(n) aur counts ke liye O(min(n, alag ids ki ginti)). Compression ke saath ye size `m` ka 1 array hai.

Dilchasp observations:

- **2 ghatnaayein distinct count hilaati hain.** 0 → 1 aur 1 → 0. Ginti ka har aur badlaav use dikhta hi nahi.
- **Har gaana 2 baar chhua jaata hai.** Ek baar andar, ek baar bahar. Isiliye kul kaam O(n) hai, `k` kitna bhi bada ho.
- **Map ka size tabhi imaandaar hai jab mari hui keys erase hon.** Aur C++ me `cnt[x]` padhna bhi mari hui key bana sakta hai.
- **Compression map ko array bana deta hai.** Same jawab, chhota constant, aur ye tab chalta hai jab saari values pehle se pata hon.
- **Fixed windows ko `==` chahiye; "zyada se zyada" azaad size wali windows ka hai.**

Humne kaise test kiya:

- Brute force ne, har slot ke liye set banakar, har chhota test check kiya.
- Sample 2, ek edge test jahan gaana 4 hamesha ke liye chala jaata hai, aur `fade` tests (pehla aadha aur doosra aadha alag gaane use karte hain) wo map pakadte hain jo kabhi keys erase nahi karta.
- Sample 3 aur wo tests jahan `d` har slot ki ginti se upar hai "zyada se zyada `d`" pakadte hain.
- Sample 1, `k = n` wale tests aur Example 4 pehli window check karte hain, jo sirf `i ≥ k` par check karna pakadta hai.
- `10^9` tak ki ids check karti hain ki koi id ko seedhe array index ki tarah use na kare.
- `6 · 10^4` aur `10^5` ke beech `k` ke saath 2 · 10^5 gaane har slot ki dobara ginti pakadte hain.

Aam galtiyan:

- Ginti 0 par key kabhi na hataana, to `size()` badhta rehta hai.
- C++ me map par `cnt[x] == 0` poochhna, jo `x` ko daal deta hai.
- `distinct == d` ki jagah `distinct <= d` ginna.
- Window ko sirf `i ≥ k` par check karna, jo pehla slot chhod deta hai.
- `10^9` tak ki ids ke saath id se hi index hone wala seedha array.
- Har slot ke liye set dobara banana, O(n · k).

Is chapter ki related problems: `window-all-distinct-count` (khaas case `d = k`: bina repeat wale slots gino), `window-most-common-changes` (wahi sliding counts, par keys ki ginti ki jagah sabse badi ginti track karna) aur `vowel-rich-window` (1 tarah ke item ki sliding ginti).

Interview follow-ups:

- **Agar `d` fixed na ho, aur har slot ka distinct count print karna ho?** Compare karne ki jagah har bhari window par `distinct` print karo. Slide wahi hai.
- **Agar slot ki lambai azaad ho, aur kisi bhi lambai ke subarrays ginne hon jinme theek `d` alag gaane hon?** "Zyada se zyada `d`" ke liye 2 pointers use karo aur `atMost(d) - atMost(d - 1)` lo.
- **Agar bahut sawaal hon, har ek ka apna `k` aur `d`?** Har alag `k` ke liye ek baar slide karo aur histogram banao: `how many slots have j different songs`. Phir us `k` ka har sawaal 1 lookup hai.
- **Agar playlist me gaane judte rahein, aur har naye gaane ke baad sirf aakhri slot ka jawab dena ho?** Ye wahi slide hai, online chalaayi gayi: har naya gaana step `i` hai.
- **Agar ids chhoti hon, maan lo zyada se zyada 26 letters?** Seedhe `int[26]` use karo, na map na compression. Ye lesson ki anagram-window wali setting hai.

**Revision card:** 1 window slide karo; `cnt[a[i]]++` (naya gaana agar 0 tha), aur `i ≥ k` ke liye `cnt[a[i - k]]--` (gaana gaya agar 0 ho: erase ya `distinct--`); `i ≥ k - 1` ke liye use gino jab `distinct == d`; O(n); bina erase kiye `size()` par kabhi bharosa mat karo.

**Frequency map "kitne alag" ka sach tabhi batata hai jab count 0 ka matlab ho ki key chali gayi: 0 par erase karo, har baar.**
