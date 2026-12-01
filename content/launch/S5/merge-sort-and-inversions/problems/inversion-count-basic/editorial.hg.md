## Samasya

**Coaches ke wo jode `i < j` gino jinke rake numbers kram se bahar hain, `c[i] > c[j]`, `7 · 10^4` coaches tak. Barabar numbers nahi gine jaate. Jawab `2^31 - 1` paar kar sakta hai.**

```text
Input              Output
5                  7
40 20 50 20 10
```

40 kram se bahar hai 20, 20 aur 10 ke saath (3 jode). Pehla 20, 10 ke saath (1). 50, 20 aur 10 ke saath (2). Doosra 20, 10 ke saath (1). Kul 7. Dono 20 barabar hain, to wo jodha nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sab tay karte hain: "kya barabar numbers gine jaate hain?" aur "jawab kitna bada ho sakta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` numbers ki ek list `c` milti hai.
- Jodha do **positions** `i < j` hai. Positions ka kram maayne rakhta hai: engine ke paas wala coach `i` hai.
- Jodha tab ginta hai jab `c[i] > c[j]`, **strictly** bada.
- Hum **ek number** print karte hain: aise kitne jode hain.
- Ginti **`2^31 - 1` se badi** ho sakti hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long countInversions(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    // base case: one coach, no pair
    // pairs inside the left half + pairs inside the right half (leap of faith)
    // + pairs across the halves, counted during the merge
}
```

Har line abhi nahi pata. Par ye pata hai ki function apna hissa sort karta hai aur ek 64-bit ginti lautata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab koi jodha nahi aur jawab 0 hai.
- Kya do coaches ka number ek ho sakta hai? **Haan.** Aisa jodha kram se bahar **nahi** hai.
- Numbers kitne bade hain? **1 se `10^9` tak.** Wo 32-bit `int` me aa jaate hain; sirf ginti ko 64 bits chahiye.
- Kitne coaches? **`7 · 10^4` tak.**

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? Jab har jodha kram se bahar ho, to `n(n-1)/2`. `n = 7 · 10^4` ke liye ye `2449965000` hai. Sabse bada 32-bit `int` `2147483647` hai. **To ginti ko 64 bits chahiye.**
- Kya 0 mumkin hai? **Haan**, jab numbers kabhi neeche nahi jaate.

> **Note:** "Numbers `int` me aate hain, to jawab bhi aayega" yahi jaal hai. Jodon ki ginti `n^2` ki tarah badhti hai, numbers se kahin tez. Hamesha sabse bade jawab ka andaaza lagao, sirf sabse bade input ka nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
60 50 40 30 20 10   ->  15
```

**Kyun ye example?** Ye doosra sample hai: poori ulti train. `6 · 5 / 2 = 15` me se har jodha kram se bahar hai. 6 coaches ke liye ye sabse bada jawab hai, aur `7 · 10^4` coaches wala iska bada bhai `int` ko overflow karta hai.

```text
5 5   ->  0
```

**Kyun ye example?** Do barabar numbers. Ye inversion nahi hai, kyunki niyam strictly `c[i] > c[j]` hai.

```text
30 40 10 20   ->  4
```

**Kyun ye example?** Ise halves me todo: `[30 40]` aur `[10 20]`. Kisi half ke andar kuch bhi kram se bahar nahi. Saare 4 jode **aar-paar** hain: 30, 10 aur 20 ke saath, 40, 10 aur 20 ke saath. Yahi wo case hai jise merge ko sambhaalna hai.

Haath se chalane ke liye hum pehla sample lenge. Isme ek tie hai (dono 20), halves ke andar ke jode hain, aur aar-paar ke jode bhi.

Kuch observations:

- List ko `mid` par kaato. Har jodha `i < j` theek ek tarah ka hai: dono left half me, dono right half me, ya `i` left me aur `j` right me (**aar-paar**).
- Half ke andar ke jode chhoti list par wahi samasya hain: ye recursion ka kaam hai.
- Aar-paar ke jodon ke liye **har half ke andar ka kram maayne nahi rakhta**. Left half ko kaise bhi ulat-pulat karo, left number har right number se pehle hi rehta hai. To hum pehle dono halves ko **sort** kar sakte hain, aur aar-paar ki ginti wahi rehti hai.
- Jab dono halves sorted hon, to aar-paar ke jode ek merge me gine ja sakte hain.

### Brute force

Har jodha jaancho:

```python
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] > a[j]:
            count += 1
```

Ye sahi hai, aur yahi wo checker hai jis par hum bharosa karte hain. Par ye `n(n-1)/2` checks karta hai: `7 · 10^4` coaches ke liye `2.45 · 10^9`. Iske liye C++ ko bhi ek second se zyada chahiye, aur Python ko minute.

