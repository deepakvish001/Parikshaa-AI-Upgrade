## Samasya

**Ek combo 1 paratha (`n` tarah, keematein `p`) aur 1 drink (`m` tarah, keematein `d`) hai. Saare `n · m` combos sabse saste se sabse mehenge tak list hote hain, barabar keematein alag places leti hain. Place `k` ki keemat print karo, aur kitne combos ki keemat theek wahi hai.**

```
Input:
3 3 4
40 20 30
15 5 10

Output:
35 2
```

9 combos ki keematein `25 30 35 35 40 45 45 50 55` hain. Place 4 par doosra 35 hai. Do combos 35 ke hain: paratha 20 drink 15 ke saath, aur paratha 30 drink 5 ke saath. Isliye hum `35 2` print karte hain.

## Samasya samjho

Board me paratha aur drink ke **har jod** ki ek place hai. Yahi asli baat hai, to Sample 1 ka board ek table me likhte hain. Pehle dono menu sort karo: parathe `20 30 40`, drinks `5 10 15`. Row `i`, column `j` wala cell `p[i] + d[j]` hai:

| paratha \ drink | 5 | 10 | 15 |
|---|---|---|---|
| 20 | 25 | 30 | 35 |
| 30 | 35 | 40 | 45 |
| 40 | 45 | 50 | 55 |

Board yahi 9 numbers sorted order me hai: `25 30 35 35 40 45 45 50 55`.

Ab sawaal ke shabd:

- **Place `k`** 1 se ginti hai, sabse sasta combo. Place `n · m` sabse mehenga hai.
- **Barabar keematein alag places leti hain.** Dono 35 places 3 aur 4 hain. Dono 45 places 6 aur 7 hain. Humse `k`-vi alag keemat nahi poochhi gayi.
- **Doosra number** poore board par us keemat ke har combo ko ginta hai, sirf place `k` se aage wale nahi. Place 4 ke liye ye 2 hai, kyunki places 3 aur 4 dono par 35 hai.

> **Note:** Repeats wali list me "k-va sabse chhota" hamesha ye dhyan maangta hai. `25 30 35 35 40` ki 4th place 35 hai, aur 3rd bhi. Jo sawaal k-vi distinct value poochhta, wo `k = 4` ke liye 40 deta. Code karne se pehle padho ki kaunsa poochha gaya hai.

Table jo dikhata hai wo bhi dekho: har row left se right badhti hai, aur har column upar se neeche badhta hai. Is chhote table ke liye, use row by row padhna sanyog se sorted board deta hai. Ye kismat hai, niyam nahi, aur neeche ek galat mod aisa table dikhata hai jahan ye fail hota hai.

Program ka dhaancha:

```
read n, m, k, p, d -> sort p and d -> find the smallest x with "at least k combos cost at most x" -> count the combos of exactly x -> print 2 numbers
```

### Questions about the input

- Kitne parathe aur drinks? **Har ek 1 se 10^5 tak.** To `10^10` combos ho sakte hain.
- `k` kitna bada? **1 se `n · m` tak, yaani `10^10` tak.** Ye 32-bit `int` me fit nahi hota.
- Ek keemat kitni badi? **1 se 10^9 tak.** Keemat `int` me fit hoti hai, par combo `2 · 10^9` ka ho sakta hai, jo nahi hota (`2^31 - 1 ≈ 2.147 · 10^9`).
- Kya menu sorted hain? **Nahi.** Wo dhabe ke apne order me aate hain.
- Kya do items ki keemat same ho sakti hai? **Haan, kisi bhi menu me.** Isse bahut se barabar combos bante hain.

### Questions about the output

- Kitne numbers? **2, 1 line par.**
- Kya doosra number 1 ho sakta hai? **Haan, jab place `k` ki keemat ek hi baar aaye.**
- Kya wo bada ho sakta hai? **Haan, `n · m = 10^10` tak, jab har combo ki keemat same ho.** Use bhi 64 bits chahiye.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch boards haath se dekhte hain.

