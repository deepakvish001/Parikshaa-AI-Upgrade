## Samasya

**`n` bus trips par biki tickets `a[1..n]` aur ek target `k` diya hai. Lagaatar trips ke un stretches (trip `l` se trip `r` tak) ko gino jinki tickets ka average theek `k` hai.**

```
Input:
6 3
3 1 5 3 2 4

Output:
10
```

Target har trip par 3 tickets ka hai. Jaise, trips 1 se 3 ne 3 trips me `3 + 1 + 5 = 9` tickets bechi, average 3. Trips 2 se 5 ne 4 trips me `1 + 5 + 3 + 2 = 11` tickets bechi, average 2.75, to wo stretch nahi ginta. Kul milakar 10 stretches ka average theek 3 hai.

## Samasya samjho

Turant code par mat koodo. Ye revision ka problem hai, isliye statement nahi batata ki kaunsa tool lagana hai. Pehle hum ise dheere padhte hain, aur har wo shabd note karte hain jo clue ho sakta hai.

- **Input ek fixed kram me counts ki list hai.** Trip 1, trip 2, aur aage. Hum trips ka kram nahi badal sakte, kyunki stretch ka matlab hai "lagaatar trips".
- **Stretch ek contiguous tukda `a[l..r]` hai, `l ≤ r` ke saath.** Akeli trip bhi stretch hai. Kul `n(n + 1) / 2` stretches hain.
- **Test average par hai, aur wo kehta hai theek.** "Kam se kam" nahi, "lagbhag" nahi. `(a[l] + ... + a[r]) / (r - l + 1)` bina rounding ke `k` ke barabar hona chahiye.
- **Hum ginte hain, list nahi karte.** Output 1 number hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and a[1..n] -> look at the stretches in some clever way -> print 1 count
```

> **Note:** Timed round me tools ke baare me sochne se pehle task apne shabdon me dohraao: "aise pairs `(l, r)` gino jinme `l ≤ r` ho aur stretch `l..r` ka average `k` ho". "Pairs" bol dena hi aadha hint hai.

### Input ke sawaal

- Kitni trips? **1 se 2 · 10^5 tak.**
- Ek count kitna bada? **0 se 10^9 tak.** Kisi trip par 0 tickets bhi bik sakti hain.
- `k` kitna bada? **0 se 10^9 tak.** Ye 0 ho sakta hai.
- Kya counts sorted hain? **Nahi.** Aur hume unhe sort karna bhi nahi hai, kyunki kram hi stretches banata hai.
- Kya counts repeat ho sakte hain? **Haan.** Isse hume koi fark nahi padta: har stretch ko alag se jaancha jaata hai.

### Output ke sawaal

- Kya print karna hai? **1 integer, stretches ki ginti.**
- Kya ye 0 ho sakta hai? **Haan,** jab kisi stretch ka average `k` na ho. Sample 3 aisa hi case hai.
- Ye kitna bada ho sakta hai? Agar har trip theek `k` tickets bechti hai, to har stretch ka average `k` hai, to jawab `n(n + 1) / 2 = 200000 · 200001 / 2 = 20000100000` hai. **Ye lagbhag 2 · 10^10 hai, `int` ki limit `2,147,483,647` se bahut upar.** Ginti ko 64 bits chahiye: C++ me `long long`, Java me `long`.
- Kya koi rounding hai? **Nahi.** Hum kabhi divide nahi karenge, to round karne ko kuch nahi hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

**Example 1:** Sample 1, `k = 3`, `a = 3 1 5 3 2 4` → `10`.

**Kyun ye example?** Isme alag-alag lambai ke kai achhe stretches hain: 1 trip (`3`), 2 trips (`1 5`), 3 trips (`3 1 5`), aur poora din (6 trips, 18 tickets). Kuch achhe stretches trip 1 se shuru hote hain aur kuch beech se, to ye dono tarah ko jaanchta hai.

**Example 2:** Sample 2, `k = 0`, `a = 0 0 5 0` → `4`.

**Kyun ye example?** `k = 0` par average tabhi 0 hai jab stretch ki har trip ne 0 tickets bechi ho. Achhe stretches hain trip 1, trip 2, trips 1 se 2, aur trip 4. Beech ka `5` din ko baant deta hai.

**Example 3:** Sample 3, `k = 10`, `a = 1 2 3` → `0`.

**Kyun ye example?** Har count target se neeche hai, to koi average wahan tak nahi pahunch sakta. Jawab 0 print hona chahiye, khaali line nahi.

**Example 4:** `k = 2`, `a = 1 3 2` → `3`.

**Kyun ye example?** Achhe stretches hain `1 3`, `1 3 2` aur `2`. Teen me se do trip 1 se shuru hote hain. Jo solution trip 1 se shuru hone wale stretches bhool jaata hai, wo yahan 1 print karta hai.

Chalo trip 1 se shuru karke Example 1 ko haath se, dheere wale tareeke se jaanchte hain. Har start `l` ke liye hum `r` ko daayein chalate hain, running total rakhte hain, aur use `k · length` se milaate hain:

- `l = 1`: totals 3, 4, 9, 12, 14, 18 aur saamne 3, 6, 9, 12, 15, 18. Lambai 1, 3, 4 aur 6 par barabar: **4 stretches**.
- `l = 2`: totals 1, 6, 9, 11, 15 aur saamne 3, 6, 9, 12, 15. Lambai 2, 3 aur 5 par barabar: **3 stretches**.
- `l = 3`: totals 5, 8, 10, 14 aur saamne 3, 6, 9, 12. Koi nahi.
- `l = 4`: totals 3, 5, 9 aur saamne 3, 6, 9. Lambai 1 aur 3 par barabar: **2 stretches**.
- `l = 5`: totals 2, 6 aur saamne 3, 6. Lambai 2 par barabar: **1 stretch**.
- `l = 6`: total 4 aur saamne 3. Koi nahi.

`4 + 3 + 2 + 1 = 10`. Yahi jawab hai, aur yahi shabdon me brute force bhi hai.

Dhyaan do humne kya milaaya: **total ko `k · length` se**, average ko `k` se nahi. Ye chhota kadam division hata deta hai, aur uske saath rounding ka har jaal bhi. Ye pehla clue hai jo hum "theek" shabd se lete hain.

### Clues padho

Ye revision chapter hai, to saaf-saaf dekhte hain ki kaunsa shabd kis tool ki taraf ishaara karta hai.

- **"lagaatar trips ke stretches"**: array ke contiguous tukde. Inke liye hamare thaile me 2 tools hain: **sliding window** aur **prefix sums**. Sliding window ko aisa test chahiye jo window badhne par "zyada sach" ya "kam sach" hota jaaye. Average aisa nahi karta: ek trip jodne se average upar bhi ja sakta hai aur neeche bhi. To window bahar, aur prefix sums bache. Ek chhota case ye dikhata hai: `k = 3` ke saath stretch `1` target se neeche hai, stretch `1 5` target par hai, aur stretch `1 5 5` usse upar hai. Ab `5 1` lo: stretch `5` target se upar hai aur `5 1` target par hai. Window badhane se wo neeche se target par aa sakti hai, ya upar se target par, to "bahut bada, left se chhota karo" jaisa koi niyam nahi hai jo window maan sake.
- **"kitne"**: hum pairs `(l, r)` ginte hain. Pairs ko tezi se ginna **hash map ka kaam hai jo yaad rakhta hai ki kya dekha**, jaise "diye gaye difference wale pairs" me.
- **"theek `k`"**: ek barabari, asamaanta nahi. Barabari hi wo cheez hai jo hash map dhoondh sakta hai. "Kam se kam `k`" jaisi asamaanta ke liye sorting ya tree chahiye hota.
- **"average"**: bas yahi hissa aam "total barabar target" pattern me fit nahi hota. Hume ise total me badalna hoga.

Ye raha aakhri kadam. Ek stretch ka average theek `k` tab hai jab

```
a[l] + ... + a[r] = k * (r - l + 1)
```

Daayan hissa `k` ko `r - l + 1` baar jodna hai, har trip ke liye ek baar. To hum har trip ko 1 `k` de sakte hain:

```
(a[l] - k) + (a[l + 1] - k) + ... + (a[r] - k) = 0
```

**Har count se `k` ghataao, aur sawaal ban jaata hai: kitne stretches ka total 0 hai?** Target se upar wali trip positive number deti hai, neeche wali negative, aur stretch tab achha hai jab ye ek doosre ko kaat dein.

Maano `b[i] = a[i] - k` aur `P[i] = b[1] + ... + b[i]`, `P[0] = 0` ke saath. Stretch `l..r` ka total `P[r] - P[l - 1]` hai. Ye theek tab 0 hai jab

```
P[r] = P[l - 1]
```

To hum **barabar running totals ke pairs** gin rahe hain: `0, 1, ..., n` me positions `x < y` ke pairs jinme `P[x] = P[y]`. Har aisa pair stretch `x + 1 .. y` hai.

Observations:

- **`k` se shift karna "average `k`" ko "total 0" bana deta hai.** Ye sirf isliye chalta hai kyunki har trip ka wazan barabar hai. Yahi is problem ka mukhya idea hai.
- **Achha stretch barabar running totals ka pair hai.** Stretch ko khud kabhi banana nahi padta.
- **`P[0] = 0` tasveer me hona chahiye.** Iska matlab hai "trip 1 se pehle", aur ye har `P[r] = 0` ke saath pair banata hai, jo trip 1 se shuru hone wala achha stretch hai.
- **Totals negative aur bade ho sakte hain.** `b[i]` `-10^9` se `10^9` tak jaata hai, to `P[i]` size me lagbhag `2 · 10^14` tak pahunch sakta hai. Phir se 64 bits.

**Pehle ek galat raasta.** Prefix sums with map wale chapter ne sikhaya tha "un stretches ko gino jinka total `k` hai": map me `P[r] - k` dhoondho. Haath turant usi taraf jaata hai. Example 1 par ye un stretches ko ginta hai jinka total 3 hai: trip 1 aur trip 4, to ye 2 print karta hai. **Lekin ye galat jawab hai!** Jawab 10 hai. Yahan target total nahi hai; ye stretch ki lambai ke saath badhta hai. 3 trips ke stretch ko 9 tickets chahiye, 6 wale ko 18. **Seekh: koi pattern dobara lagane se pehle jaancho ki target ek fixed number hai. Jab wo lambai par nirbhar ho, use pehle elements ke andar le jaao.**

**Ek doosra galat raasta.** Koi averages ko integer division se nikaalta hai: `total / length == k`. Example 1 me trips 4 se 5 ka total 5 aur lambai 2 hai. C++ ya Java me `5 / 2` 2 hai, to target 2 hone par check haan kehta, jabki asli average 2.5 hai. **Lekin ye galat jawab hai!** Integer division remainder phenk deta hai. **Seekh: "theek" ko kabhi division se mat jaancho; guna karo, ya target ko andar le jaao jaise humne kiya.**

### Brute force

Seedha tareeka upar wala haath ka run hai: har start ke liye running total ke saath daayein chalo.

```
ans = 0
for l = 1 .. n:
    s = 0
    for r = l .. n:
        s += a[r] - k
        if s == 0: ans += 1
