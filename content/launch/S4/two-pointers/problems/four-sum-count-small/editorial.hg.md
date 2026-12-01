## Samasya

**`n` packets ke wazan `w[1..n]` aur ek target `t` diye hain. 4 alag packets `i < j < k < l` ke wo sets gino jinka kul wazan `w[i] + w[j] + w[k] + w[l]` theek `t` hai.**

```
Input:
6 10
3 1 4 1 5 2

Output:
3
```

Saare 6 packets milkar 16 tolte hain, to 4 ka box theek tab 10 tolta hai jab chhode gaye 2 packets 6 tolein. 6 tolne wale pairs hain pehla `1` aur `5`, doosra `1` aur `5`, aur `4` aur `2`. To 3 boxes hain.

## Samasya samjho

Turant code par mat koodo. Ye chapter ka teesra ginti wala problem hai, aur ye 2 nayi cheezein laata hai: jod **exact** hona chahiye, aur box me **4** packets hain. Chalo tay karte hain ki kya gina ja raha hai.

- **Box 4 alag packets ka set hai.** Hum positions `i < j < k < l` ginte hain, to same wazan ke 2 packets 2 alag packets hain. Sample 2 me 3 milligrams ke paanch packets 5 alag boxes dete hain, 1 nahi.
- **Total theek `t` hona chahiye.** "Zyada se zyada" nahi, "kam" nahi.
- **Box ke andar order se fark nahi padta.** Har box ko `i < j < k < l` likhne se wo ek baar ginta hai.

> **Note:** "Quadruples gino" ka matlab positions ke sets bhi ho sakta hai aur values ke sets bhi. Poochho, aur phir repeats wala ek example lekar dono jawab nikaalo. Yahan Sample 2 me positions ke 5 boxes hain par values ka sirf 1 set, `3 3 3 3`. Dono numbers saath dekhne se aadat se "unique quadruplets" wala hal copy karne se bachte ho.

Hal ka dhaancha, hal jaane se pehle:

```
read n, t and w[1..n] -> count the sets i < j < k < l with w[i] + w[j] + w[k] + w[l] = t -> print 1 number
```

### Input ke sawaal

- Kitne packets? **1 se 1000 tak.** 4 se kam hon to koi box nahi.
- Kya wazan sorted hain? **Nahi.**
- Kya wazan repeat ho sakte hain? **Haan,** aksar. Kuch tests me 1000 packets me sirf 2 alag wazan hain.
- Ek wazan kitna bada? **1 se 10^9 tak.** Kabhi 0 nahi.
- `t` kitna bada? **1 se 4 · 10^9 tak,** jo `2,147,483,647` se zyada hai, sabse bada `int`.

### Output ke sawaal

- Kya print karna hai? **1 number.** Koi box na bane to 0.
- Ginti kitni badi ho sakti hai? Zyada se zyada 4 ke saare sets jitni: `n(n - 1)(n - 2)(n - 3) / 24`. `n = 1000` ke liye ye `41,417,124,750` hai, lagbhag `4 · 10^10`, jab saare wazan barabar hon aur `t` us wazan ka 4 guna ho. **Iske liye 64 bits chahiye.**
- Ek total kitna bada ho sakta hai? `4 · 10^9` tak. 2 wazan ka jod zyada se zyada `2 · 10^9` hai, jo abhi bhi `int` me aata hai, par 3 ya 4 ka jod nahi. Har jod 64 bits me rakhna sabse aasaan hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

**Example 1:** Sample 1, `w = 3 1 4 1 5 2` aur `t = 10` → `3`.

**Kyun ye example?** Ye chhota hai (4 ke sirf 15 sets), wazan unsorted hain, aur 2 packets ka wazan same hai, to ek box doosre se sirf isme alag hai ki kaunsa `1` use hua. "Chhode gaye 2" wali trick se jawab haath se jaldi check ho jaata hai.

**Example 2:** Sample 2, `w = 3 3 3 3 3 2` aur `t = 12` → `5`.