**Example 1:** Sample 1, parathe `40 20 30`, drinks `15 5 10`, `k = 4` → `35 2`.

**Kyun ye example?** Menu sorted nahi hain, place 4 2 barabar keematon ke group ke andar aati hai, aur upar wala table iska poora board dikhata hai. Ye dry run bhi hai.

**Example 2:** Sample 2, parathe `1000000000 999999999`, drinks `1000000000 1`, `k = 4` → `2000000000 1`.

**Kyun ye example?** Answer sabse mehenga combo hai, `2 · 10^9`, jo 32-bit `int` ko overflow karta hai. Jo bhi program 2 keematein `int` me jodta hai wo yahan toot-ta hai.

**Example 3:** Sample 3, parathe `5 5`, drinks `7 7 7`, `k = 3` → `12 6`.

**Kyun ye example?** Har combo 12 ka hai. Place 3 12 hai, aur doosra number 6 hai, saare. Jo program sirf place `k` se aage ginta hai wo 4 print karta hai.

Pehle Example 1 dheeme tarike se solve karo: saari 9 keematein likho, sort karo, aur place 4 padho. Wo upar wala table hai, aur wo 35 deta hai. Phir 35 wale gino: 2.

Ab ek aise number ke baare me socho jo board likhe bina mil sake. Ek keemat `x` chuno aur poochho: **kitne combos ki keemat zyada se zyada `x` hai?** Ise `count(x)` kaho. Example 1 ke liye:

| `x` | 24 | 25 | 30 | 34 | 35 | 39 | 40 | 55 |
|---|---|---|---|---|---|---|---|---|
| `count(x)` | 0 | 1 | 2 | 2 | 4 | 4 | 5 | 9 |

Observations:

- **`count(x)` `x` badhne par kabhi kam nahi hota.** Jo combo zyada se zyada `x` ka hai wo zyada se zyada `x + 1` ka bhi hai.
- **Place `k` ki keemat sabse chhota `x` hai jiske liye `count(x) ≥ k`.** `x = 34` par sirf 2 combos aate hain, isliye places 3 aur 4 34 se mehengi hain. `x = 35` par 4 combos aate hain, isliye place 4 zyada se zyada 35 ki hai. Milakar: place 4 theek 35 ki hai.
- **Wo sabse chhota `x` hamesha ek asli combo keemat hai.** `count` sirf asli keematon par badalta hai. Agar `x` board par koi keemat na hota, to `count(x - 1) = count(x) ≥ k`, aur `x` sabse chhota nahi hota.
- **Theek `P` wale combos `count(P) - count(P - 1)` hain.** `P = 35` ke liye ye `4 - 2 = 2` hai.

To poori problem ban jaati hai: `count(x)` tez nikaalo, aur wo pehla `x` search karo jahan wo `k` tak pahunchta hai.

**Pehle ek galat mod.** "Dono menu ab sorted hain, aur table right aur neeche badhta hai. To board table ko row by row padhna hi hoga: place `k` row `(k - 1) / m`, column `(k - 1) % m` hai." Parathe `1 2` aur drinks `1 10` try karo: table row 0 me `2 11` aur row 1 me `3 12` hai. Row by row padhne par `2 11 3 12` milta hai, aur place 2 11 hoti. **Par ye galat answer deta hai!** Asli board `2 3 11 12` hai, aur place 2 3 hai. **Seekh: jo table apni rows aur columns ke saath sorted hai wo poora sorted nahi hota. Uski sabse chhoti values top-left kone se aati hain, par kisi seedhe order me nahi, isliye hume ginne ka tarika chahiye, kisi cell ka formula nahi.**

**Doosra galat mod.** Hamare paas `count(x)` hai, to koi search "jo combos `x` se **kam** ke hain", `count'(x)`, ke saath likhta hai, aur pehla `x` dhoondhta hai jahan `count'(x) ≥ k`. Example 1 ke liye `count'(35) = 2` aur `count'(36) = 4`, to search 36 par rukta hai. **Par ye galat answer deta hai!** 36 board par koi keemat bhi nahi. **Seekh: "kam" ke saath first true answer se 1 upar aata hai. Test ko "zyada se zyada `x`" likho aur use "pehla `x` jahan `count(x) ≥ k`" ke saath rakho; tab boundary khud answer hai.**

