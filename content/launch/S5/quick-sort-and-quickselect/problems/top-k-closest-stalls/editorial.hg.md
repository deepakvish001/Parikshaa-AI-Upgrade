## Samasya

**Ghar `h` ke sabse paas ki `k` stalls print karo, doori ke kram me aur barabar doori par chhoti position pehle. Unhe quickselect se dhoondho aur sirf un `k` ko sort karo. Dooriyan `3 · 10^9` tak jaati hain, aur input doori ke kram me sorted ya sab ek hi jagah aa sakta hai.**

```text
Input                          Output
7 100 4                        100 95 70 130
130 70 160 100 40 95 205
```

100 se dooriyan 30, 30, 60, 0, 60, 5 aur 105 hain. Chaar sabse paas 100 (0), 95 (5), aur 30 door wali do stalls, 70 aur 130, hain; chhoti position 70 pehle aati hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan chaar sawaal sab tay karte hain: "ties kaise tootte hain?", "doori kitni badi ho sakti hai?", "kya do stalls ek position baant sakti hain?" aur "kya mujhe `k` kram me chahiye, ya bas set?"

Chalo statement ko uske **key hisson** me todte hain:

- Har stall ki ghar se ek **doori** `|p - h|` hai.
- Hume sabse **chhoti dooriyon** wali `k` stalls chahiye.
- Ties **chhoti position** se tootte hain. Ye print ka kram bhi tay karta hai aur ye bhi ki aakhri jagah ke liye kai stalls hon to **kaunsi** chuni jaaye.
- Output **kram me** hai: sabse paas wali pehle.
- Doori **`3 · 10^9`** tak ho sakti hai, 32-bit `int` ki kshamata se zyada.
- Tareeka **quickselect plus sirf `k` items ka sort** hona chahiye, aur fixed pivots ke khilaaf bane inputs jhelne chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> closestK(const vector<int>& pos, int h, int k) {
    // build a key (distance, position) for every stall, distance in 64 bits
    // quickselect: put the k smallest keys in the first k places
    // sort only those k keys and return their positions
}
```

Har line abhi nahi pata. Par dhaancha plan dikha deta hai: saari `n` keys par ek select, `k` keys par ek chhota sort.

### Input ke baare me sawaal

- Kya stall ghar par ho sakti hai? **Haan**, doori 0 par.
- Kya kai stalls ek position baant sakti hain? **Haan.** Har ek print hoti hai.
- Kya ghar stalls ki range ke bahar ho sakta hai? **Haan**, sadak ke door wale sire par bhi.
- Numbers kitne bade hain? Positions aur `h` `-1.5 · 10^9` se `1.5 · 10^9` tak: ye `int` me aate hain. **Unka farak nahi aata**: `3 · 10^9` tak.
- Kitni stalls? **`7 · 10^4` tak**, aur `k` 1 se `n` tak kuch bhi.

### Output ke baare me sawaal

- Ek line, `k` positions, sabse paas wali pehle? **Haan.**
- Kya jawab ek hi hai? **Haan.** Jodi (distance, position) stalls ko poora kram deti hai, sivaay ek hi position wali stalls ke, jo waise bhi ek hi number print karti hain.

> **Note:** "Sirf kram par asar daalne wala" tie niyam ek jaal hai. Yahan ye **sadasyata** bhi tay karta hai. Ghar 0 par, stalls -3 aur 3 par, aur `k = 1` ho to jawab -3 hai aur sirf -3. Har tareeke ko chunte waqt poora niyam use karna chahiye, sirf print karte waqt nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
h = 100, k = 4
stalls:  130  70  160  100  40  95  205
dist:     30  30   60    0  60   5  105
answer:  100 95 70 130
```

**Kyun ye example?** Ye pehla sample hai. Do stalls, 70 aur 130, ghar ke dono taraf theek 30 door hain. Dono chuni jaati hain, aur tie niyam 70 ko pehle rakhta hai. Sirf doori se sort, ties ke liye input kram rakh kar, 130 ko 70 se pehle print karta.

