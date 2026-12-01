## Samasya

**Non-decreasing kram me `n` joining din aur ek gap `d` diye hain. Students ki un jodiyon `i < j` ko gino jinke din kam se kam `d` se alag hain: `a[j] - a[i] ≥ d`.**

```
Input:
6 3
1 2 4 4 7 9

Output:
10
```

Din 1 ka student din 4, 4, 7 aur 9 ke 4 students ke saath jodi banata hai. Din 2 ka student din 7 aur 9 ke saath. Din 4 ke 2 students me se har ek din 7 aur 9 ke saath, kyunki theek 3 ka gap ginti me aata hai. Din 7 aur 9 ke 3 din baad koi nahi. `4 + 2 + 2 + 2 = 10`.

## Samasya samjho

Turant code par mat koodo. Jodiyan ginna "2 loops" jaisa lagta hai, aur 2 · 10^5 students par wo bahut dheema hai. Sorted kram hi hint hai, to dekhte hain wo hume kya deta hai.

Statement dobara padho aur zaroori hisse mark karo:

- Din **sorted** hain, `a[1] ≤ a[2] ≤ ... ≤ a[n]`, aur **dohraav allowed hai**.
- Jodi `i < j` hai, to students ki har jodi **ek baar** ginti me aati hai. Sorted list me baad wala index naya (ya same din ka) student hai, to `a[j] - a[i]` kabhi negative nahi.
- Test **`a[j] - a[i] ≥ d`** hai, `≥` ke saath. **Ye zaroori hai:** theek `d` ka gap ginti me aata hai.
- `d` **0** ho sakta hai. Tab har jodi ginti me hai, aur jawab `n(n - 1) / 2` hai.
- Hum **1 number** print karte hain, ginti.

Ye raha Sample 1 apne indexes ke saath (0-based, jaise code me):

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a[i] | 1 | 2 | 4 | 4 | 7 | 9 |

> **Note:** Interview me code likhne se pehle poochho "kya theek `d` ka gap kaafi hai?", "kya `d` 0 ho sakta hai?" aur "jawab kitna bada ho sakta hai?". Pehla `>` aur `≥` me faisla karta hai, doosra ek self-pair bug chhupata hai, aur teesra counter ka type tay karta hai.

Hal ki shakal, hal jaanne se pehle:

```
read n, d and the days -> for each i: find how many j > i are far enough -> add them up in 64 bits -> print 1 number
```

### Input ke baare me sawaal

- Kitne students? **1 se 2 · 10^5 tak.**
- `d` kitna bada? **0 se 10^9 tak.**
- Ek din kitna bada? **0 se 10^9 tak.** To `a[i] + d` lagbhag `2 · 10^9` ho sakta hai, `int` ki limit `2,147,483,647` ke paar.
- Kya list sorted hai? **Haan, non-decreasing.**
- Kya 2 students ek din share kar sakte hain? **Haan**, bahut saare bhi.

### Output ke baare me sawaal

- Kitne numbers? **1.**
- Kya ye 0 ho sakta hai? **Haan**, jaise 1 student ke saath, ya jab `d` `a[n] - a[1]` se bada ho.
- Kitna bada ho sakta hai? Zyada se zyada saari jodiyan, `n(n - 1) / 2`. `n = 2 · 10^5` ke liye ye `19,999,900,000` hai, lagbhag `2 · 10^10`. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab task samajh aa gaya. Chalo hal dhundhte hain.

## Hal tak pahuncho

Kuch haath se ginte hain.

**Example 1:** Sample 1, din `1 2 4 4 7 9` aur `d = 3` → `10`.

**Kyun ye example?** Isme ek dohraaya din hai (4, 4), theek `d` ke gaps hain (1 se 4 aur 4 se 7), `d` se chhote gaps hain (1 se 2, 2 se 4, 7 se 9), aur ant me bina partner ke students. Niyam ka har hissa ek baar dikhta hai.

**Example 2:** din `5 5 5 8` aur `d = 0` → `6`.

**Kyun ye example?** `d = 0` ke saath har jodi ginti me hai, ek hi din ke 2 students bhi. Jawab `4 · 3 / 2 = 6` hai. Ye wo case hai jo poori list par search ko todta hai, jaisa hum dekhenge.

**Example 3:** din `2 6 6 10 13` aur `d = 4` → `8`.

**Kyun ye example?** 2 se 6 ka gap theek 4 hai, do baar. 10 se 13 ka gap 3 hai, `d` se zara neeche. To `≥` ki seema ke dono taraf test hote hain.

