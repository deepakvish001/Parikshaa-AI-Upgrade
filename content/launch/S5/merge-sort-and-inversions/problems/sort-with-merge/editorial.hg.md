## Samasya

**`n` numbers ko ek fixed top-down merge sort se sort karo (left half ko extra number milta hai, tie left jaata hai) aur jumps gino: merge ke wo steps jinme right number liya jaata hai jabki ek left number abhi intezaar kar raha hai.**

```text
Input           Output
6               1 2 3 5 5 8
5 1 5 2 8 3     4
```

Merges hain `[5]+[1]` (1 jump karta hai), `[1 5]+[5]` (tie, koi jump nahi), `[2 8]+[3]` (3 jump karta hai), aur `[1 5 5]+[2 3 8]` (2 aur 3 jump karte hain). Kul 4 jumps.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "ek jump theek-theek kya hai?" Is chapter me do ginti ek jaisi dikhti hain, jumps aur inversions, aur wo ek hi number nahi hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume numbers ko **sort** karna hai, aur print karna hai.
- Sort ek **fixed** algorithm hai: `mid = (lo + hi) / 2` par todo, left half sort karo, right half sort karo, merge karo.
- Merge **tie par left number** leta hai (`a[i] <= a[j]`).
- **Jump** merge loop ka wo ek step hai jisme **right** number liya jaata hai. Sirf loop ke andar ke steps gine jaate hain, kyunki leftover copy me koi comparison nahi hota.
- Har jump **1** jodta hai, chahe kitne bhi left numbers intezaar kar rahe hon.
- Merge ek buffer `tmp` use karta hai, **ek baar bana**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long sortCount(vector<long long>& a, vector<long long>& tmp, int lo, int hi) {
    // base case: one number, no jumps
    // sort the left half, sort the right half (leap of faith)
    // merge into tmp, adding 1 for each right number taken in the loop
    // copy tmp back, return the total
}
```

Har line abhi nahi pata. Par ye pata hai ki ye array ke ek hisse ko wahin sort karta hai, shared buffer use karta hai, aur ek ginti lautata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab koi merge nahi aur jawab 0 jumps hai.
- Kya numbers dohra sakte hain? **Haan.** Barabar numbers hi wajah hain ki tie ka niyam hai.
- Kya numbers negative ho sakte hain? **Haan**, `-10^9` tak. Wo baaki numbers ki tarah sort hote hain.
- Kitne numbers? **`7 · 10^4` tak.**

### Output ke baare me sawaal

- Kitni lines? **Do**: sorted numbers, phir ginti.
- Ginti kitni badi ho sakti hai? Har merge me zyada se zyada utne jumps hain jitne uske right half me numbers. Recursion ke ek level par ye lagbhag `n / 2` tak hai, aur lagbhag 17 levels hain, to ginti **`10^6` se neeche** rehti hai. `int` me aa jaayegi, par 64-bit integer me kuch kharcha nahi aur gintiyon ke liye yahi aadat hai.
- Kya split jawab par asar daalta hai? **Haan!** Sorted list split par nirbhar nahi, par jumps hain. Isiliye statement `mid` fix karta hai.

> **Note:** Aakhri sawaal wo jaal hai jo log miss karte hain. Har sahi sort ka sorted output ek jaisa hota hai, to judge usse nahi dekh sakta ki tumne merge sort likha bhi ya nahi. Jump count dekh sakta hai: wo is par nirbhar hai ki tum kaise todte ho aur tie kaise todte ho. Isiliye ye samasya use maangti hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2 1   ->  1 2, 1 jump
```

**Kyun ye example?** Ye merge wala sabse chhota case hai: `[2]` aur `[1]`. Right number 1 pehle jaata hai jabki 2 intezaar karta hai, to ye ek jump hai.

```text
30 40 10 20   ->  10 20 30 40, 2 jumps
```

