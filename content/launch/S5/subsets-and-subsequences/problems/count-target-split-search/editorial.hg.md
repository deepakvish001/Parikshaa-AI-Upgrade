## Samasya

**`n ≤ 40` numbers (positive, negative ya zero) aur ek target `k` diya hai. Un subsets ko gino jinka sum theek `k` hai. Khaali subset ka sum 0 hai aur `k = 0` par wo gina jaata hai.**

```text
Input        Output
3 2          2
2 -1 3
```

`[2, -1, 3]` ke 8 subsets ke sums 0, 2, -1, 3, 1, 5, 2 aur 4 hain. Unme se do, `{2}` aur `{-1, 3}`, jod kar 2 banate hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle samasya ko ek system se samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "`n` kitna bada hai?" Jawab 40 hi is samasya ki poori kahani hai: ek search ke liye bahut bada, aur do ke liye kaafi chhota.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **entries** ki ek list milti hai. Har entry **positive, negative ya zero** ho sakti hai.
- Ek **group** ek **subset** hai: har entry ke liye hum "andar" ya "bahar" tay karte hain. Kram ka koi matlab nahi.
- Do groups tab alag hain jab wo **alag positions** chunte hain, chahe numbers barabar hon. Entries `[1, 1]` ke saath, "pehla 1" aur "doosra 1" do alag groups hain.
- Hum sum theek `k` wale groups ko **ginte** hain. Unhe print nahi karte.
- **Khaali** group bhi ek group hai. Uska sum 0 hai. To jab `k = 0`, wo hamesha gina jaata hai.
- `n` zyada se zyada **40** hai, to `2^40` tak groups hain.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
long long countTarget(const vector<long long>& a, long long k) {
    // return how many subsets of a have sum k
}
```

Abhi body nahi pata. Par input (entries aur `k`), output (ek ginti) aur uska type pata hai: subsets ki ginti `2^40` jitni badi ho sakti hai, to wo 64-bit number hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab 2 subsets hain: khaali wala aur akeli entry.
- Kya koi entry negative ho sakti hai? **Haan**, `-10^9` tak.
- Kya koi entry 0 ho sakti hai? **Haan.** Ek zero ginti ko double karta hai: har group use le ya chhod sakta hai, sum badle bina.
- Kya entries repeat ho sakti hain? **Haan.** Alag jagah ki barabar entries phir bhi alag choices hain.
- Kya `k` negative ya 0 ho sakta hai? **Haan**, `-4 · 10^10` se `4 · 10^10` tak.

### Numbers ke baare me sawaal

- Ek sum kitna bada ho sakta hai? **`40 · 10^9 = 4 · 10^10`.** Ye `2^31 - 1 = 2147483647` se aage hai, to sums ko 64 bits chahiye.
- Jawab kitna bada ho sakta hai? **`2^40 = 1099511627776`**, jab har entry 0 ho aur `k = 0`. Isko bhi 64 bits chahiye.
- Kya jawab kabhi 0 hota hai? **Haan**, jaise jab har entry even ho aur `k` odd.

### Output ke baare me sawaal

- Ek number? **Haan**, ginti.
- Kya groups ka kram matter karta hai? **Nahi.** Hum sirf unhe ginte hain.
- Koi modulo? **Nahi.** Sahi ginti 64 bits me aa jaati hai.

> **Note:** Type chunne se pehle hamesha sabse badi value jaancho. Yahan do badi values alag hain: ek **sum** `4 · 10^10` tak ja sakta hai, aur **ginti** `2^40` tak. Dono `2^31` paar karte hain, to C++ me dono `long long` aur Java me `long` hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Is chapter ka lesson turant ek auzaar deta hai: **pick/not-pick** recursion. Entry `i` par khade ho kar tay karo: ise pick karo ya skip. Jab har entry tay ho jaaye, hamare paas ek subset hai. Ye raha pehle sample `[2, -1, 3]` ka tree, har box me chalta sum. Left branches pick karti hain, right branches skip.

```text
                         (i=0, sum=0)
                  pick 2 /          \ skip 2
            (i=1, sum=2)             (i=1, sum=0)
        pick -1 /     \ skip      pick -1 /    \ skip
     (2, 1)           (2, 2)       (2, -1)      (2, 0)
     /    \           /    \       /    \       /    \
  (3,4)  (3,1)     (3,5)  (3,2)  (3,2) (3,-1) (3,3)  (3,0)