**Example 4:** din `1 3 5 9` aur `d = 9` → `0`.

**Kyun ye example?** Poora faasla `9 - 1 = 8 < 9` hai, to koi jodi kaam nahi karti. Jawab 0 asli jawab hai, aur har search ko "koi partner nahi" bina toote sambhaalna hai.

Chalo index 0 se shuru karke Example 1 haath se, dheemi tarah, gino: har jodi.

- `i = 0` (din 1): din 2 ke saath, gap 1, nahi. Din 4, gap 3, haan. Din 4, haan. Din 7, haan. Din 9, haan. **4 jodiyan.**
- `i = 1` (din 2): din 4, gap 2, nahi. Din 4, nahi. Din 7, gap 5, haan. Din 9, haan. **2 jodiyan.**
- `i = 2` (din 4): din 4, gap 0, nahi. Din 7, gap 3, haan. Din 9, haan. **2 jodiyan.**
- `i = 3` (din 4): din 7, haan. Din 9, haan. **2 jodiyan.**
- `i = 4` (din 7): din 9, gap 2, nahi. **0 jodiyan.**
- `i = 5` (din 9): iske baad koi nahi. **0 jodiyan.**

Total `4 + 2 + 2 + 2 + 0 + 0 = 10`.

Har row dekho. `i = 0` ke liye jawab the nahi, haan, haan, haan, haan. `i = 1` ke liye: nahi, nahi, haan, haan. Hamesha pehle kuch "nahi", phir sirf "haan". Ye kismat nahi hai.

Observations:

- **Fix `i` ke liye achhe partners ek suffix hain.** Din `j` ke saath badhte hain, to `a[j] - a[i]` `j` ke saath badhta hai (ya same rehta hai). Ek baar `d` tak pahuncha, to kam se kam `d` hi rehta hai. Test "kya `j` `i` ka partner hai?" `j = i + 1, ..., n - 1` par false, ..., false, true, ..., true hai.
- **To hume sirf pehla partner chahiye.** Agar `j` pehla `j > i` hai jiske liye `a[j] - a[i] ≥ d`, to `i` ke theek `n - j` partners hain: `j, j + 1, ..., n - 1`.
- **Wo pehla `j` dhundhna "first true" hai.** Test `a[j] ≥ a[i] + d` `j` par monotone hai, to binary search O(log n) me first true deti hai. Agar koi true nahi, to default `j = n` lo, jo `n - n = 0` partners deta hai.
- **Search `i` ke baad shuru hoti hai.** Jodiyan `i < j` hain. Index 0 se dhundhna khud `i` ya usse pehle wala student lauta sakta hai, aur tab ginti galat hai. Ye sirf `d = 0` par maayne rakhta hai, isliye ye bug aasani se chhoot jaata hai.
- **Sab kuch 64 bits me jodo.** Har `n - j` chhota hai, par jod lagbhag `2 · 10^10` ho sakta hai.

**Ab tak ka recap.** (1) Fix `i` ke liye partners list ka ek suffix banate hain. (2) Us suffix ki shuruaat `i + 1..n - 1` par first true hai. (3) Student `i` `n - j` jodta hai. (4) In sabke jod ko 64 bits chahiye. Yahi poora algorithm hai; baaki kaam range aur comparison ko bilkul sahi rakhna hai.

**Pehle ek galat raasta.** Sorted list par first-true search `lower_bound` hai, to haath **poori** list par `j = lower_bound(a, a + n, a[i] + d)` likhta hai aur `n - j` jodta hai. Example 1 par ye chalta hai: `d > 0` ke liye `≥ a[i] + d` wala pehla din hamesha `i` ke baad hai, kyunki `a[i] + d > a[i]`. Example 2 (`5 5 5 8`, `d = 0`) par nahi: `i = 1` (din 5) ke liye `≥ 5` wala pehla din index 0 hai, to ye 2 ki jagah `4 - 0 = 4` jodta hai. Total `4 + 4 + 4 + 1 = 13` aata hai. **Lekin ye galat jawab hai!** Jawab 6 hai. Search ne student 1 ko khud ke saath gina, aur student 0 ke saath bhi, jo jodi `(0, 1)` me pehle se gina hai. **Seekh: jab problem `i < j` kahe, to search range `i + 1..n - 1` hai. Jo range "aam taur par" chalti hai kyunki test sanyog se baaki indexes ko bahar rakhta hai, wo us 1 input par toot-ti hai jahan aisa nahi hota.**