**Kyun ye example?** Jawab barabar wazan ke 1 block se aata hai: paanch 3s me se koi bhi 4. Ye wo case hai jahan pair step aise block se milta hai jisme left aur right pointer same wazan par khade hain, aur hum dekhenge ki yahi is problem ka jaal hai.

**Example 3:** Sample 3, `10^9` ke chaar packets aur `t = 4 · 10^9` → `1`.

**Kyun ye example?** Akela box poora counter hai, aur uska total `4 · 10^9` `int` ki kshamta se bada hai. Ye check karta hai ki `t` 64-bit number ki tarah padha jaaye aur sums na katein.

**Example 4:** `w = 1 1 4 4 4 4 1` aur `t = 10` → `18`.

**Kyun ye example?** Box `1 + 1 + 4 + 4` hi ho sakta hai: teen 1s me se 2 aur chaar 4s me se 2, to `3 · 6 = 18` boxes. Dono pairs barabar blocks ke andar se liye gaye hain, to block ginne ki koi bhi galti yahan dikh jaati hai.

Chalo index 0 se shuru karte hain aur Example 1 haath se, seedhe tareeke se, hal karte hain: 4 positions ka har set, order me. Positions 0 se 5 hain aur wazan `3 1 4 1 5 2`.

- `(0, 1, 2, 3)`: `3 + 1 + 4 + 1 = 9`. `(0, 1, 2, 4)`: 13. `(0, 1, 2, 5)`: `3 + 1 + 4 + 2 = 10`, ginta hai.
- `(0, 1, 3, 4)`: `3 + 1 + 1 + 5 = 10`, ginta hai. `(0, 1, 3, 5)`: 7. `(0, 1, 4, 5)`: 11.
- `(0, 2, 3, 4)`: 13. `(0, 2, 3, 5)`: `3 + 4 + 1 + 2 = 10`, ginta hai. `(0, 2, 4, 5)`: 14. `(0, 3, 4, 5)`: 11.
- `(1, 2, 3, 4)`: 11. `(1, 2, 3, 5)`: 8. `(1, 2, 4, 5)`: 12. `(1, 3, 4, 5)`: 9. `(2, 3, 4, 5)`: 12.

15 sets me se 3 boxes, jaisa socha tha.

Observations:

- **Sirf set maayne rakhta hai, to sort kar sakte hain** har us tareeke ke liye jise order chahiye.
- **2 packets fix karne se pair problem bachta hai:** baaki 2 ko theek `t - w[i] - w[j]` tolna hai. Ye lesson wali 2-pointer pair search hai.
- **Barabar wazan ginne hain, skip nahi karne.** Har packet apna alag chunaav hai.
- **Box 2 pairs me toot jaata hai:** pehle 2 packets aur aakhri 2. Agar har sum ke liye pata ho ki kitne "pehle pairs" ka wo sum hai, to har "aakhri pair" apne saathiyon ki ginti turant dekh sakta hai.

### Brute force

```
total = 0
for i < j < k < l:
    if w[i] + w[j] + w[k] + w[l] == t: total += 1
print total
```

Ye saaf taur par sahi hai, aur isko 64-bit sums aur 64-bit ginti chahiye. Ye `n(n - 1)(n - 2)(n - 3) / 24` checks karta hai: 1000 packets ke liye lagbhag `4 · 10^10`. Hamara C++ version 1 second ki limit ke saamne 20 seconds me bhi khatam nahi hua.

**Complexity ke dabbe.** Hum O(n^4) par hain.

- O(n^3): 2 packets fix karo aur baaki 2 ko 2 pointers se O(n) me dhoondho. Chapter ka auzaar.
- O(n^3 log n): 3 packets fix karo aur chautha binary search karo. O(n^3) se bura, aur barabar wazan ginna phir bhi dhyaan maangta hai.
- O(n^2): box ko 2 pairs me todo aur milte pair sums ek map se gino. Hum wahan pahunchenge.
- O(n^2) se neeche? Lagbhag `n^2 / 2` pairs hain, aur tareeka har ek ko ek baar dekhta hai, to yahin rukta hai.

### Better

