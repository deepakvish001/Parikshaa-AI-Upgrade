## Samasya

**`n` bhare hue locker numbers (kisi bhi kram me, repeats ke saath) aur `q` sawaal `k` diye hain. Har sawaal ke liye `k`-wan sabse chhota positive locker number print karo jo bhara hua nahi hai.**

```
Input:
5 4
2 5 3 9 5
1
2
3
6

Output:
1
4
6
10
```

Bhare hue lockers 2, 3, 5 aur 9 hain (5 do baar likha hai). Khaali numbers, sabse chhote se, hain 1, 4, 6, 7, 8, 10, 11, ... To 1st khaali locker 1 hai, 2nd 4 hai, 3rd 6 hai aur 6th 10 hai.

## Samasya samjho

Turant code par mat koodo. Ye revision ka problem hai, to statement tool ka naam nahi leta. Hum ise dheere padhte hain aur har tathya likhte hain.

- **Lockers ke number 1, 2, 3, ... hain, bina ant ke.** To `k` kitna bhi bada ho, `k`-wan khaali locker hamesha hai.
- **Register `n` bhare numbers ki list deta hai, unsorted, aur ek number ek se zyada baar aa sakta hai.** Do baar likha locker abhi bhi 1 bhara locker hai.
- **Har sawaal `k` deta hai aur `k`-wan sabse chhota khaali number poochhta hai.** "Khaali" matlab "register me nahi".
- **Sawaal bahut hain,** `2 · 10^5` tak, aur wo register ko nahi badalte.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q and the register -> prepare the taken numbers once -> answer each k fast -> print q lines
```

> **Note:** Jab problem ek list de aur phir uske baare me bahut se sawaal, turant poochho ki pehle sawaal se pehle kya taiyaar kar sakte ho. Taiyaari ki keemat ek baar lagti hai; phir har sawaal sasta ho jaata hai.

### Input ke sawaal

- Kitni bhari entries? **1 se 2 · 10^5 tak.**
- Kitne sawaal? **1 se 2 · 10^5 tak.**
- Locker number kitna bada? **1 se 10^18 tak.** Ye `int` se bahut upar hai; `2^31` bhi sirf lagbhag `2.1 · 10^9` hai.
- `k` kitna bada? **1 se 10^18 tak.**
- Kya bhare numbers sorted hain? **Nahi.**
- Kya wo repeat ho sakte hain? **Haan,** aur repeat do baar nahi ginna chahiye.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1.**
- Jawab kitna bada ho sakta hai? Zyada se zyada `k + n`, kyunki uske neeche zyada se zyada `n` bhare lockers ho sakte hain. `k = 10^18` ke saath ye lagbhag `10^18 + 2 · 10^5` hai, jo abhi bhi signed 64-bit number me aata hai (lagbhag `9.2 · 10^18` tak).
- Kya jawab hamesha hai? **Haan,** lockers kabhi khatam nahi hote.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

**Example 1:** Sample 1, bhare `2 5 3 9 5`, sawaal `1 2 3 6` → `1 4 6 10`.

**Kyun ye example?** Register unsorted hai aur usme ek repeat hai. Jawab alag jagah girte hain: har bhare number se pehle (1), bhare numbers ke beech ke gaps me (4 aur 6), aur aakhri bhare number ke baad (10).

**Example 2:** Sample 2, bhare `4 1 3 2 2`, sawaal `1 3` → `5 7`.

**Kyun ye example?** Bhare lockers theek 1 se 4 hain, to koi gap hai hi nahi. Har jawab aakhri bhare number ke baad hai: `k + 4`.

**Example 3:** Sample 3, bhara `1000000000000000000`, sawaal `1` aur `1000000000000000000` → `1` aur `1000000000000000001`.

**Kyun ye example?** Numbers jitne bade ho sakte hain utne hain. Bhare locker `10^18` ke neeche `10^18 - 1` khaali numbers hain, to `10^18`-wan khaali number uske theek baad wala hai. `int` in numbers ko padh bhi nahi sakta.

**Example 4:** bhara `1`, sawaal `1` → `2`.

**Kyun ye example?** Sabse chhota case jahan jawab `k` nahi hai. Jo solution khaali ginti me 1 se chookta hai wo 1 print karta hai, ek bhara locker.

Chalo locker 1 se shuru karke Example 1 ka jawab chal kar dete hain: 1 khaali (1st), 2 bhara, 3 bhara, 4 khaali (2nd), 5 bhara, 6 khaali (3rd), 7 khaali (4th), 8 khaali (5th), 9 bhara, 10 khaali (6th). Isse milta hai `1, 4, 6, 10`. Ye sabse dheema sahi tareeka hai, aur chhote numbers ke liye theek hai.

Ek smart walk iski jagah bhare numbers par chalta hai. Andaaze `x = k` se shuru karo, jo jawab hota agar kuch bhara na hota. Phir bhare lockers ko badhte kram me, har ek ko ek baar, dekho. Har bhara locker jo `x` ke barabar ya neeche hai jawab ko 1 aage dhakelta hai: `x += 1`. Pehle aise bhare locker par ruko jo `x` se upar ho. `k = 3` ke liye: `x = 3`; bhara 2 ≤ 3, to `x = 4`; bhara 3 ≤ 4, to `x = 5`; bhara 5 ≤ 5, to `x = 6`; bhara 9 > 6, ruko. Jawab 6 hai.

**Gaps wali tasveer.** Sorted bhare lockers ko ek line par banao: `2 3 5 9`. Khaali lockers gaps me aate hain: 2 se pehle 1 ka gap (locker 1), 3 aur 5 ke beech 1 ka gap (locker 4), 5 aur 9 ke beech 3 ka gap (lockers 6, 7, 8), aur 9 ke baad ek anant gap. 6th khaali locker dhoondhne ke liye gaps ko left se use karo: 1 khaali, phir 1 aur se 2, phir 3 aur se 5. 6th anant gap ka 1st locker hai, yaani 10. Sawaal "`k`-wan khaali locker kis gap me hai?" hi problem ka dil hai. Gaps ke running totals, `1, 1, 2, 5`, neeche `free` naam se phir aayenge.

### Clues padho

Ye revision chapter hai, to batate hain ki kaunsa shabd kis tool ki taraf ishaara karta hai.

- **"kisi bhi kram me"** aur **"k-wan sabse chhota"**: jawab ke liye kram maayne rakhta hai, par input me koi kram nahi. Ye "pehle sort karo" ka clue hai. Bhare numbers sort ho gaye, to unke beech ke khaali numbers ginna aasaan hai.
- **"ek number ek se zyada baar aa sakta hai"**: repeats hatane honge, warna wo do baar ginenge. Sort ke baad repeats ek doosre ke paas baithte hain, to unhe hatana 1 pass hai. (Hash set bhi chalta, par hum waise bhi sort karne wale hain.)
- **"ek hi list par bahut se sawaal"**: ek baar taiyaar karo, har sawaal O(log n) me do. Ye **sorted array par binary search** ka kaam hai.
- **"`10^18` tak"**: numbers par chalna bekaar hai, aur har value 64-bit hai.
- **Akela hash set kaisa?** Set "kya locker `x` bhara hai?" ka jawab O(1) me deta hai, jo theek wahi hai jo 1, 2, 3, ... par dheema walk poochhta hai. Par wo "`x` ke neeche kitne khaali lockers hain?" ka jawab nahi de sakta, kyunki set me koi kram nahi. Kisi value ke neeche ginne ke liye sorted data chahiye. To set sabse dheeme idea ka sahi tool hai aur tez wale ka galat.

Hum binary search aakhir kis par karte hain? Maano `d[0] < d[1] < ... < d[m - 1]` bhare lockers hain, sorted aur har ek ek baar (0-based). `d[i]` ke neeche `d[i] - 1` positive numbers hain, aur unme se theek `i` bhare hain (`d[0]` se `d[i - 1]`). To

```
free(i) = d[i] - 1 - i    (the number of free lockers below d[i])
```

Sample 1 ke liye `d = 2 3 5 9`, to `free = 1 1 2 5`. Ise padho: locker 2 ke neeche 1 khaali locker hai (1); 3 ke neeche abhi bhi 1; 5 ke neeche 2 hain (1 aur 4); 9 ke neeche 5 hain (1, 4, 6, 7, 8).

Observations:

- **`free(i)` kabhi neeche nahi jaata.** `d[i]` se `d[i + 1]` tak gap `d[i + 1] - d[i] - 1` kam se kam 0 hai, aur `free` theek utna hi badhta hai. To `free` sorted hai, aur hum us par binary search kar sakte hain.
- **`k` ka jawab theek `p` bhare lockers ke baad hai, jahan `p` pehla index hai jisme `free(p) ≥ k`.** Bhare lockers `d[0..p-1]` ke neeche `k` se kam khaali numbers hain, to wo sab jawab se neeche hain; `d[p]` ke neeche kam se kam `k` khaali numbers hain, to wo jawab se upar hai.
- **Tab jawab `k + p` hai.** Numbers `1..answer` me `k` khaali hain aur `p` bhare.
- **Agar kisi index me `free(p) ≥ k` nahi, to `p = m`**: har bhara locker jawab se neeche hai, aur jawab `k + m` hai.

Sample 3 yahi niyam bahut bade numbers ke saath dikhata hai. `d = 1000000000000000000`, to `free(0) = 10^18 - 1`. `k = 1` ke liye `free(0) ≥ 1`, to `p = 0` aur jawab `1 + 0 = 1`. `k = 10^18` ke liye `free(0) = 10^18 - 1` kaafi nahi, to `p = 1` aur jawab `10^18 + 1`. Numbers ka size tareeka nahi badalta; bas type itna chauda hona chahiye.

Sample 1 par jaancho: `k = 3` ke liye `free = 1 1 2 5`, `free ≥ 3` wala pehla index 3 hai, to jawab `3 + 3 = 6`. `k = 6` ke liye kisi index me `free ≥ 6` nahi, to `p = 4` aur jawab `6 + 4 = 10`. `k = 1` ke liye pehla index 0 hai: jawab 1.

**Pehle ek galat raasta.** Khaali ginti ko `d[i] - i` likhna aasaan hai, ye sochkar ki "number minus usse pehle kitne bhare". Example 4 par, `d = 1`, ye `free(0) = 1` deta hai, to `k = 1` ke liye `free ≥ 1` wala pehla index 0 hai, aur jawab `1 + 0 = 1`. **Lekin ye galat jawab hai!** Locker 1 bhara hai. `d[i] - i` khud `d[i]` ko khaali gin leta hai. **Seekh: "`d[i]` ke neeche ke numbers" ko `d[i] - 1` gino, phir bhare wale, `i`, ghataao. Formula par bharosa karne se pehle use sabse chhote case par jaancho.**

**Ek doosra galat raasta.** Koi sort karta hai par repeats hatana bhool jaata hai. Sample 1 par sorted list `2 3 5 5 9` hai, aur doosre 5 ka index 3 hai, to `free(3) = 5 - 1 - 3 = 1`, aur index 4 wale 9 ko `free = 4` milta hai. `k = 6` ke liye koi index 6 tak nahi pahunchta, to `p = 5` aur jawab `11`. **Lekin ye galat jawab hai!** Jawab 10 hai: locker 5 ko 2 bhare lockers gin liya gaya. **Seekh: jab input kahe "repeat ho sakta hai", turant tay karo ki repeat ka koi matlab hai ya nahi. Yahan nahi hai, to ginne se pehle repeats hatao.**

**Ek teesra galat raasta.** Ek lubhaane wala shortcut: "`k` ke barabar ya neeche wale bhare lockers gino, aur wo ginti `k` me jodo". Bhare `1 2` aur `k = 1` par 1 bhara locker 1 ke barabar ya neeche hai, to ye `1 + 1 = 2` print karta hai. **Lekin ye galat jawab hai!** Locker 2 bhi bhara hai; jawab 3 hai. Andaaze ko `k` se `k + 1` le jaana kisi aur bhare locker par gira sakta hai, jo use phir dhakelta hai, aur wo phir dhakel sakta hai. "`k` tak ke bhare lockers" ki ek ginti sirf pehla dhakka dekhti hai. **Seekh: jab jawab apne neeche ki cheezon ki wajah se khiskta hai, un cheezon ki ginti jawab par leni chahiye, pehle andaaze par nahi. Khaali ginti `d[i] - 1 - i` theek yahi karti hai.**

### Brute force

Har sawaal ke liye sorted, bina repeat wale bhare lockers par chalo aur andaaze ko dhakelo, jaise upar smart walk me.

```
sort the taken numbers and remove repeats -> d[0..m-1]
for each k:
    x = k
    for each t in d:
        if t <= x: x += 1
        else: break
    print x