**Ek doosra galat raasta.** Koi "kam se kam `d` din door" padhta hai aur test `a[j] - a[i] > d` likhta hai. Example 1 par jodiyan (din 1, din 4), (din 1, din 4), (din 4, din 7) aur (din 4, din 7) ka gap theek 3 hai aur wo chhoot jaati hain, to ye 6 print karta hai. **Lekin ye galat jawab hai!** Jawab 10 hai. **Seekh: code se pehle statement ke har shabd ko theek comparison me badlo. "Kam se kam" `≥` hai; aur samples me seema wala case (theek `d` ka gap) isi ko check karne ke liye hai.**

### Brute force

Seedha tareeka haath wali ginti hai: har jodi check karo.

```
cnt = 0
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        if a[j] - a[i] >= d: cnt += 1
print cnt
```

Ye saaf sahi hai: har jodi `i < j` ek baar dekhi jaati hai. Ye 64-bit `cnt` use karta hai.

Kitna dheema? Ye `n(n - 1) / 2` jodiyan check karta hai. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` checks hain, aur C++ version 1 second ki limit ke saamne 10 second se zyada leta hai. `n = 1.1 · 10^5` bhi lagbhag 4 second leta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Har `i` ke liye ye har `j` check karta hai, par humne abhi dekha ki `j` ke jawab "nahi, nahi, ..., haan, haan, ..." hain. "Haan" wala hissa 1-1 karke check karna bekaar hai: jaise hi pata chale wo kahan shuru hota hai, uski lambai pata hai.

### Optimal

Har `i` ke liye binary search se pehla partner dhundho, aur suffix ki lambai jodo.

**Step 1: target din.** Student `i` ko din `need = a[i] + d` ya baad ka partner chahiye. Ise 64 bits me nikalo: `a[i] + d` `2 · 10^9` ho sakta hai.

**Step 2: `i + 1..n - 1` par first true.** Test `a[mid] ≥ need` pehle false, phir true hai. Chapter ka template default `j = n` ke saath use karo:

```
lo = i + 1, hi = n - 1, j = n
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= need: j = mid, hi = mid - 1
    else: lo = mid + 1
