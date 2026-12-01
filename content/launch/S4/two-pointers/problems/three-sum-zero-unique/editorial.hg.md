## Samasya

**Tank ke rozana badlaav `d[1..n]` (repeats ke saath) diye hain. 3 alag dinon se li gayi values ka har alag triplet `x ≤ y ≤ z` jisme `x + y + z = 0` ho, print karo: pehle unki ginti, phir triplets sorted.**

```
Input:
7
2 -1 -3 1 -1 0 2

Output:
3
-3 1 2
-1 -1 2
-1 0 1
```

Sort karne par badlaav `-3 -1 -1 0 1 2 2` hain. Jod 0 wale triplets hain `-3 1 2`, `-1 -1 2` aur `-1 0 1`. Triplet `-3 1 2` dinon ke 2 alag chunaav se ban sakta hai (badlaav 2 wale 2 din hain), aur `-1 -1 2` bhi, par har ek ek baar print hota hai.

## Samasya samjho

Turant code par mat koodo. Is chapter me ye pehla problem hai jahan output **alag values ki list** hai, positions ki ginti nahi. Zyaadatar galtiyan in 2 ideas ko milaane se aati hain, to chalo ekdum saaf rehte hain.

- **Input:** `n` badlaav, kisi bhi order me, bahut se repeats ke saath.
- **Ek triplet:** 3 values `x ≤ y ≤ z` jinme `x + y + z = 0`, jahan har value apne alag din se aati hai. To ek value triplet me do baar tabhi aa sakti hai jab 2 din uske hon, aur 3 baar tabhi jab 3 din uske hon.
- **"Alag":** 2 triplets same hain jab unki 3 values same hon. Kaunse din use hue, isse fark nahi padta. Dinon 2, 5, 1 se aur dinon 2, 5, 7 se bana `-1 -1 2` 1 hi triplet hai.
- **Output:** alag triplets ki ginti `m`, phir sorted order me `m` lines: `x` se, phir `y` se. Kyunki `z = -x - y`, `x` aur `y` ka order sab kuch tay kar deta hai.

