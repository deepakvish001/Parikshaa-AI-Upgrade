## Samasya

**Har hostel wing ke liye quickselect se expected `O(n)` time me lower median height dhoondho, aur gino ki kitne students ki height usse zyada se zyada `d` door hai. Sab `n` ka jod `10^5` tak hai, aur kuch wings sorted, ulti ya sab barabar hain.**

```text
Input                                                   Output
2                                                       1648400 4
7 30000                                                 1650000 3
1625400 1702100 1580900 1655200 1678400 1600300 1648400
6 50000
1700000 1650000 1590000 1800000 1625000 1760000
```

Wing 1 me 7 students hain; sort karne par 4th height 1648400 hai, aur chaar students usse 30000 ke andar hain (unme se ek theek 30000 door). Wing 2 me 6 students hain; do beech wali heights 1650000 aur 1700000 hain, chhoti wali median hai, aur teen students 50000 ke andar hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan chaar sawaal sab tay karte hain: "even ginti ke liye kaunsa median?", "kya doori `d` inclusive hai?", "kitni lists aur kitni lambi?" aur "kya input sorted ya barabar values se bhara ho sakta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- `t` alag-alag wings hain. Har ek apni chhoti samasya hai.
- Ek wing ka **lower median** sorted position `(n + 1) / 2` (neeche round) wali height hai, 1 se gin kar. 0-based me ye **index `(n - 1) / 2`** hai.
- Even `n` ke liye ye do beech wali heights me se **chhoti** hai.
- Phir hum **`|h - m| ≤ d`** wale students ginte hain, `≤` ke saath: theek `d` door wala gina jaata hai.
- Median **quickselect** se dhoondhna hai, jo sorted, ulti aur sab-barabar wings par tez rehna chahiye.

Koi logic likhne se pehle, chalo dono functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
int lowerMedian(vector<int>& a) {
    // quickselect for 0-based index (n - 1) / 2:
    // random pivot value, three-way split, keep only the side that holds the index
}

int countWithin(const vector<int>& a, int m, int d) {
    // one loop: count heights with abs(h - m) <= d
}
```

Har line abhi nahi pata. Par abhi se dikhta hai ki samasya ke do alag hisse hain: ek **selection** aur ek **ginti**. Ginti aasaan hai; khatra selection me hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab wahi student median hai, aur ginti 1.
- Kya `n` even ho sakta hai? **Haan.** Tab hum neeche wala beech lete hain.
- Kya heights dohra sakti hain? **Haan**, poori wing barabar ho sakti hai.
- Kya `d` 0 ho sakta hai? **Haan.** Tab hum wo students ginte hain jo bilkul median jitne lambe hain.
- Numbers kitne bade hain? Heights `3 · 10^6` tak, `d` `3 · 10^6` tak. Farak `h - m` size me zyada se zyada `3 · 10^6` hai, `int` ke kaafi andar.
- Kitna input? **Kul `10^5` heights tak**, `10^4` wings tak me.

### Output ke baare me sawaal

- Har wing ki ek line, input ke kram me? **Haan**, do numbers: `m` aur ginti.
- Kya ginti kam se kam 1 hai? **Haan**: median student khud se 0 doori par hai.

> **Note:** "`n` ka jod zyada se zyada `10^5`" ka matlab hai ki sab wings ka kul kaam lagbhag linear hona chahiye. Jo tareeka har wing `O(n)` hai wo kul `O(10^5)` hai; jo tareeka `10^5` students ki ek buri wing par `O(n^2)` hai wo `10^10` hai aur mar jaata hai, chahe baaki wings kitni bhi chhoti hon.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 7, d = 30000
1625400 1702100 1580900 1655200 1678400 1600300 1648400
sorted: 1580900 1600300 1625400 [1648400] 1655200 1678400 1702100
m = 1648400, near: 1625400 1648400 1655200 1678400   -> 4
```

**Kyun ye example?** Ye pehle sample ki wing 1 hai: odd `n`, median bilkul beech wala. Height 1678400 **theek** 30000 door hai, to ye `≤` aur `<` ka test hai. Height 1600300 48100 door hai aur nahi gini jaati.