```

Neeche wali row me 8 leaves hain: sums 4, 1, 5, 2, 2, -1, 3, 0. Do leaves par 2 hai, to jawab 2 hai. Tree me `2^n` leaves hain, har subset ki ek.

Speed dhoondhne se pehle teen examples dekhte hain.

```text
n = 1, k = 0, a = [5]   ->  1
```

**Kyun ye example?** Ye sabse chhota input hai, aur iska akela jawab **khaali** subset hai. Jo hal khaali subset bhool jaata hai, wo yahan 0 print karta hai. Ye yaad dilata hai ki "koi entry nahi" bhi ek asli choice hai.

```text
n = 2, k = 1, a = [1, 1]   ->  2
```

**Kyun ye example?** Do groups `{first 1}` aur `{second 1}` me numbers same hain par groups alag hain. Jo bhi idea duplicates hatata hai, ya har **sum** ko sirf ek baar ginta hai, wo yahan toot jaata hai.

```text
n = 6, k = 0, a = [1000000000, -1000000000, 0, 7, -7, 0]   ->  16
```

**Kyun ye example?** Isme sab kuch mila hai: bahut badi values, negatives, do zeros aur `k = 0`. Sum-0 wala group dono badi values leta hai ya dono me se koi nahi (2 tareeke), 7 aur -7 dono ya koi nahi (2 tareeke), aur zeros me se koi bhi (4 tareeke): `2 · 2 · 4 = 16`. Khaali group in 16 me se ek hai.

Kuch observations:

- **Observation 1:** jawab sirf is par depend karta hai ki hum kaunsi entries chunte hain, unke kram par nahi. To hum list ko kahin bhi kaat sakte hain.
- **Observation 2:** zeros aur barabar values se **kai subsets ka ek hi sum** banta hai. Sahi ginti ko un sab ko ginna hoga.
- **Observation 3:** tree me `2^n` leaves hain. `n = 20` ke liye ye lagbhag `10^6` hai, tez. `n = 40` ke liye ye lagbhag `1.1 · 10^12` hai, bekaar.
- **Observation 4:** `2^40 = 2^20 · 2^20`. Jo kaam hum afford nahi kar sakte, wo do aise numbers ka **guna** hai jo hum afford kar sakte hain. Ye ek mazboot ishaara hai ki ek bade search ki jagah do chhote search karke unhe jodna chahiye.

### Brute force

Chalo index 0 se shuru karte hain aur seedhe har subset aazmate hain. Sabse aasan tareeka bitmask hai: `mask` ka bit `i` batata hai ki entry `i` group me hai ya nahi.

```python
count = 0
for mask in range(1 << n):
    s = 0
    for i in range(n):
        if mask >> i & 1:
            s += a[i]
    if s == k:
        count += 1
```

Pehle sample par, `mask = 0` khaali group hai jiska sum 0 hai; `mask = 1` `{2}` hai jiska sum 2 hai, ek hit; `mask = 6` `{-1, 3}` hai jiska sum 2 hai, ek aur hit. Baaki 5 masks chook jaate hain. To ginti 2 hai.

Lesson ki pick/not-pick recursion yahi kaam ek tree ki tarah karti hai:

```python
def count_from(i, s):
    if i == n:
        return 1 if s == k else 0
    return count_from(i + 1, s + a[i]) + count_from(i + 1, s)
```

Dono sahi hain. Dono saare `2^n` subsets dekhte hain. `n = 40` ke liye ye `1.1 · 10^12` leaves hain; `10^9` calls per second par bhi recursion aadhe ghante se zyada chalegi. **Seekh: jab `n` lagbhag 40 ho, to poora subset search bahut dheema hai, par aadhe items par search tez hai.**

Complexity ke dabbe yahan jaldi madad karte hain. `O(2^n)` hamare paas hai. `O(n log n)` ya `O(n)` ke liye koi structure chahiye jo hamare paas nahi: values kuch bhi ho sakti hain, to koi greedy niyam ya sorting trick tay nahi karti ki kaunse subsets `k` tak pahunchte hain. `2^40` aur `n log n` ke beech agla dabba `2^(n/2)` hai, lagbhag `10^6`, aur Observation 4 theek usi taraf ishaara karta hai.

### Optimal

List ko ek **left half** `a[0..mid-1]` aur ek **right half** `a[mid..n-1]` me kaato, `mid = n / 2` ke saath. Poori list ka har subset left half ke theek ek subset aur right half ke theek ek subset se bana hai. Agar left hissa `s` jodta hai, to poora group theek tab `k` jodta hai jab right hissa `k - s` jode.

```text
whole group  =  left part  +  right part
     k       =      s      +    k - s
