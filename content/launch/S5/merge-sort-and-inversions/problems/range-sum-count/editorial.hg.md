## Samasya

**`n` dinon ka munafa `a[1..n]` (kuch negative) aur do seemaayein `L ≤ R` di hain. Lagaataar dinon ke un stretches ko gino jinka total `L` aur `R` ke beech hai, dono sire shaamil. `n` `2 · 10^5` tak ho sakta hai.**

```text
Input          Output
4 1 4          7
3 -1 4 -2
```

10 stretches ke totals 3, 2, 6, 4, -1, 3, 1, 4, 2 aur -2 hain. Inme se saat `[1, 4]` me aate hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhenge, to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sab kuch badal dete hain: "kya munafa negative ho sakta hai?" aur "`n` kitna bada hai?". Pehla sawaal aasan sliding window ko khatam karta hai, doosra double loop ko.

Statement ko uske **key hisson** me todte hain:

- Ek stretch **lagaataar ek ya zyada din** hai, `l..r`. Khaali stretch nahi gina jaata.
- Uska total seedha jod hai, aur munafe **negative**, zero ya positive ho sakte hain.
- Stretch tab gina jaata hai jab **`L ≤ total ≤ R`**. Dono sire shaamil hain: jo total theek `L` ke barabar hai, wo bhi gina jaata hai.
- Hum print karte hain ki **kitne** stretches gine gaye, ye nahi ki kaunse.
- `n` **`2 · 10^5`** tak jaata hai.

Koi bhi logic se pehle, un functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
long long sortCount(vector<long long>& p, int lo, int hi, long long L, long long R) {
    // sort p[lo..hi] with merge sort
    // return the number of pairs i < j inside p[lo..hi] with L <= p[j] - p[i] <= R
}

long long countRangeSums(const vector<long long>& a, long long L, long long R) {
    // build the prefix sums p[0..n], then return sortCount(p, 0, n, L, R)
}
```

Abhi har line nahi pata. Par itna pata hai ki jawab **prefix sums ke pairs** ki ginti hai, aur ginti merge sort karega. Baaki editorial samjhaata hai ki ye kyun chalta hai.

### Input ke baare me sawaal

- Kya munafa negative ho sakta hai? **Haan.**
- Kya zero ho sakta hai? **Haan.**
- Ek munafa kitna bada? **Size me `10^9` tak.**
- Ek total kitna bada ho sakta hai? **Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak.** Ye `int` se bahut aage hai.
- Kya `L` negative ho sakta hai? **Haan**, aur `R` bhi.
- Kya `L` aur `R` barabar ho sakte hain? **Haan.** Tab sirf wahi totals gine jaate hain jo theek `L` ke barabar hain.

### Tareeke ke baare me sawaal

- Kya same dinon wale do stretches ek hi baar gine jaate hain? **Haan.** Stretch apne pehle aur aakhri din se tay hota hai.
- Kya same total wale do alag stretches dono gine jaate hain? **Haan.** Hum stretches ginte hain, totals nahi.
- Kya merge sort hi use karna hai? **Statement yahi maangta hai**, aur ye is chapter ka auzaar hai. Doosre auzaar bhi hain (ek baad ke chapter me), par koi isse aasan nahi.
- Kya array badal sakte hain? **Haan.** Hum prefix sums ki copy sort karte hain, to caller ki zaroorat ki koi cheez nahi khoti.

### Output ke baare me sawaal

- Jawab kitna bada? Kul `n(n + 1) / 2` stretches hain. `n = 2 · 10^5` par ye **`20000100000`** hai, `2147483647` se aage. To jawab ko bhi **64 bits** chahiye.
- Agar kuch na gine to? **0** print karo.

> **Note:** Yahan do alag cheezein overflow hoti hain: totals (`2 · 10^14` tak) aur ginti (lagbhag `2 · 10^10` tak). Types chunne se pehle dono jaancho. Sirf ek theek karne par bhi bade tests par galat jawab aate hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1, L = 5, R = 5, a = [5]      ->  1
```

**Kyun ye example?** Ye sabse chhota case hai. Ek stretch, total 5, theek dono siron par. Ye yaad dilata hai ki sire shaamil hain.

```text
n = 6, L = 0, R = 0, a = [0, 0, 0, 0, 0, 0]   ->  21
```