### Brute force

Sabse seedha program upar wala dheema tarika hai: har combo keemat banao, sort karo, place `k` padho, aur usse barabar keematein gino.

```
prices = [p[i] + d[j] for every i and every j]
sort prices
P = prices[k - 1]
print P, (how many prices equal P)
```

Ye saaf sahi hai: ye board likhta hai aur padhta hai.

Ye kitna dheema hai? `n = m = 10^5` par `10^10` keematein hain. Unhe sirf 64-bit numbers ki tarah rakhne me `8 · 10^10` bytes, 80 GB, lagte hain, 256 MB limit ke saamne, aur unhe sort karna lagbhag `3 · 10^11` comparisons hai. Chhote menu ke liye ye achha checker hai.

Heap, jo bache combos me sabse sasta `k` baar nikaalta hai, bhi madad nahi karta: use `k` pops chahiye, aur `k` `10^10` ho sakta hai. Heap sahi tool hai jab `k` chhota ho, zyada se zyada kuch lakh; yahan `k` bahut bada hai, aur hume aisa tarika chahiye jiski keemat `k` ke saath na badhe.

Barbaadi kahan hai? Hume saari `10^10` keematon ka order nahi chahiye. Hume ek number chahiye: wo jagah jahan `count` pehli baar `k` tak pahunchta hai.

### Optimal

**Faisle ka sawaal.** "Kya kam se kam `k` combos zyada se zyada `x` ke hain?" Yaani `count(x) ≥ k`. Place `k` ki keemat sabse chhota `x` hai jiske liye jawab yes hai.

**Ye monotone kyun hai.** Agar kam se kam `k` combos zyada se zyada `x` ke hain, to wahi combos zyada se zyada `x + 1` ke hain, isliye `x + 1` ka jawab bhi yes hai. Jawab `no, no, ..., no, yes, yes, ..., yes` chalte hain.

**Range `lo..hi`.**

- `lo = p[min] + d[min]`, sabse sasta combo. Iske neeche `count` 0 hai, jo `k ≥ 1` se kam hai, isliye koi answer `lo` se neeche nahi.
- `hi = p[max] + d[max]`, sabse mehenga combo. `hi` par har combo aata hai, `count(hi) = n · m ≥ k`, isliye `hi` pakka yes hai.

Sorting ke baad ye `p[0] + d[0]` aur `p[n - 1] + d[m - 1]` hain. Range me zyada se zyada `2 · 10^9` values hain, isliye search zyada se zyada 31 checks karta hai.

**2 pointers se ginti.** Dono menu sort karo. Ek parathe `p[i]` ke liye jo drinks aate hain wo `d[j] ≤ x - p[i]` hain, jo sorted drinks ka ek prefix hai: indexes `0..j`, yaani `j + 1` drinks. Ab agle parathe par jao, `p[i + 1] ≥ p[i]`. Wo drink ke liye kam paisa chhodta hai, `x - p[i + 1] ≤ x - p[i]`, isliye uska aakhri fit hone wala drink usi index par ya aur left hai. **Pointer `j` sirf left chalta hai.** To:

```
j = m - 1, cnt = 0
for i = 0 .. n - 1:
    while j >= 0 and p[i] + d[j] > x: j = j - 1
    if j < 0: stop          // no drink fits this paratha, or any dearer one
    cnt = cnt + (j + 1)
```

`i` `n` baar right chalta hai aur `j` kul milakar zyada se zyada `m` baar left, isliye ek ginti O(n + m) hai. Jaldi rukna sahi hone ke liye zaroori nahi, par jab `x` chhota ho tab time bachata hai: jab sabse sasta drink kisi parathe ke liye mehenga hai, to wo har agle parathe ke liye bhi mehenga hai.