```

To plan ye hai:

1. Left half ke **saare** `2^mid` subsets ke sums likho.
2. Right half ke **saare** `2^(n - mid)` subsets ke sums likho.
3. Har left sum `s` ke liye **gino** ki kitne right sums `need = k - s` ke barabar hain, aur wo ginti jodo.

Is idea ko **meet in the middle** kehte hain: do search dono siron se shuru hote hain aur kaat par milte hain.

Step 1 aur step 2 lesson ki pick/not-pick recursion hi hain, ek baar me ek half par. Function ko range `[i, end)` aur chalta sum milta hai, aur wo har leaf par sum rakhta hai:

```python
def collect_sums(a, i, end, s, out):
    if i == end:
        out.append(s)
        return
    collect_sums(a, i + 1, end, s + a[i], out)  # pick a[i]
    collect_sums(a, i + 1, end, s, out)  # skip a[i]
```

Is par bharosa karne ke liye leap of faith lagao. **Vaada:** `collect_sums(a, i, end, s, out)` `a[i..end-1]` ke har subset sum `x` ke liye `s + x` jodta hai. `i == end` par kuch nahi ka akela subset khaali wala hai, sum 0, to ye `s` jodta hai: vaada sahi hai. `i < end` ke liye, `a[i..end-1]` ka har subset ya to `a[i]` rakhta hai ya nahi; pehli call un subsets ko dekhti hai jo rakhte hain (sum me `a[i]` pehle se hai), doosri un ko jo nahi rakhte. Har subset theek ek baar aata hai.

Dhyan do ki half ka **khaali** subset bhi ek leaf hai: ye wo raasta hai jo har entry skip karta hai. Ise rehna chahiye. Ye "ye group is half se kuch nahi leta" ka matlab hai, aur kai groups aisa karte hain.

Step 3 ko "kitne right sums `need` ke barabar hain?" poochhne ka tez tareeka chahiye. Pichhle stages ke do achhe auzaar hain:

- **Sort aur binary search.** Right sums ko sort karo. Tab `need` ki saari copies ek block me saath baithti hain. Lower bound pehli position deta hai jiski value `≥ need` hai; upper bound pehli position jiski value `> need` hai. Block ka size dono ka farak hai. C++ me `equal_range` dono ek saath deta hai.
- **Ek hash map** jo har right sum ko batata hai ki wo kitni baar aaya. Python me `Counter(right)` ise ek line me banata hai.

C++, Java, C aur JavaScript references sort karke do bounds use karte hain; Python reference `Counter` use karta hai, kyunki `10^6` steps ke loop me Python ka binary search dheema hai. Dono same ginti dete hain.

```cpp
sort(right.begin(), right.end());
long long total = 0;
for (long long s : left) {
    long long need = k - s;
    auto range = equal_range(right.begin(), right.end(), need);
    total += range.second - range.first;
}
```

#### Index 0 se haath se chalao

Chalo pehla sample chalate hain, `a = [2, -1, 3]`, `k = 2`. Yahan `n = 3`, to `mid = 1`: left half `[2]` hai aur right half `[-1, 3]`.

Left half, `collect_sums(a, 0, 1, 0, left)` ke frames:

```text
collect_sums(i=0, s=0)      decide a[0] = 2
  collect_sums(i=1, s=2)    i == end: store 2        left = [2]
  collect_sums(i=1, s=0)    i == end: store 0        left = [2, 0]
```

Right half, `collect_sums(a, 1, 3, 0, right)` ke frames:

```text
collect_sums(i=1, s=0)          decide a[1] = -1
  collect_sums(i=2, s=-1)       decide a[2] = 3
    collect_sums(i=3, s=2)      store 2              right = [2]
    collect_sums(i=3, s=-1)     store -1             right = [2, -1]
  collect_sums(i=2, s=0)        decide a[2] = 3
    collect_sums(i=3, s=3)      store 3              right = [2, -1, 3]
    collect_sums(i=3, s=0)      store 0              right = [2, -1, 3, 0]