**Kyun ye example?** Har stretch ka total 0 hai, to har stretch gina jaata hai: `6 · 7 / 2 = 21`. Sabse bade mumkin jawab ki shakal yahi hai. `n = 2 · 10^5` par ye `20000100000` ban jaata hai.

```text
n = 4, L = 10, R = 10, a = [10, -1, -2, 3]    ->  2
```

**Kyun ye example?** Do steady stretches `[10]` aur `[10, -1, -2, 3]` hain, aur **dono din 1 se shuru hote hain**. Jo tareeka pehle din se shuru hone wale stretches bhool jaata hai, wo yahan 0 print karta hai. Saath hi total neeche jaakar wapas upar aata hai, jo sirf negative numbers ke saath mumkin hai.

Pehle sample ko apna main example chunte hain: `a = [3, -1, 4, -2]`, `L = 1`, `R = 4`. Isme negative numbers hain, theek dono siron par totals hain (1 aur 4), range ke dono taraf bahar ke totals hain (6 aur -2), aur ye itna chhota hai ki dimaag me aa jaaye.

Saare das stretches likhte hain, index 0 se shuru karke jaise code dekhta hai (din 1 `a[0]` hai):

```text
start day 1:  [3] = 3 yes   [3,-1] = 2 yes   [3,-1,4] = 6 no   [3,-1,4,-2] = 4 yes
start day 2:  [-1] = -1 no  [-1,4] = 3 yes   [-1,4,-2] = 1 yes
start day 3:  [4] = 4 yes   [4,-2] = 2 yes
start day 4:  [-2] = -2 no
count = 7
```

Kuch observations:

- **Har stretch gina jaana chahiye, par unki list banana zaroori nahi.** Jawab `2 · 10^10` ho sakta hai; jo tareeka har gine gaye stretch ko ek baar chhoota hai, wo pehle hi bahut dheema hai.
- **Totals monotone nahi hain.** Munafe negative ho sakte hain, isliye lamba stretch chhota total de sakta hai. `[3, -1]` 2 hai par `[3]` 3 hai.
- **Total do prefix sums ka antar hai.** Ye hum prefix sums wale chapter se jaante hain. Chalo isko use karte hain.

### Brute force

Pehla idea statement ke peeche chalta hai: har shuruaati din ke liye right chalo aur running total rakho.

```python
count = 0
for l in range(n):
    s = 0
    for r in range(l, n):
        s += a[r]
        if L <= s <= R:
            count += 1
```

Running total `s` ki wajah se har stretch `O(1)` ka hai, to poora kaam **`O(n^2)`** hai: `n(n + 1) / 2` stretches. `n = 2 · 10^5` par ye lagbhag `2 · 10^10` kadam hain. C++ me lagbhag `10^9` simple kadam per second par ye 20 second hain; Python me ghante.

Behtar kya hoga? Jaane-pehchaane complexity ke dabbe dekhte hain:

- **`O(n log n)`**: sorting, ya aisa divide and conquer jiska har level `O(n)` ka ho.
- **`O(n)`**: ek pass, har kadam par `O(1)` kaam, jaise sliding window ya hash map.
- **`O(log n)`**: kisi sorted cheez par binary search.

Pehle `O(n)` wala dabba aazmaate hain. **Sliding window** "total zyada se zyada `R` wale stretches gino" ke liye tabhi chalta hai jab saare munafe positive hon: tab window badhane se total sirf badhta hai, aur chhota karne se sirf ghatta hai, to dono sire ek hi taraf chalte hain. Yahan munafe negative ho sakte hain. `[3, -1, 4]` lo: window `[3]` ka total 3 hai, `-1` jodne se chhota hota hai, `4` jodne se bada. Chalne ki koi ek disha nahi hai, to window ka idea toot jaata hai.

**Seekh: array par two pointers ko monotone total chahiye. Negative values ke saath, chalne ka koi doosra kram dhoondho.**

Hash map total **theek** `k` wale stretches `O(n)` me ginta hai: har `p[j]` ke liye dekho kitne pichhle prefix sums `p[j] − k` ke barabar hain. Par hamari shart totals ki ek **range** hai, `[L, R]`, aur range me `10^15` alag values aa sakti hain. Map jaldi se ye nahi bata sakta ki "kitni pichhli values do numbers ke beech hain". To map ka idea bhi toot jaata hai.

