## Samasya

**`n` posts ki oonchaiyan `a[1..n]` kram se aur ek seema `k` (jo negative ho sakti hai) di hai. Un pairs `i < j` ko gino jinme `a[i] − a[j] > k`. `n` `2 · 10^5` tak ho sakta hai.**

```text
Input          Output
5 2            5
7 2 9 3 4
```

Drop pairs hain (7, 2), (7, 3), (7, 4), (9, 3) aur (9, 4): har pehli oonchai baad wali se 2 se zyada upar hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhenge, to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "kya `k` negative ho sakta hai?". Jawab haan hai, aur wahi tay karta hai ki merge sort ginti ka kaunsa roop sahi hai.

Statement ko uske **key hisson** me todte hain:

- Hum **pairs `i < j`** dekhte hain: pehla post pehle aana chahiye. Sample me `(9, 7)` pair nahi hai, kyunki 9 7 ke baad aata hai.
- Niyam **`a[i] − a[j] > k`** hai, strictly bada. Jo antar theek `k` ke barabar hai, wo nahi gina jaata.
- `k` **negative**, zero ya positive ho sakta hai. `k = 0` par niyam `a[i] > a[j]` hai: seedha **inversion**.
- Oonchaiyan negative ho sakti hain, aur barabar oonchaiyan bhi chalti hain.
- Hum print karte hain **kitne** pairs, pairs khud nahi.

Koi bhi logic se pehle, un functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
long long sortCount(vector<long long>& a, int lo, int hi, long long k) {
    // sort a[lo..hi] with merge sort
    // return the number of pairs i < j inside a[lo..hi] with a[i] - a[j] > k
}

long long countDropPairs(vector<long long> a, long long k) {
    return sortCount(a, 0, (int)a.size() - 1, k);
}
```

Abhi har line nahi pata. Par naam hi bata deta hai ki kya karenge: lesson wala inversion count, niyam ko `k` se khiska kar.

### Input ke baare me sawaal

- Kya oonchai negative ho sakti hai? **Haan.**
- Kya do oonchaiyan barabar ho sakti hain? **Haan.**
- Oonchai kitni badi? **Size me `10^9` tak.**
- Kya `k` negative ho sakta hai? **Haan**, `−2 · 10^9` tak.
- `k` kitna bada ho sakta hai? **`2 · 10^9` tak.** Ye abhi bhi 32-bit `int` me aa jaata hai, par `a[j] + k` `10^9 + 2 · 10^9 = 3 · 10^9` tak ja sakta hai, jo nahi aata.
- `n` kitna bada? **`2 · 10^5` tak.**

### Tareeke ke baare me sawaal

- Shabdon me negative `k` ka matlab kya hai? Pair tab bhi gina jaata hai jab baad wala post thoda **ooncha** ho, bas wo `−k` se kam utha ho. `k = −3` par 2 ka uthaan gina jaata hai.
- Kya posts ka kram zaroori hai? **Haan.** `i < j` niyam ka hissa hai, to hum oonchaiyan sort karke ye nahi bhool sakte ki wo kahan thi.
- Kya merge sort hi use karna hai? **Haan, statement yahi maangta hai**, aur yahi auzaar wo kram ki jaankari bachata hai jo hume chahiye.

### Output ke baare me sawaal

- Jawab kitna bada? Zyada se zyada `n(n − 1) / 2`. `n = 2 · 10^5` par ye **`19999900000`** hai, `2147483647` se aage. To ginti ko **64 bits** chahiye.
- Agar koi pair na gine to? **0** print karo.

> **Note:** Yahan teen numbers ke teen alag size hain: oonchai (`int` me aati hai), `a[j] + k` (nahi aata), aur ginti (nahi aati). Code se pehle inhe ek-ek karke likh lena hi us overflow se bachata hai jo sirf ek hidden test par dikhta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 6, k = 0, a = [6, 5, 4, 3, 2, 1]   ->  15
```

**Kyun ye example?** `k = 0` par samasya bilkul lesson wala inversion count hai. Girti list me har pair inverted hai: `6 · 5 / 2 = 15`. Ye batata hai ki nayi samasya me purani samaai hui hai.

```text
n = 4, k = -1, a = [5, 5, 6, 4]        ->  4
```

