## Samasya

**`n` season totals aur zyada se zyada 10 sawaal diye hain; har sawaal "`k`-va sabse chhota total kya hai?" ka jawab quickselect se do. `k` 1-based hai, barabar totals ek-ek karke gine jaate hain, aur totals sorted, ulte ya sab barabar ho sakte hain.**

```text
Input                     Output
7 3                       18
52 18 75 18 90 41 66      52
1 4 7                     90
```

Badhte kram me totals hain `18 18 41 52 66 75 90`. Position 1 par 18 hai, position 4 par 52, position 7 par 90.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal maayne rakhte hain: "kya `k` 1 se gina jaata hai ya 0 se?", "kya barabar values alag gini jaati hain?" aur "sabse bure haal me input kaisa dikhta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` totals ki ek list aur `q` sawaal milte hain.
- Sawaal sorted list ki **position `k`** wala total poochhta hai, **1** se gin kar.
- Barabar totals **alag positions** lete hain.
- List har sawaal ke liye wahi hai.
- Function ko **quickselect** use karna chahiye, aur wo apne array ka kram badal sakta hai, to har sawaal ko **nayi copy** milti hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int kthSmallest(vector<int>& a, int k) {
    // the answer is the value that sorting would put at index k - 1
    // repeat: pick a random pivot value, split a[lo..hi] into < v, == v, > v
    //         keep only the part that contains index k - 1
}
```

Har line abhi nahi pata. Par ye pata hai ki ye array aur `k` leta hai aur ek value lautata hai.

### Input ke baare me sawaal

- Kya `k` 1-based hai? **Haan.** `k = 1` sabse chhota hai, `k = n` sabse bada. Code me hum **index `k - 1`** dhoondhte hain.
- Kya totals dohra sakte hain? **Haan**, sab ke sab bhi.
- Kya list pehle se sorted ho sakti hai? **Haan**, ya ulti. Hamare tests me dono hain.
- Kitna bada? **`n` `7 · 10^4` tak, `q` 10 tak**, totals `10^9` tak (wo `int` me aate hain).

### Output ke baare me sawaal

- Har sawaal ki ek line, poochhe gaye kram me? **Haan.**
- Kya do sawaal ek hi `k` poochh sakte hain? **Haan**, aur wo ek hi value print karte hain.

> **Note:** Statement ke shabd "sorted, ulte ya sab barabar" ek chetavani hain. Yahi wo inputs hain jo laaparwah quickselect ko dheema bana dete hain. Jab statement sabse bure inputs ki taraf ishara kare, to tests me wo honge.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
totals 52 18 75 18 90 41 66,  k = 1, 4, 7   ->  18, 52, 90
```

**Kyun ye example?** Ye pehla sample hai. Ye sabse chhota, beech wala aur sabse bada poochhta hai, to 1-based ginti ke dono sire jaanchta hai. Do 18 barabar hain, aur 1st sabse chhota unme se ek hai.

```text
totals 30 30 10 30 20,  k = 2, 3, 5   ->  20, 30, 30
```

**Kyun ye example?** Ye doosra sample hai. Teen totals 30 hain, to positions 3, 4 aur 5 sab par 30 hai. Jo tareeka barabar values phenk deta hai, ya har value ek hi baar ginta hai, wo `k = 5` galat karta hai.

```text
totals 10 20 30 40 50 60,  k = 1   ->  10
```

**Kyun ye example?** List pehle se sorted hai. Jawab saaf hai, par yahi list fixed-pivot quickselect ko dheema banati hai. Achha tareeka yahan bhi tez hona chahiye.

Hand run ke liye hum pehla sample lenge.

Kuch observations:

- "Position `k`" ka jawab wo value hai jo sorting index `k - 1` par rakhti hai. To **ek baar sort karna har sawaal ka jawab deta hai.**
- Par ek sawaal ke liye poora sorted kram nahi chahiye. Koi bhi value `v` lo aur gino: agar 3 totals `v` se chhote hain, to `v` (agar hai) sorted kram me unke theek baad, positions 4, 5, ... par baithta hai. Bas itna hi batata hai ki jawab kis **taraf** hai.
- Ek split ke baad hum wo taraf **phenk** sakte hain jisme jawab nahi. Quickselect aur quick sort ka yahi farak hai: quick sort **dono** taraf recurse karta hai, quickselect **ek** taraf.