Dheema kitna dheema hai? Kuch train lambaiyon ke liye kaam ye raha:

```text
n          pairs n(n-1)/2     merge steps about n * log2(n)
10         45                 33
1000       499500             9966
70000      2449965000         1126655
```

10 coaches ke liye dono kareeb hain. `7 · 10^4` coaches ke liye brute force lagbhag 2000 guna zyada kaam karta hai. Yahi fark, exact numbers nahi, kuch behtar dhoondhne ki wajah hai.

Ab complexity ki jaanch. `O(n^2)` bahut dheema hai, to lakshya kya hai?

- `O(n)` ke liye har coach ke liye `O(1)` me jaanna hoga ki uske peeche kitne chhote coaches hain. Iske liye abhi hamare paas koi structure nahi.
- `O(n log n)` sorting ki keemat hai. Upar ka observation kehta hai ki halves sort karne se aar-paar ki ginti wahi rehti hai. Ye merge sort ki taraf ishaara hai.

Pehle ek galat raasta. "Poori list sort karo, aur har coach ke liye binary search se usse chhote numbers gino." Ye train me **kahin bhi** chhote coaches ginta hai, uske aage ya peeche. Sorting positions bhool jaati hai, aur positions hi `i < j` ka matlab hain. **Seekh: poore input ko sort karna wahi kram mita deta hai jiske baare me sawaal hai. Merge sort ek half ko tabhi sort karta hai jab uske apne jode gine ja chuke hon, to kuch nahi khota.**

### Optimal

Ginti lautane wala merge sort:

- **Base case:** `lo >= hi`, ek coach, koi jodha nahi. 0 lautao.
- **Recursive case:** `mid = (lo + hi) / 2`. **Leap of faith** se, `countInversions(lo, mid)` left half ke andar ke jode ginta hai aur use sort karta hai; `countInversions(mid + 1, hi)` right half ke liye wahi karta hai.
- **Combine:** do sorted halves ko merge karo. Jab bhi merge ek **right** number `a[j]` le jabki left numbers `a[i..mid]` abhi intezaar kar rahe hon, `mid - i + 1` jodo.

`mid - i + 1` kyun? Merge `a[j]` isliye leta hai kyunki `a[j] < a[i]`. Left half sorted hai, to `a[i] <= a[i+1] <= ... <= a[mid]`. Tab `a[j]`, `a[i..mid]` me se **har ek** se chhota hai, aur original train me un me se har ek `a[j]` se pehle tha. Ye `mid - i + 1` jode hain. `i` se pehle ke left numbers output me ja chuke hain; un me se har ek `a[j]` se pehle liye gaye kisi right number se zyada nahi tha (ya khud `a[j]` se zyada nahi), to wo `a[j]` se zyada nahi aur uske saath koi jodha nahi banata.

```python
def count_inversions(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    inv = count_inversions(a, tmp, lo, mid) + count_inversions(a, tmp, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            inv += mid - i + 1
            j += 1
        k += 1
    while i <= mid:
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return inv
```

Chalo pehle sample, `40 20 50 20 10` (indexes 0 se 4), ka recursion tree banate hain.

```text
[0..4]  40 20 50 20 10            mid = 2
├── [0..2]  40 20 50              mid = 1
│   ├── [0..1]  40 20             mid = 0
│   │   ├── [0..0]  40            base case, 0
│   │   └── [1..1]  20            base case, 0
│   │   merge [40] + [20]         20 passes 40: +1        returns 1
│   └── [2..2]  50                base case, 0
│   merge [20 40] + [50]          no right number first   returns 1 + 0 + 0 = 1
└── [3..4]  20 10                 mid = 3
    ├── [3..3]  20                base case, 0
    └── [4..4]  10                base case, 0
    merge [20] + [10]             10 passes 20: +1        returns 1
merge [20 40 50] + [10 20]        across pairs: 5         returns 1 + 1 + 5 = 7
```

Ab aakhri merge, har half ke index 0 se step-by-step. Left `L = [20 40 50]` (`i` 0 se 2 tak chalta hai), right `R = [10 20]`.

```text
L waiting   R[j]  compare          takes  adds
20 40 50    10    20 <= 10? no     10     3 (20, 40, 50)
20 40 50    20    20 <= 20? yes    20     0 (tie goes left)
40 50       20    40 <= 20? no     20     2 (40, 50)
40 50       -     R empty          40 50  0
```

Aar-paar ke jode: `3 + 2 = 5`. Kul `1 + 1 + 5 = 7`, expected output.

Chalo example `30 40 10 20` bhi chalate hain, jahan sab kuch ek merge me hota hai. Dono halves `[30 40]` aur `[10 20]` pehle se sorted hain aur unke andar 0 jode hain.

```text
L waiting   R[j]  compare          takes  adds
30 40       10    30 <= 10? no     10     2 (30, 40)
30 40       20    30 <= 20? no     20     2 (30, 40)
30 40       -     R empty          30 40  0
```