**Kyun ye example?** Dono halves `[30 40]` aur `[10 20]` pehle se sorted hain. Aakhri merge me 10 do intezaar karte numbers se aage jaata hai aur 20 bhi. Ye 2 jumps hain, jabki list me 4 jode kram se bahar hain. Ye jumps aur inversions ka fark dikhata hai.

```text
2 3 1   ->  1 2 3, 1 jump
```

**Kyun ye example?** Iski lambai odd hai. `mid = (0 + 2) / 2 = 1` ke saath left half `[2 3]` hai aur right half `[1]`: ek merge ek jump ke saath, to 1. Agar doosri taraf todo, `[2]` aur `[3 1]`, to 2 jumps milte hain. Split ka niyam maayne rakhta hai.

Haath se chalane ke liye hum pehla sample lenge. Isme 6 numbers hain (split ke do levels), ek tie hai, aur dono tarah ke merges, jumps ke saath aur bina.

Kuch observations:

- Jump sirf merge loop ke andar hota hai, sirf `else` branch me.
- Ek merge me right number tab liya jaata hai jab koi left number intezaar kar raha ho, theek tab jab wo **sabse bade left number se chhota** ho. Agar chhota hai, to sabse bada left number uske jaate waqt abhi intezaar kar raha hai. Agar chhota nahi, to har left number chhota ya barabar hai, to wo sab pehle ja chuke (tie left jaata hai).
- To ek merge ke jumps = kitne right numbers aakhri (sabse bade) left number se chhote hain. Ye wahi ginti nikaalne ka doosra tareeka deta hai, jo jaanch ke liye kaam ka hai.

Doosra observation sach kyun hai? Ek merge lo, ek right number `x`, aur sabse bada left number `M`.

- Agar `x < M`: merge `M` ko tabhi le sakta hai jab use kisi right number `r` se compare kare jahan `M <= r`. `x` tak ka har right number zyada se zyada `x` hai, jo `M` se chhota hai. To jab `x` liya jaata hai, `M` abhi intezaar kar raha hai: ek jump.
- Agar `x >= M`: jab `x` right half ke front par pahunchta hai, to har intezaar karte left number `y` ke liye `y <= M <= x`. To `a[i] <= a[j]` baar-baar sach hota hai, aur left numbers pehle jaate hain jab tak left half khaali na ho. Tabhi `x` liya jaata hai: koi jump nahi.

Ek saaf niyam, simulation ki zaroorat nahi.

### Brute force

Observation se ek saada checker milta hai. List ko slices se usi tarah todo, sabse bade left number se chhote right numbers gino, aur do sorted halves ko `sorted()` se jodo:

```python
def jumps_of(arr):
    if len(arr) <= 1:
        return 0, arr
    half = (len(arr) + 1) // 2
    cl, left = jumps_of(arr[:half])
    cr, right = jumps_of(arr[half:])
    here = sum(1 for x in right if x < left[-1])
    return cl + cr + here, sorted(left + right)
```

`half = (len + 1) // 2` left half ko extra number deta hai, indexes par `mid = (lo + hi) // 2` jaisa hi. Ye sahi aur chhota hai, par har call par nayi lists banata hai aur merge kabhi likhta hi nahi, jo is samasya ka poora maqsad hai. Ye hamara **brute force** hai, sirf chhote tests jaanchne ke liye.

### Optimal

Ab asli merge sort, ginti sirf ek jagah jodi gayi.

- **Base case:** `lo >= hi`. Ek number (ya koi nahi) sorted hai. 0 lautao.
- **Recursive case:** `mid = (lo + hi) / 2`. **Leap of faith** se, `sortCount(lo, mid)` left half sort karta hai aur uske jumps lautata hai, aur `sortCount(mid + 1, hi)` right half ke liye wahi karta hai. Dono gintiyan jodo.
- **Combine:** do sorted halves ko do pointers se `tmp[lo..hi]` me merge karo. Jab loop right number le, 1 jodo. Leftovers copy karo, phir `tmp[lo..hi]` ko wapas `a[lo..hi]` me copy karo.