**Kyun ye example?** `k = −1` par niyam `a[i] − a[j] > −1` ka matlab `a[i] − a[j] ≥ 0` hai, to **barabar oonchaiyan ginti hain**: pair (5, 5) yahan drop pair hai, jabki wo kabhi inversion nahi hota. `k` negative hote hi ties alag bartaav karte hain.

```text
n = 6, k = 3, a = [5, 2, 8, 5, 2, 9]   ->  1
```

**Kyun ye example?** Antar 5 − 2, 5 − 2 aur 8 − 5 sab **theek** 3 hain, aur inme se koi nahi gina jaata, kyunki niyam strict hai. Sirf 8 − 2 = 6 gina jaata hai. Jo tareeka `>` ki jagah `≥` use karta hai, wo yahan 4 print karta hai.

Pehle sample ko apna main example chunte hain: `a = [7, 2, 9, 3, 4]`, `k = 2`. Isme giraavat aur uthaan dono hain, ek aisa pair hai jo chhote `k` par ginta (7 − 4 = 3 ginta hai, 3 − 4 = -1 nahi), aur ye itna chhota hai ki har pair haath se jaancha ja sake.

Index 0 se shuru karke har pair jaanchte hain:

```text
i = 0 (7):  7-2 = 5 yes   7-9 = -2 no   7-3 = 4 yes   7-4 = 3 yes
i = 1 (2):  2-9 = -7 no   2-3 = -1 no   2-4 = -2 no
i = 2 (9):  9-3 = 6 yes   9-4 = 5 yes
i = 3 (3):  3-4 = -1 no
count = 5
```

Kuch observations:

- **Niyam ek pehle item ko ek baad wale item se milata hai.** Ye inversion count ki shakal hai. Iske liye hamare paas auzaar hai: merge sort ke dauraan gino.
- **`a[i] − a[j] > k` wahi hai jo `a[i] > a[j] + k`.** Ek tay baad wale item `a[j]` ke liye, achhe pehle wale items bas wo hain jo ek threshold, `a[j] + k`, se bade hain.
- **Threshold `a[j]` se neeche ho sakta hai** (jab `k < 0`). Tab kuch pehle wale items jo `a[j]` ke barabar hain, ya thode chhote bhi, gine jaate hain.

### Brute force

Pehla idea statement ke peeche chalta hai: saare pairs par do loops.

```python
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] - a[j] > k:
            count += 1
```

Ye sahi aur aasan hai. Ye `n(n − 1) / 2` pairs jaanchta hai, to ye **`O(n^2)`** hai. `n = 2 · 10^5` par lagbhag `2 · 10^10` jaanch: C++ me lagbhag 20 second aur Python me kahin zyada.

Is brute force ko sambhaal kar rakho. Bade tests ke liye ye bahut dheema hai, par itna chhota hai ki lagbhag pakka sahi hai, aur baad me ye tez hal ka referee banta hai: chhote inputs par dono ko ek hi number print karna chahiye. Dheema, seedha hal bekaar mehnat nahi hai; wo chalaak hal ko naapne ka paimaana hai.

Behtar kya hoga? Complexity ke dabbe:

- **`O(n log n)`**: sorting, ya har level par `O(n)` kaam wala divide and conquer.
- **`O(n)`**: hash map ya window ke saath ek pass. Hash map batata hai "x ke barabar kitne", "x se bade kitne" nahi, to yahan madad nahi karta.
- **`O(log n)`** har item par: kisi sorted cheez me binary search.

`O(n log n)` dabbe ke liye ek lalchaata idea: oonchaiyan sort karo, phir har oonchai ke liye binary search se badi wali gino. **Lekin ye galat jawab hai!** Sorting bhool jaati hai ki kaunsa post pehle tha. Sample me 9 `7 + 2` se bada hai, par 9 7 ke **baad** aata hai, to `(9, 7)` pair nahi hai. Seedhi sorting use gin legi.

**Seekh: jab niyam ko "`i` `j` se pehle aata hai" chahiye, to seedha sort wo jaankari mita deta hai. Merge sort alag hai: har call ke andar use pata hai ki kaunse items left half se aaye aur kaunse right se.**