`2 + 2 = 4`, aur brute force bhi yahi kehta hai: (30, 10), (30, 20), (40, 10), (40, 20).

Pehli table ki doosri row dekho. Right 20 left 20 se milta hai, aur tie **left** wale ko pehle bhejta hai. Agar right 20 pehle jaata, to wo 3 jodta (20, 40 aur 50 intezaar me), aur un "jodon" me se ek 20 vs 20 hai, jo kram se bahar nahi.

> **Note:** Sabse gehre point par stack me frames `[0..4]`, `[0..2]`, `[0..1]` aur `[0..0]` hain. Har frame apna `inv` rakhta hai: left call ka nateeja, phir right call ka nateeja, phir merge ke jode hue. Ginti return values ke saath tree me upar jaati hai, theek waise jaise sorted halves jaati hain.

Ginne ki ek doosri, utni hi acchi jagah bhi hai. **Right** number ke nikalne par ginne ki jagah, **left** number ke nikalne par gino: us pal pehle se liye gaye right numbers, `j - (mid + 1)`, theek wahi right numbers hain jo usse chhote hain (ties left gaye the, to wo strictly chhote hain). Tab har aar-paar jodha ek baar gina jaata hai, apne left number ki taraf se. Dono versions ek hi total dete hain. Pehla version aam hai; doosra ek aage ki samasya ki chaabi hai, jahan hume sirf total nahi, **har coach** ki ginti chahiye.

Poori cheez sahi kyun hai? Hisse ki lambai par induction se. Lambai 1 ke hisse me 0 jode hain, aur base case 0 lautata hai. Lambe hisse ke liye maan lo ki dono calls apne halves ki sahi gintiyan lautati hain (leap of faith) aur unhe sorted chhodti hain. Hisse ka har jodha ya left half ke andar hai, ya right half ke andar, ya aar-paar, kabhi do me nahi. Merge har aar-paar jodhe ko theek ek baar ginta hai: us pal jab uska right number nikalta hai, jabki uska left number abhi intezaar kar raha hai. To jod poore hisse ki ginti hai.

Ab galat raaste. Har ek asli bug hai jo kuch tests par sahi jawab deta hai.

**Galat raasta 1: 1 jodna.** "Right number pehle gaya, ye ek inversion hai." `30 40 10 20` par aakhri merge 10 ke liye 1 aur 20 ke liye 1 jodta hai, to 4 ki jagah 2. Ye merge events (pichhli samasya ke jumps) ginta hai, jode nahi. **Seekh: pehle jaane wala right number saare intezaar karte left numbers se chhota hai, to wo ek saath `mid - i + 1` jode band karta hai.**

**Galat raasta 2: `<=` ki jagah `<`.** `if a[i] < a[j]` ke saath tie right number ko pehle bhejta hai aur barabar numbers wale jode jod deta hai. `5 5` par ye 1 print karta hai. Pehle sample par 8. **Seekh: merge ka tie niyam sawaal ki strictness se match hona chahiye. Sawaal me strict `>` ka matlab hai `<=` left number rakhta hai.**

**Galat raasta 3: `int` ginti.** Har random test pass hota hai, kyunki random list me lagbhag `n^2 / 4` jode hote hain, `1.2 · 10^9` ke aas-paas. Sirf lagbhag ulti train `2147483647` paar karke negative number me ghoom jaati hai. `7 · 10^4` coaches ki poori ulti train ka sahi jawab `2449965000` hai, aur `int` `-1845002296` print karta hai: sahi value minus `2^32`. **Seekh: sabse bada jawab test karo, sirf sabse bada input nahi. Inversions ke liye ulti list sabse bura case hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya ginti har jagah 64-bit (`long long` / `long`) hai jahan wo judti aur lautti hai? Haan.
- Kya tie niyam `a[i] <= a[j]` hai? Haan.
- Kya `mid - i + 1` sirf right number lene par joda jaata hai? Haan.
- Kya dono leftovers copy hote hain, aur `tmp[lo..hi]` wapas copy hota hai? Haan.
- Kya `tmp` `main` me ek baar banta hai? Haan.
- Kya gehrai surakshit hai? Lagbhag 17 frames.

`mid - i + 1` ek `int` expression hai, par C++ aur Java me ye 64-bit variable me joda jaata hai, to jod 64 bits me hota hai. Har akela jod zyada se zyada `n` hai, jo waise bhi `int` me aata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: har us right number ka ek frame jo intezaar karte left numbers ko paar karta hai, aur ek jab koi hissa merge ho jaaye.

[[visual:inversions-dry-run]]

### Time complexity kya hai?