```text
n = 6, d = 50000
sorted: 1590000 1625000 [1650000] 1700000 1760000 1800000
m = 1650000 (lower middle), near: 1625000 1650000 1700000   -> 3
```

**Kyun ye example?** Ye wing 2 hai: even `n`. Do beech wali heights 1650000 aur 1700000 hain. **Upar** wali lene par `1700000 2` print hota. Ye example lower median ko upper median se alag karta hai, aur phir se ek student (1700000) theek `d` door hai.

```text
n = 5, d = 0
1700000 1650000 1650000 1720000 1650000
sorted: 1650000 1650000 [1650000] 1700000 1720000
m = 1650000, near: the three students of 1650000   -> 3
```

**Kyun ye example?** Ye doosre sample se hai. Teen barabar heights beech me baithi hain, aur `d = 0` theek unhi ko ginta hai. Barabar values par hi laaparwah quickselect dheema hota hai, to hum unhe apne pehle hi examples me chahte hain.

Hand run ke liye hum pehla sample lenge.

Kuch observations:

- Lower median bas **`k`-va sabse chhota** hai, `k = (n + 1) / 2` ke saath. To pichhli samasya ka quickselect mushkil hissa hal kar deta hai.
- `m` pata hone ke baad ginti wing par ek pass hai. Uske liye heights ka kram maayne nahi rakhta, to quickselect ne array ka kram badla to koi baat nahi.
- Ginti ko kuch bhi sorted **nahi** chahiye. `m - d` se neeche ya `m + d` se upar wale students bahar, baaki sab andar.
- Har wing alag hai. Kul kaam har wing ke kaam ka jod hai.

### Brute force

Har wing sort karo, index `(n - 1) / 2` padho, aur gino:

```python
m = sorted(a)[(n - 1) // 2]
near = sum(1 for h in a if abs(h - m) <= d)
```

Ye har wing `O(n log n)` hai: `10^5` ki ek wing ke liye lagbhag `1.7 · 10^6` comparisons. Ye tez hai, sahi hai, aur hamara checker hai. Contest me tum ise submit kar sakte ho. To ye samasya kya sikha rahi hai?

Ye **linear expected time me selection** sikhati hai, aur sabse badh kar wo do tareeke jinse selection galat jaata hai. Statement quickselect maangta hai, aur tests quickselect ke un versions ko todne ke liye bane hain jo log aam taur par pehle likhte hain. Ye bahut asli skill hai: interview me "median dhoondho" ka follow-up lagbhag hamesha hota hai "kya sort se tez kar sakte ho?", aur quickselect ka follow-up "iska worst case kya hai, aur use kaise bachoge?"

Ek complexity check: `10^5` ki ek wing. Sort lagbhag `n log2 n ≈ 1.7 · 10^6` comparisons ka hai. Achha quickselect lagbhag `3.4n ≈ 3.4 · 10^5`. Bura quickselect lagbhag `3n^2 / 8 ≈ 3.75 · 10^9`. Pehle do theek hain; teesra do hazaar guna zyada dheema hai. Poori samasya us teesri row se bachne ke baare me hai.

### Optimal

0-based index `idx = (n - 1) / 2` ke liye quickselect:

1. Ek range `a[lo..hi]` rakho jisme sorted index `idx` pakka hai. Shuru me ye poori wing hai.
2. `lo..hi` me ek **random** position chuno; uski height pivot value `v` hai.
3. `a[lo..hi]` ko `v` ke aas-paas **three-way partition** karo: `a[lo..lt-1] < v`, `a[lt..gt] == v`, `a[gt+1..hi] > v`.
4. Agar `idx < lt`, to `lo..lt-1` me aage badho. Agar `idx > gt`, to `gt+1..hi` me. Warna `idx` barabar wale block ke andar hai, to jawab `v` hai.

Phir gino:

```python
def count_within(a, m, d):
    near = 0
    for h in a:
        if abs(h - m) <= d:
            near += 1
    return near
```

Python reference selection nayi lists se karta hai, jo Python me chhota aur tez hai:

```python
def lower_median(a):
    k = (len(a) + 1) // 2
    while True:
        v = a[rng.randrange(len(a))]
        less = [x for x in a if x < v]
        same = a.count(v)
        if k <= len(less):
            a = less
        elif k <= len(less) + same:
            return v
        else:
            k -= len(less) + same
            a = [x for x in a if x > v]
```

Yahan `k` 1-based hai: lower median `k = (n + 1) / 2` ke saath `k`-va sabse chhota hai. Jab hum `less` hissa aur `same` hissa chhodte hain, to target bache hue ka `(k - len(less) - same)`-va sabse chhota ban jaata hai.

**Ye sahi kyun hai?** Sorted kram me `v` se chhoti har height pehle aati hai, phir `v` ke barabar har height, phir har badi height. To sorted positions teen intervals me batti hain, aur jo position hume chahiye wo theek ek me hai. Sirf wo hissa rakhne se jawab bacha rehta hai. Range har round kam se kam barabar wale block jitni chhoti hoti hai, jisme khud pivot hai, to loop khatam hota hai.

Chalo pehle sample par haath se chalate hain. Neeche ke pivots wahi hain jo Python reference apne fixed seed se sach me nikalta hai. Wing 1 me `n = 7`, to `k = 4`.

```text
wing 1, k = 4, a = 1625400 1702100 1580900 1655200 1678400 1600300 1648400
  v = 1655200: less = 1625400 1580900 1600300 1648400 (4), same = 1
               4 <= 4                        -> left,  a = the 4 smaller heights
  v = 1600300: less = 1580900 (1), same = 1
               4 > 2                         -> right, k = 4 - 2 = 2, a = 1625400 1648400
  v = 1625400: less = (0), same = 1
               2 > 1                         -> right, k = 1, a = 1648400
  v = 1648400: less = (0), same = 1
               1 <= 1                        -> found m = 1648400
count: |1625400 - m| = 23000, |1702100 - m| = 53700, |1580900 - m| = 67500,
       |1655200 - m| = 6800,  |1678400 - m| = 30000, |1600300 - m| = 48100, |1648400 - m| = 0
       within 30000: 23000, 6800, 30000, 0   -> 4
```

```text
wing 2, n = 6, k = 3, a = 1700000 1650000 1590000 1800000 1625000 1760000
  v = 1700000: less = 1650000 1590000 1625000 (3), same = 1
               3 <= 3                        -> left, a = 1650000 1590000 1625000
  v = 1650000: less = 1590000 1625000 (2), same = 1
               2 < 3 <= 3                    -> found m = 1650000
count within 50000: 1650000 (0), 1625000 (25000), 1700000 (50000)   -> 3
```

Output `1648400 4` aur `1650000 3` hai, bilkul expected. Dhyan do ki selection ek **zanjeer** hai, tree nahi: har round ka ek hi bachcha hai. Quick sort ke recursion trees ki tarah banane par wing 1 ke liye ye aisa dikhta hai:

```text
range of 7, pivot 1655200 lands at sorted positions 5..5
└── left: range of 4, pivot 1600300 at positions 2..2
    └── right: range of 2, pivot 1625400 at position 3
        └── right: range of 1, pivot 1648400 at position 4   <- the median
```

Quick sort har level par baaki branches bhi sort karta. Quickselect sirf ek raaste par neeche jaata hai, aur tezi yahin se aati hai.

Yahi zanjeer ek recursive function ki tarah bhi likhi ja sakti hai, aur uska stack ek baar dekhna madad karta hai. Yahan range `lo`, `hi` ke roop me jaati hai, aur function sirf ek taraf khud ko bulata hai:

```python
def select(a, lo, hi, idx):
    if lo == hi:
        return a[lo]
    lt, gt, v = partition3(a, lo, hi)   # random pivot v, three parts
    if idx < lt:
        return select(a, lo, lt - 1, idx)
    if idx > gt:
        return select(a, gt + 1, hi, idx)
    return v
```

Wing 1 ke liye, unhi pivots ke saath, frames aise neeche jaate hain, aur har ek jawab ko bina badle upar lauta deta hai:

```text
select(lo=0, hi=6)   pivot 1655200 lands at index 4, idx 3 < 4: call left
  select(lo=0, hi=3)   pivot 1600300 lands at index 1, idx 3 > 1: call right
    select(lo=2, hi=3)   pivot 1625400 lands at index 2, idx 3 > 2: call right
      select(lo=3, hi=3)   one height: base case, returns 1648400
    returns 1648400
  returns 1648400
returns 1648400
```