### Optimal

Yaad karte hain ki merge sort inversions kaise ginta hai, aur phir sirf wahi badalte hain jo badalna zaroori hai.

`sortCount(a, lo, hi)` `a[lo..hi]` ko `mid` par kaatta hai. Range ke andar har pair `i < j` teen me se ek kism ka hai:

- dono left half me: left half wali call inhe ginti hai (hum us par bharosa karte hain);
- dono right half me: right half wali call inhe ginti hai (hum us par bharosa karte hain);
- **cross pairs**: `i` left half me, `j` right half me.

Dono calls lautne ke baad dono aadhe **sorted** hain, aur har left item har right item se pehle ki position se aaya tha. To koi bhi left item kisi bhi right item ke saath asli pair `i < j` hai. Hum cross pairs sirf values se gin sakte hain.

Ab ek right item `a[j]` tay karo. Left item `a[i]` tab achha hai jab `a[i] > a[j] + k`. Left half sorted hai, to achhe left items **sabse bade** wale hain: left half ke aakhir me ek block, `a[p..mid]`, jahan

- `p` = pehli left position jisme `a[p] > a[j] + k`.

Achhe left items ki ginti `mid − p + 1` hai (zero jab `p = mid + 1`).

`j` ko right half me left se right chalao. Right half sorted hai, to `a[j]` sirf badhta hai, aur threshold `a[j] + k` bhi. Jo left item ek `a[j]` ke liye bahut chhota tha, wo har agle `a[j]` ke liye bhi bahut chhota hai. To **`p` sirf right khiskta hai**. Ek call me `p` zyada se zyada left half par chalta hai aur `j` right half par: `O(hi − lo + 1)` kadam, merge jitne hi.

> **Note:** Pointer pass merge se **pehle** chalta hai, dono sorted aadhon par, ek alag loop ki tarah. Ye lesson ke `a[i] > 2 · a[j]` wale example jaisa hi pattern hai: jab ginti ka niyam merge ka apna comparison nahi hai, to pehle gino, phir merge karo.

Kya pointer ki jagah binary search use kar sakte hain? Haan, aur pehle version ke liye ye theek hai. Left half sorted hai, to har right item ke liye hum `a[j] + k` se bada pehla left item binary search se dhoondh sakte hain. Isme har right item par `O(log n)` lagta hai, to `m` items ki call `O(m)` ki jagah `O(m log m)` leti hai, aur poora sort `O(n log^2 n)` ban jaata hai: lagbhag `2 · 10^5 · 18 · 18 ≈ 6.5 · 10^7` kadam. Yahan itna tez kaafi hai, par pointer aasan bhi hai aur tez bhi, kyunki wo ek aur baat use karta hai: right half **bhi** sorted hai, to agle `a[j]` ka jawab wahin se shuru hota hai jahan pichhla khatam hua.

Pseudocode:

```text
sortCount(a, lo, hi):
    if lo >= hi: return 0
    mid = (lo + hi) / 2
    total = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi)
    p = lo
    for j in mid + 1 .. hi:
        move p right while p <= mid and a[p] <= a[j] + k
        total += mid - p + 1
    merge a[lo..mid] and a[mid + 1..hi] (usual merge, shared buffer)
    return total
```

Ise apne sample par haath se chalate hain, `a = [7, 2, 9, 3, 4]`, `k = 2`. Ranges ka tree:

```text
                 0..4
           0..2         3..4
       0..1    2..2   3..3  4..4
    0..0  1..1
```

Calls neeche se upar khatam hoti hain; akele items base case hain aur 0 lautate hain.

```text
sortCount(0..1):  left [7], right [2]
    a[j] = 2: threshold 4: p stays at 7          -> add 1   (7, 2)
    merge -> [2, 7]                                returns 1
sortCount(0..2):  left [2, 7], right [9]
    a[j] = 9: threshold 11: p skips 2 and 7      -> add 0
    merge -> [2, 7, 9]                             returns 1
sortCount(3..4):  left [3], right [4]
    a[j] = 4: threshold 6: p skips 3             -> add 0   (3 - 4 is a rise)
    merge -> [3, 4]                                returns 0
sortCount(0..4):  left [2, 7, 9], right [3, 4]
    a[j] = 3: threshold 5: p skips 2, stops at 7 -> add 2   (7, 3) and (9, 3)
    a[j] = 4: threshold 6: p stays at 7          -> add 2   (7, 4) and (9, 4)
    merge -> [2, 3, 4, 7, 9]                       returns 1 + 0 + 4 = 5
```