```text
h = -1500000000, k = 3
stalls:  1500000000  -1499999999  0  1499999000  -1500000000
dist:    3000000000            1  1500000000  2999999000  0
answer:  -1500000000 -1499999999 0
```

**Kyun ye example?** Ye doosra sample hai, aur ye **size** ke baare me hai. 1500000000 wali stall 3000000000 door hai. 32-bit arithmetic me `1500000000 - (-1500000000)` ghoom kar `-1294967296` ban jaata hai, aur uska absolute value 1294967296, 0 wali stall ki asli doori 1500000000 se **chhota** dikhta hai. Tab 32-bit solution 0 ki jagah door wali stall chun leta hai.

```text
h = 0, k = 3
stalls:  4  4  4  -5  1
answer:  1 4 4
```

**Kyun ye example?** Teen stalls position 4 baantti hain, aur stall 1 ke baad unme se sirf do aati hain. `k`-vi jagah barabar keys ke ek group ke **andar** padti hai. Tareeke ko theek utni copies leni chahiye jitni zaroori hain.

Hand run ke liye hum pehla sample lenge.

Kuch observations:

- Har stall ko **key** `(distance, position)` do aur keys ko jodi ki tarah compare karo: pehle doori se, phir position se. Ye ek comparison hi statement ka poora niyam hai, ties samet. Uske baad "`k` sabse paas" bas "`k` sabse chhoti keys" hai.
- Hume saari `n` keys kram me nahi chahiye. Hume jaanna hai ki **kaunsi** `k` keys sabse chhoti hain, aur phir sirf un `k` ka kram.
- "Kaunsi `k` sabse chhoti" ek **selection** sawaal hai: `k`-vi sabse chhoti key seema hai. Usse chhoti sab andar; seema andar; usse badi sab bahar (barabar keys ek hi position wali stalls hain, to kaunsi copies lein, farak nahi padta).
- Index `k - 1` ke liye quickselect seema dhoondhne se zyada karta hai: in-place version `k` sabse chhoti keys ko jagah `0..k-1` me chhod deta hai. Phir un `k` jagahon ka sort kaam poora karta hai.

### Brute force

Saari stalls key se sort karo aur pehli `k` lo:

```python
best = sorted(pos, key=lambda p: (abs(p - h), p))[:k]
```

Ye `O(n log n)` hai, `7 · 10^4` stalls ke liye lagbhag `1.1 · 10^6` comparisons. Library sort ke saath ye tez aur sahi hai, aur hamara checker hai. To dikkat kahan hai?

Do jagah. Pehli, ye `n` keys sort karta hai jab sirf `k` ko kram me hona hai. Jab `k = 10` aur `n = 10^7` (asli map application), sab kuch sort karna barbaadi hai; select karke 10 keys sort karna lagbhag muft hai. Doosri, aur yahi hamare tests par hamla karte hain, kai learners **sort khud likhte hain**, aur pehla quick sort jo har koi likhta hai aakhri element ko pivot leta hai. Wahi version is samasya ka dheema idea hai.

`7 · 10^4` stalls ke ek input ke liye complexity check:

```text
method                                   cost
library sort of all n keys               n log2 n         ~ 1.1 · 10^6
hand-written quick sort, last pivot      n^2 / 2 (bad)    ~ 2.45 · 10^9
quickselect + sort k (ours)              3.4n + k log k   ~ 2.4 · 10^5 + k log k
```

### Optimal

Teen steps.

1. **Keys.** Har stall ke liye `key = (|p - h|, p)`, ghatav 64 bits me.
2. **Select.** Random pivot key aur three-way split ke saath index `k - 1` ke liye quickselect. Uske baad jagah `0..k-1` ki har key jagah `k - 1` wali key se zyada nahi, aur uske baad ki har key kam se kam utni. To jagah `0..k-1` me `k` sabse chhoti keys hain, kisi khaas kram me nahi.
3. **`k` ko sort karo.** Jagah `0..k-1` ko key se sort karo aur unki positions print karo.