print ans
```

Ye saaf taur par sahi hai: ye har stretch ko theek ek baar dekhta hai aur shifted test use karta hai, to koi division nahi. 64-bit `s` aur `ans` ke saath ye kabhi overflow nahi hota.

Ye kitna dheema hai? Kul `n(n + 1) / 2` stretches hain. `n = 2 · 10^5` ke liye ye **lagbhag 2 · 10^10 steps** hain. Is loop ke hamare C++ version ne sabse bade tests par 10 seconds se zyada liye, jabki limit 1 second hai. Chhote inputs ke liye ye achha checker hai; yahi hamara `brute.py` hai.

Barbaadi kahan hai? Ek fixed end `r` ke liye andar ka kaam poochhta hai "kis `l` ke liye `P[l - 1] = P[r]` hai?" aur iska jawab har `l` aazma kar deta hai. Ye dhoondhne ka sawaal hai. Agar hum ab tak dekhe har running total ka record rakhein, to jawab ek hi read hai.

### Optimal

Trips par ek baar chalo, left se right. Rakho:

- `total`, shifted counts ka running total `P[i]`;
- `seen`, ek hash map jo running total se batata hai ki wo ab tak kitni baar aaya, `P[0]` ke liye `seen[0] = 1` se shuru;
- `ans`, achhe stretches ki ginti.

Trip `i` par:

1. `total` me `a[i] - k` jodo.
2. Jis bhi pehle wali position ka running total yahi hai, wahan se ek achha stretch shuru hota hai jo yahan khatam hota hai. Aise `seen[total]` hain: unhe `ans` me jodo.
3. Abhi ka total record karo: `seen[total] += 1`.

Steps 2 aur 3 ka kram maayne rakhta hai. Agar pehle record karein aur baad me dhoondhein, to har trip apne aap se pair banati hai, aur hum `n` khaali stretches gin lete hain.

Chalo Example 1 chalaate hain, `k = 3`, `a = 3 1 5 3 2 4`, to `b = 0 -2 2 0 -1 1`:

| trip `i` | `a[i]` | `a[i] - k` | `total` | pehle `seen[total]` | baad me `ans` |
|---|---|---|---|---|---|
| shuru | - | - | 0 | - | 0 |
| 1 | 3 | 0 | 0 | 1 | 1 |
| 2 | 1 | -2 | -2 | 0 | 1 |
| 3 | 5 | 2 | 0 | 2 | 3 |
| 4 | 3 | 0 | 0 | 3 | 6 |
| 5 | 2 | -1 | -1 | 0 | 6 |
| 6 | 4 | 1 | 0 | 4 | 10 |

Running total 0 kul 5 baar aata hai (shuru me aur trips 1, 3, 4 aur 6 ke baad). In 5 positions me se koi bhi 2 ek achha stretch dete hain, aur 2 chunne ke `5 · 4 / 2 = 10` tareeke hain. Map inhe `1 + 2 + 3 + 4 = 10` ki tarah, ek-ek trip karke jodta hai. Totals -2 aur -1 ek-ek baar aate hain, to wo kuch nahi dete.

Table ko stretches ki tarah wapas padho: trip 6 par `seen[0]` 4 tha, shuru se aur trips 1, 3 aur 4 se. To trip 6 par khatam hone wale 4 achhe stretches hain trips 1 se 6, 2 se 6, 4 se 6 aur 5 se 6. 4 se 6 jaancho: 3 trips me `3 + 2 + 4 = 9`, average 3. Haan.

Example 4, `k = 2`, `a = 1 3 2`, deta hai `b = -1 1 0` aur totals `0, -1, 0, 0`. Total 0 3 baar aata hai: `3 · 2 / 2 = 3` stretches. Agar map `seen[0] = 1` se shuru na hota, to total 0 sirf do baar aata, aur hum 1 print karte.

Example 2, `k = 0`, `a = 0 0 5 0`, grouping wale nazariye ki achhi jaanch hai. Yahan `b = a`, kyunki hum 0 ghata rahe hain. Totals hain `0, 0, 0, 5, 5`. Total 0 3 baar aata hai, jo `3 · 2 / 2 = 3` stretches deta hai: trip 1, trip 2, aur trips 1 se 2. Total 5 2 baar aata hai, jo 1 stretch deta hai: akeli trip 4. Kul `3 + 1 = 4`. Dekho kaise 5 tickets wali trip total ko 0 se 5 par hamesha ke liye le jaati hai: koi stretch use paar nahi kar sakta, kyunki uske baad kuch negative nahi hai. `k = 0` aur kabhi negative na hone wale counts ke saath totals sirf barabar reh sakte hain ya chadh sakte hain, to achhe stretches theek zeros ke runs hain. Map ko ye jaanna nahi padta; wo unhe phir bhi dhoondh leta hai.

> **Note:** "Map ko `seen[0] = 1` se shuru karo" wahi niyam hai jo plain prefix sums me "`pre[0] = 0`" hai. Iska matlab khaali prefix hai, pehle element se pehle ka pal. Ise bhoolne se pehle element se shuru hone wala har stretch chupchaap chhoot jaata hai.

**C++.**

```cpp
unordered_map<long long, long long> seen;
seen.reserve(2 * n + 2);
seen[0] = 1;   // before trip 1 the running total is 0
long long total = 0, ans = 0;
for (int i = 0; i < n; i++) {
    total += a[i] - k;
    long long before = seen[total];
    ans += before;
    seen[total] = before + 1;
}
```

Missing key par `seen[total]` use value 0 ke saath bana deta hai, jo yahan hume chahiye, kyunki hum key ko turant baad store karte hi hain. `reserve` map ke `n + 1` keys tak badhne ke dauraan rehashing se bachata hai.

**Java.**

```java
HashMap<Long, Integer> seen = new HashMap<>(2 * n + 2);
seen.put(0L, 1);   // before trip 1 the running total is 0
long total = 0, ans = 0;
for (int i = 0; i < n; i++) {
    total += a[i] - k;
    int before = seen.getOrDefault(total, 0);
    ans += before;
    seen.put(total, before + 1);
}
```

Key `Long` hai, kyunki total `int` me nahi aata. Value `Integer` reh sakti hai: ye positions ginti hai, zyada se zyada `n + 1`. `ans` ek `long` hai.

**Ye sahi kyun hai?** Har achha stretch `l..r` theek 1 positions ke pair `(l - 1, r)` se judta hai jisme `P[l - 1] = P[r]` aur `l - 1 < r`. Jab loop trip `r` par hai, map me theek totals `P[0], ..., P[r - 1]` hain, to `seen[P[r]]` theek un achhe stretches ki ginti hai jo `r` par khatam hote hain. Har `r` ke liye ise jodne se har achha stretch ek baar ginta hai.

**Ginne ka ek aur tareeka, sorting se.** Jawab sirf is par nirbhar hai ki har total kitni baar aata hai: jo total `c` baar aata hai wo `c(c - 1) / 2` stretches deta hai. To hum saare `n + 1` totals nikaal kar unhe sort kar sakte hain, aur barabar values ke groups gin sakte hain. Ye O(n log n) hai aur isme hash map nahi chahiye. Hamara C reference yahi karta hai, kyunki C me built-in map nahi hai. Example 1 par sorted totals hain `-2, -1, 0, 0, 0, 0, 0`: 1, 1 aur 5 ke groups, to `0 + 0 + 10 = 10`.

**Complexity ke dabbe.** Brute force O(n^2) hai. Uske aur limit ke beech kya hai? O(n log n) upar wala sorting idea hai; ye kaafi tez hai. O(n) ke liye har trip par O(1) kaam chahiye, aur hash map average me yahi deta hai. Hum O(n) se neeche nahi ja sakte, kyunki har count padhna padega.

## Code likho

Pehle sanity checks:

- Kya **har** count se `k` ghataaya gaya hai, total me jaane se pehle?
- Kya map `seen[0] = 1` se shuru hota hai?
- Kya hum store karne se pehle dhoondhte hain?
- Kya `total` aur `ans` 64-bit hain, aur map ki key bhi 64-bit hai?
- Kya kahin koi division nahi hai?

**Types ke baare me.** Java me `total += a[i] - k`, jab `a[i]` aur `k` `long` me rakhe hon, theek hai. Agar `a[i]` `int` aur `k` `int` me padha jaata, to difference `int` me aa jaata, par total nahi. 32-bit total lagbhag `2^32` tickets ke difference ke baad wrap ho jaata hai aur 2 alag totals ko barabar dikha sakta hai. Hamare hidden tests me ek din aisa hai jahan asli totals `0` aur `4294967296 = 2^32` hain; 32-bit total dono ko 0 dekhta hai aur ek aisa stretch gin leta hai jo achha nahi hai.

**Map ke baare me.** `2 · 10^5 + 1` tak keys hash map ke liye chhoti baat hai. Java me `Long` keys ki boxing kuch time leti hai, par is size par wo limit se kaafi neeche rehti hai. Agar map se poori tarah bachna ho, to sorting wala version use karo.

**Brute force se jaancho.** Ek chhota stress test bharosa deta hai: ek chhoti script jo `n` 8 tak, counts 0 se 6 tak aur `k` 0 se 6 tak ke random din banaye, tez program aur brute force dono chalaaye, aur pehle fark par ruk jaaye. `k` ke paas wale chhote counts zaroori hain, kyunki unse kai totals repeat hote hain; random bade counts ke saath lagbhag koi stretch achha nahi hota aur dono programs 0 print karte hain. Aisa loop kuch hi koshishon me missing `seen[0] = 1` pakad leta hai, aur dhoondhne se pehle store karna turant. Ye 32-bit total nahi pakdega, kyunki chhote dinon ke totals chhote hote hain. Uske liye jaan boojh kar bahut bade counts wala test chahiye, isliye hidden tests me wrap wala din hai.

[[code-tabs]]

5 programs ek hi kaam karte hain. Python, C++, Java aur JavaScript map use karte hain aur store karne se pehle dhoondhte hain. C `n + 1` totals ko sort karta hai aur har group ke liye `c(c - 1) / 2` jodta hai. JavaScript totals ko plain numbers me rakhta hai, jo lagbhag `9 · 10^15` tak har poora number theek rakhte hain; hamare totals `2 · 10^14` se neeche aur jawab `2.1 · 10^10` se neeche rehta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum shifted counts ka running total dekhte hain, wo pehle kitni baar dikha, aur jawab ko badhte hue.

[[visual:average-stretches-dry-run]]

Total 0, -2, 0, 0, -1, 0 par jaata hai. 0 par har baar aane par pehle ki visits ki ginti judti hai: `1 + 2 + 3 + 4 = 10`.

**Time complexity:** average me O(n), har trip par 1 map lookup aur 1 map update. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` map operations hain, jabki brute force lagbhag `2 · 10^10` steps leta hai. Sorting wala version O(n log n) hai.