### Brute force

Ek copy ek baar sort karo aur har sawaal ke liye index `k - 1` padho:

```python
s = sorted(marks)
for k in ks:
    print(s[k - 1])
```

Ye `O(n log n + q)` hai. `n = 7 · 10^4` ke liye lagbhag `1.1 · 10^6` comparisons, har language me tez. Yahan ye sach me achha solution hai, aur ye hamara checker hai. Ise yaad rakho, kyunki editorial end me iski taraf laut kar aayega.

To quickselect kyun seekhein? Kyunki quickselect se ek sawaal **`O(n)` expected** ka padta hai, `O(n log n)` ka nahi. Jab list bahut badi ho, ya sirf ek value chahiye, tab ye maayne rakhta hai. Yahi C++ `nth_element` ke peeche ka idea hai, linear time me median dhoondhne ka, aur agli do samasyaon ka. Yahan hum ise wahan practise karte hain jahan brute force har jawab jaanch sakta hai.

### Optimal

Quickselect, ek round ek baar me. Hum ek range `a[lo..hi]` rakhte hain jisme index `idx = k - 1` pakka hai.

1. `lo..hi` me ek **random** index chuno aur `v` ko wahan ki value maano.
2. Lesson ke three-way partition se `a[lo..hi]` ko teen hisson me todo: `a[lo..lt-1] < v`, `a[lt..gt] == v`, `a[gt+1..hi] > v`.
3. Tay karo:
   - `idx < lt`: jawab `v` se chhota hai. `lo..lt-1` rakho.
   - `lt <= idx <= gt`: index `idx` par `v` ke barabar value hai. **Jawab `v` hai.** Ruk jao.
   - `idx > gt`: jawab `v` se bada hai. `gt+1..hi` rakho.

Python reference yahi kaam in-place split ki jagah nayi lists se karta hai, jo Python me chhota hai aur wahan utna hi tez:

```python
def kth_smallest(a, k):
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

List version me right jaane par `k` khud chhota hota hai: jo `len(less) + same` totals hum chhodte hain wo sab `v` se chhote ya barabar the, to jawab bade hisse ka `(k - len(less) - same)`-va sabse chhota hai. In-place version me index `idx` kabhi nahi badalta, kyunki hisse usi array ke andar rehte hain.

Ye raha pehle sample par ek in-place round, pivot value `v = 41` ke saath, taaki tum teeno hisse bante dekh sako. Ye `lt = 0`, `i = 0`, `gt = 6` se shuru hota hai.

```text
a[i]=52 > 41: swap a[0], a[6]   66 18 75 18 90 41 52   gt=5
a[i]=66 > 41: swap a[0], a[5]   41 18 75 18 90 66 52   gt=4
a[i]=41 == 41: i=1              41 18 75 18 90 66 52
a[i]=18 < 41: swap a[0], a[1]   18 41 75 18 90 66 52   lt=1, i=2
a[i]=75 > 41: swap a[2], a[4]   18 41 90 18 75 66 52   gt=3
a[i]=90 > 41: swap a[2], a[3]   18 41 18 90 75 66 52   gt=2
a[i]=18 < 41: swap a[1], a[2]   18 18 41 90 75 66 52   lt=2, i=3
```

Ab `a[0..1] = 18 18` chhote hain, `a[2..2] = 41` barabar hai, aur `a[3..6]` bade hain, kisi khaas kram me nahi. `k = 4` ke liye `idx = 3 > gt = 2`, to agla round sirf `lo = 3`, `hi = 6` par chalta hai. `k = 3` ke liye `idx = 2`, `lt..gt` ke andar hai, aur jawab 41 ek hi round me mil jaata hai. `k = 1` ya `k = 2` ke liye search `a[0..1]` par jaati hai.

Aage badhne se pehle ek complexity check. Ek round current range ki har value ko ek baar chhoota hai. Agar range har round aadhi hoti, to kul kaam `n + n/2 + n/4 + ...` hota, `2n` se kam. Random pivot theek aadha nahi karta, par wo kabhi-kabhi hi bahut bura hota hai, aur neeche wale expected `O(n)` ki poori kahani yahi hai.

Ye sahi kyun hai? Sorted kram me `v` se chhota har total `v` ke barabar har total se pehle aata hai, aur wo `v` se bade har total se pehle. To `< v` hisse ki sorted positions 1 se `len(less)` hain, `== v` hisse ki `len(less) + 1` se `len(less) + same`, aur baaki uske baad. Kaunsa interval `k` rakhta hai, ye jaanchna batata hai ki jawab kis hisse me hai. Range me jawab hamesha rehta hai, aur wo har round chhoti hoti hai (kam se kam pivot ka barabar hissa nikal jaata hai), to loop khatam hota hai.

Chalo pehle sample par haath se chalate hain, har sawaal ki shuruaat se. Neeche ke pivots wahi hain jo Python reference apne fixed seed se sach me chunta hai.

```text
k = 1, a = 52 18 75 18 90 41 66
  v = 52: less = 18 18 41 (3), same = 1.  1 <= 3        -> left, a = 18 18 41
  v = 18: less = (0), same = 2.           1 <= 0 + 2    -> found 18