```python
def sort_count(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    jumps = sort_count(a, tmp, lo, mid) + sort_count(a, tmp, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            jumps += 1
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
    return jumps
```

Chalo pehle sample, `5 1 5 2 8 3` (indexes 0 se 5), ka recursion tree banate hain. Har node ek call `sortCount(lo, hi)` hai.

```text
[0..5]  5 1 5 2 8 3            mid = 2
├── [0..2]  5 1 5              mid = 1
│   ├── [0..1]  5 1            mid = 0
│   │   ├── [0..0]  5          base case, 0
│   │   └── [1..1]  1          base case, 0
│   │   merge [5] + [1]        -> 1 5      jumps 1
│   └── [2..2]  5              base case, 0
│   merge [1 5] + [5]          -> 1 5 5    jumps 0 (5 = 5 goes left)
└── [3..5]  2 8 3              mid = 4
    ├── [3..4]  2 8            mid = 3
    │   ├── [3..3]  2          base case, 0
    │   └── [4..4]  8          base case, 0
    │   merge [2] + [8]        -> 2 8      jumps 0
    └── [5..5]  3              base case, 0
    merge [2 8] + [3]          -> 2 3 8    jumps 1
merge [1 5 5] + [2 3 8]        -> 1 2 3 5 5 8
```

Ab aakhri merge step-by-step, har half ke index 0 se. Left `L = [1 5 5]`, right `R = [2 3 8]`.

```text
i  j  L[i]  R[j]  compare        takes  jump?
0  0  1     2     1 <= 2  yes    1      no
1  0  5     2     5 <= 2  no     2      yes (1)
1  1  5     3     5 <= 3  no     3      yes (2)
1  2  5     8     5 <= 8  yes    5      no
2  2  5     8     5 <= 8  yes    5      no
3  2  -     8     L empty        8      no, leftover copy
```

Is merge me 2 jumps hain. Tree ko jodo: `1 + 0 + 0 + 1 + 2 = 4`. Output `1 2 3 5 5 8` aur `4` hai.

Chalo doosra sample bhi jaanchte hain, `7 -2 7 0 -5 3 3 -1`, merge-by-merge, us kram me jisme calls khatam hoti hain. Har merge ke liye hume sirf sabse bada left number aur usse chhote right numbers chahiye.

```text
merge             largest left  right numbers below it  jumps
[7] + [-2]        7             -2                      1
[7] + [0]         7             0                       1
[-2 7] + [0 7]    7             0 (7 is a tie)          1
[-5] + [3]        -5            none                    0
[3] + [-1]        3             -1                      1
[-5 3] + [-1 3]   3             -1 (3 is a tie)         1
[-2 0 7 7] + [-5 -1 3 3]  7     -5 -1 3 3               4
```

`1 + 1 + 1 + 0 + 1 + 1 + 4 = 9`. 7 aur 3 wale do ties dekho: wo jumps nahi hain, kyunki left wali copy pehle jaati hai. Negative numbers ko kuch khaas nahi chahiye; `<=` unhe baaki sab ki tarah compare karta hai.

Dekho frames stack par kaise rehte hain. Jab `[1 5 5]` aur `[2 3 8]` ka merge chalta hai, tab tak `[0..2]` aur `[3..5]` ki calls laut chuki hoti hain. Sabse gehre point par stack me `[0..5]`, `[0..2]`, `[0..1]` aur `[0..0]` hain: chhe numbers ke liye chaar frames. `7 · 10^4` numbers ke liye sabse gehri chain lagbhag 17 frames ki hai, kyunki har level lambai aadhi karta hai.

> **Note:** Ek call ke jumps us call ka apna merge ginta hai. Dono recursive calls apne halves ke **andar** ke jumps laati hain; merge dono halves ke **aar-paar** ke jumps jodta hai. Andar + andar + aar-paar wahi bantwara hai jo tum agli samasya me inversions ke liye use karoge.