Example 1 ke liye `count(35)` gino, parathe `20 30 40`, drinks `5 10 15`:

- Paratha 20: `20 + 15 = 35 ≤ 35`, to `j` index 2 par rehta hai: 3 drinks. `cnt = 3`.
- Paratha 30: `30 + 15 = 45 > 35`, left jao; `30 + 10 = 40 > 35`, left jao; `30 + 5 = 35`: `j = 0`, 1 drink. `cnt = 4`.
- Paratha 40: `40 + 5 = 45 > 35`, `j` -1 ban jaata hai: ruko.

`count(35) = 4`, table jaisa.

**Ginti ki ek tasveer.** Sorted table me jin cells ki keemat zyada se zyada `x` hai wo top-left kone me ek **seedhi (staircase)** banate hain: row 0 me aise sabse zyada cells hain, aur neeche ki har row me utne hi ya kam, kyunki uska paratha mehenga hai. `x = 35` ke liye seedhi row 0 me 3 cells, row 1 me 1 cell aur row 2 me 0 cells hai. Pointer `j` seedhi ka right kinara hai. Wo top-right kone se shuru hota hai aur rows me neeche jaate hue sirf left kadam rakhta hai, isliye wo seedhi ke kinare par ek hi baar chalta hai, kabhi wapas nahi. Isi liye ek ginti `n + m` steps leti hai, `n · m` nahi.

**Ginne ka ek aur tarika.** Har parathe ke liye hum drinks me aakhri `d[j] ≤ x - p[i]` ka binary search bhi kar sakte hain. Ye har ginti O(n log m) hai, yahan bhi kaafi tez (`10^5 · 17` steps, 31 baar). 2-pointer walk thoda tez hai, O(n + m), aur usme galat karne ko koi andar ka search nahi. Dono sahi hain; zaroori ye hai ki ginti `n · m` cells ko ek ek karke kabhi na dekhe.

**Bade numbers ke saath ek run.** Example 2 sort hokar parathe `999999999 1000000000` aur drinks `1 1000000000` banta hai. Range `lo = 999999999 + 1 = 1000000000` se `hi = 1000000000 + 1000000000 = 2000000000` tak hai, aur `k = 4 = n · m`, isliye hume sabse mehenga combo chahiye. `2000000000` se neeche har `mid` ka `count` zyada se zyada 3 hai (sabse mehenga combo kabhi fit nahi hota), isliye search right jaata rehta hai: `lo` 1500000001, 1750000001 aur aage chadhta hai, lagbhag 30 steps, jab tak `mid = 2000000000` `count = 4` nahi deta. 32-bit `int` me `hi` khud pehle kadam se pehle hi negative number par wrap ho chuka hota.

**Template.** First true: jab `count(mid) ≥ k`, `ans = mid` save karo aur left dekho (`hi = mid - 1`); warna right jao (`lo = mid + 1`).

```
lo = p[0] + d[0], hi = p[n-1] + d[m-1], ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= k: ans = mid, hi = mid - 1
    else: lo = mid + 1
same = count(ans) - count(ans - 1)
print ans, same
```

Example 1 par run (`k = 4`, range 25 se 55):

- `mid = 40`: `count = 5 ≥ 4`. Yes: `ans = 40`, `hi = 39`.
- `mid = 32`: `count = 2`. No: `lo = 33`.
- `mid = 36`: `count = 4`. Yes: `ans = 36`, `hi = 35`.
- `mid = 34`: `count = 2`. No: `lo = 35`.
- `mid = 35`: `count = 4`. Yes: `ans = 35`, `hi = 34`.
- Range khaali hai. `same = count(35) - count(34) = 4 - 2 = 2`. `35 2` print karo.

Example 3 par har combo 12 ka hai, isliye range bas `12..12` hai: `count(12) = 6 ≥ 3`, `ans = 12`, aur `same = count(12) - count(11) = 6 - 0 = 6`.