Koi frame apni call lautne ke baad koi kaam nahi karta. Jis call ka result jaisa ka taisa lautaya jaaye, baad me kuch kiye bina, wo **tail call** hai, aur tail call ko hamesha ek loop me badla ja sakta hai jo bas `lo` aur `hi` badle. Hamare references ka `while True` loop theek yahi hai. Random pivot ke saath recursive version ausatan lagbhag `2 log n` frames gehra hai, par bad luck wale run par `n / 2` frames tak ja sakta hai, jo hamari sabse badi wing ke liye `5 · 10^4` hai: zyada tar judges par Java ke default stack ke liye bahut gehra. Loop me aisa koi khatra nahi.

### Random pivot tez kyun hai: expected O(n)

Pivot ko **achha** kaho agar wo current range ke beech wale aadhe hisse me gire, apne sorted kram ke 25% aur 75% points ke beech. Random pivot kam se kam 1/2 sambhavna se achha hai. Achha pivot range ka kam se kam ek-chauthaai phenk deta hai, to range pehle ki zyada se zyada `3/4` reh jaati hai.

Rounds ko **phases** me baanto: ek phase achhe pivot par khatam hota hai. Ek phase ko ausatan 2 rounds chahiye (ek sikka jo aadhi baar achha aata hai). Phase `j` me range me zyada se zyada `(3/4)^j · n` heights hain, aur us phase ka har round zyada se zyada utna kharcha karta hai. To expected kul kaam zyada se zyada hai

```text
2 · (n + (3/4)n + (3/4)^2 n + ...)  =  2 · 4n  =  8n
```

Ye dheeli seema hai; beech wale index ke liye asli ausat lagbhag `3.4n` hai. Dono tarah ye **linear** hai, aur sab wings par expected kul `O(sum of n)` hai.

Random pivot ke liye dheema case kitna asambhav hai? "Bura" round bhi kuch hataata hai, aur aksar bahut: sabse neeche ke chauthaai me gira pivot bhi apne neeche ki har height phenk deta hai jab median uske upar ho. Quickselect sach me tabhi dheema hai jab pivot baar-baar apni range ki gini-chuni sabse extreme heights me se ho. `10^5` ki range ke liye random pivot ke sabse chhoti 10 ya sabse badi 10 me hone ki sambhavna `20 / 10^5 = 2 · 10^-4` hai. Ye lagataar sau baar hone ki sambhavna `(2 · 10^-4)^100` hai, ek aisa number jisme decimal ke baad 360 se zyada zero hain. Practice me hamare har test par selection khud kuch milliseconds leta hai, sorted, ulti, "sabse lamba pehle" aur sab-barabar wings samet.

### Fixed pivot dheema kyun hai: anti tests

Ab dheema idea, jo zyada tar learners pehle likhte hain. Quick sort ka partition **pehle** element ko pivot banakar copy karo:

```cpp
int pivot = a[lo], i = lo + 1;
for (int j = lo + 1; j <= hi; j++)
    if (a[j] < pivot) std::swap(a[i++], a[j]);
std::swap(a[lo], a[i - 1]);
int p = i - 1;   // the pivot's final place
```

Random heights par ye tez hai. Ab ise ek **sorted** wing do. Har range ka pehla element sabse chhota hai. Kuch chhota nahi, to wo `p = lo` par girta hai, aur kyunki `idx` beech me hai, agli range `lo + 1..hi` hai: **ek** height kam. Rounds ki keemat `n`, `n - 1`, `n - 2`, ..., jab tak `lo` beech tak na pahunche:

```text
work  =  n + (n - 1) + ... + (n/2 + 1)   ≈   (n/2) · (3n/4)   =   3n^2 / 8
```

Chalo ise ek chhoti sorted wing `10 20 30 40 50 60 70` par dekhein, jahan median index 3 par hai:

```text
range 0..6: pivot 10 (first), nothing smaller, lands at 0   -> continue in 1..6   (6 comparisons)
range 1..6: pivot 20, nothing smaller, lands at 1           -> continue in 2..6   (5 comparisons)
range 2..6: pivot 30, nothing smaller, lands at 2           -> continue in 3..6   (4 comparisons)
range 3..6: pivot 40, nothing smaller, lands at 3           -> found 40           (3 comparisons)
```

7 heights ke liye chaar rounds aur 18 comparisons, jahan achhe pivot ko ek ya do rounds chahiye hote. Har round poori bachi range dekhta hai aur sirf pivot hataata hai. Wing ko `10^5` tak badhao aur yahi pattern upar wala jod deta hai.

`n = 10^5` ke liye ye `3.75 · 10^9` comparisons hai, C++ me bhi kai seconds. Hamare tests me aisi wing hai.

**Aakhri** element lena bhi madad nahi karta: tab ulti wing bura case hai. Aur jo wing sorted hai bas **sabse lamba** student aage khada hai, wo pehle-element pivot ko doosri taraf se harati hai: tab pivot hamesha apni range ka **sabse bada** hai, wo `hi` par girta hai, aur range right se ek-ek ghatti hai. Hamare tests me wo wing bhi hai. Har fixed niyam ko uske khilaaf bane input se haraya ja sakta hai; sirf randomness ka andaaza tests likhne wala nahi laga sakta.

Doosra dheema idea zyada baareek hai: **random** pivot ke saath **two-way** split. Lomuto pivot ke barabar har height ko right taraf bhejta hai. Agar poori wing ki ek hi height hai, to pivot se kuch chhota nahi, wo `lo` par girta hai, aur phir har round ek height nikalti hai: median ke liye lagbhag `3n^2 / 8` steps. Randomness madad nahi kar sakti, kyunki har chunaav wahi value hai. Ilaaj **three-way** split hai, jahan poora barabar block ek saath nikalta hai aur search ek hi round me khatam.

Ye raha `10^5` ki ek wing ka kaam, jo hamare tests ki sabse badi hai:

```text
method                                   sorted wing     all-equal wing    random wing
sort, then index                         1.7 · 10^6      1.7 · 10^6        1.7 · 10^6
first-element pivot, two-way             3.75 · 10^9     3.75 · 10^9       ~3.4 · 10^5
random pivot, two-way                    ~3.4 · 10^5     3.75 · 10^9       ~3.4 · 10^5
random pivot, three-way (ours)           ~3.4 · 10^5     10^5              ~3.4 · 10^5
```

Sirf aakhri row har column me surakshit hai.

Three-way split barabar heights ko kaise bachata hai, ye dekhne ke liye doosre sample ki teesri wing `1700000 1650000 1650000 1720000 1650000` par pivot value `v = 1650000` ke saath ek in-place round chalao. Ye `lt = 0`, `i = 0`, `gt = 4` se shuru hota hai, aur median index `idx = 2` par hai.

```text
a[0]=1700000 > v: swap a[0], a[4]   1650000 1650000 1650000 1720000 1700000   gt=3
a[0]=1650000 == v: i=1
a[1]=1650000 == v: i=2
a[2]=1650000 == v: i=3
a[3]=1720000 > v: swap a[3], a[3]   1650000 1650000 1650000 1720000 1700000   gt=2
```

Ab `lt = 0` aur `gt = 2`: barabar block `a[0..2]` hai, aur `idx = 2` uske andar hai. Jawab 1650000 **ek** round me mil jaata hai. Two-way split teeno barabar heights ko ek taraf daal deta aur median zyada rounds ke baad milta; `10^5` barabar heights ki wing par use `5 · 10^4` rounds chahiye hote.

> **Note:** Quickselect ko recursion nahi chahiye. Wo sirf ek taraf rakhta hai, to "recursive call" bas loop me `lo` ya `hi` ka badalna hai. Recursive version bhi theek hai, par bure input par wo `n / 2` calls gehra jaata; loop me ye samasya kabhi nahi. Ye lesson ke "chhoti taraf recurse karo" niyam ka charam roop hai: yahan hum ek taraf recurse karte hain aur doosri phenk dete hain.

### Baaki galat mod