```

Sort karne par right sums `[-1, 0, 2, 3]` hain. Ab matching:

```text
left sum 2:  need = 2 - 2 = 0   block of 0 in [-1, 0, 2, 3] has size 1   total = 1
left sum 0:  need = 2 - 0 = 2   block of 2 in [-1, 0, 2, 3] has size 1   total = 2
```

Jawab 2 hai. Brute force se milao: pehla match "left hissa `{2}`, right hissa khaali" hai, group `{2}`. Doosra "left hissa khaali, right hissa `{-1, 3}`" hai, group `{-1, 3}`. Dono matches ek **khaali** hissa use karte hain. Khaali half-subsets ke bina ye sample 0 print karta.

#### Doosre sample par haath se chalao

`a = [1000000000, -1000000000, 0, 7, -7, 0]`, `k = 0`, `mid = 3`. Left half `[10^9, -10^9, 0]` ke 8 subsets hain. Unke sums, jis kram me recursion unhe rakhti hai (pehle pick):

```text
0, 0, 1000000000, 1000000000, -1000000000, -1000000000, 0, 0
```

Right half `[7, -7, 0]` se `0, 0, 7, 7, -7, -7, 0, 0` milte hain. Sort karke: `[-7, -7, 0, 0, 0, 0, 7, 7]`.

Har left sum 0 ko 0 chahiye: zeros ke block ka size 4 hai. 4 left sums 0 ke barabar hain, to wo `4 · 4 = 16` jodte hain. Har left sum `10^9` ko `-10^9` chahiye: block size 0. `-10^9` ke liye bhi wahi. Total: 16. Ye Observation 2 ka jaal kaam karte hue hai: right half ke **chaar** alag subsets ka sum 0 hai, aur har ek ko ginna hai.

#### Dekhne laayak galat raaste

**Galat raasta 1: poora tree.** Saari `n` entries par seedha pick/not-pick count sahi aur chhota hai. Ye har chhota test paas karta hai. `n = 40` par ise `2^40` leaves chahiye aur ye time me kabhi khatam nahi hota. **Seekh: subsets ke saath `n ≤ 40` ka matlab "20 ke do halves" hai, "40 ka ek tree" nahi.**

**Galat raasta 2: haan/na wala binary search.** Ye likhne ka mann karta hai:

```python
j = bisect_left(right, need)
if j < len(right) and right[j] == need:
    total += 1