**Sort karo, 2 sabse chhote packets fix karo, baaki 2 ko 2 pointers se gino.** Sort ke baad `i < j` ko box ke pehle 2 packets lo. Baaki 2 `j` ke baad ka ek pair `l < r` hain jisme `w[l] + w[r] = need`, jahan `need = t - w[i] - w[j]`. `l = j + 1` aur `r = n - 1` se shuru karo:

- `w[l] + w[r] < need`: `w[l]` bache hue sabse bade wazan ke saath bhi bahut chhota hai, to `l` ko right le jao.
- `w[l] + w[r] > need`: `w[r]` bache hue sabse chhote wazan ke saath bhi bahut bada hai, to `r` ko left le jao.
- `w[l] + w[r] = need`: ek hit. Ab dhyaan do, kyunki wazan repeat ho sakte hain.

**Hit ko ginna.** Maan lo `w[l]` `l` se shuru hokar lagaatar `cl` baar aata hai, aur `w[r]` `r` par khatam hote hue lagaatar `cr` baar. Agar `w[l] ≠ w[r]`, to pehli run ka har packet doosri run ke har packet ke saath pair banata hai: `cl · cr` pairs. Phir dono runs khatam, to `l` apni run ke aage koodta hai aur `r` apni run ke aage.

Agar `w[l] = w[r]`, to `l` se `r` tak sab ka wazan same hai (array sorted hai), to ye `m = r - l + 1` packets ka **1 block** hai. Block ke koi bhi 2 alag packets pair banate hain: `m · (m - 1) / 2` pairs. Aur koi pair nahi bachta, to loop khatam.

```cpp
sort(w.begin(), w.end());
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++) {
        long long need = t - w[i] - w[j];
        int l = j + 1, r = n - 1;
        while (l < r) {
            long long s = w[l] + w[r];
            if (s < need) l++;
            else if (s > need) r--;
            else if (w[l] == w[r]) {              // l..r is 1 block of equal weights
                long long m = r - l + 1;
                total += m * (m - 1) / 2;         // any 2 of the m packets
                break;
            } else {
                long long cl = 1, cr = 1;
                while (w[l + cl] == w[l]) cl++;   // the run of w[l]
                while (w[r - cr] == w[r]) cr++;   // the run of w[r]
                total += cl * cr;
                l += cl;
                r -= cr;
            }
        }
    }
```

Chalo Sample 2 chalate hain. Sorted: `2 3 3 3 3 3`, positions 0 se 5, `t = 12`.

- `i = 0` (wazan 2): har `j` ko baaki 2 se 7 chahiye, par `3 + 3 = 6`. Kuch nahi.
- `i = 1, j = 2`: `need = 6`. `l = 3, r = 5`: `3 + 3 = 6`, aur `w[3] = w[5]`, to positions 3 se 5 `m = 3` ka 1 block hain: `3 · 2 / 2 = 3` jodo.
- `i = 1, j = 3`: positions 4 se 5 ka block, `m = 2`: 1 jodo. `i = 1, j = 4`: sirf 1 packet bacha, kuch nahi.
- `i = 2, j = 3`: block 4 se 5: 1 jodo. Har agle `(i, j)` ke baad 2 se kam packets hain.

Total `3 + 1 + 1 = 5` hai. Sahi.

**Equal-block wala galat raasta.** Aam run ginti itni saaf hai ki use har hit ke liye use karne ka mann karta hai:

```cpp
total += cl * cr;   // when w[l] == w[r], cl = cr = m: this adds m * m
```

Jab `w[l] = w[r]`, to `l` se shuru hone wali run `r` tak jaati hai, aur `r` par khatam hone wali run bhi: dono wahi `m` packets hain. Guna `m · m` har pair ko do baar ginta hai aur har packet ko khud ke saath bhi jodta hai. Sample 2 par ye 5 ki jagah `9 + 4 + 4 = 17` jodta hai. **Lekin ye galat jawab hai!** **Seekh: jab 2 ginti ek hi group se aayein, to pairs ki sankhya "2 chuno" hai, "guna" nahi. Hamesha poochho ki pair ki 2 taraf overlap kar sakti hain ya nahi.**