**Galat mod: upper median.** "Median `sorted[n / 2]` hai." Odd `n` ke liye `n / 2` aur `(n - 1) / 2` ek hi index hain, to har odd test paas hota hai. Even `n` ke liye `n / 2` upar wala beech hai. Pehle sample ki wing 2 par ye `1700000 2` print karta hai. **Seekh: even ginti ke liye zor se bolo kaunsa beech le rahe ho, aur code se pehle 6-element example se use index me badlo.**

**Galat mod: `≤` ki jagah `<`.** "`d` ke andar" kuch logon ko strict lagta hai. Statement kehta hai ki theek `d` door wala student gina jaata hai. `<` ke saath pehle sample ki wing 1 1678400 kho deti hai aur 4 ki jagah 3 print karti hai; `d = 0` ke saath ginti 0 ho jaati hai, jo kabhi sahi nahi ho sakti kyunki median student khud 0 doori par hai. **Seekh: seema wali value khud test karo. Hamare tests zyada tar wings me `d` ko kisi student ki theek doori chunte hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya target index `(n - 1) / 2` hai (ya 1-based roop me `k = (n + 1) / 2`)? Haan, odd aur even dono `n` ke liye.
- Kya pivot `lo..hi` me se random chuna jaata hai? Haan: `lo + rnd(hi - lo + 1)`.
- Kya split three-way hai, aur kya hum index ke barabar block me aate hi ruk jaate hain? Haan.
- Kya ginti `abs(h - m) <= d` use karti hai? Haan.
- Kya hum selection ke kram badalne ke baad saari `n` heights par ginte hain? Haan, ginti ko kram se matlab nahi.
- Kya koi value `int` ke liye badi hai? Nahi: heights aur `d` zyada se zyada `3 · 10^6` hain.
- Kya hum har wing ki ek line, tez output ke saath, print karte hain? Haan.

C++, Java aur C references lesson ka chhota fixed random generator use karte hain, to har run ek jaisa. Python reference `random.Random(504)` use karta hai, aur JavaScript `Math.random()`. Java me do `int` values par `Math.abs(h - m)` yahan surakshit hai kyunki farak chhota hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: har round ek taraf rakhta hai, median par gira pivot search khatam karta hai, aur phir ek pass beech wali row ginta hai.

[[visual:median-dry-run]]

### Time complexity kya hai?

Quickselect har wing `O(n)` expected hai (phase argument se zyada se zyada `8n`, practice me lagbhag `3.4n`), aur ginti `O(n)`. Sab wings par Time complexity `O(sum of n)` expected hai, yahan zyada se zyada lagbhag `10^6` steps. Worst case ab bhi `O(n^2)` hai agar har random pivot bad luck wala ho, par uski sambhavna hardware kharabi ki sambhavna se bhi kahin kam hai.

### Space complexity kya hai?

Ek wing ka array: `O(n)`. In-place selection ko bas kuch variables chahiye. Python list version nayi lists banata hai, ek waqt me zyada se zyada `O(n)`.

### Dilchasp observations

- Median **doori ke jod** ko sabse chhota karta hai: agar sab students ko line par ek jagah chal kar jaana ho, to median wali jagah kul chalna sabse kam karti hai. Isiliye median "meeting point" samasyaon me aata hai, jaise is chapter ki related samasya.
- Even `n` ke liye do beech wali heights ke beech ki **har** height wahi sabse chhota kul farak deti hai. Lower median bas ek tay chunaav hai, taaki jawab ek hi rahe.
- Chhote cases me index `(n - 1) / 2`: `n = 1` se 0, `n = 2` se 0, `n = 3` se 1, `n = 4` se 1, `n = 5` se 2, `n = 6` se 2. Har even `n` apna index apne theek neeche wale odd `n` ke saath baantta hai, jo bilkul "lower" chunaav hai. Code se pehle ye chhoti table likhna upper-median bug ko muft me pakad leta hai.
- Median ke aas-paas ki ginti "25% aur 75% points ke beech ke students" jaisi nahi hai. Ye asli heights par nirbhar hai, positions par nahi.
- In-place select ke baad array median ke aas-paas bata hota hai: `(n - 1) / 2` se neeche ke indexes par sab `m` se zyada nahi, upar sab kam se kam `m`. Ginti ise use kar sakti thi, par zaroorat nahi.
- C++ wale `nth_element(a.begin(), a.begin() + (n - 1) / 2, a.end())` likhenge. Ye introselect hai: quickselect jo bura chalta dikhe to pakke tareeke par chala jaata hai. Java me `nth_element` nahi, jo quickselect zabaani yaad rakhne ki ek wajah hai.
- Random pivot **pehle se bane inputs** se bachata hai. Hacks wale judges par koi **fixed seed** ke khilaaf input bana sakta hai; ghadi se seed karna wo aakhri darwaza bhi band kar deta hai.