```

Ye sahi hai: jab hum `t` par pahunchte hain, `x` ab tak dekhe bhare lockers tak ke numbers me `k`-wan khaali number hai, aur `x` ke barabar ya neeche ka bhara locker unme se 1 khaali number chhupa deta hai, to jawab 1 aage khiskta hai. `x` se upar ka bhara locker maayne nahi rakhta, aur na hi uske baad wala koi.

Ye kitna dheema hai? Har sawaal par `m` tak steps. `m = 2 · 10^5` aur `q = 2 · 10^5` ke saath worst case me ye `4 · 10^10` steps hain. Numbers 1, 2, 3, ... par seedha walk aur bhi bura hai: `k = 10^9` wala ek sawaal akela `10^9` numbers chalta hai. Us walk ka hamara C++ version har bade test par time se bahar gaya.

Barbaadi kahan hai? Har sawaal shuru se ek hi sorted list par chalta hai, aur jahan wo rukta hai (`x` se upar pehla `t`) wo theek `free(i) ≥ k` wala pehla index hai. Wo "pehla index jahan ek sorted condition sach hoti hai" hi wo cheez hai jo binary search O(log m) me dhoondhta hai.

### Optimal

**Step 1: taiyaari.** Bhare numbers sort karo aur repeats hatao: `d[0..m-1]`. O(n log n).

**Step 2: har sawaal.** `d[p] - 1 - p ≥ k` wala pehla index `p` binary search se dhoondho, closed template aur `m` se shuru hone wale answer variable ke saath:

```
lo = 0, hi = m - 1, pos = m
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if d[mid] - 1 - mid >= k: pos = mid, hi = mid - 1   # true here: look left for an earlier one
    else:                     lo = mid + 1              # false here: the first true is to the right
