## Samasya

**`n` khambon ki oonchaai `h[1..n]` di hai. Har jodi `i < j` ka gap `|h[i] - h[j]|` lo, saare `n · (n - 1) / 2` gaps sort karo (barabar gaps rakhte hue), aur `k`-va print karo.**

```
Input:
5 4
31 12 25 40 18

Output:
9
```

Sort karne par oonchaaiyan `12 18 25 31 40` hain. 10 gaps, sorted, `6, 6, 7, 9, 13, 13, 15, 19, 22, 28` hain, aur 4tha 9 hai: khambe 31 aur 40 ki jodi.

## Samasya samjho

Turant code par mat koodo. Ye phir se ek "k-th smallest" problem hai, times-table chart jaisa, par list **jodiyon** se bani hai, aur jodiyan tezi se badhti hain. To chalo pakka karte hain ki list kya hai aur kitni badi hoti hai.

- **Har jodi ek baar ginti hai.** `i < j` wali jodi `(i, j)` 1 gap deti hai. `(j, i)` wahi jodi hai aur dobara nahi gini jaati.
- **Gap order nahi dekhta.** `|31 - 40| = |40 - 31| = 9`. Sirf 2 oonchaaiyan maayne rakhti hain, ye nahi ki input me kaunsa khamba pehle aata hai.
- **Barabar gaps alag entries hain.** Sample 1 me gap 6 do baar aata hai (12 ke saath 18, aur 25 ke saath 31), to wo jagah 1 aur 2 bharta hai.
- **Barabar oonchaai gap 0 deti hai.** Oonchaai 7 ke 3 khambe 3 jodiyan banate hain, har ek gap 0 ke saath.
- **List bahut badi hai.** `10^5` khambon ke saath `10^5 · 99999 / 2 ≈ 5 · 10^9` jodiyan hain. Unhe list karne ko 4-byte numbers ke saath bhi 20 GB chahiye.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and the heights -> sort the heights -> find the k-th gap without listing pairs -> print it
```

> **Note:** Interview me poochho "jodiyan ordered hain ya unordered, aur kya khamba khud se jodi bana sakta hai?" Jawab list ka size 2 guna badal deta hai ya `n` zero jod deta hai. Yahan jodiyan unordered hain (`i < j`) aur khamba kabhi khud se jodi nahi banata.

### Input ke sawaal

- Kitne khambe? **2 se 10^5 tak.** Hamesha kam se kam 1 jodi hai.
- Kya oonchaaiyan sorted hain? **Nahi.** Aur unhe sort karna allowed hai: gap sirf 2 oonchaaiyon par tika hai, positions par nahi. (Mala wale problem se milao, jahan positions maayne rakhti thi aur sorting mana thi.)
- Kya oonchaaiyan dohra sakti hain? **Haan.** Isi tarah 0 ke gaps aate hain.
- Oonchaai kitni badi? **0 se 10^6 tak.** To har gap `0..10^6` me hai.
- `k` kitna bada? **1 se `n · (n - 1) / 2` tak,** lagbhag `5 · 10^9` tak. Ye `2^31 - 1` se upar hai, to `k` `long long` / `long` ki tarah padha jaata hai.

### Output ke sawaal

- Kya print hota hai? **1 integer, ek gap.**
- Kya ye 0 ho sakta hai? **Haan,** jab kam se kam `k` jodiyon ki oonchaai barabar ho. Sample 2 ye dikhata hai.
- Ye kitna bada ho sakta hai? **`10^6` tak**, sabse chhote aur sabse oonche khambe ke beech ka gap. Ye `k = n · (n - 1) / 2` ka jawab hai.
- Kya hamesha jawab hai? **Haan,** kyunki `k` zyada se zyada jodiyon ki ginti hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se hal karte hain.

**Example 1:** Sample 1, oonchaaiyan `31 12 25 40 18`, `k = 4` → `9`.

**Kyun ye example?** Ye itna chhota hai ki saare 10 gaps list ho sakein, ye unsorted hai, isme ek dohraaya gap hai (6 do baar), aur jawab list ke beech me hai.

**Example 2:** Sample 2, oonchaaiyan `7 7 7 3`, `k = 3` → `0`.

**Kyun ye example?** Dohraayi oonchaaiyan. List ki pehli 3 entries 0 hain. Hamare search ko jawab 0 allow karna chahiye, to use `lo = 0` se shuru hona chahiye, 1 se nahi.

**Example 3:** Sample 3, oonchaaiyan `0 1000000 500000`, `k = 3` → `1000000`.

**Kyun ye example?** `k` aakhri entry hai, to jawab sabse bada gap hai, `max - min`. Ye search range ka upar wala sira check karta hai.

**Example 4:** oonchaaiyan `0 1 2 3 4`, `k = 7` → `2`.

**Kyun ye example?** Barabar doori wale khambe bahut barabar gaps dete hain: chaar 1, teen 2, do 3 aur ek 4. List `1, 1, 1, 1, 2, 2, 2, 3, 3, 4` hai, aur 7vi entry aakhri 2 hai. `≤` ki jagah `<` se ginna yahan toot-ta hai.

Chalo Example 1 haath se karte hain, sorted oonchaaiyon `12 18 25 31 40` ke index 0 se shuru karke.

- Khamba 0 (12) baakiyon ke saath: `18 - 12 = 6`, `25 - 12 = 13`, `31 - 12 = 19`, `40 - 12 = 28`.
- Khamba 1 (18): `25 - 18 = 7`, `31 - 18 = 13`, `40 - 18 = 22`.
- Khamba 2 (25): `31 - 25 = 6`, `40 - 25 = 15`.
- Khamba 3 (31): `40 - 31 = 9`.

10 gaps. Sorted: `6, 6, 7, 9, 13, 13, 15, 19, 22, 28`. 4tha 9 hai.

Ab chalo yahi kaam aise karte hain jo bade input par bhi chale. Gaps list karne ki jagah **gino** ki kitne kisi `x` tak hain. `x = 9` ke liye: gap `≤ 9` wali jodiyan `(12, 18)`, `(18, 25)`, `(25, 31)` aur `(31, 40)` hain: 4 jodiyan. `x = 8` ke liye: sirf 3 (gap 9 bahar ho jaata hai). To "kam se kam 4 gaps `≤ 9` hain" sach hai aur "kam se kam 4 gaps `≤ 8` hain" jhooth. Isse 4tha gap theek 9 par tay hota hai.

**Gap `≤ x` wali jodiyan jaldi kaise ginein?** Oonchaaiyan sort karo. Jodi ka lamba khamba fix karo, maan lo index `j`. Uske partners wo khambe `i < j` hain jinke liye `h[j] - h[i] ≤ x`, yaani `h[i] ≥ h[j] - x`. Kyunki oonchaaiyan sorted hain, wo `i` 1 block banate hain jo `j - 1` par khatam hota hai: kisi pehle index `i` se `j - 1` tak. Us block me `j - i` khambe hain. Aur jaise `j` daayein khisakta hai, `h[j]` badhta hai, to `h[j] - x` badhta hai, to block ka pehla index `i` bhi sirf daayein khisak sakta hai. Ye **2-pointer** walk hai:

```
i = 0, total = 0
for j = 0 .. n - 1:
    while h[j] - h[i] > x: i = i + 1
    total = total + (j - i)