### Optimal

Samasya ko prefix sums se dobara likhte hain. Maan lo

```text
p[0] = 0
p[r] = a[1] + a[2] + ... + a[r]
```

To stretch `l..r` ka total `p[r] − p[l − 1]` hai. `i = l − 1` aur `j = r` likho. Jab `l` `1..r` par chalta hai, `i` `0..j − 1` par chalta hai. To:

**Jawab un pairs `i < j` (`p` ki positions, 0 se `n` tak) ki ginti hai jinme `L ≤ p[j] − p[i] ≤ R`.**

Hamare sample ke liye:

```text
a = [3, -1, 4, -2]
p = [0, 3, 2, 6, 4]      (positions 0 to 4)
```

Jaise pair `(i, j) = (1, 3)` hai `p[3] − p[1] = 6 − 3 = 3`: ye din 2 aur 3 ka stretch hai, `[-1, 4]`, total 3. Theek.

Is roop ko dhyaan se dekho. **Ye bilkul inversion count jaisi shakal hai.** Inversion ek pair `i < j` hai jisme `p[i] > p[j]`, yaani `p[j] − p[i] < 0`. Yahan hume `p[j] − p[i]` `[L, R]` ke andar chahiye. Inversions khaas case `L = −∞`, `R = −1` hain. To is chapter ka auzaar, merge sort ke dauraan pairs ginna, chalna chahiye, bas cross pairs ke liye naya niyam.

Yaad karte hain ki merge sort pairs `i < j` gin hi kyun paata hai. `sortCount(p, lo, hi)` `p[lo..hi]` ko `mid` par kaatta hai. Range ke andar har pair `i < j` teen me se ek kism ka hai:

- dono left half me: left half wali call inhe ginti hai (hum us par bharosa karte hain);
- dono right half me: right half wali call inhe ginti hai (hum us par bharosa karte hain);
- **cross pairs**: `i` left half me, `j` right half me. Combine wala kadam inhe ginta hai.

Dono calls lautne ke baad dono aadhe **sorted** hain. Sorting ne values ko har half ke andar idhar-udhar kiya, par kabhi kisi value ko ek half se doosre me nahi bheja. Har left value har right value se pehle ki position se aayi thi. To cross pairs ke liye "`i < j`" **kisi bhi** left value aur **kisi bhi** right value ke liye apne aap sach hai. Hum cross pairs sirf values dekh kar gin sakte hain, aur values ab sorted hain. Poori chaal yahi hai.

> **Note:** Asli munafe `a` ko sort karne se stretches barbaad ho jaate, kyunki stretch ko lagaataar din chahiye. Hum uski jagah prefix sums sort karte hain, aur merge sort ka tree yaad rakhta hai ki har value kis taraf se aayi. Hume bas itna hi kram chahiye.

Ab naya hissa: **cross pairs kaise ginein**. Ek right value `p[j]` tay karo. Ek left value `p[i]` achha pair tab banati hai jab

```text
L <= p[j] - p[i] <= R
p[j] - R <= p[i] <= p[j] - L
```

To achhi left values **values ki ek window** banati hain, `[p[j] − R, p[j] − L]`. Left half sorted hai, isliye achhi left values positions ke **ek block** me baithti hain. Block ko `p[first..past − 1]` kaho, jahan

- `first` = pehli left position jisme `p[i] ≥ p[j] − R`,
- `past` = pehli left position jisme `p[i] > p[j] − L`.

Achhi left values ki ginti `past − first` hai.

Ab `j` ko right half me left se right chalao. Right half bhi sorted hai, to `p[j]` sirf badhta hai. Tab window ke dono sire, `p[j] − R` aur `p[j] − L`, sirf badhte hain. To **`first` aur `past` sirf right khiskte hain**. Hum unhe kabhi peeche nahi le jaate. Ek call me `first` zyada se zyada poore left half par chalta hai, `past` bhi, aur `j` poore right half par. Ginti ke liye ye `O(hi − lo + 1)` kaam hai, merge jitna hi.