C++ me key ek `pair<long long, int>` hai; pairs pehle se `.first` se, phir `.second` se compare hote hain. Java me hum do parallel arrays rakhte hain, `long[] dist` aur `int[] pos`, aur ek chhota compare function likhte hain. C me compare function wala `struct` yahi karta hai.

Python reference tuples use karta hai, jo bhi jodi ki tarah compare hote hain, aur quickselect ka list version jo **seema wali key** lautata hai:

```python
def closest_k(pos, h, k):
    keys = []
    for p in pos:
        keys.append((abs(p - h), p))
    kth = kth_key(keys, k)
    chosen = [x for x in keys if x < kth]
    chosen += [kth] * (k - len(chosen))
    chosen.sort()
    return [p for _, p in chosen]
```

`chosen` pehle seema se strictly chhoti har key leta hai. Wo `k` se kam hain, kyunki seema `k`-vi sabse chhoti hai. `k` ki baaki jagahen seema wali key ki copies se bharti hain. Copies theek hain: seema ke barabar key usi position par stall hai, aur wahi number print karti hai.

**Ye sahi kyun hai?** Keys ka kram bilkul wahi hai jo statement maangta hai: chhoti doori pehle, aur barabar doori par chhoti position pehle. To jawab `k` sabse chhoti keys hain, badhte kram me. Quickselect `k`-vi sabse chhoti key sahi dhoondhta hai (pichhli do samasyaon wala hi proof: har round wo hissa rakhta hai jisme chahi gayi rank hai). Usse neeche ki har key jawab me honi chahiye, aur jawab me theek `k` keys hain, to bachi jagahen uske barabar keys ko milti hain. Un `k` keys ko sort karna kram deta hai.

Chalo pehle sample par haath se chalate hain, pehli stall se. `h = 100`, `k = 4`.

```text
stall 130: key (30, 130)
stall  70: key (30, 70)
stall 160: key (60, 160)
stall 100: key (0, 100)
stall  40: key (60, 40)
stall  95: key (5, 95)
stall 205: key (105, 205)
```

Ab 4th sabse chhoti key ke liye quickselect. Pivots wahi hain jo Python reference apne fixed seed se nikalta hai.

```text
k = 4, a = all 7 keys
  v = (30, 70):  less = (0, 100) (5, 95)  (2), same = 1
                 4 > 3                       -> right, k = 4 - 3 = 1
                 a = (30, 130) (60, 160) (60, 40) (105, 205)
  v = (60, 40):  less = (30, 130)  (1)
                 1 <= 1                      -> left, a = (30, 130)
  v = (30, 130): less = (0), same = 1
                 1 <= 1                      -> found the boundary (30, 130)
```

Pehla round dekho. Pivot `(30, 70)` aur key `(30, 130)` ki **doori barabar** hai, par wo alag keys hain: `(30, 70) < (30, 130)` kyunki 70 chhota hai. To `(30, 130)` "badi" taraf girti hai. Ye tie niyam selection ke andar kaam kar raha hai, sirf print ke waqt nahi.

Phir:

```text
keys smaller than (30, 130):  (30, 70) (0, 100) (5, 95)     3 keys
fill with the boundary:       (30, 130)                     k = 4 keys
sort:                         (0, 100) (5, 95) (30, 70) (30, 130)
print positions:              100 95 70 130
```

Yahi expected output hai.

Ye raha wahi pehla round in place, jaise C++, Java, C aur JavaScript references karte hain, pivot key `v = (30, 70)` ke saath. Ye `lt = 0`, `i = 0`, `gt = 6` se shuru hota hai, aur hum index `k - 1 = 3` dhoondhte hain.

```text
(30, 130) > v: swap with place 6    gt=5
(105, 205) > v: swap with place 5   gt=4
(5, 95) < v: stays at place 0       lt=1, i=1
(30, 70) == v: i=2
(60, 160) > v: swap with place 4    gt=3
(60, 40) > v: swap with place 3     gt=2
(0, 100) < v: swap with place 1     lt=2, i=3
result: (5, 95) (0, 100) | (30, 70) | (60, 40) (60, 160) (105, 205) (30, 130)
```