Jawab 5 hai, wahi paanch pairs jo humne haath se dhoondhe. Aakhri call dekho: jab `a[j]` 3 se 4 hua, `p` ko left se dobara shuru nahi karna pada; wo wahin raha. Poori bachat yahi hai.

Pehle hisse ke stack frames, calls neeche jaati hui aur ginti upar aati hui:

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
  sortCount(0..2)    cross pairs 0, merges, returns 1
sortCount(0..4)    now waits for sortCount(3..4) ...
```

Ab doosra sample, `a = [5, 5, 6, 4]` aur `k = −1`. Threshold `a[j] − 1` hai, `a[j]` se neeche:

```text
sortCount(0..1):  left [5], right [5]
    a[j] = 5: threshold 4: p stays at 5          -> add 1   (5, 5)
sortCount(2..3):  left [6], right [4]
    a[j] = 4: threshold 3: p stays at 6          -> add 1   (6, 4)
sortCount(0..3):  left [5, 5], right [4, 6]
    a[j] = 4: threshold 3: p stays at the first 5 -> add 2   (5, 4) and (5, 4)
    a[j] = 6: threshold 5: p skips both 5s       -> add 0
total = 1 + 1 + 2 + 0 = 4
```

**Kyun ye example?** Pair (5, 5) sabse pehli call me gina jaata hai, jahan dono items **barabar** hain. Inversion count me barabar pair kuch nahi jodta. Yahan 1 jodta hai. Neeche wale galat raaste ke liye is run ko yaad rakhna.

Ek run aur, negative `k` ke saath jahan baad wala post **ooncha** hai aur phir bhi gina jaata hai: `a = [1, 4, 2, 5, 3]` aur `k = −3`. Threshold `a[j] − 3` hai.

```text
sortCount(0..1):  left [1], right [4]
    a[j] = 4: threshold 1: p skips 1             -> add 0   (1 - 4 = -3 is not > -3)
sortCount(0..2):  left [1, 4], right [2]
    a[j] = 2: threshold -1: p stays at 1         -> add 2   (1, 2) and (4, 2)
sortCount(3..4):  left [5], right [3]
    a[j] = 3: threshold 0: p stays at 5          -> add 1   (5, 3)
sortCount(0..4):  left [1, 2, 4], right [3, 5]
    a[j] = 3: threshold 0: p stays at 1          -> add 3   (1, 3), (2, 3), (4, 3)
    a[j] = 5: threshold 2: p skips 1 and 2       -> add 1   (4, 5)