> **Note:** Inversions me hum merge loop ke andar hi ek comparison se ginte the. Yahan niyam ek window hai, ek comparison nahi, isliye ye merge ke andar fit nahi hota. Hum merge se pehle ek **alag pass** chalate hain, lesson ke `a[i] > 2 · a[j]` wale example jaisa. Pehle gino, phir merge karo.

Isi window ko dekhne ka ek doosra tareeka bhi hai, aur ye apni samajh jaanchne ke liye achha hai. Maan lo `atMost(x)` un pairs ki ginti hai jinme `p[j] − p[i] ≤ x`. To `L ≤ p[j] − p[i] ≤ R` wale pairs theek `atMost(R) − atMost(L − 1)` hain: `R` tak ke saare pairs, minus jo bahut chhote hain. Ek right value ke liye `atMost(R)` un left values ko ginta hai jo `≥ p[j] − R` hain, yaani "`first` se aage sab kuch", aur `atMost(L − 1)` un left values ko ginta hai jo `≥ p[j] − L + 1` hain, yaani "`past` se aage sab kuch". Antar `past − first` hai. To do pointers asal me do ek-taraf wali ginti hain jo saath-saath chalti hain.

Chalo pseudocode me likhte hain:

```text
sortCount(p, lo, hi):
    if lo >= hi: return 0
    mid = (lo + hi) / 2
    total = sortCount(p, lo, mid) + sortCount(p, mid + 1, hi)
    first = lo, past = lo
    for j in mid + 1 .. hi:
        move first right while first <= mid and p[first] <  p[j] - R
        move past  right while past  <= mid and p[past]  <= p[j] - L
        total += past - first
    merge p[lo..mid] and p[mid + 1..hi] (usual merge, shared buffer)
    return total
```

Ab ise apne sample par haath se chalate hain, `p = [0, 3, 2, 6, 4]`, `L = 1`, `R = 4`. Right value `v` ki window `[v − 4, v − 1]` hai. Ye ranges ka recursion tree hai:

```text
                 0..4
           0..2         3..4
       0..1    2..2   3..3  4..4
    0..0  1..1
```

Calls neeche se upar khatam hoti hain. Akeli positions base case hain aur 0 lautati hain.

```text
sortCount(0..1):  left [0], right [3]
    p[j] = 3: window [-1, 2]: left values 0     -> add 1   (pair p0, p1: days 1..1 = 3)
    merge -> [0, 3]                               returns 1
sortCount(0..2):  left [0, 3], right [2]
    p[j] = 2: window [-2, 1]: left values 0     -> add 1   (pair p0, p2: days 1..2 = 2)
    merge -> [0, 2, 3]                            returns 1 + 1 = 2
sortCount(3..4):  left [6], right [4]
    p[j] = 4: window [0, 3]:  no left value     -> add 0   (pair p3, p4: day 4 = -2)
    merge -> [4, 6]                               returns 0
sortCount(0..4):  left [0, 2, 3], right [4, 6]
    p[j] = 4: window [0, 3]:  left values 0, 2, 3 -> add 3
    p[j] = 6: window [2, 5]:  left values 2, 3    -> add 2
    merge -> [0, 2, 3, 4, 6]                      returns 2 + 0 + 5 = 7
```

Jawab 7 hai, jaisa chahiye. Aakhri merge ko asli stretches se milate hain, kyunki values sorted hain aur hisaab khona aasan hai. Left values 0, 2, 3 asal me `p[0]`, `p[2]`, `p[1]` hain. Right value 4 `p[4]` hai. To teen pairs hain din 1..4 (total 4), din 3..4 (total 2) aur din 2..4 (total 1). Right value 6 `p[3]` hai; `p[2] = 2` ke saath ye din 3 hai (total 4), `p[1] = 3` ke saath din 2..3 (total 3). Har ek hamari steady stretches ki list me hai.

Ab run ke pehle hisse ke stack frames, taaki calls neeche jaati aur ginti upar aati dikhe:

```text
sortCount(0..4)    waits for sortCount(0..2)
  sortCount(0..2)    waits for sortCount(0..1)
    sortCount(0..1)    waits for sortCount(0..0)
      sortCount(0..0)    base case, returns 0
    sortCount(0..1)    now waits for sortCount(1..1)
      sortCount(1..1)    base case, returns 0
    sortCount(0..1)    cross pairs 1, merges, returns 1
  sortCount(0..2)    now waits for sortCount(2..2)
    sortCount(2..2)    base case, returns 0
  sortCount(0..2)    cross pairs 1, merges, returns 2
sortCount(0..4)    now waits for sortCount(3..4) ...
```