**`count(ans) - count(ans - 1)` sahi kyun hai.** `count(ans)` zyada se zyada `ans` keemat wale combos ginta hai; `count(ans - 1)` zyada se zyada `ans - 1` wale, yaani `ans` se neeche wale, kyunki keematein poore numbers hain. Fark theek `ans` keemat wale combos hain, board par wo kahin bhi khade hon. Iski sabse chhoti value 1 hai, kyunki `ans` ek asli keemat hai.

**64 bits kahan chahiye.** Teen jagah:

1. Khud `k`, `10^10` tak.
2. `count(x)`, `n · m = 10^10` tak. `int` count ke saath, 10^5 parathon aur 10^5 drinks wala check lagbhag 21500 poori rows ke baad `2^31 - 1` paar karta hai aur wrap ho jaata hai. Java me wo negative number ban jaata hai, test `count ≥ k` fail hota hai, aur search galat taraf chalta hai. C++ me signed `int` overflow undefined hai.
3. Combo keemat, `p[i] + d[j]`, `2 · 10^9` tak, aur isliye `lo`, `hi` aur `mid`.

Pointer `j` aur loop index `10^5` ke neeche rehte hain, isliye wo `int` ho sakte hain. Term `j + 1` bhi `int` hai, par wo 64-bit `cnt` me juda jaata hai, jo safe hai.

> **Note:** Isi search ko likhne ka ek aur tarika half-open form `lo = p[0] + d[0], hi = p[n-1] + d[m-1] + 1, while (lo < hi)` hai, jo `lo` lautata hai. Wo wahi first true dhoondhta hai. Is module me har search closed form `while (lo <= hi)` aur ek `ans` variable ke saath likha jaata hai, aur yahan us form ka ek chhota faayda aur hai: `ans` me pehle se keemat hai, tie count ke liye taiyaar.

**C++.**

```cpp
long long countLe(const vector<long long>& p, const vector<long long>& d, long long x) {
    int j = (int)d.size() - 1;
    long long cnt = 0;   // up to 10^10 combos: needs 64 bits
    for (long long price : p) {
        while (j >= 0 && price + d[j] > x) j--;
        if (j < 0) break;
        cnt += j + 1;
    }
    return cnt;
}

// in main, after sorting p and d:
long long lo = p[0] + d[0], hi = p[n - 1] + d[m - 1];
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (countLe(p, d, mid) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
long long same = countLe(p, d, ans) - countLe(p, d, ans - 1);
```

**Java.**

```java
static long countLe(long[] p, long[] d, long x) {
    int j = d.length - 1;
    long cnt = 0;   // up to 10^10 combos: needs 64 bits
    for (long price : p) {
        while (j >= 0 && price + d[j] > x) j--;
        if (j < 0) break;
        cnt += j + 1;
    }
    return cnt;
}

// in main, after Arrays.sort(p) and Arrays.sort(d):
long lo = p[0] + d[0], hi = p[n - 1] + d[m - 1];
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (countLe(p, d, mid) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
long same = countLe(p, d, ans) - countLe(p, d, ans - 1);
```

Java me `long[]` par `Arrays.sort` ek tez dual-pivot quicksort hai. Keematein shuru se `long` me padhi jaati hain, isliye koi sum kabhi `int` me nahi hota.

**Kitne steps?** Sorting lagbhag `2 · 10^5 · 17 ≈ 3.4 · 10^6` comparisons hai. Har ginti zyada se zyada `n + m = 2 · 10^5` pointer steps hai, aur search me zyada se zyada 31 ginti plus tie ke liye 2, kul lagbhag `6.6 · 10^6` steps. Usi input par brute force `10^10` combos chhoota.

**Complexity boxes.** Board list karna O(n · m log(n · m)) hai aur heap O(k log n). Binary search ke andar 2 pointers se ginti O((n + m) · log(range)) hai, range zyada se zyada `2 · 10^9`, plus 2 sorts. Kya behtar ho sakta hai? Aise tarike hain jo value par search kiye bina lagbhag O((n + m) · log) me `k`-va pair sum chunte hain, par wo bahut mushkil hain, aur 31 linear ginti pehle se tez hain.