**Space complexity:** map ke liye O(n), jo zyada se zyada `n + 1` alag totals rakhta hai.

Dilchasp observations:

- **"Average barabar `k`" matlab "`a[i] - k` ka total barabar 0".** Har element ko target se shift karna ek ratio ko jod me badal deta hai. Yahi trick "average kam se kam `k`" (total kam se kam 0) ko bhi sambhaalti hai, haalaanki unhe ginne ke liye alag tool chahiye.
- **Total 0 wale stretches ginna barabar prefix totals ke pairs ginna hai.** `c` baar dikha total `c(c - 1) / 2` stretches deta hai.
- **Khaali prefix ek asli position hai.** `P[0] = 0` hi stretch ko trip 1 se shuru hone deta hai.
- **Hash map ya sort, dono chalte hain.** Map average me O(n) hai; sorting O(n log n) hai aur uske worst case me koi surprise nahi. Interview me dono jaanna kaam aata hai.

Humne kaise test kiya:

- Saare chhote tests par brute force ne har stretch jaancha.
- Ek din jahan har trip theek `k` tickets bechti hai sabse bada jawab, `20000100000`, deta hai, jo 32-bit ginti tod deta hai.
- Blocks `10^9 10^9 10^9 10^9 294967296` se bana din asli totals ko `2^32` ke kadam se badhata hai, jinhe 32-bit total alag nahi kar sakta.
- Example 4 aur kai hidden tests me trip 1 se shuru hone wale achhe stretches hain, jo `seen[0] = 1` ke bina wale map ko pakadte hain.
- Jin dinon me har count `k` se neeche hai, wo jaanchte hain ki 0 print ho.
- Jin tests me counts aur `k` `5 · 10^8` ke paas hain aur `5 · 10^8` se uchhalte hain, wo totals ko bada aur map ko vyast rakhte hain.
- `k` ke paas counts wali `2 · 10^5` trips O(n^2) loop ko bahut dheema bana deti hain.