Ab tak ka recap:

1. Prefix sums "`[L, R]` me total wale stretches" ko "`p[j] − p[i]` `[L, R]` me wale pairs `i < j`" me badal dete hain.
2. Merge sort in pairs ko left, right aur cross pairs me baantta hai. Pehli do kism ke liye calls par bharosa karo.
3. Cross pairs me har right value ki achhi left values ki ek window hai, aur window sirf right khiskti hai. Do pointers ek call ke saare cross pairs linear time me ginte hain.

Do pointers ko kabhi peeche jaane ki zaroorat kyun nahi padti? Ye chhota sa proof hai. Sorted kram me do right values lo, `u ≤ v`. Jo bhi left value `u − R` se neeche hai, wo `v − R` se bhi neeche hai, kyunki `u − R ≤ v − R`. To `first` ne `u` ke liye jo bhi left value chhodi, wo `v` ke liye bhi chhodni hi padegi. Yahi baat `past` par `u − L ≤ v − L` se lagti hai. Aur `past` kabhi `first` se peeche nahi hota: jo left value `first` chhodta hai wo `p[j] − R` se neeche hai, jo zyada se zyada `p[j] − L` hai, to `past` bhi use chhodta hai. To window `[first, past)` hamesha ek asli block hai, kabhi negative size ka nahi, aur poora pass zyada se zyada `(mid − lo + 1) + (mid − lo + 1) + (hi − mid)` pointer kadam leta hai.

Tareeke ko ek baar aur chalate hain, teesre example par: `a = [10, -1, -2, 3]` aur `L = R = 10`. Prefix sums `p = [0, 10, 9, 7, 10]` hain, aur right value `v` ki window ek hi value `[v − 10, v − 10]` hai.

```text
sortCount(0..1):  left [0], right [10]
    p[j] = 10: window [0, 0]:   left value 0   -> add 1   (days 1..1 = 10)
sortCount(0..2):  left [0, 10], right [9]
    p[j] = 9:  window [-1, -1]: nothing        -> add 0
sortCount(3..4):  left [7], right [10]
    p[j] = 10: window [0, 0]:   nothing        -> add 0
sortCount(0..4):  left [0, 9, 10], right [7, 10]
    p[j] = 7:  window [-3, -3]: nothing        -> add 0   (first = past, both at the value 0)
    p[j] = 10: window [0, 0]:   left value 0   -> add 1   (days 1..4 = 10)
total = 2
```

**Kyun ye example?** Dono gine gaye pairs left value 0 use karte hain, jo `p[0]` hai. Ek hi run me dikhta hai ki zero dinon ka prefix sum kis kaam ka hai. Ye size 0 ki window bhi dikhata hai jahan `first` aur `past` ek hi jagah khade hain, jo right value ke kuch na jodne ka aam tareeka hai.

`p[0]` kyun chahiye? Iske bina sabse chhota `i` 1 hai, to `l = i + 1` kam se kam 2 hai, aur **koi stretch din 1 se shuru nahi ho sakta**. Hamare teesre example `[10, -1, -2, 3]` me, `L = R = 10` ke saath, dono steady stretches din 1 se shuru hote hain, aur `p[0]` ke bina code 0 print karta hai. **Seekh: zero dinon ka prefix sum, `p[0] = 0`, ek asli value hai; din 1 se shuru hone wala har stretch ise use karta hai.**

Ek galat raasta jo dekhne layak hai: learner doosre pointer ke liye `p[past] < p[j] - L` likh deta hai, pehle loop ki copy karke.

```python
while past <= mid and p[past] < p[j] - L:
    past += 1
```

Ab `past` `p[j] − L` ke **barabar** wali pehli value par ruk jaata hai, to wo value window se bahar reh jaati hai. `p[j] − L` ke barabar left value se `p[j] − p[i] = L` theek banta hai: ek stretch jiska total theek `L` hai. Hamare sample me stretch `[-1, 4, -2]` ka total 1 = `L` hai, aur ye code use chhod deta hai; ye 6 print karta hai. **Seekh: band range `[low, high]` ke liye pehla pointer `< low` wali values chhodta hai aur doosra pointer `<= high` wali values. Dono shartein inequality se likho, ek ko doosre se copy mat karo.**