**Koi pair chhoot kyun nahi sakta?** Ye phir lesson wala proof hai. Saada move `w[l]` ko tabhi chhodta hai jab wo bache hue sabse bade wazan ke saath bhi bahut chhota ho, to uska koi pair hit nahi kar sakta; `w[r]` ke liye bhi wahi. `w[l] ≠ w[r]` wale hit par 2 runs ke andar ke saare pairs gine jaate hain, aur left run ka packet kisi aur wazan ke saath hit nahi kar sakta (wo wazan `w[r]` ke barabar hona chahiye, jo right run hai). Block ke andar saare pairs ek saath gine jaate hain.

**Kitna tez?** Lagbhag `n^2 / 2` pairs `(i, j)` me se har ek ke liye pointers zyada se zyada `n` steps chalte hain, to lagbhag `n^3 / 6` steps: 1000 packets ke liye `1.67 · 10^8`. C++ me hamare sabse bade tests par isne aadhe second se kam liya, 1 second ki limit ke andar. Python me wahi loops lagbhag 15 seconds le gaye. Ye limits ke baare me asli seekh hai: wahi O(n^3) ek bhasha me pass aur doosri me buri tarah fail ho sakta hai. To chalo kuch tez dhoondhte hain.

### Optimal

**Har box ko beech se todo.** Box `i < j < k < l` ko uske teesre packet `k` se dekho. Pehle 2 packets ek pair `(i, j)` hain jisme `j < k`. Aakhri 2 `k` aur koi `l > k` hain. Fixed `k` aur `l` ke liye boxes ki ginti bas **un pairs `i < j < k` ki ginti hai jinme `w[i] + w[j] = t - w[k] - w[l]`.**

To hum ek map `pairs` rakhte hain jo pair sum se batata hai ki kitne pairs `i < j < k` ka wo sum hai. Jab `k` 1 right jaata hai, to jo naye pairs allowed hote hain wo theek `j = k - 1` par khatam hone wale hain: `(0, k - 1), (1, k - 1), ..., (k - 2, k - 1)`. Hum unhe jodte hain, phir har `l > k` ke liye map se ek baar poochhte hain.

```
pairs = empty map: pair sum -> count
for k = 2 .. n-2:                          # k is the third packet of the box
    for i = 0 .. k-2: pairs[w[i] + w[k-1]] += 1   # pairs (i, j) with j = k - 1
    for l = k+1 .. n-1: total += pairs[t - w[k] - w[l]]
```

Sorting ki zaroorat nahi: ye tareeka wazan ka order kabhi use nahi karta, sirf positions ka order.

Chalo Example 1 asli order `3 1 4 1 5 2` (positions 0 se 5), `t = 10` me chalate hain:

- `k = 2` (wazan 4). Pair `(0, 1)` jodo: `3 + 1 = 4`, to `pairs = {4: 1}`. Phir `l = 3` ko `10 - 4 - 1 = 5` chahiye: koi nahi. `l = 4` ko 1 chahiye: koi nahi. `l = 5` ko `10 - 4 - 2 = 4` chahiye: 1 pair. `total = 1` (box `3 + 1 + 4 + 2`).
- `k = 3` (wazan 1). `(0, 2)`: 7 aur `(1, 2)`: 5 jodo, to `pairs = {4: 1, 7: 1, 5: 1}`. `l = 4` ko `10 - 1 - 5 = 4` chahiye: 1 pair, `total = 2` (box `3 + 1 + 1 + 5`). `l = 5` ko `10 - 1 - 2 = 7` chahiye: 1 pair, `total = 3` (box `3 + 4 + 1 + 2`).
- `k = 4` (wazan 5). `(0, 3)`: 4, `(1, 3)`: 2 aur `(2, 3)`: 5 jodo. `l = 5` ko `10 - 5 - 2 = 3` chahiye: koi nahi.

`total = 3`, haath wali run se milta hai.