k = 4, a = 52 18 75 18 90 41 66
  v = 90: less = 52 18 75 18 41 66 (6).   4 <= 6        -> left
  v = 41: less = 18 18 (2), same = 1.     4 > 3         -> right, k = 4 - 3 = 1, a = 52 75 66
  v = 66: less = 52 (1).                  1 <= 1        -> left, a = 52
  v = 52: less = (0), same = 1.           1 <= 1        -> found 52

k = 7, a = 52 18 75 18 90 41 66
  v = 18: less = (0), same = 2.           7 > 2         -> right, k = 5, a = 52 75 90 41 66
  v = 66: less = 52 41 (2), same = 1.     5 > 3         -> right, k = 2, a = 75 90
  v = 90: less = 75 (1), same = 1.        1 < 2 <= 2    -> found 90
```

Jawab 18, 52 aur 90 hain, bilkul expected output. Dekho list kitni tezi se chhoti hoti hai: `k = 7` ke liye doosra round hi paanch me se chaar totals phenk deta hai.

Pehle sawaal ka doosra round dekho. Pivot 18 hai, aur **do** 18 hain. Three-way split me dono barabar hisse me hain, aur `k = 1` turant usme pad jaata hai.

### Ye kitna tez hai?

Ausatan random pivot sorted kram ke beech wale aadhe hisse me kahin girta hai, to har round range ka zyada se zyada lagbhag teen-chauthaai rakhta hai. Tab kaam lagbhag `n + 3n/4 + 9n/16 + ...` hai, zyada se zyada `4n`. Dhyan se ginne par beech wale `k` ke liye ausatan lagbhag `3.4n` comparisons aate hain. To ek sawaal **`O(n)` expected** hai, aur das sawaal lagbhag `2.4 · 10^6` steps.

Worst case ab bhi `O(n^2)` hai: jo pivot hamesha sabse chhoti value ho, wo har round sirf ek item hataata hai. Random pivot ke saath iske liye har round bad luck chahiye, jo practice me kabhi nahi hota.

### Galat mod

**Galat mod 1: 0-based phisalna.** "Sort karo aur `s[k]` print karo." Pehle sample par ye `s[1] = 18`, `s[4] = 66` print karta hai aur phir `k = 7` par crash, kyunki `s[7]` end ke paar hai. **Seekh: jab statement "`k`-va" kahe, to turant likh lo "index `k - 1`".**

**Galat mod 2: `k`-va sabse bada.** "End se `k`-va `n - k` par hai." Index `n - k` `k`-va **sabse bada** hai. Pehle sample par `k = 1` 18 ki jagah 90 deta hai. Ye tabhi sahi hai jab list beech ke aas-paas symmetric ho. **Seekh: `k`-va sabse chhota index `k - 1` hai; `k`-va sabse bada index `n - k`. Dono par bharosa karne se pehle chhoti list par `k = 1` se jaancho.**

**Galat mod 3: aakhri element pivot.** Kai pehle versions Lomuto partition `pivot = a[hi]` ke saath copy karte hain. Random totals par ye tez hai. **Sorted** totals par `k = 1` ke saath pivot hamesha range ki sabse badi value hai, wo `hi` par girta hai, aur range **ek** se chhoti hoti hai: `n + (n - 1) + (n - 2) + ...`, lagbhag `n^2 / 2` comparisons. `n = 7 · 10^4` ke liye ye har sawaal `2.45 · 10^9` hai, aur hamare tests das poochhte hain. **Seekh: fixed pivot sorted ya ulte input par quickselect ko dheema sort bana deta hai. Pivot random chuno.**

**Galat mod 4: random pivot, par sirf do hisse.** Lomuto pivot ke barabar values ko ek taraf daalta hai. Agar **saare** totals barabar hain, to har value pivot ke barabar hai, kuch chhota nahi, pivot `lo` par girta hai, aur phir har round range se sirf ek item nikalta hai. Random chunna madad nahi karta, kyunki har chunaav wahi value hai. **Seekh: bahut saari barabar keys ko three-way split chahiye, taaki poora barabar block ek saath range se nikle.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum index `k - 1` dhoondhte hain (ya 1-based `k` lagataar rakhte hain, jaise Python list version)? Haan.
- Kya pivot `lo..hi` ke andar random chuna jaata hai? Haan: `lo + rnd(hi - lo + 1)`.
- Kya partition three-way hai, taaki barabar totals saath nikle? Haan.
- Kya har sawaal ko totals ki nayi copy milti hai? Haan: `vector<int> b = marks`, `marks.clone()`, `memcpy`. Select apna array bigaad deta hai.
- Kya hum har round sirf **ek** taraf rakhte hain? Haan, poori baat yahi hai.

Hamare C++, Java aur C references ek chhota fixed random generator use karte hain (lesson wala hi formula), to har run ek jaisa aur debug karna aasaan. Python reference `random.Random(2026)` use karta hai, aur JavaScript `Math.random()`.

Kya fixed seed surakshit hai? Hamare tests ke khilaaf, haan: wo kisi ek seed se ladne ke liye nahi bane. Par jis judge par doosre log tumhare code ke khilaaf inputs bhej sakte hain (Codeforces "hacks"), koi tumhara seed padh kar aisi list bana sakta hai jo har pivot ko bura bana de. Wahan generator ko ghadi se seed karo, jaise C++ me `chrono::steady_clock::now()` se. Jawab nahi badalte; sirf pivots badalte hain.

Recursion ki zaroorat nahi: quickselect sirf ek taraf rakhta hai, to `lo` ya `hi` ko badalne wala ek `while` loop recursive call ki jagah le leta hai. Iska matlab stack ki koi chinta nahi, worst case me bhi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: har frame ek round hai, jahan pivot ya to jawab paata hai ya ek taraf phenk deta hai.

[[visual:kth-dry-run]]

### Time complexity kya hai?

Quickselect ke liye har sawaal `O(n)` expected hai, plus totals copy karne ka `O(n)`. `q` sawaalon ke saath Time complexity `O(q · n)` expected hai: yahan lagbhag `10 · 3.4 · 7 · 10^4 ≈ 2.4 · 10^6` steps. Ek baar sort karna `O(n log n + q)` hai, lagbhag `1.1 · 10^6` comparisons.

### Space complexity kya hai?

Totals ki copy: `O(n)`. In-place select ko bas kuch variables aur chahiye.

### Dilchasp observations

- **Yahan ek baar sort karna bhi utna hi achha hai.** `q` 10 tak hone par ek baar sort lagbhag `n log n ≈ 16n` ka padta hai, aur das quickselects lagbhag `34n` ke. Sort thoda jeet bhi jaata hai. Quickselect tab jeetta hai jab bahut badi list ka **ek** order statistic chahiye, ya jab sawaalon ke beech list badalti hai. Kab seedha tool kaafi hai, ye jaanna bhi skill ka hissa hai.
- C++ me quickselect pehle se bana hai: `nth_element(b.begin(), b.begin() + k - 1, b.end())` sahi value ko index `k - 1` par average `O(n)` time me rakhta hai. Contests me use karo; interviews me khud likho.
- Java ka `Arrays.sort(int[])` dual-pivot quick sort hai. Normal data par tez, par khaas inputs ise dheema bana sakte hain, isliye kuch contest solutions pehle array **shuffle** karte hain, ya `Integer[]` ya `long[]` ko alag tareeke se sort karte hain. Lesson ne ye attack dikhaya tha.
- Select ke baad in-place version array ko aadha-adhoora kram me chhodta hai: index `k - 1` ke left sab jawab se chhote ya barabar, right sab bade ya barabar. Ye muft bonus agli samasyaen use karti hain.
- Median bas `k = (n + 1) / 2` hai (lower median ke liye). Wahi agli samasya hai.

### Aam galtiyan

- `s[k - 1]` ki jagah `s[k]`.
- Index `n - k`, jo `k`-va sabse bada hai.
- Fixed pivot (pehla ya aakhri element): sorted ya ulte totals par `O(n^2)`.
- Two-way partition: jab saare totals barabar hon tab `O(n^2)`.
- Copy bhool jaana. Original `marks` par select karna yahan sahi jawab deta hai (values nahi badalti), par original kram chala jaata hai, aur jo code baad me use chahta hai, jaise har student ka total print karna, wo toot jaata hai.
- Dono taraf recurse karna, jo quick sort hai, quickselect nahi.

### Brute force se testing

Brute force "sort karo aur index `k - 1` padho" hai, jis par bharosa aasaan hai. Dono ko bahut si chhoti random lists par chalao, values 1 se 9, taaki barabar values aam hon, aur har `k` 1 se `n` tak poochho. 0-based aur chhote ki jagah bada wale bugs turant dikhte hain. Dheeme bugs chhoti lists par bilkul nahi dikhte, isliye hamare tests me `7 · 10^4` totals ki sorted, ulti aur sab-barabar lists hain.

### Edge cases jo hamare tests jaanchte hain

Ek student, do barabar totals, saare totals barabar, values 1 aur `10^9`, sorted aur ulti lists, pehle badhti phir ghatti lists, sirf `k = n`, ek hi `k` kai baar, har `k` 1 se `n` tak, sirf paanch alag values wali lists, aur `7 · 10^4` totals par das sawaal.

### Interview follow-ups

- "`k`-va sabse bada." Index `n - k` dhoondho, ya `(n - k + 1)`-va sabse chhota.
- "List ka median." Lower median ke liye `k = (n + 1) / 2`. Agli samasya.
- "`k` sabse chhoti values khud, sorted." Index `k - 1` ke liye quickselect, phir sirf `a[0..k-1]` sort karo: `O(n + k log k)`. Do samasya baad.
- "Pakka `O(n)`, sirf expected nahi." Median-of-medians pivot worst-case `O(n)` deta hai; practice me dheema hai aur code karne ko kam hi poochha jaata hai.
- "Bahut saare sawaal, maan lo `10^5`." Tab ek baar sort karo; har sawaal par quickselect `O(q · n)` hoga.

**Reflection naye idea ko purane se jodta hai: quickselect wo quick sort hai jo har partition ki sirf ek taraf rakhta hai, aur quick sort ke do purane khatre, fixed pivot aur bahut saari barabar keys, ke yahan bhi wahi do ilaaj hain: random pivot aur three-way split.**