> **Note:** Jab problem "alag" ya "unique" kahe, to code se pehle poochho "kis cheez me alag?". Yahan jawab "alag values" hai. `count-triplets-below` me ye "alag positions" tha, aur duplicates asli jawab the. Ek hi input me 9 position-triplets aur 1 value-triplet ho sakta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and d[1..n] -> find every different value-triplet x <= y <= z with sum 0 -> print the count, then the triplets in order
```

### Input ke sawaal

- Kitne din? **1 se 4000 tak.** 3 se kam dinon me koi triplet nahi.
- Kya badlaav sorted hain? **Nahi.**
- Kya wo repeat ho sakte hain? **Haan, bahut.** Anti tests me 4000 din hain aur sirf 11 alag values.
- Ek badlaav kitna bada? **-10^5 se 10^5 tak,** aur ye 0 ho sakta hai. 3 ka jod size me zyada se zyada `3 · 10^5` hai, to yahan `int` kaafi hai. Overflow ki chinta nahi.

### Output ke sawaal

- Agar koi triplet nahi? **Sirf 0 print karo.**
- Kitne triplets ho sakte hain? Tests zyada se zyada `3 · 10^4` ka vaada karte hain, to output lagbhag 600 KB se neeche rehta hai. Us vaade ke bina 4000 alag values itne triplets de sakti thin jitne kisi output file me nahi hone chahiye.
- Kis order me? **`x` se sorted, phir `y` se.** Har line me `x ≤ y ≤ z`.
- Kya 0 0 0 aa sakta hai? **Haan,** agar kam se kam 3 dinon ka badlaav 0 hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

**Example 1:** Sample 1, `2 -1 -3 1 -1 0 2` → `-3 1 2`, `-1 -1 2`, `-1 0 1`.

**Kyun ye example?** Isme ek triplet hai jo repeat hui value use karta hai (`-1 -1 2`), ek triplet jisme 0 hai, aur 2 triplets jo dinon ke 1 se zyada chunaav se ban sakte hain. Ye haath se check karne laayak chhota hai, aur jawab khaali nahi.

**Example 2:** Sample 2, `0 0 0 0` → `0 0 0`.

**Kyun ye example?** Ye poora repeats hai. 4 me se 3 din chunne ke 4 tareeke hain, par values ka sirf 1 triplet. Jo hal har position-triplet print karta, wo `0 0 0` 4 baar print karta, aur jo 2-pointer hal sirf skip karna bhoolta hai wo bhi use do baar print karta hai.

**Example 3:** Sample 3, `4 -2 7 1 3` → kuch nahi, `0` print karo.

**Kyun ye example?** Iska koi jawab nahi. `-2` akela negative badlaav hai, aur baakiyon me se koi 2 jodkar 2 nahi bante. Output ek line `0` hai, jo khaali case check karta hai.

**Example 4:** `-1 -1 -1 2 2 2` → `-1 -1 2`.

**Kyun ye example?** Akela triplet `3 · 3 = 9` tareekon se ban sakta hai: `-1` wale 3 dinon me se 2 chuno aur `2` wale 3 dinon me se 1. Ye "har hit print karo" aur "bahut zyada skip karo" dono pakadta hai: jo hal fixed `-1` ko uski aakhri copy tak skip karta hai, uske right me koi doosra `-1` nahi bachta aur use kuch nahi milta.

Chalo index 0 se shuru karte hain aur Example 1 haath se, seedhe tareeke se, hal karte hain. Pehle sort: positions 0 se 6 par `-3 -1 -1 0 1 2 2`. Har 3 positions `i < j < k` aazmao aur 0 wale jod rakho:

- Position 0 (`-3`) ke saath: jod 3 wali 2 values chahiye. Positions (4, 5) aur (4, 6) par `1 + 2`. Yaani `-3 1 2` do baar.
- Position 1 (`-1`) ke saath: jod 1 chahiye. (2, 5) aur (2, 6) par `-1 + 2`, aur (3, 4) par `0 + 1`. Yaani `-1 -1 2` do baar aur `-1 0 1` ek baar.
- Position 2 (doosra `-1`) ke saath: position 2 ke baad jod 1 chahiye: (3, 4) par `0 + 1`. Yaani `-1 0 1` phir se.
- Position 3 (`0`) ke saath: uske baad jod 0 chahiye: bachi values `1 2 2` hain, sab positive. Kuch nahi.

To position-triplets 6 hits dete hain, aur unme 3 alag value-triplets hain. Duplicates 2 jagah se aate hain: **alag position par wahi fixed value** (`-1` 1 par aur 2 par), aur **alag positions par values ka wahi pair** (`2` 5 par aur 6 par).

Observations:

- **Sirf values maayne rakhti hain, to sort kar sakte hain.** Sort ke baad har triplet `x ≤ y ≤ z` pehli position par `x` ke saath mil sakta hai.
- **`x` fix karne se pair problem bachta hai:** uske baad jod `-x` wali 2 values dhoondho. Sorted array par 2 pointers aise saare pairs O(n) me dhoondhte hain.
- **Duplicates ke theek 2 sources hain,** fixed value aur pair, to hume theek 2 skip niyam chahiye.
- **Agar `x` ko chhote se bade ki taraf, aur har `x` ke pairs ko chhote `y` se bade `y` ki taraf chalayein, to triplets maange gaye order me hi nikalte hain**, bina alag sort ke.

### Brute force

Har 3 din aazmao aur sorted zero-sum triplets ek set me rakho:

```
seen = empty set of triplets
for i < j < k:
    if d[i] + d[j] + d[k] == 0:
        add sorted(d[i], d[j], d[k]) to seen