Ab galat raaste, kyunki har ek wo galti hai jo log merge sort me sach me karte hain.

**Galat raasta 1: loop ki seema.** Jinhone half-open ranges (`[lo, mid)`) seekhi hain, wo aksar `while i < mid` likhte hain. Yahan left half `a[lo..mid]` hai, `mid` shaamil. `i < mid` ke saath number `a[mid]` kabhi copy nahi hota, `k` ek cell pehle ruk jaata hai, aur `tmp[lo..hi]` ka aakhri cell purani value rakhta hai. `2 1` par left half `[2]` poora chhoot jaata hai aur output `1 0` ban jaata hai. **Seekh: ek baar tay karo ki tumhari ranges me `hi` shaamil hai ya nahi, aur merge ka har loop usi niyam se likho.**

**Galat raasta 2: koi buffer nahi.** "`tmp` me copy kyun? Merge seedha `a` me likho." Jab right number pehle jaata hai, wo `a[k]` me likha jaata hai, aur `a[k]` ek left number hai jo abhi rakha nahi gaya. Wo gaya. `30 40 10 20` par aakhri merge 10 ko 30 ke upar likhta hai. Agla comparison `a[0]` ko left number ki tarah padhta hai, wahan 30 ki jagah 10 paata hai, aur use phir copy karta hai. Output `10 10 10 20` hai: 30 aur 40 gayab ho gaye. **Seekh: merge nateeja likhte waqt do halves se padhta hai; nateeje ko apni jagah chahiye, aur `main` me ek baar bana ek buffer poore sort ke liye kaafi hai.**

**Galat raasta 3: `mid - i + 1` jodna.** Ye inversion count wali line hai: jab right number pehle jaata hai, wo intezaar karte saare `mid - i + 1` left numbers ko paar karta hai. Ye jode ginta hai, events nahi. Pehle sample par ye 6 deta hai, 4 nahi. **Seekh: counter me jodne se pehle shabdon me bolo ki counter ki ek unit kya hai. Yahan ek unit loop ka ek step hai.**

Tie ke baare me ek chupi galti bhi hai: `a[i] < a[j]` ke saath merge `[1 5] + [5]` me right 5 ko left 5 se aage bhejta hai, aur wo jump gina jaata hai. Tab pehla sample 5 deta hai. Sorted output phir bhi sahi hota, isiliye ginti ke bina ye bug dikhna mushkil hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `lo >= hi` hai, jo 0 lautata hai? Haan.
- Kya `mid = lo + (hi - lo) / 2` hai, left half `a[lo..mid]` me `mid` shaamil? Haan. (`lo + (hi - lo) / 2` yahan `(lo + hi) / 2` jaisa hi hai aur kabhi overflow nahi hota.)
- Kya loop `a[i] <= a[j]` par left number leta hai? Haan.
- Kya `jumps` theek 1 se badhta hai, aur sirf loop ki `else` branch me? Haan.
- Kya dono leftovers copy hote hain, aur phir `tmp[lo..hi]` wapas copy hota hai? Haan.
- Kya `tmp` `main` me ek baar banta hai? Haan. Har call me nayi list banana bhi sahi hota, par wo kul milakar lagbhag `n log n` cells allocate karta hai aur dheema hai.

Java aur C++ versions numbers ko `int` / `long long` me padhte hain; values 32 bits me aa jaati hain, aur ginti `long` / `long long` me rakhi jaati hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: merge ke andar har jump ka ek frame, aur jab ek hissa poora merge ho jaaye tab ek frame.

[[visual:merge-jumps-dry-run]]

### Time complexity kya hai?

Recursion tree ka har level array ko aise hisson me todta hai jinki lambaiyan jud kar `n` hoti hain, aur lambai `L` ke hisse ko merge karna `O(L)` hai. To har level `O(n)` ka hai. Har level par lambaiyan aadhi hoti hain, to lagbhag `log2 n` levels hain (`7 · 10^4` ke liye 17). Time complexity `O(n log n)` hai: yahan lagbhag `1.2 · 10^6` merge steps, jo har language me tez hai.