print k + pos
```

Jab `mid` par condition sach hai, `mid` pehle sach ka candidate hai, to hum use rakhte hain aur left me dhoondhte hain. Jab jhooth hai, `mid` tak sab jhooth hai (condition sorted hai), to hum right me dhoondhte hain. `pos` ko `m` se shuru karna "kabhi sach nahi" ko bina extra `if` ke sambhaal leta hai.

Chalo Sample 1 ko `d = 2 3 5 9`, `free = 1 1 2 5` ke saath chalaate hain:

| `k` | `lo..hi` | `mid` | `free(mid)` | `≥ k`? | `pos` |
|---|---|---|---|---|---|
| 1 | 0..3 | 1 | 1 | haan | 1 |
| 1 | 0..0 | 0 | 1 | haan | 0 |
| 2 | 0..3 | 1 | 1 | nahi | 4 |
| 2 | 2..3 | 2 | 2 | haan | 2 |
| 3 | 0..3 | 1 | 1 | nahi | 4 |
| 3 | 2..3 | 2 | 2 | nahi | 4 |
| 3 | 3..3 | 3 | 5 | haan | 3 |
| 6 | 0..3 | 1 | 1 | nahi | 4 |
| 6 | 2..3 | 2 | 2 | nahi | 4 |
| 6 | 3..3 | 3 | 5 | nahi | 4 |

Jawab hain `1 + 0 = 1`, `2 + 2 = 4`, `3 + 3 = 6` aur `6 + 4 = 10`. Sab walk se milte hain.

Sample 2: `d = 1 2 3 4`, to `free = 0 0 0 0`. Kisi index me kabhi `free ≥ 1` nahi, to har sawaal ke liye `pos = 4`: `1 + 4 = 5` aur `3 + 4 = 7`. Register me 2 ka repeat hata diya gaya, warna jawab 1 bade hote.

> **Note:** Half-open roop (`lo = 0`, `hi = m`, `while (lo < hi)`, `hi = mid`) bhi pehla sach dhoondhta hai aur `pos = m` muft me deta hai. Ye achha tool hai, par timed round me har jagah ek hi template use karo. Unke updates milaane se hi infinite loops paida hote hain.

**C++.**

```cpp
sort(d.begin(), d.end());
d.erase(unique(d.begin(), d.end()), d.end());
long long m = d.size();
// for each question k:
long long lo = 0, hi = m - 1, pos = m;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (d[mid] - 1 - mid >= k) {
        pos = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
long long ans = k + pos;
```

`unique` repeats ko peeche kar deta hai aur batata hai ki bina repeat wala hissa kahan khatam hota hai; `erase` unhe kaat deta hai. Ye sirf sorted range par chalta hai, isliye sort pehle aata hai. Yahan `lo`, `hi` aur `mid` `long long` hain, to `d[mid] - 1 - mid` bina types milaaye 64-bit ghatana hai.

**Java.**

```java
Arrays.sort(t);
int m = 0;
long[] d = new long[n];
for (int i = 0; i < n; i++)
    if (m == 0 || t[i] != d[m - 1]) d[m++] = t[i];
// for each question k:
int lo = 0, hi = m - 1, pos = m;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (d[mid] - 1 - mid >= k) {
        pos = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
long ans = k + pos;
```

Indexes `int` rehte hain (zyada se zyada `2 · 10^5`), par `d[mid] - 1 - mid` `long` me nikalta hai, kyunki `d` ek `long[]` hai. `long[]` par `Arrays.sort` primitive numbers sort karta hai, jo tez hai; `Long[]` sort karna har value ko box karta aur bahut dheema hota.

**Ye sahi kyun hai?** `free(i)` non-decreasing hai, to condition `free(i) ≥ k` indexes ke ek prefix ke liye jhooth hai aur baaki ke liye sach. Closed binary search pehla sach index lautata hai, ya `m`. Us index se pehle ke saare bhare lockers ke neeche `k` se kam khaali numbers hain, to wo `k`-wen khaali number se neeche hain; us index se aage walon ke neeche kam se kam `k` khaali numbers hain, to wo usse upar hain. Jawab ke neeche `p` bhare lockers aur use milakar `k` khaali hone se jawab `k + p` hai.

**Complexity ke dabbe.** Numbers par walk har sawaal par O(k) hai, `k = 10^18` ke liye bekaar. Sorted list par walk har sawaal par O(m) hai, kul `4 · 10^10`. Sorting ek baar O(n log n) leti hai, aur phir har sawaal O(log m) hai, lagbhag 18 steps. Unsorted input ke saath isse achha ummeed nahi kar sakte: kram jaanne ke liye hi sort ya utna hi mehenga kuch karna padega.

## Code likho

Pehle sanity checks:

- Kya bhare numbers sorted hain, aur repeats hat gaye?
- Kya khaali ginti `d[i] - 1 - i` hai, `- 1` ke saath?
- Kya `pos` `m` se shuru hota hai, taaki "har bhare locker ke baad" chale?
- Kya search closed template hai: `while (lo <= hi)`, sach par `hi = mid - 1`, jhooth par `lo = mid + 1`?
- Kya numbers, `k` aur jawab sab 64-bit hain, aur 64-bit me padhe gaye?

**Padhne ke baare me.** Java me `1000000000000000000` par `Integer.parseInt` `NumberFormatException` phenkta hai. Har number `nextLong()` se padho. C++ me `int` me padhna chupchaap fail hota hai aur stream ko tod deta hai, to baad ka har jawab kachra hai. Code ki pehli line se pehle constraints se type chuno.

**Ek sasta self-check.** Har jawab `x` ko 2 tathya maanne chahiye: `x` bhara nahi hai, aur uske neeche theek `k - 1` khaali lockers hain. Doosra tathya hai `x - 1 - (taken lockers below x) = k - 1`. Debugging ke dauraan tum har jawab ke liye 1 aur binary search se dono assert kar sakte ho. Sample 1 par `k = 3` ke liye `x = 6`: 6 bhara nahi, aur 6 ke neeche bhare lockers 2, 3 aur 5 hain, to `6 - 1 - 3 = 2 = k - 1`. Contest me aisa check likhna dheema hai, par practice me ye off-by-one galtiyan turant pakad leta hai.

**Output ke baare me.** `2 · 10^5` tak jawab lines: unhe 1 string (C++) ya `StringBuilder` (Java) me banao aur ek baar print karo.

**Brute force se jaancho.** 1 se 12 tak ke 8 bhare numbers aur 1 se 15 tak ke `k` wala stress test dono galat raaste kuch hi koshishon me pakad leta hai: chhoti range me repeats aur bhara locker 1 aam hain. Ye `int` wali dikkat nahi pakadta, isliye hidden tests me jaan boojh kar `2^31` se upar ke numbers hain.

[[code-tabs]]

5 programs ek hi kaam karte hain. C++ `sort` aur `unique` use karta hai, Java aur C sort karke har nayi value ek baar copy karte hain, aur Python `sorted(set(...))` use karta hai. JavaScript ko `BigInt` use karna padta hai, kyunki `10^18` tak ke numbers plain numbers me theek nahi rehte (sirf lagbhag `9 · 10^15` tak ke poore numbers rehte hain); wo har `i` ke liye `free(i)` rakhta hai aur us array me search karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum har sawaal ka binary search dekhte hain: range, `mid`, `mid` par khaali ginti, aur pehla sach index kahan rukta hai.

[[visual:free-locker-dry-run]]

4 sawaalon ko 2, 2, 3 aur 3 checks chahiye. Unke pehle sach index 0, 2, 3 aur "koi nahi" (4) hain, to jawab 1, 4, 6 aur 10 hain.

**Time complexity:** sort aur repeats hatane ke liye O(n log n), phir har sawaal par O(log m): kul O(n log n + q log n). `n = q = 2 · 10^5` ke liye ye kuch million steps hain.

**Space complexity:** sorted list ke liye O(n).

Dilchasp observations:

- **"k-wan gayab" ban jaata hai "pehla index jahan sorted ginti k tak pahunche".** Ginti `d[i] - 1 - i` gayab numbers ke sawaal ko hamare paas wale numbers par binary search me badal deti hai.
- **Sorting repeats ko saath laati hai.** Sort ke baad unhe hatana 1 pass hai, hash set ki zaroorat nahi.
- **Answer variable array ke bahar se shuru ho sakta hai.** `pos = m` ka matlab "aakhri bhare locker ke baad", aur wahi formula `k + pos` use dhak leta hai.
- **Jawab `k` se kabhi door nahi.** Ye `k` plus 0 aur `m` ke beech ka number hai. Ye bound kisi bhi output ka jaldi sanity check bhi hai.

Humne kaise test kiya:

- Brute force ne har chhota test jaancha, har sawaal ke liye sorted list par chal kar.
- Locker 1 bhara hone wala register, aur aise sawaal jinka jawab bhare locker ke theek baad hai, `d[i] - i` pakadte hain.
- Jin registers me zyadatar lockers 2 ya 3 baar likhe hain, wo repeat na hatana pakadte hain.
- 1 se `n` tak saare lockers bhare, to har jawab `k + n`, `pos = m` jaanchte hain.
- `10^18` ke paas numbers, aur `k = 10^18` wala sawaal, 64-bit padhna aur hisaab jaanchte hain.
- Sirf 9 alag numbers wali `2 · 10^5` register entries, aur `2 · 10^5` sawaal, sizes jaanchte hain.
- `10^9` tak `k` wale bade tests numbers par chalna bahut dheema bana dete hain.

Aam galtiyan:

- Repeats hatana bhoolna.
- Khaali ginti ko `d[i] - i` likhna.
- Answer index ko `m` ki jagah `-1` ya `m - 1` se shuru karna, jisse "har bhare locker ke baad" toot jaata hai.
- Numbers ko `int` me padhna.
- Har sawaal ke liye numbers 1, 2, 3, ... par chalna.

Test kiye gaye edge cases: 1 bhara locker; locker 1 bhara; 1 se `n` tak har locker bhara; sirf repeats wala register; bhare lockers se pehle, beech me aur baad me jawab; aur sabse bade numbers.

Is chapter ke related problems: `streak-with-k-sick-leaves` (phir sorted alag din, gaps usi tarah naape jaate hain), `one-swap-to-sorted-shelf` (sorted copy se milaana) aur `name-boards-from-letter-stock` (array ki jagah answer par binary search).

Interview follow-ups:

- **Agar sawaal `k` ke kram me sorted aayein?** Tab `d` me aage badhta 1 pointer sort ke baad sabka jawab O(n + q) me de deta hai.
- **Agar sawaalon ke beech koi locker khaali ya bhara ho sake?** Sorted array purana pad jaata hai. Order-statistics structure use karo, jaise compressed numbers par Fenwick tree, ya balanced tree, aur use O(log^2 n) ya O(log n) me search karo.
- **Agar locker `s` ya uske baad ka `k`-wan khaali locker chahiye?** `s` ke neeche ke khaali lockers `k` me jodo: wo hai `s - 1` minus `s` ke neeche ke bhare lockers, jo 1 aur binary search se milte hain. Phir pehle ki tarah jawab do.
- **Agar lockers ke number 1 ki jagah 0 se shuru hon?** Ab `d[i]` ke neeche `d[i]` numbers hain, to khaali ginti `d[i] - i` hai, aur jawab `k - 1 + pos` hai, kyunki 1st khaali locker 0 ho sakta hai. Jo formula yahan bug tha wo wahan sahi ban jaata hai, isliye use numbering se nikaalna faayde ka hai, yaad rakhna nahi.
- **Agar sirf 1 sawaal hota?** Sorting abhi bhi sabse seedhi hai. Selection jaisa tareeka poora sort bacha sakta tha, par faayda chhota hai aur code bahut lamba.

**Revision card:** sort karo, repeats hatao; `free(i) = d[i] - 1 - i` kabhi nahi ghatta; har `k` ke liye `free(i) ≥ k` wale pehle `i` ka closed binary search, `pos = m` se shuru; jawab `k + pos` hai; sab 64-bit.

**Jab input ek unsorted list ho aur sawaal kram ke baare me hon, use ek baar sort karo, saaf karo, aur har sawaal ko "pehla index jahan sorted value target tak pahunche" me badlo.**