total = 0 + 2 + 1 + 3 + 1 = 7
```

**Kyun ye example?** Pairs (1, 2), (1, 3), (2, 3) aur (4, 5) dekho: har ek me baad wala post **ooncha** hai, 1 ya 2 se, aur har ek gina jaata hai kyunki `k = −3` 3 se kam uthaan ki ijaazat deta hai. Pair (1, 4) theek 3 uthta hai aur nahi gina jaata. Aakhri call me right item 3 left items 1 aur 2 ko ginta hai, jo 3 se **chhote** hain. Koi inversion count unhe kabhi nahi dekhta, aur isiliye alag pass chahiye.

Har kism ke `k` ke liye threshold kahan baithta hai, ye dekhna madad karta hai:

```text
k > 0:   threshold a[j] + k is above a[j]   good left items: bigger than a[j], by more than k
k = 0:   threshold a[j]                     good left items: bigger than a[j] (inversions)
k < 0:   threshold a[j] + k is below a[j]   good left items: also some equal or smaller ones
```

Har drop pair **theek ek baar** kyun gina jaata hai? Poore array me koi bhi pair `i < j` lo. Upar se recursion ke peeche chalo. Jab tak `i` aur `j` ek hi half me girte hain, pair us half ki call me neeche jaata hai. Kisi call me wo pehli baar alag hote hain: `i` left half me aur `j` right half me, kyunki `i < j`. Wo call pair ko cross pair ki tarah ek baar, apne pointer pass me, ginti hai. Usse upar ki koi call use nahi ginti (wahan dono ek hi half me the), aur usse neeche ki koi call dono ko nahi dekhti. To har pair theek ek call me gina jaata hai, aur recursive calls par kiya bharosa sahi saabit hota hai.

Ab tak ka recap:

1. Niyam `a[i] − a[j] > k` hai `a[i] > a[j] + k`: har baad wale item ke liye ek threshold.
2. Merge sort pairs ko left, right aur cross pairs me baantta hai; pehli do kism ke liye calls par bharosa karo.
3. Cross pairs me achhe left items sorted left half ke aakhir me ek block hain, aur uski shuruaat `p` sirf right khiskti hai. Ek pointer ek call ke saare cross pairs linear time me ginta hai, kisi bhi `k` ke liye.

`p` ko kabhi peeche jaane ki zaroorat kyun nahi? Sorted kram me do right items lo, `u ≤ v`. Jis left item me `a[p] ≤ u + k` hai, usme `a[p] ≤ v + k` bhi hai, kyunki `u + k ≤ v + k`. To `u` ke liye chhoda gaya har left item `v` ke liye bhi chhodna padega. Is daleel ne `k` ka chinh kabhi use nahi kiya. **Pointer pass har `k` ke liye sahi hai, negative bhi.**

Ab sabse dilchasp galat raasta. Jo learner inversion count jaanta hai, wo **merge loop ke andar** ginne ki koshish karta hai, us pal jab right item bahar jaata hai:

```python
while i <= mid and j <= hi:
    if a[i] <= a[j]:
        take a[i]
    else:
        # a[i..mid] are still waiting; count those bigger than a[j] + k
        p = max(p, i)
        while p <= mid and a[p] <= a[j] + k:
            p += 1
        total += mid - p + 1
        take a[j]