**Har box theek ek baar kyun ginta hai?** Box `i < j < k < l` ka theek 1 teesra packet `k` hai, aur theek 1 chautha, `l`. Jab loop us `k` par hai, to pair `(i, j)` map me hai, kyunki `j ≤ k - 1` aur pairs tab jodte hain jab unka `j` `k - 1` banta hai. To `(k, l)` ka lookup is box ko ginta hai. Ye kisi aur `k` par nahi gin sakta, kyunki iska teesra packet sirf `k` hai, aur us `k` ke andar sirf iske apne `l` ka lookup ise dekhta hai. Aur map me sirf `j < k` wale pairs hain, to koi pair packet `k` ya `l` dobara use nahi kar sakta.

> **Note:** Loop ke andar 2 steps ka order maayne rakhta hai. `k - 1` par khatam hone wale pairs is `k` ke lookups se **pehle** jodne hain, aur `k` par khatam hone wale pairs abhi **nahi** jodne. Unhe jaldi jod diya to pair `(i, k)` khud `k` ke saath jud jaayega, aur 1 packet do baar use hoga.

**Yahan barabar wazan ko kisi khaas dhyaan ki zaroorat nahi.** Map positions ke pairs ginta hai. Same sum wale do pairs ek hi key me 2 jodte hain, aur ek lookup wo poori ginti ek saath jodta hai. Sample 2 aur Example 4 barabar wazan ke baare me ek bhi `if` ke bina sahi aate hain: Sample 2 me 3s ka har rakha pair key 6 me jaata hai, aur 2 aur 3s ke liye har lookup `k` se pehle ke saare rakhe pairs jodta hai. Ye is tareeke ko pasand karne ki ek aur wajah hai: 2-pointer version ka jaal yahan hai hi nahi.

**Kharcha.** Har `k` ke liye jodne me `k - 1` map updates aur dekhne me `n - k - 1` lookups lagte hain, to kul milakar har ek ke lagbhag `n^2 / 2`: 1000 packets ke liye lagbhag `5 · 10^5` map operations. Har ek average O(1) hai. Map me lagbhag `5 · 10^5` keys tak ho sakti hain, zyada se zyada kuch das megabytes, 256 MB ke andar aaraam se.

**C++.**

```cpp
unordered_map<long long, long long> pairs;
pairs.reserve((size_t)n * n);
long long total = 0;
for (int k = 2; k + 1 < n; k++) {
    int j = k - 1;
    for (int i = 0; i < j; i++) {
        long long s = w[i] + w[j];
        pairs[s]++;
    }
    for (int l = k + 1; l < n; l++) {
        auto it = pairs.find(t - w[k] - w[l]);
        long long ways = (it == pairs.end()) ? 0 : it->second;
        if (ways) {
            total += ways;
        }
    }
}
```

`reserve` keys ke liye pehle se jagah bana deta hai, taaki badhte waqt map khud ko dobara na banaye. Lookup ke liye `pairs[...]` ki jagah `find` use hota hai, kyunki `operator[]` har gayab key ke liye 0 daal deta aur map ko bekaar entries se bhar deta.

**Java.**

```java
HashMap<Long, Long> pairs = new HashMap<>(2 * n * n + 16);
long total = 0;
for (int k = 2; k + 1 < n; k++) {
    int j = k - 1;
    for (int i = 0; i < j; i++) {
        long s = w[i] + w[j];
        pairs.merge(s, 1L, Long::sum);
    }
    for (int l = k + 1; l < n; l++) {
        long ways = pairs.getOrDefault(t - w[k] - w[l], 0L);
        if (ways != 0) {
            total += ways;
        }
    }
}
```

`merge(s, 1L, Long::sum)` `s` ki ginti me 1 jodta hai, ya `s` naya ho to 1 rakhta hai. `getOrDefault` gayab sum ke liye bina daale 0 lautata hai. Keys aur values `Long` hain, kyunki 2 wazan ka jod `int` me aa jaata hai par `t - w[k] - w[l]` aur gintiyan 64-bit values hain.