print size of seen, then seen in sorted order
```

Ye sahi hai: dinon ka har triplet aazmaya jaata hai, aur set har value-triplet ek baar rakhta hai. Sorted triplets ka set sorted order bhi muft me deta hai.

Ye kitna dheema hai? `n(n - 1)(n - 2) / 6` checks: `n = 4000` ke liye lagbhag `10^10`. Hamara C++ version 3500 dinon wale test par 3 seconds se zyada leta hai aur kam alag values wale 4000 dinon ke test par 23 seconds, jahan bahut se jod 0 hain aur har hit ek set insertion hai. 1 second ki limit ke saamne ye bahut dheema hai.

Barbaadi kahan hai? Position `i` par fixed `x` ke liye brute force uske baad ka har pair aazmata hai. Par sorted array par hum jaante hain kaunse pairs chal sakte hain: jinka jod theek `-x` hai, aur 2 pointers baakiyon ko aazmaye bina O(n) me unke paas pahunchte hain.

**Complexity ke dabbe.** Hum O(n^3) par hain.

- O(n^2 log n): `i` aur `j` fix karo, `j` ke baad `-d[i] - d[j]` ke liye binary search karo. Sahi hai, par duplicate sambhaalna ulajh jaata hai aur ye zaroorat se dheema hai.
- Hash set ke saath O(n^2): `i` fix karo, phir har `j > i` ke liye unke beech dikhi values me `-d[i] - d[j]` dhoondho. Ye chalta hai, par duplicate niyam sahi karna mushkil ho jaata hai, aur output ko ant me sort chahiye.
- Sorting aur 2 pointers ke saath O(n^2): target. Sorting pointer moves bhi deta hai aur output ka order bhi.
- O(n^2) se behtar? Output me `3 · 10^4` triplets ho sakte hain aur aam taur par usse kahin zyada, aur koi jaana-maana aasaan tareeka unhe lagbhag `n^2` steps se tez list nahi karta. `n = 4000` par O(n^2) lagbhag `8 · 10^6` steps hai, aaraam se.

### Optimal

**Step 1: badlaav sort karo.**

**Step 2: `x = d[i]` fix karo, aur har value ke liye sirf ek baar.** Agar `d[i]` `d[i - 1]` ke barabar hai, to is value se shuru hone wala har triplet position `i - 1` se pehle hi mil chuka hai, jiski value same thi aur jiske right me zyada numbers the (wo `d[i]` ko khud `y` ki tarah bhi use kar sakti thi). To hum `i` skip karte hain. Ye **niyam 1** hai.

**Step 3: baaki par 2 pointers.** `l = i + 1`, `r = n - 1`, aur `s = d[i] + d[l] + d[r]`.

- `s < 0`: jod bahut chhota hai, aur `d[l]` sabse chhoti value hai jo hum abhi badal sakte hain. Is `l` aur chhote `r` wala har pair aur bhi chhota hai. To `d[l]` ka kaam khatam: `l` ko right le jao.
- `s > 0`: jod bahut bada hai. Kisi bade `l` ke saath `d[r]` aur bhi bada hai. To `d[r]` ka kaam khatam: `r` ko left le jao.
- `s = 0`: ek hit. `d[i] d[l] d[r]` likho, phir dono pointers badhao, kyunki is `x` aur is `y` wale triplet ka sirf 1 mumkin `z` hai. Phir har wo `l` skip karo jiski value abhi use hui value jaisi hai, aur har wo `r` jiski value abhi use hui value jaisi hai. Ye **niyam 2** hai.

Pseudocode me:

```
sort d
for i = 0 .. n-3:
    if i > 0 and d[i] == d[i-1]: skip this i        # rule 1
    l = i + 1, r = n - 1
    while l < r:
        s = d[i] + d[l] + d[r]
        if s < 0: l += 1
        else if s > 0: r -= 1
        else:
            record (d[i], d[l], d[r])
            l += 1, r -= 1
            while l < r and d[l] == d[l-1]: l += 1   # rule 2
            while l < r and d[r] == d[r+1]: r -= 1