## Code likho

Program chhota hai; zyada bugs chhote faislon me chhupe hain. Sanity checks:

- Kya kisi bhi ginti se pehle dono menu sorted hain?
- Kya ginti left jaane ke liye `p[i] + d[j] > x` test karti hai, taaki theek `x` wale combos gine jaayein?
- Kya `j` har ginti me ek baar `m - 1` se shuru hota hai, poore program ke liye ek baar nahi?
- Kya `k`, ginti, keematein, `lo`, `hi`, `mid` aur `ans` 64-bit hain?
- Kya search "pehla `x` jahan `count(x) ≥ k`" hai, yes par `ans = mid; hi = mid - 1` ke saath?
- Kya doosra number `count(ans) - count(ans - 1)` hai?

**Input size.** `2 · 10^5` tak keematein, isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java `nextLong()` wali chhoti `In` class. Output 1 line hai.

**Brute force ke saath test karo.** Kam alag keematon wale chhote random menu (taaki board me barabar combos ke lambe runs hon), 1 se `n · m` tak `k` ki saari values, aur "list, sort aur padho" se comparison dono galat mod aur galat tie count ek saath pakad lete hain.

Program par bharosa karne se pehle do haath ke checks karne laayak hain. Example 3 par tie count `count(12) - count(11) = 6 - 0 = 6` hona chahiye; lalchaane wala `count(12) - k + 1` `6 - 3 + 1 = 4` deta hai. Parathe `1 2` aur drinks `1 10` ke saath `k = 2` par answer `3 1` hona chahiye; agar tumhara program `11 1` print kare, to wo kahin table ko row by row padh raha hai.

[[code-tabs]]

Saare 5 programs sort karte hain, same template se search karte hain, aur tie count se khatam karte hain. C `qsort` aur aise comparison se sort karta hai jo `(a > b) - (a < b)` lautata hai, jo kabhi overflow nahi hota. JavaScript menu `Float64Array` me rakhta hai, jiska `sort()` numeric hai, aur har ginti aur keemat `2^53` ke neeche rehti hai, isliye numbers exact hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalayein aur dekhein search keemat ko kaise sameta hai, phir tie count.

[[visual:combo-board-dry-run]]

Search 40, 32, 36, 34 aur 35 jaanchta hai, 35 par khatam hota hai, aur tie count 2 deta hai.

**Time complexity:** Sorting ke liye O(n log n + m log m), plus search ke liye O((n + m) · log(range)), jahan range `p[max] + d[max] - p[min] - d[min] + 1` hai, zyada se zyada `2 · 10^9`, isliye zyada se zyada 31 ginti. `n = m = 10^5` ke saath ye `10^7` steps se kam hai.

**Space complexity:** 2 menu ke liye O(n + m).

Dilchasp observations:

- **Jab items list nahi kar sakte, unhe gino.** "Kitne zyada se zyada `x` hain?" aksar aasaan hota hai jab "`k`-va kya hai?" nahi hota.
- **Pehla `x` jahan `count(x) ≥ k` hamesha asli value hai.** `count` sirf asli values par uchhalta hai, isliye keematon par binary search kabhi aisi keemat par nahi ruk sakta jo kisi combo ki na ho.
- **Tie ka size muft milta hai.** `ans - 1` par ek aur ginti search ko place `k` wale group ka poora jawab bana deti hai.
- **2 sorted lists ek monotone pointer deti hain.** Paratha mehenga hota hai to sabse achha drink sirf sasta ho sakta hai. Yahi idea zyada se zyada `x` difference wale pairs, ya positive numbers ke liye zyada se zyada `x` product wale pairs ginta hai.

Humne kaise test kiya:

- Brute force, saare combos list aur sort karke, ne har chhota test jaancha.
- Barabar keematon ke group ke andar place `k`, aage aur peeche groups ke saath, ginti me `≤` aur tie number dono jaanchta hai.
- `k = 1` aur `k = n · m` range ke sire jaanchte hain.
- `10^9` ki keematein jaanchti hain ki combo keematein 64 bits me judti hain.
- Bade `k` ke saath `10^5` parathe aur `10^5` drinks ginti ko `2^31 - 1` ke paar le jaate hain aur `int` ginti pakadte hain.
- `3.9 · 10^4` parathe aur drinks jod-dar-jod ginti ko har check me lagbhag `1.5 · 10^9` additions dilate hain, isliye use TLE milta hai.

Aam galtiyan:

- Sorted table ko row by row padhna jaise wo sorted board ho.
- `≤` ke bajaye `<` se ginna, jo answer se 1 upar aata hai.
- Ek menu sort karna bhool jaana; tab 2-pointer ginti seedhe galat hai.
- `k` ya ginti ko `int` me rakhna, ya 2 keematein `int` me jodna.
- Tie size ke roop me `count(P) - k + 1` print karna, jo place `k` se pehle ke barabar combos bhool jaata hai.
- Har ginti ki shuruaat me `j` ko `m - 1` par reset na karna.

Is chapter ki related problems: `kth-in-times-table` (row by row ginkar multiplication table ka `k`-va number), `kth-closest-height-gap` (`k`-va sabse chhota pair difference, 1 sorted list par 2 pointers se gina), aur `kth-in-sorted-price-grid` (rows aur columns se sorted grid ki `k`-vi value, seedhi ke saath gini).

Interview follow-ups:

- **Agar `k` chhota ho, maan lo zyada se zyada `2 · 10^5`?** Ek heap jo har parathe ke liye sabse saste drink se shuru hota hai aur `k` baar pop karta hai O(k log n) me chalta hai, aur wo pehle `k` combos order me list bhi kar sakta hai.
- **Agar 3 menu hon, paratha, sabzi aur drink?** Zyada se zyada `x` sum wale triples ginna mushkil hai: paratha fix karo aur sabzi-drink pairs 2 pointers se gino, har check O(n · (m + r)). Bade menu ke liye isme aur chaalaak bantwara chahiye.
- **Agar sawaal `k`-va sabse mehenga combo ho?** Wo saste sire se place `n · m - k + 1` hai.
- **Agar kai drivers poochhein, `k` ki `q` alag values?** Har query apna binary search hai, har ek O((n + m) log(range)). Agar `q` bada hai, queries sort karo aur ginti dobara use karo, ya zaroori keematon par ginti pehle se nikaal lo.
- **Agar keematein 0 ya negative ho sakein, discount coupon ke liye?** Kuch nahi badalta: `lo` aur `hi` abhi bhi sorted menu ke siron se aate hain, aur `mid = lo + (hi - lo) / 2` safe hai kyunki loop ke andar `hi - lo` kabhi negative nahi. Tie count `count(ans) - count(ans - 1)` bhi bina badle chalta hai, kyunki `ans - 1` bas `ans` ke theek neeche ka poora number hai, uska sign kuch bhi ho, aur uski `count` pehle jaisi 0 ya zyada hai. Sirf sums ab bhi 64-bit hone chahiye, kyunki discount unhe chhota kar sakta hai par bada menu unhe phir bhi bada kar sakta hai.
- **Agar paratha bina drink ke khareeda ja sake?** Drink menu me 0 keemat ka ek drink jodo, aur wahi tarika chalta hai.

**Revision card:** faisla "`count(≤ x) ≥ k`?"; sorted menu se ginti, `i` upar aur `j` neeche, O(n + m); monotone kyunki jo combo `x` ke neeche aata hai wo `x + 1` ke neeche bhi; `p[0] + d[0] .. p[n-1] + d[m-1]` par first true; tie = `count(P) - count(P - 1)`; `k`, ginti aur sums ke liye 64-bit; O((n + m) · log(range)).

**Jab list likhne ke liye bahut lambi ho, value par binary search karo aur poochho kitne items zyada se zyada us value ke hain: jahan ginti pehli baar `k` tak pahunchti hai wahi answer hai.**