Chhota hissa jagah `0..1` hai, barabar hissa jagah 2, aur bada hissa jagah `3..6`. Index 3 bade hisse me hai, to agla round jagah `3..6` par chalta hai aur wahan ki sabse chhoti key dhoondhta hai, jo `(30, 130)` hai. Phir dhyan do ki `(30, 130)` bilkul pehle step me badi taraf gayi, bhale hi uski doori pivot ke barabar hai: jodi wale comparison ne tie niyam pehle hi laga diya.

Ab teesra example, `h = 0`, stalls `4 4 4 -5 1`, `k = 3`. Keys hain `(4, 4)` teen baar, `(5, -5)` aur `(1, 1)`. Sorted kram me: `(1, 1) (4, 4) (4, 4) (4, 4) (5, -5)`. 3rd sabse chhoti `(4, 4)` hai, to wahi seema hai. Usse strictly chhoti keys: sirf `(1, 1)`. Baaki do jagahen `(4, 4)` ki copies se bharti hain. Output `1 4 4` hai. -5 wali stall 5 door hai aur bahar rehti hai, aur 4 wali teen stalls me se ek bhi bahar rehti hai; kyunki sab ek hi jagah hain, kaunsi, farak nahi padta.

C++, Java, C aur JavaScript wale in-place version me select ka ant alag dikhta hai par matlab wahi hai. Maan lo aakhri round index `k - 1 = 3` ko barabar block `lt..gt` ke andar paata hai. Tab `lt` se neeche ki jagahon ki sab keys pivot key se chhoti hain, `lt..gt` ki sab uske barabar, aur pichhle rounds ne range ke right me jo keys dhakeli wo sab badi. To jagah `0..3` me chaar sabse chhoti keys hain. Sirf un chaar jagahon ka sort `(0, 100) (5, 95) (30, 70) (30, 130)` deta hai.

### Galat mod

**Galat mod 1: tie niyam sirf end me.** "Doori se sort karo; ties se zyada farak nahi." Sirf doori wale stable sort me ties **input** kram rakhte hain. Pehle sample me input me 130, 70 se pehle hai, to output `100 95 130 70` hai. Aur bura, ghar 0 par, stalls `3 -3` aur `k = 1` ke saath ye -3 ki jagah 3 print karta hai: galat stall **chuni** jaati hai. **Seekh: jab statement me tie niyam ho, to use key me daalo, taaki chunne aur kram dene dono me ek hi comparison chale.**

**Galat mod 2: 32-bit doori.** Positions `int` me aati hain, to `int d = abs(p - h)` likhna swabhavik hai. Par `p - h` `abs` ke dekhne se pehle hi `int` me nikal jaata hai. `p = 1500000000` aur `h = -1500000000` ke liye asli farak `3000000000` hai; 32 bits me ye `3000000000 - 2^32 = -1294967296` ban jaata hai, aur `abs` `1294967296` deta hai. Doosre sample par wo nakli doori 0 wali stall ki asli doori 1500000000 se chhoti hai, to door wali stall teesri sabse paas print hoti hai. **Seekh: result ka size operation ke inputs ke size se tay hota hai. Ghatane se pehle 64 bits me badlo: `(long long)p - h`, `(long) p[i] - h`.**

Ek juda hua jaal: kuch log key ko ek 64-bit number me pack karte hain, `dist * BIG + position`, taaki jodiyon ki jagah saade numbers sort hon. `dist` `3 · 10^9` tak aur positions ko bhi lagbhag `3 · 10^9` values chahiye, to `BIG` `3 · 10^9` se upar hona chahiye, aur `3 · 10^9 · 3 · 10^9 = 9 · 10^18` bilkul `2^63 ≈ 9.22 · 10^18` ki kagaar par hai. Ek kadam aur, aur ye chupchaap overflow hota hai. Seedha jodiyan compare karna surakshit hai aur utna hi tez.