```

Har pointer zyada se zyada `n` baar khisakta hai, to 1 ginti O(n) hai.

Chalo Example 1 par `x = 9` ke saath check karte hain, sorted `12 18 25 31 40`:

| j | h[j] | while ke baad i | h[i] | j - i | total |
|---|---|---|---|---|---|
| 0 | 12 | 0 | 12 | 0 | 0 |
| 1 | 18 | 0 | 12 | 1 | 1 |
| 2 | 25 | 1 | 18 | 1 | 2 |
| 3 | 31 | 2 | 25 | 1 | 3 |
| 4 | 40 | 3 | 31 | 1 | 4 |

`j = 2` par `25 - 12 = 13 > 9`, to `i` 1 par jaata hai; `25 - 18 = 7 ≤ 9` use rok deta hai. Total 4 hai, haath ki ginti se milta hai.

**2 pointers ki ek tasveer.** Sorted oonchaaiyon ko number line par rakho aur `x` chaudaai ki ek khidki uske saath sarkao, jiska daayan sira `h[j]` par ho. Khidki ke andar ke khambe, `j` ko chhod kar, theek `j` ke wo partners hain jinka gap `≤ x` hai. Jab `j` 1 kadam daayein jaata hai, khidki ka daayan sira daayein jaata hai, to uska baayan sira bhi daayein jaata hai, aur khambe baayein se khidki ke bahar gir jaate hain; koi khamba kabhi wapas andar nahi aata. Pointer `i` khidki ke andar ka pehla khamba hai. Isiliye `i` sirf aage badhta hai, aur isiliye poora walk O(n) hai, chahe jitni jodiyan hon.

Observations:

- **Yahan sorting safe hai.** Gap sirf 2 oonchaaiyon par tika hai, to khambon ka koi bhi order gaps ki wahi list deta hai.
- **Ginna aasan hai, list karna nahi.** 1 ginti O(n) hai; list me lagbhag `5 · 10^9` entries hain.
- **`x` badhne par ginti kabhi nahi girti.** Gap `≤ x` wali jodi ka gap `≤ x + 1` bhi hai.
- **`k`-va gap wo sabse chhota `x` hai jiske liye `count(x) ≥ k`.** Times table jaisa hi tark: agar kam se kam `k` gaps `≤ x` hain, to `k`-va `≤ x` hai, aur agar kam hain, to wo bada hai.

To phir se: **sawaal "`k`-va gap kya hai?" ban jaata hai "kya kam se kam `k` jodiyon ka gap `≤ x` hai?", aur binary search wo pehla `x` dhoondhta hai jahan jawab haan ho.**

**Pehle ek galat raasta.** "Sabse paas ki jodiyan sort ke baad padosi hoti hain, to `n - 1` padosi gaps lo, unhe sort karo, aur `k`-va print karo." Example 1 par padosi gaps `6, 7, 6, 9` hain, sorted `6, 6, 7, 9`, aur 4tha 9 hai. Yahan sahi! Ab `k = 5`: padosi list me sirf 4 entries hain, aur `k ≤ 4` ke liye bhi ye galat ho sakta hai. Oonchaaiyan `0 1 2` aur `k = 3` lo: padosi gaps `1, 1` hain, par poori list `1, 1, 2` hai. **Lekin ye galat jawab hai!** Sabse chhota gap hamesha padosi gap hai, par 2ra, 3ra, ... sabse chhota hona zaroori nahi: ek khamba phaandne wala gap (jaise `2 - 0`) kisi door ke padosi gap se chhota ho sakta hai. **Seekh: "sort ke baad sabse paas ki jodi padosi hai" sirf k = 1 ke liye sach hai. k-ve ke liye tumhe saari jodiyan ginni hongi, jo 2 pointers O(n) me karte hain.**

**Ek doosra galat raasta.** Strict comparison se ginna: "`x` se kam gap wali jodiyan". Example 4 par, `0 1 2 3 4` ke saath `k = 7`, gap `< x` wali kam se kam 7 jodiyon wala pehla `x` `x = 3` hai (gaps 1, 1, 1, 1, 2, 2, 2 sab `< 3` hain). Ye 3 print karta hai, par jawab 2 hai. **Seekh: "`k`-vi value wo pehla `x` hai jiske kam se kam `k` values `≤ x` hon" ko `≤` chahiye. `<` ke saath tum uske baad wali value dhoondhte ho.**

### Brute force

Sabse seedha sahi tareeka har jodi list karta hai:

```
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        record |h[i] - h[j]|
sort the records, print the k-th
```

Kyunki har gap `0..10^6` me hai, hum gaps ko store karne ki jagah `10^6 + 1` counters ke ek array me tally kar sakte hain, aur phir tally par tab tak chal sakte hain jab tak `k` gaps paar na ho jaayein. Isse memory bachti hai par time nahi.

Ye kitna slow hai? `10^5` khambon ke liye `5 · 10^9` jodiyan. `10^9` simple steps per second par bhi ye 5 seconds hai, aur tally ke random memory writes ise aur slow karte hain. Hamara C++ version bade tests par 1 second ki limit ke saamne 20 seconds se bhi aage chalta hai. Chhote tests ke liye ye achha checker hai: hamara test checker 60 khambon tak gaps list karke sort karta hai.

Barbaadi kahan hai? Ye har ek gap banata hai, jabki sawaal ko sirf wo position chahiye jahan gaps ki ginti `k` tak pahunchti hai. Kisi bhi `x` ke liye gaps `≤ x` ginna O(n) leta hai, aur mumkin jawab `0..10^6` ek sorted range hain jis par hum binary search kar sakte hain.

### Optimal

**Kadam 1: decision sawaal.** Ek gap `x` ke liye:

```
enough(x) = "at least k pairs i < j have |h[i] - h[j]| <= x"   (count(x) >= k)
```

Hame sabse **chhota** `x` chahiye jiske liye `enough(x)` true ho.

**Kadam 2: monotonicity, seedhe shabdon me.** Jis jodi ka gap zyada se zyada `x` hai uska gap zyada se zyada `x + 1` bhi hai. To `count(x + 1) ≥ count(x)`, aur agar `enough(x)` true hai, to `enough(x + 1)` bhi. `x = 0, 1, 2, ...` par jawab `false ... false true ... true` hain, aur jawab **first true** hai.

**Kadam 3: check.** Ek baar sort karo. Tab `count(x)` upar wala 2-pointer walk hai. 2 baatein:

- `while` loop kabhi `i` ko `j` se aage nahi le jaata, kyunki har `x ≥ 0` ke liye `h[j] - h[j] = 0 ≤ x`.
- Jaise hi `total ≥ k` ho, ruko. Ye lesson wala cap hai: ye time bachata hai, aur `total` ko `5 · 10^9` ki jagah `k` ke paas rakhta hai.

**2 pointers kyun, har khambe par binary search kyun nahi?** Har `j` ke liye hum `h[0..j]` par binary search se (C++ me `lower_bound`) `h[i] ≥ h[j] - x` wala pehla `i` bhi dhoondh sakte the. Isse har check me O(n log n) me wahi ginti milti hai, poore search par lagbhag `20 · 10^5 · 17` steps. Ye sahi hai aur yahan kaafi fast hai, par 2 pointers bina kisi extra idea ke har check O(n) me kar dete hain: wo is baat ka fayda uthaate hain ki lagaataar `j` ki khidkiyan lagaataar hain. Jab sorted data par ginti poochhe "mere `x` ke andar kitne hain?", to doosre binary search tak pahunchne se pehle aisa pointer dhoondho jo sirf aage badhe.

**Kadam 4: lo aur hi.**

- `lo = 0`. Gaps kabhi negative nahi, aur jab 2 oonchaaiyan barabar hon to 0 ek asli gap hai (Sample 2). To jawab kam se kam 0 hai, aur aise inputs ke liye `lo = 1` galat hoga.
- Sort ke baad `hi = h[n-1] - h[0]`, sabse bada gap. Har jodi ka gap zyada se zyada itna hai, to `count(hi) = n · (n - 1) / 2 ≥ k`: `enough(hi)` true hai. Jawab zyada se zyada `hi` hai.

Range me zyada se zyada `10^6 + 1` values hain, to search ko lagbhag `log2(10^6) ≈ 20` checks chahiye.

**Kadam 5: template.** "First true" roop:

```
lo = 0, hi = h[n-1] - h[0], ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= k: ans = mid; hi = mid - 1
    else:               lo = mid + 1