```

Ye sirf "kya `need` hai?" ka jawab deta hai. Ye 1 jodta hai chahe `need` ke block me chaar sums hon, jaise doosre sample me, jahan ye 16 ki jagah 4 print karta hai. Saari 40 entries 0 hon to ye `2^40` ki jagah `2^20` print karta hai. **Seekh: jab matches ginte ho, to block ka size chahiye (upper bound minus lower bound), sirf ye nahi ki wo hai ya nahi.**

**Galat raasta 3: half ka khaali subset chhodna.** Jo half sums bitmasks se banata hai, wo loop `mask = 1` se shuru kar sakta hai, ye soch kar ki "group me kuch to hona chahiye". Par group ka left hissa khaali ho sakta hai, aur right hissa bhi. Unke bina, har wo group kho jaata hai jo poora ek half ke andar hai. Pehla sample 2 ki jagah 0 print karta hai. **Seekh: kaat me "is half se kuch nahi" bhi ek choice hai, aur yahi choice half ko poore se jodti hai.**

**Galat raasta 4: 32-bit numbers.** C++ ya Java me, `10^9` ki 20 entries ka `int` sum `2 · 10^10` hai, jo wrap ho jaata hai. `2^40` ki `int` ginti bhi wrap hoti hai. Chhote samples paas ho jaate hain, to ye galti bade tests tak chhupi rehti hai. **Seekh: type sabse badi value se chuna jaata hai, jo humne sawaalon me nikaali.**

#### Ye sahi kyun hai: ek chhota proof

`L` left sums ki list ho aur `R` right sums ki, dono repeats ke saath. Poori list ke har subset `G` ko jode `(G ∩ left half, G ∩ right half)` se milao. Ye groups aur jodon (ek left subset, ek right subset) ke beech ek-se-ek mel hai: har group theek ek joda deta hai, aur har joda wapas theek ek group banata hai. Group ka sum dono hisson ke sums ka jod hai. To sum `k` wale groups ki ginti un jodon `(x, y)` ki ginti hai, jahan `x` ek left subset aur `y` ek right subset hai, aise ki `sum(x) + sum(y) = k`. Ek fixed `x` jiska sum `s` hai, uske liye achhe `y` theek wo right subsets hain jinka sum `k - s` hai, aur unki ginti `R` me `k - s` ke block ka size hai. Ise har `x` par jodne se, yaani `L` ki har entry par, jawab milta hai. `L` aur `R` ki har entry ek subset hai (recursion har subset theek ek baar likhti hai, jaise humne leap of faith se jaancha), to kuch do baar nahi gina jaata aur kuch chhootta nahi.

#### Kitni gehri, kitni tez, kitni memory?

Recursion half ki har entry par ek level jaati hai, to ye zyada se zyada `20 + 1 = 21` frames gehri hai. `h` entries wala har half `2^(h+1) - 1` calls karta hai: `h = 20` ke liye har half me lagbhag `2 · 10^6` calls.

`2^20` sums sort karne me lagbhag `2^20 · 20 = 2 · 10^7` steps lagte hain. `2^20` left sums me se har ek lagbhag 20 steps ke do binary search karta hai. To worst case me total lagbhag `10^8` simple steps hai, C++ me ek second se kaafi kam.

> **Note:** C++, Java, C aur JavaScript references me ek chhota speed trick hai: wo **left** sums ko bhi sort karte hain. Sahi jawab ke liye ye zaroori nahi. Par tab values `need = k - s` ghatte kram me aati hain, to binary searches right list me kram se chalte hain, aur jo memory wo chhoote hain wo pehle se processor ke cache me hoti hai. Hamari machine par isse poora program lagbhag do guna tez hua. Pehle sahi jawab, phir speed: plan wahi raha, sirf kaam ka kram badla.

Memory sums ki do lists hain: 8 bytes ke `2 · 2^20` numbers, lagbhag 16 MB.

#### Theek beech me hi kyun kaatein?

Koi bhi kaat sahi hai: upar ke proof ne kabhi use nahi kiya ki kaat kahan hai. Kaat sirf kharcha badalti hai. `h` entries wale left half ke saath kaam lagbhag `2^h + 2^(n - h)` hai, plus sorting. `n = 40` ke liye aazmao:

```text
h = 10:  2^10 + 2^30  =  about 1.07 · 10^9
h = 15:  2^15 + 2^25  =  about 3.4 · 10^7
h = 20:  2^20 + 2^20  =  about 2.1 · 10^6
```

Bada half hamesha kharcha tay karta hai, to sabse achhi kaat dono halves ko barabar karti hai. 20 ki jagah 10 par kaatne se program lagbhag 500 guna dheema ho jaata hai, aur `2^30` sums ki list memory me aayegi bhi nahi. Yahi wajah hai ki binary search range ko beech me kaatta hai: tedhi kaat ek bada hissa chhod deti hai.

Odd `n` ke liye, jaise `n = 39`, halves 19 aur 20 ke hain. Kaunsa bada hai isse farak nahi padta. Hamara code `mid = n / 2` use karta hai, to right half ko extra entry milti hai.

Memory par ek aur jaanch: **dono** halves ko hash maps me kyun na rakhein, ya lists ko chhod hi kyun na dein? Kam se kam ek list rakhni padti hai, kyunki har left sum ko saare right sums dekhne hain. `2^20` sums ki ek list rakh kar doosri ko stream karna bhi chalega: left sums ek-ek karke banao aur har ek ko turant match karo. References dono lists rakhte hain kyunki code aasan hai, aur 16 MB limit ke andar aaraam se hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `mid = n / 2` hai, taaki odd `n` par halves me `mid` aur `n - mid` entries hon, dono cover? Haan.
- Kya `collect_sums` sum **sirf** leaf `i == end` par rakhta hai, taaki har subset ek baar rakha jaaye? Haan.
- Kya har half ka **khaali** subset rakha gaya? Haan: sab skip karne wala raasta sum 0 ke saath leaf tak pahunchta hai.
- Kya kisi binary search se pehle right sums **sort** hue? Haan.
- Kya hum **block size** (upper bound minus lower bound) jodte hain, 1 nahi? Haan.
- Kya sums, `need` aur total 64-bit hain? Haan.
- `n = 1` ke liye left half khaali hai: `collect_sums(a, 0, 0, 0, left)` sirf 0 rakhta hai. Kya ye chalta hai? Haan: har group ka left hissa khaali hai, aur ginti sirf right half se aati hai.

Python, C++ aur Java references `need`, `found` aur `total` ko naam wale variables me rakhte hain, taaki dry run har match dikha sake.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Pehle left half ki leaves 2 aur 0 rakhti hain, phir right half ki leaves 2, -1, 3 aur 0. Phir har left sum right par apna saathi dhoondhta hai.

[[visual:split-search-dry-run]]

### Time complexity kya hai?

`h` entries ka har half `2^(h+1) - 1` calls karta hai, `O(2^h)`. Right sums sort karna `O(2^h · h)` hai, aur binary searches ke `2^h` jode bhi `O(2^h · h)`. `h ≈ n / 2` ke saath Time complexity `O(2^(n/2) · n)` hai: `n = 40` ke liye lagbhag `2 · 10^7` steps, poore tree ke `1.1 · 10^12` leaves ke muqable. Sorting ki jagah hash map se matching average me `O(2^(n/2))` hai.

### Space complexity kya hai?

Do lists `2^mid + 2^(n - mid)` sums rakhti hain: `O(2^(n/2))`, `n = 40` ke liye lagbhag `2 · 10^6` numbers. Recursion zyada se zyada 21 frames use karti hai, `O(n)`.

### Dilchasp observations

- Poore tree me `2^40` leaves hain; do half trees me `2^20` har ek. Humne kaam ka **guna** ek **jod** se badal diya, sums ki ek list ki memory ke daam par.
- Recursion bilkul nahi badli. Sirf uski range badli: `[0, n)` ki jagah `[0, mid)` aur `[mid, n)`. Achha recursive function apni range arguments me leta hai, taaki dobara use ho sake.
- Khaali subset teen jagah aata hai: ek group ki tarah (jab `k = 0`), khaali left hissa, aur khaali right hissa. Aakhri do hi kaat ko kaam karwate hain.
- Do lists ke beech matches ginna sorting aur hashing stages ka pattern hai: sort karke block sizes lo, ya hash map se gino. Meet in the middle bas do lists banata hai.
- Values negative ho sakti hain, to "sum `k` paar kare to ruk jao" jaisi koi pruning yahan surakshit nahi. Jo raasta `k` paar gaya, wo ek negative entry se wapas neeche aa sakta hai.

### Aam galtiyan

- `n = 40` ke liye poora `2^n` tree chalana.
- Haan/na binary search (`binary_search`, `==` check ke saath `bisect`) jo block size ki jagah 1 jodta hai.
- Half masks ko 1 se shuru karna, ya "khaali subset skip karo" jaisa check lagana, jo ek half ke andar ke har group ko kho deta hai.
- `int` sums (20 · `10^9` `2^31` paar karta hai) ya `int` jawab (`2^40` tak).
- Binary search se pehle right sums sort karna bhoolna.
- `k ≠ 0` par khaali group ginna, ya `k = 0` par na ginna. Recursion dono khud sahi sambhalti hai: khaali group ka sum 0 hai aur wo sirf `k = 0` par gina jaata hai.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1` (khaali left half); `k = 0` jab koi aur zero-sum group nahi; saare zeros (jawab `2^40`, aur brute force ke liye `2^16`); saari barabar values (`C(40, 20) = 137846528820`); jode `v, -v`; sirf 3 numbers se bani values, jo barabar sums ke bade blocks banati hain; odd `n`; sabse chhota aur sabse bada `k`; `2^31` paar karte sums; aur 0 wale jawab.