```

`k ≥ 0` ke liye ye sahi hai. Jab `a[j]` bahar jaata hai, pehle liya gaya har left item zyada se zyada `a[j]` hai, to zyada se zyada `a[j] + k`: unme se koi gin nahi sakta tha. Aur jo right items aakhir me bahar jaate hain, left half khaali hone ke baad, wo har left item se kam se kam barabar hain, to wo bhi kuch nahi ginte.

`k < 0` par ye toot jaata hai. Ise doosre sample par chalao. `0..1` wali call me left 5 aur right 5 barabar hain, to merge **left** 5 pehle leta hai, aur kuch nahi gina jaata. Jab right 5 bahar jaata hai, left half pehle hi khaali hai. Pair (5, 5) kho jaata hai, aur code 4 ki jagah 3 print karta hai. Aam taur par, `a[j] + k < a[i] ≤ a[j]` wale left items ginte hain, par merge unhe `a[j]` se pehle hi bahar bhej chuka hota hai.

**Seekh: merge ke andar ginti sirf un left items ko dekhti hai jo abhi intezaar me hain, yaani jo `a[j]` se bade hain. Agar niyam chhote ya barabar left items bhi maan sakta hai, to poore sorted left half par alag pass chahiye.**

Doosra galat raasta types ka hai. Learner oonchaiyan aur `k` `int` me rakhta hai, kyunki har ek usme aa jaata hai. Par code `a[j] + k` nikaalta hai. `a[j] = 10^9` aur `k = 1.5 · 10^9` par ye `2.5 · 10^9` hai, jo `int` me ghoom kar `-1794967296` ban jaata hai. Ab har left item ke liye `a[p] <= a[j] + k` jhooth hai, `p` kabhi nahi hilta, aur har left item gin liya jaata hai. **Seekh: type me har wo value aani chahiye jo tum nikaalte ho, sirf wo nahi jo padhte ho.**

Teesra galat raasta ek character ka hai: `<=` ki jagah `a[p] < a[j] + k`. Tab `p` `a[j] + k` ke barabar left item par ruk jaata hai, to theek `a[i] − a[j] = k` wala pair gin liya jaata hai. `[5, 2, 8, 5, 2, 9]` par `k = 3` ke saath ye theek 3 antar wale teen pairs jod deta hai, aur 4 print karta hai. **Seekh: niyam ko dhyaan se badlo. `a[i] > a[j] + k` ka matlab hai jab tak `a[p] <= a[j] + k`, chhodte raho.**

Recursion kitni gehri hai? Har call range ko aadha karti hai, to zyada se zyada lagbhag `log2(2 · 10^5) ≈ 18` levels: har language me surakshit.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Base case: 0 ya 1 item ki range 0 lautati hai. Haan.
- Kya `p` har call me ek baar `lo` se shuru hota hai, har `j` par nahi? Haan.
- Pointer ka niyam: chhodo jab tak `a[p] <= a[j] + k`, phir `mid − p + 1` jodo. Jaanch: agar har left item chhoot gaya, to `p = mid + 1` aur hum 0 jodte hain. Haan.
- Kya pass merge se **pehle** hota hai, jab dono aadhe abhi alag hain? Haan.
- Kya `a[j] + k` 64 bits me nikalta hai? C++ aur Java me array `long long` / `long` hai, to haan.
- Kya ginti 64-bit hai? Haan.
- Kya `countDropPairs` copy sort karta hai, taaki caller ke paas asli kram rahe? C++ me vector by value aata hai; Java aur Python me copy banti hai; C me array program ka apna hai aur dobara nahi chahiye.

[[code-tabs]]

Dekho inversion count se badlaav kitna chhota hai: khiske hue threshold ke saath ek alag loop. Sochna is baat me tha ki merge ke andar ginti kyun kaafi nahi.

> **Note:** JavaScript me Numbers `2^53` tak exact hain. Hamari sabse badi values `a[j] + k`, lagbhag `3 · 10^9`, aur ginti, lagbhag `2 · 10^10`, hain, dono bahut neeche. To yahan seedhe Numbers chalte hain; `BigInt` ki zaroorat nahi.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: har merge ka har right item apna threshold aur achhe left items ka block dikhata hai.

[[visual:drop-pairs-dry-run]]

### Time complexity kya hai?

Har call apni range par ek linear pointer pass aur ek linear merge karti hai, to recursion tree ka har level `O(n)` ka hai. Lagbhag `log2 n` levels hain. Time complexity **`O(n log n)`** hai: har pass me lagbhag `2 · 10^5 · 18 ≈ 3.6 · 10^6` kadam, brute force ki `2 · 10^10` pair jaanch ke muqable.

```text
n            pairs (brute force)          merge sort steps (about 2 n log2 n)
1000         499500                        about 20000
70000        about 2.45 * 10^9             about 2.3 * 10^6
200000       about 2 * 10^10               about 7 * 10^6
```

Ek call ke pointer kadam theek-theek ginte hain, taaki pakka ho ki pass linear hai. `m` items ki call me left half me `⌈m / 2⌉` items hain aur right half me `⌊m / 2⌋`. `for` loop har right item par ek baar chalta hai, aur `p` poore loop me har left item par zyada se zyada ek baar hilta hai, kyunki wo kabhi peeche nahi jaata. To pass zyada se zyada `m` kadam plus `⌊m / 2⌋` jaanch leta hai jo `while` loop rokti hain. Merge bhi `m` kadam leta hai. Tree ke ek level par saari calls milkar `n` items rakhti hain, to ek level lagbhag `3n` kadam ka hai, aur lagbhag 18 levels hain.

### Space complexity kya hai?

Array ki copy aur shared buffer ke liye `O(n)`, plus `O(log n)` stack frames.

### Dilchasp observations

- Inversion count `k = 0` wala case hai. `k = −1` par hum `a[i] ≥ a[j]` wale pairs ginte hain; `k = 5` par wo pairs jo 5 se zyada girte hain. Ek tareeka sabko dhak leta hai.
- Merge ke andar ginti sirf isliye chalti hai ki `k ≥ 0` par har achha left item `a[j]` ke bahar jaate waqt abhi intezaar me hota hai. Ye `k` ke baare me sach hai, merge sort ke baare me nahi. Alag pass par aisi koi shart nahi.
- Pointer pass ko sirf do cheezein chahiye: dono aadhe sorted, aur ek threshold jo `a[j]` ke saath badhe. `a[i] > f(a[j])` jaisa koi bhi niyam, badhte `f` ke saath, isi tarah chalta hai, jaise lesson ka `a[i] > 2 · a[j]`.
- Sort ek side effect hai. Kisi ne sorted oonchaiyan nahi maangi; hum isliye sort karte hain ki sorted aadhe cross pairs ginna aasan bana dete hain.
- Ginti sort ke baad dono aadhon ke andar ke kram par nahi tikti, sirf is par ki har item kis half se aaya. Isiliye merge sort ek half ke andar values ko ulat-pulat kar ke bhi sahi ginta hai.
- Overflow aisi value me chhup sakta hai jo input kabhi nahi dikhata. Yahan har input number 32 bits me aata hai; `a[j] + k` nahi.

### Aam galtiyan

- Merge loop ke andar ginna: `k ≥ 0` par sahi, negative `k` par galat.
- `a[j] + k` 32-bit arithmetic me: `3 · 10^9` ke paas ghoom jaata hai.
- Pointer loop me `<=` ki jagah `<`: theek `k` antar wale pairs gin liye jaate hain.
- `int` me ginti: lagbhag `2 · 10^10` tak nahi aati.
- Har `j` ke liye `p` reset karna: sahi par worst case me `O(n^2)`.
- Pehle poora array sort karke phir ginna: kram `i < j` kho jaata hai.
- Galti se niyam `a[j] − a[i] > k` likhna: ye uthaan ginta hai, ulti samasya.

Tez hal par bharosa karne se pehle, use kai chhote random tests par brute force se milao. Negative, zero aur positive `k` lo, kai barabar oonchaiyan, aur `k` ko kisi asli antar `a[i] − a[j]` ke barabar, taaki strict niyam jaancha jaaye. Ye **stress test** merge-ke-andar-ginti wala bug turant pakad leta hai jaise hi `k` negative ho aur ties hon.

### Hamare tests kaunse edge cases jaanchte hain

Ek post (jawab 0), do posts giraavat aur chhote uthaan ke saath, saari oonchaiyan barabar `k = −1` ke saath (har pair, `19999900000` tak) aur `k = 0` ke saath (koi pair nahi), sorted badhti aur girti oonchaiyan, theek `k` ke barabar antar, extreme `k = 2 · 10^9` aur `k = −2 · 10^9` jahan `a[j] + k` 32-bit range se bahar jaata hai, aur `2 · 10^5` posts jahan double loop ka time khatam ho jaata hai.

### Interview follow-ups

- "Uski jagah `a[i] − a[j] < k` wale pairs gino?" Ye saare pairs minus `a[i] − a[j] ≥ k` wale pairs hain, jo `k − 1` ke saath hamari samasya hai: `n(n − 1) / 2 − count(k − 1)`.
- "`|a[i] − a[j]| ≤ k` wale pairs gino?" Ab dono kram maayne rakhte hain: `−k ≤ a[i] − a[j] ≤ k` wale pairs gino, antar ki ek window. Left half par do pointers rakho, range me total wale stretches ki samasya jaisa.
- "Kya bina recursion ke kar sakte ho?" Haan, bottom-up merge sort se: width 1, 2, 4, ... ke runs merge karo aur har merge se pehle pointer pass chalao.
- "Agar oonchaiyan ek-ek karke aayein aur har ek ke baad ginti batani ho to?" Tab aisa structure chahiye jo aate waqt threshold se oopar ki pichhli values gine, jaise compressed values par Fenwick tree. Wo baad ka chapter hai.
- "Drop pairs khud print karo?" Ye lagbhag `2 · 10^10` ho sakte hain, to sab print karna kisi bhi seema me namumkin hai. Par agar kam hon, to pass unhe unki ginti ke anupaat ke time me list kar sakta hai: har right item ke liye block `a[p..mid]` hi uske saathiyon ki list hai. Print karne ke liye values ke saath asli positions rakho.

**Reflection naye idea ko purane se jodta hai: inversion `k = 0` wala case hai, aur merge sort wali ginti kisi bhi `k` ke liye chalti hai bas hum sorted aadhon par alag pass me ginein, kyunki threshold `a[j] + k` sirf badhta hai jabki pointer sirf right khiskta hai.**