**Galat mod 3: fixed pivot wala khud likha quick sort.** Ye wo version hai jo kai log pehle likhte hain:

```cpp
void quickSort(vector<Key>& s, int lo, int hi) {
    if (lo >= hi) return;
    Key pivot = s[hi];
    int i = lo;
    for (int j = lo; j < hi; j++)
        if (s[j] < pivot) std::swap(s[i++], s[j]);
    std::swap(s[i], s[hi]);
    quickSort(s, lo, i - 1);
    quickSort(s, i + 1, hi);
}
```

Keys pehle se sorted kab aati hain? Jab bhi ghar sadak ke ek sire par ho aur stalls paas se door ki taraf likhi hon, jo bahut swabhavik input hai: "ghar se east jaati" stalls ki list. Tab har range ki aakhri key uski sabse badi hai, pivot `hi` par girta hai, aur left call ko `n - 1` keys milti hain:

```text
quickSort(0, n-1)       n - 1 comparisons, pivot lands at n-1
  quickSort(0, n-2)     n - 2 comparisons, pivot lands at n-2
    quickSort(0, n-3)   n - 3 comparisons
      ...               one frame per key: the stack is n frames deep
```

Kaam `(n - 1) + (n - 2) + ... + 1 = n(n - 1) / 2` hai, `n = 7 · 10^4` ke liye lagbhag `2.45 · 10^9` comparisons, aur recursion `7 · 10^4` frames gehri. C++ me ye kai seconds hai; Java me itni gehraai default stack ko bhi overflow kar degi. Yahi hota hai jab har stall ek hi jagah ho: sab keys barabar, pivot se kuch chhota nahi, aur har call phir sirf ek key hataati hai. Hamare tests me dono inputs hain. **Seekh: fixed pivot quick sort ko sabse aam inputs par quadratic bana deta hai. Library sort use karo, ya three-way split ke saath random pivot.**

Galat mod 3 ko ek chhote input par dekhein: ghar 0 par, stalls `1 2 3 4 5`, keys `(1,1) (2,2) (3,3) (4,4) (5,5)`, pehle se sorted.

```text
quickSort(0, 4): pivot (5,5), 4 comparisons, lands at 4
  quickSort(0, 3): pivot (4,4), 3 comparisons, lands at 3
    quickSort(0, 2): pivot (3,3), 2 comparisons, lands at 2
      quickSort(0, 1): pivot (2,2), 1 comparison, lands at 1
        quickSort(0, 0): one key, returns
```

Paanch keys ke liye das comparisons, paanch frames gehra. Har right call `quickSort(i + 1, hi)` khaali hai. Lesson ki **chhoti** taraf recurse karne aur badi par loop chalane wali trick yahan bhi gehraai ko `O(log n)` kar degi, to stack surakshit rahega. Par time nahi ghatega: har call ab bhi sirf ek key hataati hai. Gehraai aur time do alag khatre hain, aur fixed pivot ko dono ilaaj chahiye; random pivot time theek karta hai, aur chhoti-taraf niyam gehraai ko pakka theek karta hai. Random pivot ke saath expected gehraai lagbhag `2 ln n` aur kaam lagbhag `2n ln n` hota.

### k sabse chhote chunne ke aur tareeke

`k` sabse chhote paane ke teen classic tareeke hain, aur jaanna faydemand hai ki kab kaunsa jeetta hai:

```text
method                            time                  good when
sort everything                   O(n log n)            simple, k close to n
quickselect, then sort k          O(n + k log k)        one query, any k
a heap of size k (later topic)    O(n log k)            data arrives as a stream
```

Hamari seemaon ke liye teeno tez hain. Pehla brute force hai. Doosra hamara. Teesre ko heap chahiye, jo tum is stage me aage miloge; ye sahi tool hai jab stalls ek-ek karke aati hain aur tum sab nahi rakh sakte.