Aam galtiyan:

- Jinka **average** `k` hai unki jagah jinka **total** `k` hai wo stretches ginna.
- Average ko integer division se jaanchna, jo `2.5` ko 2 kar deta hai.
- Khaali map se shuru karna, jisse trip 1 wale stretches kho jaate hain.
- Abhi ka total dhoondhne se pehle store karna, jo `n` khaali stretches jod deta hai.
- Total ya ginti ko 32 bits me rakhna.

Test kiye gaye edge cases: 1 trip jo `k` ke barabar hai (jawab 1) aur 1 jo nahi hai (jawab 0); zeros ke runs ke saath `k = 0`; har count `k` ke barabar; har count `k` se neeche; `k - 1` aur `k + 1` badalte counts; 32-bit wrap wala din; aur sabse bade din.

Is chapter ke related problems: `least-frequent-badge` (seedha frequency map), `matching-letter-tiles-pairs` (ek key share karne wale pairs ginna, guna karke) aur `streak-with-k-sick-leaves` (phir stretches, par sorted dinon ke aur ek budget ke saath).

Interview follow-ups:

- **Agar ginti ki jagah sabse lamba aisa stretch print karna ho?** Har total ki ginti ki jagah uski pehli position store karo; har trip par yahan khatam hone wala sabse lamba achha stretch usi total wali pehli position ke theek baad shuru hota hai.
- **Agar average kam se kam `k` hona chahiye?** Tab tum pairs `P[l - 1] ≤ P[r]` ginte ho, ek asamaanta. Hash map ye nahi kar sakta; merge-sort count ya sorted totals par Fenwick tree ise O(n log n) me karta hai.
- **Agar `k` ek fraction ho, jaise `7 / 2`?** Sab kuch denominator se guna karo: `a[i] - k` ki jagah `2 · a[i] - 7` jaancho. Totals poore numbers rehte hain.
- **Agar counts stream me aayein aur har trip ke baad jawab print karna ho?** Loop pehle se aise hi chalta hai: har step ke baad `ans` print karo.

**Revision card:** har count se `k` ghataao; achha stretch barabar running totals ka pair hai; ek baar chalo, map `seen[0] = 1` se shuru karo, store se pehle dhoondho, aur total, key aur jawab ko 64 bits me rakho.

**Jab stretch ka average theek ek target ho, target ko pehle har element ke andar le jaao; tab "average" ban jaata hai "total 0", aur running totals ka map 1 pass me stretches gin leta hai.**