Doosra galat raasta: prefix sums ko `int` me rakhna. `10^9` ke 5 dinon ke saath (doosra sample), `p` chalta hai `0, 10^9, 2 · 10^9, 3 · 10^9, ...`, aur `3 · 10^9` pehle hi `2147483647` paar kar jaata hai. `int` me ye ghoom kar `-1294967296` ban jaata hai, ek negative number. Ab sorted kram galat, windows galat, aur ginti galat. **Seekh: prefix sum `n` tak values ka total hai; uske type me sabse badi value ka `n` guna aana chahiye.**

Recursion kitni gehri hai? Har call range ko aadha karti hai. `p` me zyada se zyada `2 · 10^5 + 1` values hain, to gehraai lagbhag `log2(2 · 10^5) ≈ 18` hai, zyada se zyada 19 frames. Har jagah surakshit, bade stack ya thread ki zaroorat nahi.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `p` ka size `n + 1` hai, `p[0] = 0` ke saath? Haan.
- Kya top call `0..n` ko dhakti hai (`1..n` nahi, `0..n − 1` nahi)? Haan.
- Pehla pointer: chhodo jab tak `p[first] < p[j] − R`. Doosra pointer: chhodo jab tak `p[past] <= p[j] − L`. `L = R = 3` par jaancho, left value 0 aur `p[j] = 3` ke saath: first 0 par rukta hai (`0 < 0` jhooth hai), past usse aage jaata hai (`0 <= 0`). Window size 1. Sahi.
- Kya pointers har call me ek baar `lo` se shuru hote hain, aur har `j` ke liye **nahi**? Haan, warna pass quadratic ho jaata hai.
- Kya merge ek normal merge hai, ek shared buffer ke saath jo ek baar bana? Haan.
- Kya `p`, `L`, `R`, buffer aur har ginti 64-bit hai? Haan.
- Kya `countRangeSums` top call ki ginti lautata hai, kisi global me padi cheez nahi? Haan.

[[code-tabs]]

Dekho code kitna chhota hai. Asli kaam sochne me tha: prefix sums se ek baar dobara likhna, sorted aadhon ke baare me ek observation, aur ek window.

> **Note:** JavaScript me `Number` `2^53` tak, lagbhag `9 · 10^15` tak, exact hai. Hamare prefix sums `2 · 10^14` se neeche rehte hain, `L` aur `R` `10^15` se neeche, aur jawab `2.1 · 10^10` se neeche, to yahan seedhe Numbers exact hain. C++ aur Java me `long long` aur `long` lo.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Har merge ki har right value apni window aur jo wo jodti hai dikhati hai; har merge ke baad sorted range dikhti hai.

[[visual:range-sum-dry-run]]

### Time complexity kya hai?

Har call apni range par teen linear kaam karti hai: window pass (do pointers aur `j` har ek zyada se zyada apne half par chalte hain), merge, aur wapas copy. To recursion tree ka har level `O(n)` ka hai, aur lagbhag `log2 n` levels hain. Time complexity **`O(n log n)`** hai: lagbhag `2 · 10^5 · 18 ≈ 3.6 · 10^6` pointer kadam, double loop ke `2 · 10^10` ke muqable.

Numbers ko saath-saath rakhte hain, taaki faasle ka size saaf dikhe:

```text
n            stretches (double loop)      merge sort steps (about 3 n log2 n)
1000         500500                        about 30000
70000        about 2.45 * 10^9             about 3.4 * 10^6
200000       about 2 * 10^10               about 1.1 * 10^7
```

Double loop `n` ke square ke saath badhta hai; merge sort `n` se thoda tez badhta hai. `n = 7 · 10^4` par double loop C++ me pehle hi seema ke paas hai, aur `2 · 10^5` par bahut aage.

### Space complexity kya hai?

`O(n)`: array `p`, shared buffer, aur `O(log n)` stack frames.

### Dilchasp observations