C++ me doosri line do library calls hai: `nth_element(s.begin(), s.begin() + k - 1, s.end())` aur uske baad `sort(s.begin(), s.begin() + k)`. `partial_sort(s.begin(), s.begin() + k, s.end())` bhi hai, jo dono `O(n log k)` me karta hai.

> **Note:** "Saari `n` sort mat karo" in tests par tezi ki baat nahi; ye **kaam ko sawaal se milaane** ki baat hai. Sawaal kram me `k` items maangta hai, to sort ka kaam `k` par nirbhar hona chahiye, `n` par nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya doori 64 bits me nikalti hai, badlaav ghatav se **pehle**? Haan.
- Kya key jodi `(distance, position)` hai, pehle doori se compare? Haan.
- Kya pivot `lo..hi` me se random key hai, aur split three-way? Haan.
- Kya select index `k - 1` ke liye hai, aur kya hum sirf jagah `0..k-1` sort karte hain? Haan.
- Kya barabar keys (ek position wali stalls) tab chalti hain jab seema unke andar pade? Haan: three-way split `k - 1` ke barabar block me aate hi ruk jaata hai, aur Python me hum copies se bharte hain.
- Kya hum positions print karte hain, dooriyan nahi? Haan.
- Kya `k = n` theek hai? Haan: select lagbhag kuch kaam ka nahi karta aur aakhri sort sab sort kar deta hai.

Hamare C++, Java aur C references lesson ka chhota fixed random generator use karte hain; Python `random.Random(505)`, JavaScript `Math.random()`. JavaScript numbers `3 · 10^9` ko bilkul sahi rakhte hain, to uski dooriyon ko khaas dhyan nahi chahiye.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: har stall ko apni key milti hai, quickselect seema wali key dhoondhta hai, aur sirf chuni keys sort hoti hain.

[[visual:stalls-dry-run]]

### Time complexity kya hai?

Keys banana `O(n)` hai. Quickselect `O(n)` expected. Chuni keys sort karna `O(k log k)`. Time complexity `O(n + k log k)` expected hai: `n = 7 · 10^4` aur chhote `k` ke liye lagbhag `3 · 10^5` steps; `k = n` ke liye ye poora sort ban jaata hai, `O(n log n)`. Quickselect ka worst case ab bhi `O(n^2)` hai, par random pivot ke saath practice me kabhi nahi hota.

### Space complexity kya hai?

`n` keys: `O(n)`. In-place select ko kuch variables chahiye; aakhri sort in place sort karta hai.

### Dilchasp observations

- Sirf dooriyan keys ke liye kaafi nahi; sirf positions bekaar hain. **Jodi** hi do-hisse wale niyam ko ek comparison banati hai. Yahi trick har "A se sort, phir B se" niyam par chalti hai.
- Seema wali key `k`-vi sabse paas stall hai. Uski doori ghar ke aas-paas us sabse chhote ghere ki **radius** hai jisme `k` stalls aayein: apne aap me kaam ka number ("`k` stalls tak pahunchne ke liye Meena ko kitna chalna padega?").
- `k = 1` ke liye select ki zaroorat hi nahi: ab tak ki sabse chhoti key rakhne wala ek pass `O(n)` me sabse paas stall dhoondh leta hai, ties samet.
- Agar `k` stalls chahiye par kram me nahi (bas "kaunsi"), to aakhri sort chhod do: `O(n)` expected.
- Pehle sample par select ko 3 rounds lage: pehle round ne hi tay kar diya ki teen keys andar hain, aur doosre ne ki teen aur bahar hain. Quickselect ka zyada tar kaam pehle ek-do rounds me hota hai, jab range abhi lambi hai.
- Ghar sadak ke sire par ho to doori ka kram position ka kram hai. Isiliye "ghar se bahar ki taraf likhi" list wo input hai jo fixed-pivot sort ko todta hai: ye bilkul usi kram me sorted hai jisme algorithm compare karta hai.
- Chuni stalls hamesha ghar ke aas-paas sadak ka ek **lagataar tukda** banati hain: agar east me 30 door wali stall chuni gayi, to dono taraf 30 se paas ki har stall bhi chuni gayi. Isiliye kai gharon wala follow-up sorted positions par two pointers use kar sakta hai.
- Ek jagah ki stalls barabar keys ka charam case hain, aur three-way split unhe ek round me sambhal leta hai: poora block usme se chune kisi bhi pivot ke barabar hai.