cnt += n - j
```

Jab `i = n - 1`, range `lo = n, hi = n - 1` hai, khaali; loop nahi chalta, `j = n`, aur 0 judta hai. Koi special case nahi.

Chalo Example 1 (`n = 6`, `d = 3`) chalaate hain.

- `i = 0`, `need = 4`. Range 1..5: `mid = 3`, `a[3] = 4 ≥ 4`, `j = 3`, `hi = 2`. `mid = 1`, `a[1] = 2`, nahi, `lo = 2`. `mid = 2`, `a[2] = 4`, haan, `j = 2`, `hi = 1`. Khatam: `j = 2`, `6 - 2 = 4` jodo. `cnt = 4`.
- `i = 1`, `need = 5`. Range 2..5: `mid = 3` (4, nahi, `lo = 4`), `mid = 4` (7, haan, `j = 4`, `hi = 3`). `6 - 4 = 2` jodo. `cnt = 6`.
- `i = 2`, `need = 7`. Range 3..5: `mid = 4` (7, haan, `j = 4`, `hi = 3`), `mid = 3` (4, nahi, `lo = 4`). 2 jodo. `cnt = 8`.
- `i = 3`, `need = 7`. Range 4..5: `mid = 4` (7, haan, `j = 4`). 2 jodo. `cnt = 10`.
- `i = 4`, `need = 10`. Range 5..5: `mid = 5` (9, nahi). `j` 6 hi rehta hai. 0 jodo.
- `i = 5`, `need = 12`. Range 6..5, khaali. 0 jodo.

`cnt = 10`, haath ki ginti jaisa. Dekho `i = 2` aur `i = 3` ke liye, din 4 ke 2 students, search ko same `j = 4` mila: same din, same partners. Aur `i = 2` ke liye search ne `i = 3` (wo bhi din 4) nahi gina, kyunki gap 0 `d` se neeche hai.

Example 3 (`2 6 6 10 13`, `d = 4`) `≥` ki seema check karta hai. `i = 0` ke liye `need = 6`, aur 1..4 par search `j = 1` par rukti hai, pehla din 6: gap theek 4 hai aur ginti me aata hai, to `5 - 1 = 4` jodo. `i = 1` aur `i = 2` (din 6) ke liye `need = 10`, `j = 3`, har ek 2 jodta hai. `i = 3` (din 10) ke liye `need = 14`, koi nahi, 0 jodo. `i = 4` ke liye range khaali hai. Total `4 + 2 + 2 = 8`. `≥` ki jagah `>` se `i = 0` ki search dono din 6 chhod kar `j = 3` par rukti, aur sirf 2 jodti.

Ab Example 2 (`5 5 5 8`, `d = 0`): `need = a[i]`. `i = 0` ke liye range 1..3 hai aur har din `≥ 5` hai, to `j = 1`, 3 jodo. `i = 1` ke liye `j = 2`, 2 jodo. `i = 2` ke liye `j = 3`, 1 jodo. `i = 3` ke liye range khaali, 0 jodo. Total 6. Kyunki search `i + 1` se shuru hoti hai, `d = 0` bas "`i` ke baad sab" deta hai.

> **Note:** Default `j = n` "koi partner nahi" ka jawab hai. Ye bina `if` ke `n - j = 0` bana deta hai. First-true template me default hamesha "wo value jiska matlab koi true nahi mila" hota hai, aur use aise chunna ki formula tab bhi chale, saaf tareeka hai.

**C++.**

```cpp
long long cnt = 0;
for (int i = 0; i < n; i++) {
    long long need = a[i] + d;
    int lo = i + 1, hi = n - 1, j = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= need) { j = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cnt += n - j;
}
```

`a` ek `vector<long long>` hai, to `a[i] + d` 64 bits me nikalta hai. `int` dinon ke saath `a[i] + d` `2^31 - 1` ke paar jaakar overflow ho sakta tha, jo C++ me undefined behaviour hai.

**Java.**

```java
long cnt = 0;
for (int i = 0; i < n; i++) {
    long need = a[i] + d;
    int lo = i + 1, hi = n - 1, j = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= need) { j = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cnt += n - j;
}
```

Java me `int` overflow crash nahi karta: wo ghoom kar wapas aata hai. `int cnt` ke saath, 2 · 10^5 students aur `d = 0` wale test ka jawab 19999900000 hai, aur `int` ek ghooma hua, galat number print karta hai. Isliye `cnt` shuru se `long` hai.

**Ye sahi kyun hai?** `i` fix karo. `i` ke baad ke din sorted hain, to `a[j] ≥ a[i] + d` wale `j > i` ka set ek suffix `j0, j0 + 1, ..., n - 1` hai (shayad khaali). `i + 1..n - 1` par first-true template theek `j0` lautata hai, ya suffix khaali ho to `n`. To `n - j` `i` ke bade index wale partners ki ginti hai. Har jodi `i < j` theek ek baar gini jaati hai, apne chhote index `i` ke neeche. Saare `i` par jodne se jawab milta hai.

**Two pointers bhi pass hote hain.** `i` badhne par `a[i] + d` badhta hai (ya same rehta hai), to pehla partner `j` kabhi left nahi jaata. Pichhle `i` se `j` rakho, dhyaan rakho ki `j ≥ i + 1`, aur jab tak `a[j] < a[i] + d` use right badhao. `j` kul milakar zyada se zyada `n` baar chalta hai, to input ke baad ye O(n) hai. Ye same jawab deta hai. Hum binary search use karte hain kyunki ye chapter usi ka hai, aur kyunki wo tab bhi chalti hai jab ginti sirf kuch `i` ke liye chahiye, sabke liye nahi.

Two-pointer version pseudocode me ye raha:

```
j = 1, cnt = 0
for i = 0 .. n - 1:
    if j < i + 1: j = i + 1
    while j < n and a[j] < a[i] + d: j += 1
    cnt += n - j