### Interview follow-ups

- "Ginti nahi, sum `k` wala ek group print karo." Har sum ke saath subset (ya uska mask) rakho. Jab left sum ko saathi mile, dono masks jod do.
- "Sum **zyada se zyada** `k` wale groups gino." Right sums sort karo; har left sum `s` ke liye `k - s` ka upper bound batata hai ki kitne right sums kaafi chhote hain. Wahi plan, do ki jagah ek bound.
- "Wo group dhoondho jiska sum `k` ke sabse **kareeb** hai." Har left sum ke liye right sums me `k - s` ke aas-paas ki values binary search se dhoondho aur sabse achha farak rakho.
- "Agar saari values positive hon aur `k` chhota ho, jaise `k ≤ 10^5`?" Tab sum ke hisaab se ginti ki table `O(n · k)` me chalti hai; ye idea agle stage me milega.
- "Kya ise `O(2^(n/2) · n)` se tez kar sakte ho?" Haan: ek half ke sums pehle se sorted ban sakte hain, sorted list ko agli entry se khiski copy ke saath merge karke, level dar level. Tab sort nahi chahiye, aur matching two pointers se `O(2^(n/2))` me ho sakti hai.

**Reflection naye idea ko purane se jodta hai: lesson ka pick/not-pick tree har subset likhta hai, aur do sorted lists me jode ginna sorting stage ka purana kaam hai. Meet in the middle bas tree ko uski kamar par kaatta hai, taaki `2^20` leaves ke do trees `2^40` leaves ke ek tree ka kaam kar dein.**