Ye merge sort hai jisme merge me ek extra jod hai, to wahi `O(n log n)`: lagbhag 17 levels, har ek `O(n)` kaam karta hai. `7 · 10^4` coaches ke liye ye lagbhag `1.2 · 10^6` merge steps hain, brute force ke `2.45 · 10^9` checks ke muqable. Time complexity `O(n log n)` hai.

### Space complexity kya hai?

`n` numbers ka buffer `tmp` aur lagbhag `log2 n` stack frames: `O(n)` extra space.

### Dilchasp observations

- Jawab 0 (sorted) aur `n(n-1)/2` (strictly ghatta hua) ke beech hai.
- Inversion count train ko sort karne ke liye **padosi coaches ke swaps ki kam se kam ginti** hai. Har aisa swap theek ek kram se bahar jodha theek karta hai. Agli samasya isi par bani hai.
- Merge kuch nahi khota. Jab ek half sorted hota hai, uske andar ke jode pehle hi gine ja chuke hote hain, aur aar-paar ke jode halves ke andar ke kram par nirbhar nahi.
- Pehle sample me 7 me se 2 jode tree me gehre milte hain (40 ke saath 20, aur 20 ke saath 10) aur 5 sabse upar wala merge dhoondhta hai. Aam taur par zyada jode upar ke paas milte hain, jahan halves lambe hain.
- Random train me ausatan lagbhag `n(n-1)/4` inversions hote hain: har jodha aadhe chance se kram se bahar hai. Isiliye random tests `int` ki seema tak nahi pahunchte, aur ulti train chahiye.
- Input array aakhir me sorted ho jaata hai. Agar baad me original kram chahiye, to pehle copy kar lo.
- Sorted kram me barabar numbers saath-saath baithte hain, aur `<=` wala merge unhe kabhi nahi ginta. `<` ke saath wahi code `c[i] >= c[j]` wale jode ginega, ek alag sawaal.

### Aam galtiyan

- `mid - i + 1` ki jagah 1 jodna.
- Merge me `<`: barabar coaches gine jaate hain.
- `int` ginti: sirf sabse bade jawabon par galat, to miss karna aasan.
- Leftover copy ke dauraan ginna: wo numbers koi naya jodha nahi banate.
- Pehle poori list sort karke phir ginna: positions kho jaati hain.
- Har call ke andar naya buffer banana: phir bhi sahi, par kul milakar lagbhag `n log n` cells allocate karta hai aur ek shared `tmp` se bahut dheema hai.
- `mid = (lo + hi + 1) / 2` se todna aur phir `lo..mid` par recursion: lambai 2 ka hissa kabhi chhota nahi hota, aur recursion kabhi khatam nahi hoti.

### Brute force se jaanch

Brute force stress test ka perfect saathi hai: do loops, galti ki koi jagah nahi. Dono ko hazaaron chhoti random lists par chalao jinki values 1 se 3 ho (har jagah ties) aur lambai 1 se 12. `<` wala bug aur 1 jodne wala bug pehle kuch runs me dikh jaate hain. `int` wala bug chhoti lists par kabhi nahi dikhta, isiliye hamare tests me `7 · 10^4` coaches ki ulti train hai.

### Edge cases jo hamare tests jaanchte hain

Ek coach, ek jodha kram me aur kram se bahar, barabar numbers ka ek jodha, sabse chhote aur sabse bade numbers, sab barabar coaches, sorted train, barabar numbers ke ghatte blocks, ties ke saath zigzag, `30 40 10 20`, aage ek bada coach, lagbhag sorted trains, aur `7 · 10^4` coaches ki ulti train jiske jawab `2449965000` ko 64 bits chahiye.

### Interview follow-ups

- "Kitne padosi swaps train ko sort karte hain?" Inversion count. Agli samasya.
- "`c[i] > 2 · c[j]` wale jode gino." Merge ka comparison aur ginti ki shart ab ek nahi, to merge se pehle ek alag pass me gino. Wo do samasyaon baad aata hai.
- "Jode khud print karo." Tab sirf output me `2.45 · 10^9` lines ho sakti hain, to koi algorithm tez nahi ho sakta; tareeka chunne se pehle poochho ki kitne jode print karne hain.
- "Train bahut lambi hai aur tukdon me aati hai." Har tukde ke andar gino, har tukda sort karo, aur tukdon ke aar-paar merges se gino, wahi bantwara ek level upar.
- "Kya merge sort ke bina kar sakte ho?" Haan, values par Fenwick tree se. Wo tum aage ke stage me seekhoge; merge sort ko kisi extra structure ki zaroorat nahi.

**Reflection ek naye idea ko purane se jodta hai: "left ke andar + right ke andar + aar-paar" ginti par laga leap of faith hai, aur halves ko sort karna theek isiliye allowed hai kyunki aar-paar ke jodon ko har half ke andar ke kram ki parwah nahi.**