```

Example 1 (`1 2 4 4 7 9`, `d = 3`) par: `i = 0` ke liye `j` 1 se 2 tak chalta hai (din 4 pehla `≥ 4` hai), 4 jodo. `i = 1` ke liye `j` 2 se 4 tak chalta hai (din 7 pehla `≥ 5` hai), 2 jodo. `i = 2` aur `i = 3` ke liye `j` 4 par rukta hai, 2 aur 2 jodo. `i = 4` ke liye `j` 5 tak aur phir 6 tak chalta hai (koi `≥ 10` nahi), 0 jodo. `i = 5` ke liye `j` pehle se 6 hai, 0 jodo. Total 10, aur `j` kul sirf 6 baar chala. Line `if j < i + 1` `d = 0` par maayne rakhti hai: tab bhi `j` ko `i` ke baad rehna hai, aur iske bina pehla galat raasta wapas aa jaata hai.

**Doosri taraf se ginna.** Tum naye student `j` ko fix karke purane bhi gin sakte ho: `a[i] ≤ a[j] - d` wale `i < j`. `i = 0..j - 1` par wo test true, ..., true, false, ... hai, to last true `i` `i + 1` partners deta hai (ya koi true na ho to 0). Ye wahi ginti hai, doosre sire se dekhi hui. Ye apni samajh ki achhi jaanch hai: range phir "sirf sahi taraf ke indexes" hai, ab `0..j - 1`, aur `a[j] - d` negative ho sakta hai, jo theek hai kyunki tab koi qualify nahi karta.

**Library note.** C++ me `lower_bound(a.begin() + i + 1, a.end(), a[i] + d) - a.begin()` theek hamara `j` hai, aur Python me `bisect_left(a, a[i] + d, i + 1)`. Start argument par dhyaan do: uske bina pehla galat raasta milta hai. Dono yahan pass hote hain.

**Complexity ke dabbe.** Brute force O(n²) hai. Behtar kya ho sakta hai? O(n log n) ka matlab "ek sort, ya har element par ek binary search": list pehle se sorted hai, to har `i` par 1 binary search sahi baithti hai. O(n) ka matlab har kadam O(1) ke saath 1 pass: upar wale two pointers. O(n) se neeche nahi ja sakte, kyunki har din padhna hai.

## Code likho

Agar "partners ka suffix" wali tasveer saaf hai, to code chhota hai. Pehle sanity checks:

- Kya search `lo = i + 1` se shuru hoti hai, 0 se nahi?
- Kya test `a[mid] ≥ need` hai (`≥` ke saath), aur kya `need = a[i] + d` 64 bits me hai?
- Kya default `j = n` hai, taaki "koi partner nahi" 0 jode?
- Kya `cnt` 64-bit hai, aur kya har `i` ke liye `n - j` judta hai, aakhri wale bhi?
- Kya har `i` ke liye `lo`, `hi` aur `j` dobara set hote hain?
- Kya input tez padha jaata hai? 2 · 10^5 tak numbers hain.

**Input ke size ke baare me.** 10 digits tak ke 2 · 10^5 dinon wala test 2 MB se zyada hota, judge ki ijaazat se zyada, isliye sabse bade tests 1000 se chhote din, bahut dohraav ke saath, use karte hain. `int` ke jaal phir bhi test hote hain: un bade tests par ginti `2^31 - 1` ke paar jaati hai, aur `10^9` ke paas ke din aur `d = 10^9` wale tests par `a[i] + d` uske paar jaata hai.

**Overflow kaisa dikhta hai.** Jis test me saare 2 · 10^5 students ek hi din aaye aur `d = 0` hai, uska jawab 19999900000 hai. `int cnt` wala Java hal iski jagah -1474936480 print karta hai: asli value minus 5 guna 2^32. Kuch crash nahi hota aur koi warning nahi aati. Har akela kadam `cnt += n - j` 2 · 10^5 se kam jodta hai, to koi ek kadam khatarnaak nahi lagta; aise 2 · 10^5 kadamon ka jod limit paar karta hai. Counter aam taur par aise hi overflow hota hai, aur isiliye har counter ke liye poochho "total kitna bada ho sakta hai?", sirf padhi hui values ke liye nahi.

**Brute force ke saath test karo.** 10 dinon tak ki random sorted lists, chhoti range ki values (taaki dohraav aur theek gaps aam hon), aur 0 se faasle plus 1 tak `d` ke saath stress test strict `>` wala bug turant pakadta hai aur poori list wali search jaise hi `d = 0` aaye. Dhyaan rakho ki `d = 0` jaan-boojh kar mix me ho.

[[code-tabs]]

C++, Java aur Python code kadam-kadam milte hain: din padho, phir har `i` ke liye `need` nikalo, `i + 1..n - 1` par first true chalao, aur `n - j` jodo. C version `scanf` ke saath wahi hai. JavaScript numbers lagbhag `9 · 10^15` tak ke poore numbers exact rakhte hain, to lagbhag `2 · 10^10` ki ginti ke liye plain number surakshit hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum har student ke liye target din `need`, search ko mila pehla partner `j`, aur chalti ginti dekhte hain.

[[visual:mentor-gap-dry-run]]

Searches `j = 2, 4, 4, 4, 6, 6` par rukti hain, to students `4, 2, 2, 2, 0, 0` jodte hain aur ginti 10 hai.

**Time complexity:** `n` me se har student ke liye O(log n) steps ki 1 binary search, to O(n log n). `n = 2 · 10^5` ke liye ye lagbhag `3.6 · 10^6` search steps hain, jabki brute force ke `2 · 10^10` checks. Two pointers ise O(n) par le aate hain.

**Space complexity:** dinon ke liye O(n). Counter aur search ke variables O(1) hain.

Dilchasp observations:

- **`j` par monotone test "`j` gino" ko "pehla `j` dhundho" me badal deta hai.** Suffix ginne ke liye sirf uski shuruaat chahiye.
- **First true ka default asli kaam karta hai.** `j = n` usi formula se "koi partner nahi" ko 0 banata hai.
- **`d = 0` bhes badal kar ek alag problem hai.** Wo bas `n(n - 1) / 2` hai, aur wahi ek input hai jahan galat search range dikhti hai.
- **Same din, same partners.** Ek hi din aaye students ko same `j` milta hai, aur yahi two pointers ko bhi mumkin banata hai.
- **Jawab input se bahut bada hai.** 2 · 10^5 chhote numbers `2 · 10^10` ke paas ka jawab de sakte hain.

Humne kaise test kiya:

- Brute force ne, har jodi check karke, har chhota test check kiya.
- Dohraaye aur alag dinon ke saath `d = 0` 0 se shuru hone wali search pakadta hai.
- Theek `d` ke barabar gaps (din 0, 7, 14, ... aur `d = 7`) `≥` ki jagah `>` pakadte hain.
- Poore faasle se bada `d` jawab 0 aur default `j = n` check karta hai.
- `10^9` ke paas ke din `d = 10^9` ke saath `a[i] + d` ko `2^31 - 1` ke paar le jaate hain.
- `d = 0` ke saath 2 · 10^5 students 19999900000 jodiyan dete hain, jo `int` counter pakadta hai.
- Bade tests ke 2 · 10^5 students double loop pakadte hain.

Aam galtiyan:

- Pehla partner poori list me dhundhna, sirf `i` ke baad nahi.
- `≥` ki jagah `>` use karna.
- Ginti, ya `a[i] + d`, ko 32-bit `int` me rakhna.
- Jab search pehle se `i` ke baad shuru hoti hai, tab "`i` chhodne ke liye" `n - j - 1` ya `n - 1 - j` jodna.
- O(n²) double loop.

Is chapter ke related problems: `kth-missing-token` (har index se nikali value par first true, 64-bit numbers ke saath), `farthest-stop-on-pass` (query ke apne index se shuru hone wali range par last true) aur `register-span-between-names` (dohraav wali sorted list par 2 bounds, ginti me badle hue).

Interview follow-ups:

- **Agar list sorted na ho to?** Pehle sort karo. Jodiyan `|a[i] - a[j]| ≥ d` wale students ki bina kram ki jodiyan hain, to kram jawab nahi badalta. O(n log n).
- **Agar zyada se zyada `d` gap wali jodiyan chahiye to?** Har `i` ke liye `a[j] ≤ a[i] + d` wale `j > i` gino (last true), ya saari jodiyan minus kam se kam `d + 1` gap wali jodiyan.
- **Agar `d1` aur `d2` ke beech gap wali jodiyan chahiye to?** "Kam se kam `d1`" minus "kam se kam `d2 + 1`" gino.
- **Agar bahut se sawaal hon, har ek ka apna `d`?** Har sawaal ek naya pass hai: two pointers se O(n) ya searches se O(n log n), to `q` sawaal O(q · n) lete hain. Sawaalon ko `d` se sort karo to bhi kuch share nahi hota, kyunki har `i` apna `j` chalata hai. Isse tez jaane ke liye is chapter se bhaari auzaar chahiye, to pehle limits poochho.
- **Agar har student sirf 1 jodi me ho sake, aur hume zyada se zyada jodiyan chahiye to?** Ye greedy matching problem hai, ginti nahi: two-pointers chapter me ye `stall-pairs-far-apart` ke roop me hai.

**Revision card:** har `i` ke liye: `need = a[i] + d` (64-bit); `j` = `i + 1..n - 1` par `a[j] ≥ need` ka first true, default `n`; `cnt += n - j` (64-bit); O(n log n); two pointers bhi O(n) me pass hote hain; kabhi 0 se mat dhundho, kabhi `>` mat lo.

**Jab `j` par koi test pehle false aur phir true ho, to true wale 1-1 karke kabhi mat gino: dhundho wo kahan shuru hote hain, aur ginti baaki hisse ki lambai hai.**