print ans
```

Chalo Example 1 chalate hain: sorted `12 18 25 31 40`, `k = 4`, `lo = 0`, `hi = 28`.

| lo | hi | mid | gap ≤ mid wali jodiyan | ≥ 4? | phir |
|---|---|---|---|---|---|
| 0 | 28 | 14 | 6, 7, 6, 9, 13, 13: 6 (5 par rukti hai) | haan | ans = 14, hi = 13 |
| 0 | 13 | 6 | 6, 6: 2 | nahi | lo = 7 |
| 7 | 13 | 10 | 6, 7, 6, 9: 4 | haan | ans = 10, hi = 9 |
| 7 | 9 | 8 | 6, 7, 6: 3 | nahi | lo = 9 |
| 9 | 9 | 9 | 6, 7, 6, 9: 4 | haan | ans = 9, hi = 8 |

Ab `lo = 9 > hi = 8`, aur `ans = 9`. 5 steps wali 5 gintiyan. `mid = 14` ke liye ginti `j = 3` par total 5 ke saath ruk jaati hai, jo pehle hi kam se kam 4 hai; aakhri khambe ko kabhi dekha hi nahi jaata.

**Jawab asli gap kyun hai.** Pehle true `x` ke liye `count(x) ≥ k` aur `count(x - 1) < k`. Gintiyan alag hain, to kisi jodi ka gap theek `x` hai. Search Example 1 ke liye kabhi 10 ya 14 print nahi karta, haalaanki unhe aazmata hai, kyunki wo **pehle** true nahi hain.

Aur Example 2, sorted `3 7 7 7`, `k = 3`: `lo = 0`, `hi = 4`. `mid = 2`: 7s ki 3 jodiyon ka gap 0 hai, total 3 ≥ 3, `ans = 2`, `hi = 1`. `mid = 0`: ab bhi 3 jodiyan, `ans = 0`, `hi = -1`. Loop rukta hai, jawab 0. `lo = 1` ke saath search kabhi 0 nahi aazmata aur 1 print karta.

> **Note:** Chapter 1 template rakhta hai: closed range, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, true branch me `ans` set. Yahan jawab 0 hone par `hi` `-1` tak pahunch sakta hai, jo theek hai: tab loop condition `lo <= hi` false hai. `hi` ke liye signed type use karo; unsigned `hi` lipat kar ek bahut bada number ban jaata.

**C++.**

```cpp
long long pairs_within(const vector<long long>& h, long long x, long long k) {
    long long total = 0;
    size_t i = 0;
    for (size_t j = 0; j < h.size(); j++) {
        while (h[j] - h[i] > x) i++;
        total += (long long)(j - i);
        if (total >= k) break;
    }
    return total;
}
// in main, after sort(h.begin(), h.end()):
long long lo = 0, hi = h[n - 1] - h[0], ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (pairs_within(h, mid, k) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`k` aur `total` `long long` hain: akela `k` lagbhag `5 · 10^9` ho sakta hai. Cast `(long long)(j - i)` jod ko signed 64 bits me rakhta hai.

**Java.**

```java
static long pairsWithin(long[] h, long x, long k) {
    long total = 0;
    int i = 0;
    for (int j = 0; j < h.length; j++) {
        while (h[j] - h[i] > x) i++;
        total += j - i;
        if (total >= k) break;
    }
    return total;
}
// in main, after Arrays.sort(h):
long lo = 0, hi = h[n - 1] - h[0], ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (pairsWithin(h, mid, k) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`k` ko `nextLong()` se padho. `total += j - i` ek `int` ko `long` me jodta hai, jo safe hai; `int total` nahi hoga.

**Ye sahi kyun hai?** Sort ke baad 2-pointer ginti theek gap `≤ x` wali jodiyon ki ginti hai (har jodi ek baar, apne lambe khambe `j` par, gini jaati hai). Ginti `x` me monotone hai. Jawab `[0, max - min]` me hai. `count(x) ≥ k` wala pehla `x` `k`-va gap hai.

**Complexity ke dabbe.** Brute force O(n²) hai, lagbhag `5 · 10^9`. Kya behtar ho sakta hai? Sorting O(n log n) leta hai, aur hame ek baar chahiye. Har check 2 pointers se O(n) hai (har khambe par binary search ise O(n log n) banata, wo bhi theek par slow). `0..10^6` par search lagbhag 20 checks leta hai. Kul: O(n log n + n · log(10^6)), mote taur par `1.7 · 10^6 + 2 · 10^6` steps.

## Code likho

Agar 2-pointer table aur search table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya kisi bhi ginti se pehle oonchaaiyan sorted hain?
- Kya `while` condition `h[j] - h[i] > x` hai, taaki theek `x` gap wali jodiyan rahein?
- Kya `j - i` `while` ke baad joda jaata hai, pehle nahi?
- Kya `k` aur ginti 64-bit hain, aur kya ginti `k` par rukti hai?
- Kya `lo = 0` aur `hi = max - min` hai?
- Kya true branch `ans = mid` aur phir `hi = mid - 1` set karti hai?
- Kya `hi` signed type hai, taaki `hi = -1` loop khatam kare?

**Ginti se ek jaldi sanity check.** Example 1 ke liye `n = 5` `5 · 4 / 2 = 10` jodiyan deta hai, aur `count(hi) = count(28)` theek 10 hona chahiye. Sample 2 ke liye `n = 4` 6 jodiyan deta hai, aur `count(0)` 3 hona chahiye (7s ki 3 jodiyan). Debug karte waqt ek baar `count(lo)` aur `count(hi)` print karna galat `while` condition ya chhoota hua sort seconds me pakad leta hai.

**Input ke baare me.** 7 digits tak ki `10^5` oonchaaiyan lagbhag 800 KB hain. C++ fast `cin` use karta hai; Java `In` class.

**Brute force ke khilaaf test karo.** `n` 8 tak aur `0..10` me oonchaaiyon ke saath ek stress loop search ko "saare gaps list karo aur sort karo" se milaata hai. Ye `≤` ki jagah `<` lagbhag turant pakadta hai (zyaadatar chhote inputs me dohraaye gaps hote hain), `lo = 1` 2 barabar oonchaaiyon aur chhote `k` wale kisi bhi input par, aur chhoota hua sort zyaadatar unsorted inputs par. `int` ginti ko bade inputs chahiye: `10^5` khambon ke saath bade `x` ki ginti lagbhag `5 · 10^9` hai, aur sirf utne size ka test use dikhata hai.

**Overflow kaisa dikhta hai.** `k` par ruke bina, `10^5` khambon ke liye `x = hi` ki ginti `n · (n - 1) / 2 = 4999950000` hai. 32-bit `int` me ye `704982704` par lipat jaati hai. Agar `k` usse upar hai, to search range ke bilkul upar "jodiyan kam hain" maan leta hai, `lo` ko `hi` se aage le jaata hai, aur sahi gap ki jagah `hi` print karta hai, ya kisi bhi aise `mid` par pehle hi galat ho jaata hai jiski ginti `2^31 - 1` paar kare. `k` par rukna chhote `k` ke liye bug ka kuch hissa chhupa deta hai, par `2^31` se upar `k` ke liye nahi, isliye hidden tests me aise `k` hain.

[[code-tabs]]

Saare 5 versions milte hain: sort, early stop ke saath 2-pointer ginti, aur "first true" loop. JavaScript ek `Float64Array` sort karta hai, jo numbers compare karta hai, strings nahi. Uske numbers lagbhag `9 · 10^15` tak exact hain, aur `k ≤ 5 · 10^9`, to saadharan numbers safe hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur binary search ki har ginti dekhte hain.

[[visual:pole-gap-dry-run]]

Search `x = 14` (kaafi), 6 (kam), 10 (kaafi), 8 (kam) aur 9 (kaafi) aazmata hai. Kam se kam 4 jodiyon wala sabse chhota `x` 9 hai.

**Time complexity:** sort ke liye O(n log n), plus `log(range)` checks, jahan range `0..max - min` hai jisme zyada se zyada `10^6 + 1` values hain, to har ek O(n) ke lagbhag 20 checks: O(n log n + n · log(10^6)).

**Space complexity:** sorted oonchaaiyon ke liye O(n). Ginti ko 2 pointers aur ek total chahiye.

Dilchasp observations:

- **Values sort hone ke baad jodiyan ginna 2-pointer ka kaam hai.** Gap `≤ x` wale `j` ke partners `j - 1` par khatam hone wala 1 block banate hain, aur block ki shuruaat sirf daayein khisakti hai.
- **Wahi template is chapter ke 3 alag "k-th" problems ka jawab deta hai:** ek times table, jodi gaps aur jodi sums. Sirf ginti badalti hai.
- **Sabse chhota gap padosi gap hai, `k`-va nahi.** `k > 1` ke liye ye classic jaal hai.
- **`lo` me 0 hona chahiye.** Barabar oonchaaiyan allowed hain, to 0 ek asli jawab hai.
- **Sorting allowed hai kyunki gaps positions ko nahi dekhte.** Sort karne se pehle hamesha poochho ki kya jawab input ke order par tika hai.

Humne kaise test kiya:

- List-aur-sort brute har chhota test check karta hai.
- Zero gaps ke beech `k` wali dohraayi oonchaaiyan `lo = 1` pakadti hain.
- Barabar doori wale khambe aur dohraaye gaps wale doosre inputs `≤` ki jagah `<` pakadte hain.
- `2^31` se upar `k` ke saath `10^5` khambe 32-bit `k` ya ginti pakadte hain.
- `k = 1` sabse chhota padosi gap deta hai; `k = n · (n - 1) / 2` `max - min` deta hai.
- `10^5` khambe O(n²) tally ko time limit se bahut aage chala dete hain.

Aam galtiyan:

- 2 pointers se pehle sort bhoolna.
- `while` me `>` ki jagah `>=`, jo theek `x` gap wali jodiyan gira deta hai.
- `int` ginti ya `int k`.
- 0 ki jagah `lo = 1`.
- Sirf `n - 1` padosi gaps lena.
- "Last true" moves, jo har `k` ke liye `max - min` print karte.

Is chapter ke related problems: `kth-in-times-table` (chart par wahi "`≤ x` gino" search), `kth-cheapest-combo-meal` (2 lists ke jod ka k-va sabse chhota, ulti dishaon me chalne wale 2 pointers se gina) aur `p-pairs-closest-heights` (phir se paas ki oonchaai wali jodiyan, par ab hum alag-alag jodiyan chunte hain aur sabse bada gap minimise karte hain).

Interview follow-ups:

- **Agar `k` chhota ho, jaise 10?** Padosi jodiyon ka heap chalta hai: saari `(i, i + 1)` jodiyon se shuru karo aur har baar `(i, j)` pop karne par `(i, j + 1)` push karo. Ye O((n + k) log n) hai, jab `k` bahut chhota ho to behtar.
- **Agar sawaal `k`-va sabse bada gap ho?** Wo `(n · (n - 1) / 2 - k + 1)`-va sabse chhota hai.
- **Agar oonchaaiyan `10^18` tak ho sakein?** Wahi code 64-bit oonchaaiyon ke saath chalta hai; search 20 ki jagah lagbhag 60 checks leta hai.
- **Agar jodiyon ko input order me kam se kam `d` khambe door hona ho?** Tab sorting order tod deti hai, aur ginti ko alag structure chahiye, jaise input chalte waqt oonchaaiyon par Fenwick tree.
- **Agar unhi khambon par alag `k` ke saath `q` sawaal hon?** Ek baar sort karo, phir har sawaal par 1 binary search chalao: O(n) ki `q · 20` gintiyan. Agar sawaal `k` se sorted hon, to jawab `k` ke saath badhte hain, to har search `lo` ko pichhle jawab par rakh kar shuru ho sakta hai.
- **Kya saare `x` ke liye jodiyan ek saath gin sakte ho?** Gaps par frequency array se, sirf O(n²) me. Binary search theek isi se bachata hai.

**Revision card:** sort; `count(x)` = 2 pointers, `while h[j] - h[i] > x: i++`, `j - i` jodo, `k` par ruko; jawab pehla `x` hai jiske liye `count(x) ≥ k`; monotone kyunki `x` ke andar ki jodi `x + 1` ke andar hai; `lo = 0`, `hi = max - min`; first true; O(n log n + n · log(range)).

**Jab k-vi cheez arabon jodiyon me chhupi ho, to jodiyan kabhi mat banao: sort karo, 2 pointers se `x` ke andar ki jodiyan gino, aur binary search ko wo pehla `x` dhoondhne do jahan ginti `k` tak pahunche.**