### Aam galtiyan

- Sirf doori se sort karna aur ties input kram par chhodna.
- 32 bits me `abs(p - h)`: door ki stalls par ghoom jaata hai.
- Key ko aise multiplier se ek number me pack karna jo overflow ho.
- Java comparator `(int) (dist[x] - dist[y])` ki tarah likhna: do `long` dooriyon ka farak `2^31 - 1` paar kar sakta hai, aur cast use ghuma deta hai, to comparator jhooth bolta hai. `Long.compare` use karo.
- Fixed-pivot quick sort ya quickselect: sorted ya barabar aane wali keys par quadratic, aur recursive roop me `n` frames gehra.
- Two-way split: jab kai stalls ek jagah hon tab quadratic.
- Select ke baad poora array sort karna, jo select karne ka matlab hi phenk deta hai.
- Positions ki jagah keys ya dooriyan print karna.
- `k - 1` ki jagah index `k` select karna.

### Brute force se testing

Brute force har key library sort se sort karke `k` leta hai, to select se kuch share nahi karta. Chhote random inputs se stress test karo jahan ties aam hon: chhoti range ke beech ghar (jaise -10 se 10), ghar ke aas-paas aaine jaisi positions, bahut dohrayi positions, har `k` 1 se `n` tak. Tie bug jaldi dikhta hai. 64-bit bug ko sadak ke dono siron ke paas positions chahiye, to poori range par kuch random tests ghar ko ek sire ke paas rakh kar daalo. Dheema bug size maangta hai: doori se sorted `7 · 10^4` stalls ki list, aur ek jisme sab stalls ek jagah.

### Edge cases jo hamare tests jaanchte hain

Ghar par ek stall aur door ek; dono taraf tie jise `k` todta hai; ghar par har stall; `k`-vi jagah par barabar stalls; `k = n`; ghar har stall ke west aur har stall ke east; negative positions; dono disha me `3 · 10^9` tak dooriyan; paas se door likhi stalls; ek jagah sab stalls; sirf chhe jagahon par stalls; `n` ke paas `k` wali aaina-jaisi stalls; aur sabse bade input sizes.

### Interview follow-ups

- "2D points, origin ke sabse paas." Key ke pehle hisse ke roop me squared doori `x^2 + y^2` lo (64-bit, square root nahi chahiye) aur wahi select karo.
- "Stalls stream me aati hain; ab tak ki `k` sabse paas rakho." `k` size ka max-heap: har stall `O(log k)`. Heaps is stage me aage aate hain.
- "Kai ghar, stalls ki ek list." Stalls ko ek baar position se sort karo; har ghar ke liye binary search se uski jagah dhoondho aur two pointers se left aur right failkar `k` stalls jamaa karo: har ghar `O(log n + k)`.
- "Ties me badi position pehle." Sirf key badlo: `(distance, -position)` lo, ya aisa compare function jo doosra hissa ulta kare. Select ya sort me aur kuch nahi badalta, yahi poora niyam key me daalne ka inaam hai.
- "Sirf radius print karo (`k`-vi sabse chhoti doori)." Sirf dooriyon par quickselect, `O(n)` expected, koi sort nahi.
- "`O(n)` pakka karo." Pivot ke liye median of medians, ya random pivot ke saath expected `O(n)` maan lo, jo har library practice me karti hai.

**Reflection naye idea ko purane se jodta hai: "`k` sabse paas" pichhli do samasyaon wala `k`-va sabse chhota hai, jodi keys par lagaya hua, aur sirf naye hisse key khud, uski 64-bit doori aur uska tie niyam hain, jo sab selection shuru hone se pehle sahi hone chahiye.**