- Samasya dinon ke stretches ke baare me lagti hai, par prefix sums ke baad ye **numbers ke pairs** ke baare me hai. Kai "subarrays gino" wali samasyaayein "prefix sums ke pairs gino" ban jaati hain.
- Yahan merge sort kaam aata hai, bhale kisi ne sorted list nahi maangi. Hum sirf ginti aasan karne ke liye sort karte hain; sorted `p` aakhir me phenk diya jaata hai.
- Sorted aadhe hume do cheezein dete hain: cross pairs me hamesha `i < j` hota hai, aur kisi value ke achhe saathi ek block banate hain. Sorting ne ek uljhi shart ko window bana diya.
- Inversion count is samasya ka khaas case `L = −∞`, `R = −1` hai (pairs jinme `p[j] − p[i] < 0`). Agar ye samasya hal kar sakte ho, to inversions bhi.
- Do pointers `j` ki disha me hi chalte hain. Isi se pass linear hai. Jo pointer har `j` par reset ho, wo ise phir se quadratic bana dega.

### Aam galtiyan

- `p[0] = 0` bhoolna, ya top call 1 se shuru karna: din 1 se shuru hone wale stretches kho jaate hain.
- Kisi ek window loop me `<` aur `<=` ulat dena: theek `L` (ya theek `R`) wale totals kho jaate hain ya galat jud jaate hain.
- `int` prefix sums ya `int` ginti: dono bade tests par overflow hote hain.
- Har `j` ke liye `first` aur `past` reset karna: sahi, par worst case me `O(n^2)`.
- Inversions ki tarah merge loop ke andar ginna: merge `p[i]` ko `p[j]` se milata hai, par window ko `p[j] − R` aur `p[j] − L` chahiye. Alag pass chalao.
- `p` ki jagah `a` sort karna: stretches barbaad ho jaate hain.
- `a` par sliding window aazmaana: use positive values chahiye, aur yahan wo negative ho sakti hain.

Tez hal par bharosa karne se pehle, use kai chhote random arrays par brute force se milao: alag `n`, negative aur positive values, aur `L`, `R` asli stretches ke totals se chune hue, taaki sire theek lagein. Aisa **stress test** `<` aur `<=` wali chook seconds me pakad leta hai. Random `L` aur `R` shayad hi kabhi kisi total par theek baithein, aur bug chhupa reh jaata.

### Hamare tests kaunse edge cases jaanchte hain

Range ke andar aur bahar ek din, `L = R`, saare zero `L = R = 0` ke saath (har stretch gina jaata hai, `20000100000` tak), sirf negative totals ki ranges, baari-baari munafe, din 1 se shuru hone wale steady stretches, aisi ranges jahan koi total nahi pahunchta (jawab 0), running totals jo `2147483647` paar karte hain, aur `2 · 10^5` dinon ke arrays jahan double loop ka time khatam ho jaata hai.

### Interview follow-ups

- "Agar saare munafe positive hon to?" Tab sliding window chalti hai: total `≤ R` wale stretches gino, total `≤ L − 1` wale ghatao, har ek dinon par two pointers se `O(n)` me.
- "Total theek `k` wale stretches gino?" Prefix sums ka hash map: `O(n)`. Hamara tareeka bhi `L = R = k` ke saath chalta hai.
- "Kya bina recursion ke kar sakte ho?" Haan: bottom-up merge sort. Width 1, 2, 4, ... ke runs merge karo aur har merge se pehle window pass chalao.
- "Agar array badalta rahe aur baar-baar jawab dena ho to?" Tab aisa data structure chahiye jo values judte waqt ek range ki values gine, jaise compressed prefix sums par Fenwick tree. Wo baad ka chapter hai; jab saara data shuru me pata ho, tab merge sort hi auzaar hai.
- "Ginti ki jagah ek steady stretch lautao?" Window pass me jab `past − first > 0` ho, window ki koi bhi left value maujooda `p[j]` ke saath ek steady stretch hai. Din batane ke liye values ke saath asli positions bhi rakho.

**Reflection naye idea ko purane se jodta hai: inversion ek pair `i < j` hai jisme antar `p[j] − p[i]` negative hai, aur yahan humne bas us antar ki seemaayein `[L, R]` par khiska di. Merge sort wali ginti phir bhi chalti hai, kyunki sorted aadhe har cross pair ko kram me rakhte hain aur shart ko ek window bana dete hain.**