**Doosra galat raasta: values ginna.** "Diye gaye jod wale 4 numbers" aksar "alag quadruples ki list" ki tarah poocha jaata hai, aur uska code har level par barabar values skip karta hai. Yahan copy karne par ye values ke har set ko ek baar ginta hai: Sample 2 par 1 print karta hai, aur Example 4 par 18 ki jagah 1. **Seekh: duplicates skip karna alag sawaal ka jawab hai. Yahan har packet alag chunaav hai.**

**Teesra galat raasta: `int` ginti.** Yahan har akela jod 64-bit `long` me aa jaata, aur pair ka jod to `int` me bhi. Par boxes ki ginti `4.1 · 10^10` tak pahunch sakti hai. `int total` wala Java program bahut se barabar wazan wale tests par wrap hua, aksar negative, number print karta hai. **Seekh: counter ka type sabse badi ginti tay karti hai, input ki values nahi.**

## Code likho

Agar todna aur haath wali run saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `k` 2 se `n - 2` tak chalta hai, taaki uske pehle 2 packets aur baad me 1 aa sake?
- Kya `j = k - 1` par khatam hone wale pairs `k` ke lookups se pehle jude?
- Kya lookup map ko bina daale padhta hai (`find`, `getOrDefault`, `get`)?
- Kya `t`, sums, `t - w[k] - w[l]` aur total 64-bit hain?
- 4 se kam packets me kya loop nahi chalta, taaki 0 print ho?
- Kya koi sorting step nahi hai jis par code ka koi aur hissa tika ho? (Is tareeke ko koi nahi chahiye.)

**Brute force ke saath test karo.** `n` 8 tak aur 1 se 4 tak ke wazan wala chhota stress test lagbhag sab check karta hai: barabar blocks, repeat pairs, aur khaali jawab. 2-pointer version ko bhi brute force ke saath waise hi chalao aur `m · m` bug kuch koshishon me dikh jaata hai, kyunki chhote wazan `w[l] = w[r]` wale hits bahut aam bana dete hain. `int` ginti ke liye jaan-boojhkar bada test chahiye; hidden tests me 1000 barabar packets hain, jahan jawab `41,417,124,750` hai.

[[code-tabs]]

C++, Java aur Python code line-ba-line milte hain: `k` par bahari loop, `k - 1` par khatam hone wale pairs jodne wala andar ka loop, aur har `l > k` ke lookups. Python ka `dict` aur JavaScript ka `Map` poore numbers theek rakhte hain (yahan saari values 2^53 se neeche rehti hain). C version me built-in map nahi, to wo apni chhoti hash table rakhta hai: lagbhag 10^6 slots ka array, key ka multiply-and-shift hash, aur agle khaali slot tak linear probing. Zyada se zyada `499,500` pairs ke saath table kabhi aadhi se zyada nahi bharti, jisse har probe chhota rehta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum `k` ke chalne ke saath pair sums ka map badhte dekhte hain, aur har wo lookup jo pairs dhoondhta hai.

[[visual:four-sum-count-small-dry-run]]

`k = 2` par map me 1 pair hai, aur `4 + 2` use dhoondh leta hai. `k = 3` par pairs `3 + 4` aur `1 + 4` judte hain, aur `1 + 5` aur `1 + 2` dono ko saathi milta hai. `k = 4` par 3 aur pairs judte hain, par `5 + 2` ko 3 chahiye aur koi pair 3 nahi tolta. Total 3 hai.

**Time complexity:** lagbhag `n^2 / 2` map insertions aur `n^2 / 2` lookups, har ek average O(1), to expected O(n^2): `n = 1000` ke liye lagbhag `10^6` operations. 2-pointer version O(n^3) hai, lagbhag `1.67 · 10^8` steps, aur brute force O(n^4), lagbhag `4 · 10^10`.

**Space complexity:** worst case me (saare pair sums alag) map ke liye O(n^2), lagbhag `5 · 10^5` entries. 2-pointer version ko sirf O(1) extra chahiye, jo memory tight hone par uska fayda hai.

Dilchasp observations:

- **k elements fix karo, phir 2 pointers** har extra element ke liye ek loop badhta hai: triplets O(n^2), quadruples O(n^3). Ye hamesha chalta hai, par dheema hota jaata hai.
- **Jod ko 2 aadhon me todna** (meet in the middle) samay ke badle memory deta hai: ek aadhe ke saare sums rakho, doosre aadhe ko dekho.
- **Value ki jagah position se todna** (`j < k`) hi positions ki ginti sahi rakhta hai aur duplicates ko bematlab bana deta hai.
- **"2 chuno" banaam "guna"**: ek hi block wali 2 runs `m · (m - 1) / 2` pairs deti hain, 2 alag runs `cl · cr`.
- **Limits har bhasha ke liye tareeka tay karti hain.** O(n^3) version same test par Python me C++ se lagbhag 30 guna dheema chala; behtar complexity ka nishana har bhasha ka shak mita deta hai.

Humne kaise test kiya:

- Brute force ne, 4 ka har set aazmakar, har chhota test check kiya.
- `n = 1`, `n = 3` aur `n = 4` chhote cases check karte hain.
- Beech me barabar wazan ke blocks (`1 1 4 4 4 4 1`), dono taraf (`1 1 2 2 1 1`) aur har jagah (saare barabar) `m · m` bug aur values ginne wala bug pakadte hain.
- `10^9` par wazan aur `4 · 10^9` par `t` 64-bit sums aur `t` padhna check karte hain.
- 1000 barabar wazan (ginti `41,417,124,750`) aur 1000 chhote wazan `int` ginti pakadte hain.
- Har mumkin total se neeche `t` khaali jawab check karta hai.
- Kai tests me 1000 packets O(n^4) loops pakadte hain.

Aam galtiyan:

- Barabar wazan ke block ke liye `m · m` jodna.
- Barabar wazan skip karna, jo values ke sets ginta hai.
- Ginti, ya `t`, 32 bits me rakhna.
- `k` par khatam hone wale pairs `k` ke lookups se pehle jodna, jisse ek packet do baar use hota hai.
- Har fail lookup par map me 0 daalna (C++ me `pairs[x]`), jo memory aur samay barbaad karta hai.

Is chapter ke related problems: `count-triplets-below` (1 fix, 2 pointers se bound ke neeche pairs gino), `three-sum-zero-unique` (1 fix, skip niyamon ke saath alag values ki list) aur `pair-difference-count` (sorted array par ek aur pair ginti, jahan barabar values ko wahi dhyaan chahiye).

Interview follow-ups:

- **Agar box zyada se zyada `t` tole?** Map wala tareeka "zyada se zyada" ka seedha jawab nahi deta. 2-pointer version deta hai: `count-triplets-below` ki tarah `need` tak ke jod wale pairs gino, O(n^3). Ya pehle aadhe ke pair sums sort karke binary search, O(n^2 log n).
- **Agar alag value-sets chahiye?** 2-pointer version ko saare 4 levels par skip niyamon ke saath use karo, jaise `three-sum-zero-unique` me.
- **Agar `n` 10^4 ho?** `n^2 / 2 = 5 · 10^7` pairs: abhi bhi O(n^2), par map bada ho jaata hai. Saare pair sums ek baar sort karke phir pair sums ki sorted list par 2 pointers ek aam vikalp hai, position ke order ka dhyaan rakhte hue.
- **5 packets?** 2 + 3 me todo: `k` se pehle ke pair sums rakho, phir har `k` ke liye uske baad ke pairs `(l, m)` par loop. O(n^3).

**Revision card:** box ko uske teesre packet `k` par todo; saare `i < j < k` ke liye `pairs[sum]` rakho; har `k` se pehle pairs `(i, k - 1)` jodo; phir har `l > k` ke liye `pairs[t - w[k] - w[l]]` jodo; O(n^2), sab kuch 64-bit. 2-pointer O(n^3) bhi chalta hai: hit par 2 runs ke liye `cl · cr`, 1 block ke liye `m · (m - 1) / 2`.

**Jab ek aur fixed element two pointers ko bahut dheema kar de, to problem ko beech se kaato aur ek map ko ek aadha yaad rakhne do jab tum doosra scan karo.**