```

Chalo Example 1 chalate hain, sorted `-3 -1 -1 0 1 2 2`:

- `i = 0`, `x = -3`. `l = 1, r = 6`: `-3 - 1 + 2 = -2 < 0`, `l = 2`. `-3 - 1 + 2 = -2`, `l = 3`. `-3 + 0 + 2 = -1`, `l = 4`. `-3 + 1 + 2 = 0`: **`-3 1 2` likho**. Badhao: `l = 5, r = 5`; skip loops dekhte hain ki `l < r` false hai aur ruk jaate hain. `i = 0` khatam. Positions (4, 5) wala doosra `1 2` pair hit ki tarah kabhi nahi aaya, kyunki hum dono values ke aage ek saath nikal gaye.
- `i = 1`, `x = -1`. `l = 2, r = 6`: `-1 - 1 + 2 = 0`: **`-1 -1 2` likho**. Badhao: `l = 3, r = 5`. Skip: `d[3] = 0` `d[2] = -1` nahi hai, ruko. `d[5] = 2` `d[6] = 2` ke barabar hai, to `r = 4`. Ab `-1 + 0 + 1 = 0`: **`-1 0 1` likho**. Badhao: `l = 4, r = 3`, loop khatam.
- `i = 2`: `d[2] = d[1] = -1`, niyam 1 se skip. Skip ke bina hum `-1 0 1` doosri baar paate.
- `i = 3`, `x = 0`. `l = 4, r = 6`: `0 + 1 + 2 = 3 > 0`, `r = 5`; phir 3, `r = 4`; ruko.
- `i = 4`, `x = 1`. `l = 5, r = 6`: `1 + 2 + 2 = 5 > 0`, `r = 5`; ruko.

3 triplets, sahi order me. Dekho niyam 2 ne `i = 1` me apna kaam kaise kiya: `-1 -1 2` likhne ke baad position 5 wala doosra `2` skip hua, to `-1 -1 2` dobara nahi likha gaya.

**Har triplet theek ek baar kyun print hota hai?** Koi bhi value-triplet `x ≤ y ≤ z` lo jo maujood hai. Sorted array me uske `x` ki ek pehli position `p` hai; niyam 1 sirf baad ki copies skip karta hai, to `i = p` process hota hai. `p` se 2 pointers values `y` aur `z` wala pair dhoondh lete hain (lesson ka proof: jod `-x` wala koi pair saade move se nahi chhootta, kyunki move sirf aisi value chhodta hai jo ab aise pair ka hissa nahi ban sakti). Aur niyam 2 sirf usi value pair ki copies skip karta hai jo abhi likha gaya, to wo koi alag pair skip nahi kar sakta. To triplet mil jaata hai. Ye sirf ek baar milta hai: doosri copy ke liye wahi `x` chahiye (niyam 1 use rokta hai) aur us `x` ke neeche phir wahi `y` (niyam 2 use rokta hai).

**Output pehle se sorted kyun hai?** `i` left se right jaata hai, to `x` badhta hai (aur `x` ki har value ek baar use hoti hai). Fixed `x` ke liye `l` sirf right jaata hai, to likhi gayi `y` values badhti hain. Lines `x` se aur phir `y` se sorted hain, jo theek maanga gaya order hai.

**Har hit ko bas ek set me kyun na daal dein?** Idea theek hai: 2 pointers bina skip niyamon ke chalao, har hit triplets ke set me daalo, aur set print karo. Ye sahi hai, par kharcha dekho. Niyam 2 ke bina pointers positions ke har us pair par rukte hain jo hit karta hai, aur barabar values ki lambi runs ke saath ye har `i` ke liye lagbhag `n / 2` hits tak hai, yaani 4000 dinon ke liye lagbhag `8 · 10^6` set insertions tak, har ek saade step se dheema. Skip niyam yahi kaam muft me karte hain, kyunki sorting ne barabar values ko pehle hi paas-paas rakh diya hai.

> **Note:** Niyam 1 **pichhle** element `d[i - 1]` se compare karta hai, agle se kabhi nahi. Har value ki pehli copy use karne se uski baad ki saari copies `y` (aur `z`) ki tarah use ke liye bachi rehti hain, aur isi tarah `-1 -1 2` aur `0 0 0` milte hain.

**Pehle ek galat raasta.** Jo learner "duplicates skip karo" jaanta hai par kis taraf ye nahi, wo aksar likhta hai:

```cpp
for (int i = 0; i + 2 < n; i++) {
    if (d[i] == d[i + 1]) continue;   // skips to the LAST copy of d[i]
    ...
}
```

Example 1 par ye position 1 skip karta hai aur position 2 wala `-1` fix karta hai. Tab uske right me sirf `0 1 2 2` hain, aur triplet `-1 -1 2` kabhi nahi milta: use doosra `-1` `y` ki tarah chahiye, aur wo ab left me hai. Ye 3 ki jagah 2 triplets print karta hai. **Lekin ye galat jawab hai!** **Seekh: jab copies skip karo, to pehli rakho, taaki baaki use ke liye bachi rahein.**

**Doosra galat raasta: bilkul skip nahi.** Niyam 1 aur niyam 2 ke bina positions ka har hit karne wala pair likha jaata hai. `0 0 0 0` par ye `0 0 0` do baar print karta hai (`i = 0` ke saath pointers (1, 3) par hit karte hain, (2, 2) par jaate hain, aur rukte hain; `i = 1` ke saath wo (2, 3) par hit karte hain). `-1 -1 -1 2 2 2` par ye `-1 -1 2` kai baar print karta hai. **Seekh: jab output alag values ki list ho, to har jagah jahan value repeat ho sakti hai, uska apna niyam chahiye.**

**C++.**

```cpp
sort(d.begin(), d.end());
vector<array<int, 3>> found;
for (int i = 0; i + 2 < n; i++) {
    if (i > 0 && d[i] == d[i - 1]) continue;
    int l = i + 1, r = n - 1;
    while (l < r) {
        int s = d[i] + d[l] + d[r];
        if (s < 0) {
            l++;
        } else if (s > 0) {
            r--;
        } else {
            found.push_back({d[i], d[l], d[r]});
            l++;
            r--;
            while (l < r && d[l] == d[l - 1]) l++;
            while (l < r && d[r] == d[r + 1]) r--;
        }
    }
}
```

Loop index ek `int` hai aur bound `i + 2 < n` likha hai. Ye maayne rakhta hai, jaisa teesra galat raasta dikhata hai. Skip loops `d[l]` ya `d[r]` padhne se **pehle** `l < r` check karte hain.

**Java.**

```java
Arrays.sort(d);                 // d is a long[]
int count = 0;
StringBuilder lines = new StringBuilder();
for (int i = 0; i + 2 < n; i++) {
    if (i > 0 && d[i] == d[i - 1]) continue;
    int l = i + 1, r = n - 1;
    while (l < r) {
        long s = d[i] + d[l] + d[r];
        if (s < 0) {
            l++;
        } else if (s > 0) {
            r--;
        } else {
            count++;
            lines.append(d[i]).append(' ').append(d[l]).append(' ').append(d[r]).append('\n');
            l++;
            r--;
            while (l < r && d[l] == d[l - 1]) l++;
            while (l < r && d[r] == d[r + 1]) r--;
        }
    }
}
```

Values `long[]` me rakhi hain: primitives par `Arrays.sort` ek quicksort use karta hai jiska khaas taur par bane `int[]` arrays par dheema worst case hai, aur is chapter me `long[]` seedha surakshit chunaav hai. Lines 1 `StringBuilder` me banti hain. `3 · 10^4` tak chhoti lists wali `List<List<Integer>>` banana chalta hai, par ye dheema hai aur bina fayde ke kahin zyada memory leta hai.

**Teesra galat raasta: `size_t`.** C++ me `v.size()` unsigned `size_t` lautata hai. Ye loop masoom dikhta hai:

```cpp
for (size_t i = 0; i < d.size() - 2; i++) {   // d.size() - 2 wraps when n < 2
    ...
}
```

1 din ke saath `d.size() - 2` `-1` nahi hai: unsigned numbers negative nahi ho sakte, to ye wrap hokar lagbhag `1.8 · 10^19` ban jaata hai. Loop vector ke ant se aage chalta hai aur aisi memory padhta hai jo hamari nahi. Hamare tests me ye crash hota hai. **Seekh: loop bound me `size()` se kabhi ghatao mat. `int n` ke saath `i + 2 < n` likho, ya pehle `(int)d.size()` cast karo.**

**Aur bound-pehle ka niyam.** Skip loop me 2 tests ka order maayne rakhta hai:

```cpp
while (d[l] == d[l - 1] && l < r) l++;   // reads d[l] before checking l < r
while (l < r && d[l] == d[l - 1]) l++;   // checks the bound first: safe
```

`&&` pehle false hisse par ruk jaata hai. Pehli line me `d[l]` tab bhi padha jaata hai jab `l` pehle se `r` par ya uske aage hai; right ant par barabar values ki lambi run par `l` array ke ant se bahar chala jaata hai. Doosri line me `l < r` pehle check hota hai aur padhne ki raksha karta hai.

## Code likho

Agar 2 niyam aur haath wali run saaf hain, to code chhota hai. Pehle sanity checks:

- Kya loop se pehle array sorted hai?
- Kya loop bound `int` ke saath `i + 2 < n` hai, kabhi `size() - 2` nahi?
- Kya niyam 1 `d[i]` ko `d[i - 1]` se compare karta hai, aur sirf jab `i > 0`?
- Hit par kya skip loops se pehle dono pointers badhte hain?
- Kya har skip loop pehle `l < r` test karta hai?
- Kya pehli line ginti print karti hai, aur "koi triplet nahi" akele `0` ki tarah print hota hai?
- Kya output 1 string me banta hai, line-ba-line print nahi?

**Output size ke baare me.** Sabse bada test lagbhag 28,600 lines aur lagbhag 540 KB print karta hai. `endl` ke saath har line par ek `cout` har baar flush karta hai aur dheema ho sakta hai; 1 string (C++), 1 `StringBuilder` (Java) ya ant me join hui 1 list (Python) banao.

**Brute force ke saath test karo.** Duplicate niyamon par bharosa karne ka sabse achha tareeka stress test hai: `-4` se `4` tak ki 5 se 12 values wali random lists (chhoti ranges bahut repeats aur zeros deti hain), is hal ko brute force se compare karo, aur pehle fark par ruk jao. Aisa loop skip-to-next bug lagbhag turant pakadta hai, kyunki chhoti ranges me `-1 -1 2` jaise triplets har jagah hain. Gayab niyam 2 ko kuch koshishon me pakadta hai. `size_t` bug tab tak nahi pakad sakta jab tak 1 ya 2 values ki lists bhi na banaye, to loop me `n = 1` aur `n = 2` bhi rakho.

[[code-tabs]]

C++, Java aur Python code line-ba-line milte hain: sort, niyam 1, 3 branches, likho, dono badhao, niyam 2. C version `qsort` ko aisi comparison ke saath use karta hai jo `(x > y) - (x < y)` lautati hai (2 values ghatana aam taur par overflow kar sakta hai, chahe yahan na kare), aur JavaScript `Int32Array` sort karta hai, jo value se sort karta hai, saade array ke default `sort()` ke ulat jo numbers ko text ki tarah compare karta hai aur `-1` ko `-10` ke baad rakhta.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum har fixed value ke liye 2 pointers ko ek doosre ki taraf badhte, aur found list ko badhte dekhte hain.

[[visual:three-sum-zero-unique-dry-run]]

`-3` fix hone par `-3 1 2` milne se pehle `l` 3 baar right jaata hai. Pehla `-1` fix hone par `-1 -1 2` aur `-1 0 1` milte hain, aur beech me niyam 2 doosra `2` skip karta hai. Doosra `-1` niyam 1 se skip hota hai. `0` aur `1` fix hone par har jod bahut bada hai.

**Time complexity:** sort O(n log n) hai. Har fixed value ke liye `l` aur `r` milkar, skips samet, zyada se zyada `n` baar chalte hain, to search O(n^2) hai. Print karna O(m) hai, aur `m` waise bhi zyada se zyada lagbhag `n^2` hai. Kul O(n^2): `n = 4000` ke liye lagbhag `8 · 10^6` steps, brute force ke lagbhag `10^10` ke saamne.

**Space complexity:** sorted array aur output ke alaava O(1) extra.

Dilchasp observations:

- **"Alag values" aur "alag positions" alag problems hain.** Positions ginna (`count-triplets-below`) kabhi skip nahi karta; values ki list ko theek 2 skip niyam chahiye.
- **Duplicates 2 jagah se aate hain:** fixed value aur pair. Har jagah ko 1 niyam milta hai, aur dono niyam pehli copy rakhte hain.
- **Sorting output ka order muft me deta hai.** Left se right chalta `i` aur right chalta `l` sorted order me lines banate hain.
- **Hit dono pointers badhata hai.** `x` aur `y` fix hon to `z` tay hai, to hit ke baad is `l` ya is `r` ke saath dhoondhne ko kuch nahi bachta.
- **Loop bounds me unsigned hisaab ek jaal hai.** `size() - 2` chhota negative number nahi; ye bahut bada positive number hai.

Humne kaise test kiya:

- Brute force ne, sorted triplets ke set ke saath, har chhota test check kiya.
- `n = 1`, `n = 2` aur `n = 3` chhote cases check karte hain; `n = 1` `size_t` bound pakadta hai.
- Sirf zeros ki lists, aur `-5 -5 -5 -5 10 10 10 10` jaisi lambi runs, gayab skips pakadti hain.
- Do baar value use karne wale triplets (`-1 -1 2`, `-4 2 2`, jo "twins" tests bade paimaane par banate hain) aakhri copy tak skip karna pakadte hain.
- Saari positive aur saari negative lists khaali jawab check karti hain.
- `±10^5` par values extreme inputs check karti hain.
- Kam alag values wale 4000 din, aur bahut alag values wale 3500 se 4000 din, O(n^3) loops pakadte hain, aur lagbhag 30,000 lines ka output tez printing check karta hai.

Aam galtiyan:

- Bina skip ke har hit print karna.
- `d[i] == d[i + 1]` par skip karna, jisse `-1 -1 2` jaise triplets kho jaate hain.
- Hit ke baad sirf 1 pointer badhana, jo wahi triplet phir dhoondh sakta hai ya barabar values par atak sakta hai.
- Skip loop me bound baad me likhna, `d[l] == d[l - 1] && l < r`.
- `d.size() - 2` jaise `size_t` bounds.
- Ginti wali line bhool jaana, ya koi triplet na hone par `0` ki jagah kuch na print karna.

Is chapter ke related problems: `count-triplets-below` (wahi 1-fix-plus-2-pointers loop, positions ginta hai, jahan skip karna galat hai), `four-sum-count-small` (ek aur fixed element, barabar runs ke saath positions ginna) aur `remove-repeat-tokens` (wahi "pichhli rakhi value se compare karo" idea, repeats ko in-place hatane ke liye).

Interview follow-ups:

- **Agar target 0 ki jagah `T` ho?** `s = d[i] + d[l] + d[r] - T` use karo; aur kuch nahi badalta.
- **Agar jod 0 wale position-triplets ki ginti chahiye?** Skip mat karo; barabar values ki run ke andar hit par run lengths gino aur guna karo, `four-sum-count-small` ki equal-block ginti ki tarah.
- **Agar values bhi alag honi chahiye (`x < y < z`)?** Alag values ki list par kaam karo.
- **Jod 0 wali 4 values, har ek ek baar list?** Dono levels par niyam 1 ke saath 2 values fix karo, phir niyam 2 ke saath 2 pointers: O(n^3).
- **Kya jaldi ruk sakte hain?** Haan: jab `d[i] > 0`, saari 3 values positive hain aur koi jod 0 nahi ho sakta, to bahari loop ruk sakta hai. Isse O(n^2) bound nahi badalta, par kai inputs par kaam aadha ho jaata hai.

**Revision card:** sort; `d[i] == d[i - 1]` par `i` skip; 2 pointers: `< 0` → `l++`, `> 0` → `r--`, `= 0` → likho, `l++`, `r--`, bound pehle check karke barabar `l` aur `r` skip; output sorted aata hai; O(n^2); `int` loop bounds, kabhi `size() - 2` nahi.

**Jab jawab me alag values ki list chahiye, to dhoondho har repeat kahan se aa sakta hai aur har jagah ko aisa niyam do jo pehli copy rakhe.**