### Aam galtiyan

- `sorted[n / 2]`: even `n` ke liye upper median.
- `abs(h - m) < d`: theek `d` door wale students kho jaate hain.
- Pehle ya aakhri element ka pivot: sorted, ulti ya "sabse lamba pehle" wings par `3n^2 / 8`.
- Two-way split: sab-barabar wing par `3n^2 / 8`, random pivot ke saath bhi.
- Random pivot `lo..hi` ki jagah poore array se chunna: pivot range ke bahar ho sakta hai, aur partition toot jaata hai.
- Bhool jaana ki ginti wing ki **original** heights par honi chahiye. Yahan badle kram wale array me wahi heights hain, to theek hai; jo version sirf aakhri round ka bacha hissa ginta, wo galat hota.
- Saari wings ek array me padh kar sab par select karna: wings alag hain.
- `10^4` wings me faile `10^5` numbers ke liye Java me `Scanner` ya C++ me unbuffered `cin`: sahi, par dheema input selection se zyada kharcha kar sakta hai.

### Brute force se testing

Brute force har wing sort karke index `(n - 1) / 2` padhta hai. Bahut si chhoti wings se stress test karo: size 1 se 12, heights 1 se 20 (bahut ties), `d` 0 se 5. Upper-median bug tab dikhta hai jaise hi kisi even wing ki do beech wali heights alag hon, aur strict-distance bug jaise hi koi student theek `d` door ho. Dheeme bugs chhoti wings par kabhi nahi dikhte; unhe badi sorted, "sabse lamba pehle" aur sab-barabar wings chahiye, isiliye anti tests hain. Unka time alag se naapo: das second baad aaya sahi jawab bhi galat solution hai.

### Edge cases jo hamare tests jaanchte hain

Ek student; do barabar students; do alag students (chhota wala median); `d = 0`; sabko dhakne wala `d`; theek `d` door students; even wings jinke do beech barabar hain aur jinke do beech door hain; sorted, ulti, pehle badhti phir ghatti aur "sabse lamba pehle" wings; sab-barabar wings; sirf chaar alag heights wali wings; `10^5` ki ek wing; `10^4` ki das wings; random size ki hazaar chhoti wings; sabse badi heights aur `d`.

### Interview follow-ups

- "Upper median, ya do beech walon ka average." Index `n / 2` bhi select karo; average ke liye dono select karo ya pehle select ke baad right hisse ka minimum lo.
- "Heights ek-ek karke aati hain; har ek ke baad median print karo." Quickselect har baar `O(n)` kaam dobara karega. Do heaps (neeche wale aadhe ke liye max-heap, upar wale ke liye min-heap) ise har student `O(log n)` me karte hain. Heaps tum is stage me aage miloge.
- "Pakka linear time." Median of medians: paanch-paanch ke groups, group medians ka recursive median pivot. Worst case `O(n)`, practice me dheema.
- "Median ke sabse paas k students." `m` se dooriyan nikalo aur `k` sabse chhoti dooriyan select karo: yahi agli samasya ka idea hai.
- "Weighted median": har student ek weight ke saath ginta hai. Quickselect tab bhi chalta hai agar har round har taraf ke weight ko kul ke aadhe se compare kare.

**Reflection naye idea ko purane se jodta hai: median bas `k = (n + 1) / 2` ke saath `k`-va sabse chhota hai, aur quick sort lesson ke do khatre, andaaza lagne wala pivot aur bahut saari barabar keys, tay karte hain ki wo selection `10^5` steps ka padega ya `3.75 · 10^9` ka.**