### Space complexity kya hai?

Buffer `tmp` me `n` cells hain, aur stack me lagbhag `log2 n` frames. To extra space `O(n)` hai.

### Dilchasp observations

- Pehle se sorted input me 0 jumps: har merge me sabse bada left number sabse chhote right number se zyada nahi.
- Sabse zyada jumps ulte input se aate hain: tab har right number har left number se chhota hai, aur har merge me utne jumps hain jitne uske right half me numbers.
- Lambai `p` ke left hisse aur lambai `q` ke right hisse ke merge me zyada se zyada `q` jumps hain, har right number ka ek. Output ke sawaalon wali seema "`10^6` se neeche" yahin se aati hai.
- Jump count hamesha inversion count se zyada nahi hota, kyunki har jump kam se kam ek intezaar karte left number ko paar karta hai. Dono tabhi barabar hain jab har jump theek ek left number ko paar kare.
- Ek merge ke jumps "sabse bade left number se chhote right numbers" ke barabar hain. To ginti is par nirbhar hai ki list kaise todi gayi. Do sahi sorting programs ek hi sorted list aur alag jump counts print kar sakte hain agar wo alag tarah todte hain.

### Aam galtiyan

- Inclusive `mid` ke saath `while i < mid`: ek number kho jaata hai aur ek purani value aa jaati hai.
- Bina buffer ke `a` me merge: left numbers overwrite ho jaate hain.
- `mid - i + 1` jodna: wo inversions ginta hai.
- `<=` ki jagah `<`: ties jumps ban jaate hain.
- Leftover copies ko jumps ginna: un steps me na comparison hai na intezaar karta left number.
- Har call me naya buffer banana: sahi hai, par bahut dheema.

### Brute force se jaanch

Upar wala brute force aur asli merge sort ek hi ginti do alag tareekon se nikaalte hain: ek merge ke dauraan events ginta hai, doosra "sabse bade left number se chhota" niyam use karta hai. Isliye dono stress test ke liye acchi jodi hain. Chhoti range, jaise 0 se 3, ki values (taaki ties har jagah hon) aur 1 se 12 ki lambaiyon (taaki odd lambaiyan aur asmaan splits aayein) ki bahut si chhoti lists banao, dono chalao, aur compare karo. `<=` ki jagah `<` kuch hi runs me fail hota hai, kyunki ties aam hain. Galat split side lagbhag har odd lambai par fail hoti hai. Agar sorted line bhi compare karo, to missing-buffer bug aur `i < mid` bug turant fail hote hain, kyunki wo numbers kho dete hain.

### Edge cases jo hamare tests jaanchte hain

Ek akela number, jump wala ek jodha aur tie wala ek jodha, sabse chhoti aur sabse badi values, sorted aur ulta input, sab barabar wala input, `30 40 10 20` (jumps inversions se alag), ek odd lambai jahan split ki side maayne rakhti hai, ek zigzag input, sirf 4 alag values wale inputs, aise inputs jinke dono halves alag-alag sorted hain, aur kai shakalon me `7 · 10^4` numbers.

### Interview follow-ups

- "Iski jagah inversions gino." Jump par `mid - i + 1` jodo. Wo agli samasya hai.
- "Ise iterative banao." Bottom-up merge sort: width 1, 2, 4, aur aage ke runs merge karo. Tab split do ki powers ke hisaab se hota hai, to jump count isse alag ho sakta hai.
- "Quicksort kyun nahi?" Quicksort stable nahi hai aur uska worst case `O(n^2)` hai; merge sort stable hai aur hamesha `O(n log n)`, buffer ki keemat par.

**Reflection ek naye idea ko purane se jodta hai: merge sort recursion ka leap of faith hai plus pichhli samasya ka two-pointer merge, aur us merge ki theek ek line par rakha counter sort ko naapne ka auzaar bana deta hai.**
