## Samasya

**`n` students ki heights `h[1..n]` (repeat ho sakti hain) aur block ki oonchai `k ≥ 0` di hai. Students ke aise pairs `i < j` gino jinki heights me theek `k` ka farak ho: `|h[i] - h[j]| = k`.**

```
Input:
8 2
152 150 156 149 154 152 150 158

Output:
8
```

Sort karne par heights `149, 150, 150, 152, 152, 154, 156, 158` hain. Theek 2 ke farak wale pairs ye hain: 150 ke 2 students me se har ek 152 ke 2 students me se har ek ke saath (4 pairs), 152 ke 2 students me se har ek 154 wale student ke saath (2 pairs), 154 aur 156 (1 pair) aur 156 aur 158 (1 pair). Kul `4 + 2 + 1 + 1 = 8`.

## Samasya samjho

Turant code par mat koodo. Repeats wale counting problem me chhote jaal chhupe hote hain, aur dhyaan se padhne par wo galat jawab ki keemat chukane se pehle mil jaate hain. Chalo statement ko uske key hisson me todte hain.

- **Hum students ke pairs ginte hain, heights ke pairs nahi.** Student 3 aur student 5 ek pair hain; unki heights bas unse jude numbers hain. Agar 2 students 150 cm ke hain aur 2 students 152 cm ke, to 4 alag pairs hain, 1 nahi. **Ye statement ka sabse zaroori vaakya hai.**
- **`i < j`.** Har pair ek hi baar gina jaata hai. Pair (student 2, student 7) wahi hai jo (student 7, student 2).
- **`|h[i] - h[j]| = k`, theek utna.** `k + 1` ka farak nahi ginta, aur `k - 1` ka bhi nahi. Absolute value ka matlab hai ki 2 me se kaun lamba hai, isse fark nahi padta.
- **`k` 0 ho sakta hai.** Tab pair ko same height ke 2 students chahiye. Koi student khud ke saath pair nahi banta, to 150 height ka 1 student 0 pairs deta hai, 2 students 1 pair, 3 students 3 pairs.
- **Heights kisi order me nahi aatin.** Hamare liye kuch bhi sorted nahi hai.

> **Note:** Interview me sabse pehle poochho "hum index pairs gin rahe hain ya value pairs?". Repeats ke saath 2 jawab alag numbers hain, aur dono theek lagte hain. Interviewer khush hoga ki tumne poochha.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and h[1..n] -> count the pairs -> print 1 number
```

### Input ke sawaal

- Kitne students? **1 se 2 · 10^5 tak.** 1 student par jawab 0 hai.
- Kitne lambe? **1 se 10^9 tak.** Sab positive, aur heights repeat ho sakti hain.
- `k` kitna bada? **0 se 10^9 tak.** `k = 0` allowed hai aur niyam thoda badalta hai, jaisa hum dekhenge.
- Kya heights sorted hain? **Nahi.** Hum khud sort kar sakte hain, kyunki jawab order par nahi tikta: pair pair hai, chahe 2 students input me kahin bhi khade hon.

### Output ke sawaal

- Kya print hota hai? **1 integer, ginti.** Ye 0 ho sakti hai.
- Ye kitni badi ho sakti hai? `n` students ke pairs ki ginti `n · (n - 1) / 2` hai. `n = 2 · 10^5` par, sabki height same aur `k = 0` ho, to har pair ginta hai: `2 · 10^5 · 199999 / 2 = 19999900000`, lagbhag `2 · 10^10`. **Ye 32-bit `int` me nahi aata**, jo `2,147,483,647` par ruk jaata hai. Ginti ko C++ me `long long` aur Java me `long` chahiye.
- Kya `h[i] + k` overflow ho sakta hai? Ye `10^9 + 10^9 = 2 · 10^9` tak ja sakta hai, `int` ki limit se thoda upar. Hum heights bhi 64 bits me rakhte hain, to jod surakshit hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se hal karte hain.

**Example 1:** Sample 1, `k = 2`, heights `152 150 156 149 154 152 150 158` → `8`.

**Kyun ye example?** Isme pair ki dono taraf repeats hain (150 ke 2, 152 ke 2), ek chain hai jisme ek height 2 alag matches me hai (152 dono 150 aur 154 se match karta hai), aur ek student hai jiska koi partner nahi (149, kyunki koi 151 ka nahi). Ye itna chhota hai ki har pair dimaag me check ho sake.

**Example 2:** Sample 2, `k = 0`, heights `160 155 160 160 155 170` → `4`.

**Kyun ye example?** Ye special case hai. `k = 0` par student ka partner same height ka koi hai. 160 ke 3 students 3 pairs banate hain, 9 nahi aur 6 nahi.

**Example 3:** Sample 3, `k = 10`, heights `150 151 152` → `0`.

**Kyun ye example?** Koi pair chalta hi nahi. Hal ko 0 print karna chahiye, crash nahi aur khaali output nahi.

**Example 4:** `k = 2`, heights `1 3 3 5 5 5` → `8`.

**Kyun ye example?** Ye ek chain 1, 3, 5 hai jisme repeats badhte jaate hain. 1 har 3 ke saath pair banata hai (2 pairs), har 3 har 5 ke saath (`2 · 3 = 6` pairs). Ye dikhata hai ki ek height ek match me lamba partner aur agle me chhota partner ho sakti hai.

Chalo student 1 se shuru karte hain aur Example 1 haath se, pair by pair, gin lete hain, `h = 152 150 156 149 154 152 150 158`:

- Student 1 (152): 150 (student 2) ke saath → `|152 - 150| = 2` ✓; 156 ke saath → 4; 149 ke saath → 3; 154 (student 5) ke saath → 2 ✓; 152 ke saath → 0; 150 (student 7) ke saath → 2 ✓; 158 ke saath → 6. **3 pairs.**
- Student 2 (150): 156 ke saath → 6; 149 → 1; 154 → 4; 152 (student 6) → 2 ✓; 150 → 0; 158 → 8. **1 pair.**
- Student 3 (156): 149 ke saath → 7; 154 → 2 ✓; 152 → 4; 150 → 6; 158 → 2 ✓. **2 pairs.**
- Student 4 (149): 154 ke saath → 5; 152 → 3; 150 → 1; 158 → 9. **0 pairs.**
- Student 5 (154): 152 (student 6) ke saath → 2 ✓; 150 → 4; 158 → 4. **1 pair.**
- Student 6 (152): 150 (student 7) ke saath → 2 ✓; 158 → 6. **1 pair.**
- Student 7 (150): 158 ke saath → 8. **0 pairs.**

Kul `3 + 1 + 2 + 0 + 1 + 1 + 0 = 8` hai. 8 students ke liye humne `7 + 6 + 5 + 4 + 3 + 2 + 1 = 28` pairs check kiye.

Observations:

- **Order maayne nahi rakhta.** Jawab is baare me hai ki kaun si heights hain aur kitni baar, is baare me nahi ki wo kahan khadi hain. To sort karna muft hai.
- **Sirf heights aur unki ginti maayne rakhti hai.** Agar 150 2 baar aata hai aur 152 2 baar, to unke beech pairs `2 · 2 = 4` hain, chahe wo students koi bhi hon.
- **Height `x` ke partners ki height `x + k` (ya `x - k`) hai.** Agar har `x` ke liye sirf "lamba partner" `x + k` gine, to har pair theek ek baar ginta hai, apne chhote student se. Isi tarah indexes soche bina `i < j` ka niyam nibhta hai.
- **`k = 0` is niyam ko tod deta hai.** `x` ka "lamba partner" khud `x` hai, to wahi student apna partner gina jaayega, aur har pair dono taraf se milega.

### Brute force

Upar ki haath wali ginti hi brute force hai: har pair aazmao.

```
count = 0
for i = 1 .. n:
    for j = i + 1 .. n:
        if |h[i] - h[j]| == k: count += 1
print count
```

Ye saaf sahi hai, `k = 0` ke saath bhi: `j` `i + 1` se shuru hota hai, to koi student khud ke saath pair nahi banta, aur har pair ek baar dikhta hai.

Ye kitna dheema hai? Ye `n · (n - 1) / 2` pairs check karta hai. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` checks hain. 10^9 simple checks per second par bhi ye 20 seconds hai, 1 second ki limit ke saamne; hamara C++ version bade tests par lagbhag 15 seconds leta hai. Chhote tests ke liye ye achha checker hai, isse zyada kuch nahi.

Barbaadi kahan hai? Student 1 (152) ke liye humne har doosre student se compare kiya, jabki sirf 150 aur 154 height wale students hi kabhi match kar sakte the. Agar heights sorted hotin, to wo students ek block me ek doosre ke paas baithe hote. Baaki ko dekhne ki zaroorat hi nahi.

### Optimal

**Step 1: sort karo.** Sort `O(n log n)` leta hai aur jawab nahi badalta.

**Step 2: barabar heights ko runs me group karo.** Sort ke baad barabar heights saath baithti hain. Hum har block ko ek pair (height, kitne) me dabaate hain: `vals[t]` aur `cnts[t]`. Example 1 ke liye:

| t | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| vals[t] | 149 | 150 | 152 | 154 | 156 | 158 |
| cnts[t] | 1 | 2 | 2 | 1 | 1 | 1 |

Ab har height `vals` me ek baar hai, aur `vals` strictly badhta hai.

**Step 3, `k > 0`: ek hi disha me chalne wale 2 pointers.** Har run `i` ke liye hume wo run chahiye jiski height `vals[i] + k` ho. Us target ko `want` kaho. Jaise `i` daayein jaata hai, `vals[i]` badhta hai, to `want` bhi badhta hai. To `vals` me `want` ki jagah bhi sirf daayein khisak sakti hai. Yahi chaabi hai: hum ek doosra pointer `j` rakhte hain jo kabhi peeche nahi jaata.

```
j = 0
for i = 0 .. m - 1:
    want = vals[i] + k
    while j < m and vals[j] < want: j += 1
    if j < m and vals[j] == want: ans += cnts[i] * cnts[j]
```

`while` ke baad `j` pehla run hai jiski height `≥ want` hai. Agar wo height theek `want` hai, to run `i` ka har student run `j` ke har student ke saath pair banata hai: `cnts[i] · cnts[j]` pairs. Agar wo badi hai, to kisi ki height `want` nahi, aur run `i` kuch nahi jodta.

**Step 3, `k = 0`: har run se 2 chuno.** Same height ke `c` students ke run me `c · (c - 1) / 2` pairs hain: `c` students me se har ek baaki `c - 1` me se ek chunta hai, aur har pair do baar chuna jaata hai. `c = 3` par ye 3 pairs hain, `c = 1` par 0.

Chalo upar ki table ke saath Example 1 chalaate hain, `k = 2`:

- `i = 0` (149): `want = 151`. `j` 149 aur 150 ko paar karke run 2 (152) par rukta hai. 152 ≠ 151, 0 jodo. **ans = 0.**
- `i = 1` (150): `want = 152`. `j` pehle se run 2 par hai, aur 152 `< 152` nahi, to wo wahin rehta hai. Match: `2 · 2 = 4` jodo. **ans = 4.**
- `i = 2` (152): `want = 154`. `j` run 3 (154) par jaata hai. Match: `2 · 1 = 2` jodo. **ans = 6.**
- `i = 3` (154): `want = 156`. `j` run 4 par jaata hai. Match: `1 · 1 = 1` jodo. **ans = 7.**
- `i = 4` (156): `want = 158`. `j` run 5 par jaata hai. Match: 1 jodo. **ans = 8.**
- `i = 5` (158): `want = 160`. `j` ant ke paar jaata hai, `j = 6 = m`. 0 jodo. **ans = 8.**

Jawab 8 hai, jaise haath se. Dekho `j` kitna kam chala: 6 runs ke liye kul 6 kadam.

Example 4 bhi chalaane layak hai, kyunki uske matches ek chain banate hain. Heights `1 3 3 5 5 5` `k = 2` ke saath runs `1 ×1`, `3 ×2`, `5 ×3` dete hain.

- `i = 0` (1): `want = 3`. `j` run 0 se run 1 (3) par jaata hai. Match: `1 · 2 = 2` jodo. **ans = 2.**
- `i = 1` (3): `want = 5`. `j` run 2 (5) par jaata hai. Match: `2 · 3 = 6` jodo. **ans = 8.**
- `i = 2` (5): `want = 7`. `j` ant ke paar jaata hai. 0 jodo. **ans = 8.**

Run 1 (3 wale 2 students) pehle match me lamba partner hai aur doosre me chhota partner. Dono matches milte hain, har ek apni chhoti taraf se, aur 5 wale 3 students kabhi chhoti taraf nahi bante kyunki koi 7 cm ka nahi. Aur Example 2 `k = 0` branch ke saath: runs `155 ×2`, `160 ×3`, `170 ×1` `1 + 3 + 0 = 4` jodte hain.

**Koi pair kyun nahi chhootta?** Koi bhi sahi pair lo, height `x` ka chhota student aur height `x + k` ka lamba. Height `x` koi run `i` hai, aur `x + k` koi run `t > i`. Jab loop run `i` par hai, `while` `j` ko pehle us run par rokta hai jiski height `≥ x + k` hai, jo khud run `t` hai, bashart `j` pehle se `t` ke paar na ho. Kya ho sakta hai? `j` ne sirf wo runs paar kiye jinki height `< want` thi, kisi pehle `i'` ke liye, aur pehla `want` hai `vals[i'] + k < vals[i] + k = x + k`. To `j` ne kabhi height `x + k` wala run paar nahi kiya. Match milta hai, aur wo saare `cnts[i] · cnts[t]` student pairs ek saath jodta hai. **Aur koi pair do baar nahi ginta**, kyunki pair hamesha sirf apni chhoti height se gina jaata hai, jo 1 run hai.

**`k = 0` ko apna niyam kyun chahiye?** Wahi loop `k = 0` ke saath Example 2 par chalao, runs `155 ×2`, `160 ×3`, `170 ×1`. `i = 0` par `want = 155`, `j` run 0 par rehta hai, khud ke saath ek "match": `2 · 2 = 4` jodo. Phir `3 · 3 = 9` aur `1 · 1 = 1`: kul 14, 4 ki jagah. 155 ke run ka 4 ginta hai (A, A), (A, B), (B, A), (B, B): 2 students khud ke saath, aur asli pair do baar. **Seekh: jab partner usi group se aa sakta hai, formula `a · b` se `c · (c - 1) / 2` ban jaata hai.**

**Pehle ek galat raasta.** Runs chhod kar set use karne ka mann karta hai: "har alag height `x` ke liye, agar `x + k` set me hai, to 1 gino". Example 1 par ye 150-152, 152-154, 154-156 aur 156-158 dhoondhta hai aur 4 print karta hai. **Lekin ye galat jawab hai!** Jawab 8 hai. Set bhool jaata hai ki kitne students ek height share karte hain. **Seekh: jab sawaal logon ko ginta hai, har value ki ginti rakho, sirf value nahi.**

**Ek doosra galat raasta.** Pair-sum lesson me pointers dono ends se the: `l` sabse chhote par, `r` sabse lambe par, aur `h[r] - h[l]` ko `k` se compare karke ek ko khiskao. Chalo sorted Example 1 par aazmaate hain, `149 150 150 152 152 154 156 158`: `158 - 149 = 9 > 2`, to khiskao... kaunsa? `r` ko baayein khiskaane se farak chhota hota hai, par `l` ko daayein khiskaane se bhi. Dono moves farak ko chhota karte hain, to comparison nahi batata ki kaunsa surakshit hai. Sum me 2 moves ulti dishaon me kheenchte hain; difference me ek hi disha me. **Seekh: difference ke liye dono pointers shuru me rakho aur ek hi disha me chalao; sum ke liye unhe ulte ends se shuru karo.**

**Complexity ke dabbe.** Brute force `O(n^2)` hai. Sorting `O(n log n)` deti hai. Uske baad 2 pointers `O(n)` hain: `i` `m` baar chalta hai, `j` kul milakar zyada se zyada `m` baar, kyunki wo kabhi peeche nahi jaata. Counts ka hash map bhi padhne ke baad `O(n)` dega: har height `x` ke liye `x + k` dhoondho. Wo bhi achha hal hai. Hum 2 pointers use karte hain kyunki ye chapter unhi ke baare me hai, aur kyunki sorted runs `k = 0` case aur proof ko dekhna aasaan bana dete hain.

> **Note:** `while` loop `for` loop ke andar baitha hai, par kul kaam `m · m` nahi hai. Loops ki jagah `j` ke kadam gino: wo 0 se shuru hota hai, sirf badhta hai, aur `m` par rukta hai. To saare `while` kadam milakar zyada se zyada `m` hain. Ye "amortised" ginti har same-direction 2-pointer proof ka dil hai.

## Code likho

Idea saaf hai, to code chhota hai. Pehle sanity checks:

- Kya runs banane se pehle heights sorted hain?
- Kya har run (height, count) 1 pass me banta hai, height repeat hone par aakhri run me jodkar?
- Kya `k = 0` `c · (c - 1) / 2` ke saath apni branch leta hai?
- `k > 0` ke liye, kya `j` ek hi baar 0 se shuru hota hai, `for` loop ke bahar, aur kabhi reset nahi hota?
- Kya `while` ki condition `j < m && vals[j] < want` hai, bound pehle, taaki `vals[j]` kabhi ant ke paar na padha jaaye?
- Kya `ans`, counts aur `want` 64-bit hain?

**C++.**

```cpp
sort(h.begin(), h.end());
vector<long long> vals, cnts;
for (long long x : h) {
    if (!vals.empty() && vals.back() == x) cnts.back()++;
    else { vals.push_back(x); cnts.push_back(1); }
}
int m = vals.size();
long long ans = 0;
if (k == 0) {
    for (long long c : cnts) ans += c * (c - 1) / 2;
} else {
    int j = 0;
    for (int i = 0; i < m; i++) {
        long long want = vals[i] + k;
        while (j < m && vals[j] < want) j++;
        long long here = (j < m && vals[j] == want) ? cnts[j] : 0;
        ans += cnts[i] * here;
    }
}
```

`cnts` jaan-boojhkar `long long` hai: `cnts[i] * here` 2 counts ko guna karta hai jo dono `10^5` tak ho sakte hain, aur guna `10^10` `ans` me judne se pehle hi `int` ko overflow kar dega.

**Java.**

```java
Arrays.sort(h);
long[] vals = new long[n], cnts = new long[n];
int m = 0;
for (long x : h) {
    if (m > 0 && vals[m - 1] == x) cnts[m - 1]++;
    else { vals[m] = x; cnts[m] = 1; m++; }
}
long ans = 0;
if (k == 0) {
    for (int t = 0; t < m; t++) ans += cnts[t] * (cnts[t] - 1) / 2;
} else {
    int j = 0;
    for (int i = 0; i < m; i++) {
        long want = vals[i] + k;
        while (j < m && vals[j] < want) j++;
        long here = (j < m && vals[j] == want) ? cnts[j] : 0;
        ans += cnts[i] * here;
    }
}
```

`h` ek `long[]` hai, to `Arrays.sort` primitives ko wahin, tezi se sort karta hai. Java me arrays `vals` aur `cnts` `n` runs ki jagah ke saath bante hain, aur `m` batata hai kitne use hue. `int` ginti overflow par crash nahi karegi: wo chupchaap ghoom jaayegi aur galat, aksar negative, number print karegi.

**Input ke size ke baare me.** Sabse bade tests me 2 · 10^5 heights hain, lagbhag 800 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath). Output 1 number hai, to yahan print karne ka koi kharcha nahi. Har version me sort sabse dheema hissa hai, aur 2 · 10^5 numbers par wo kuch milliseconds leta hai.

**Ise brute force se jaancho.** Ek chhota stress script `n` 10 tak aur heights 1 se 6 tak ke random inputs banata hai, taaki repeats aur matches aam hon, aur har ek par tez program ko brute force se compare karta hai. Chhoti heights zaroori hain: 10^9 tak ki heights ke saath random test me lagbhag kabhi 2 barabar heights nahi hotin, aur repeats aur `k = 0` wale bugs chhup jaate. Aisa loop "alag heights" bug aur `c · c` bug kuch hi koshishon me pakad leta hai. Ye `int` overflow nahi pakdega, kyunki chhote tests ki ginti chhoti hoti hai; uske liye jaan-boojhkar bahut si barabar heights wala test chahiye, isiliye hidden tests me same height ke 2 · 10^5 students wala ek test hai.

[[code-tabs]]

5 programs same steps karte hain. C version `qsort` se sort karta hai, ek comparator ke saath jo `(x > y) - (x < y)` lautata hai; comparator me `x - y` likhna door-door ki 64-bit values ke liye overflow karega. JavaScript version ek `Float64Array` sort karta hai, jo numbers ko value se sort karta hai (saade array ka `sort()` unhe strings ki tarah compare karega, 1000 ko 999 se pehle rakhkar). Uski ginti `2^53` se neeche rehti hai, to saada number use theek rakhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum pointer `i` ko runs par chalte, pointer `j` ko height `vals[i] + 2` tak dheere aage badhte, aur ginti ko badhte dekhte hain.

[[visual:pair-difference-dry-run]]

Ginti `0, 4, 6, 7, 8, 8` jaati hai, aur `j` kul milakar sirf ek baar run 0 se run 6 tak chalta hai.

**Time complexity:** sort ke liye `O(n log n)`, runs ke liye `O(n)` aur 2 pointers ke liye `O(m) ≤ O(n)`, to kul `O(n log n)`. `n = 2 · 10^5` ke liye ye kuch million steps hain, brute force ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** heights aur runs ke liye `O(n)`.

Dilchasp observations:

- **Sum ya difference tay karta hai ki pointers kahan se shuru hon.** Pair sum: ulte ends, ek doosre ki taraf. Pair difference: dono shuru me, ek hi disha me.
- **Runs repeats ko guna me badal dete hain.** Students ko ek-ek karke jodne ki jagah hum groups jodte hain: ek saath `cnts[i] · cnts[j]`.
- **Chhote student se ginna har pair ek baar ginta hai.** Indexes ke bina `i < j` nibhaane ka sasta tareeka.
- **`k = 0` alag shakal hai.** 1 group ke andar pairs, `c · (c - 1) / 2`, 2 groups ke beech pairs `a · b` nahi.
- **Ginti `n^2` ki tarah badhti hai.** Input ke numbers chhote hon tab bhi jawab ko 64 bits chahiye ho sakte hain.
- **Sort ke baad pointer kabhi peeche nahi jaata.** Jab target `want` sirf badhta hai, to uski jagah bhi sirf aage khisakti hai. Ye 1 line ka argument hi `O(n^2)` ko `O(n)` me badalta hai, aur isi chapter ke kai problems me wapas aata hai: merge, sabse chhota gap, ya window.

Humne ise kaise jaancha:

- Brute force ne, saare pairs check karke, har chhota test jaancha.
- Samples aur repeats wale random tests alag heights ginne ko pakadte hain.
- `k = 0` wale tests, saari heights barabar wale bhi, `c · c` aur student ko khud se jodne ko pakadte hain.
- Sirf 2 heights wale 2 · 10^5 students, aur `k = 0` ke saath saari barabar heights, ginti ko lagbhag `10^10` aur `2 · 10^10` tak le jaate hain, jo `int` ginti ko pakadta hai.
- `k = 10^9` aur sabse bada farak `10^9 - 1` bounds aur `2 · 10^9` ke paas `vals[i] + k` ko jaanchte hain.
- 2 · 10^5 students saare pairs par `O(n^2)` loop ko pakadte hain.

Aam galtiyan:

- Students ke pairs ki jagah heights ke pairs ginna.
- `k = 0` ke liye `c · (c - 1) / 2` ki jagah `c · c` ya `c · c / 2` use karna.
- Har `i` ke liye `j` ko 0 (ya `i`) par reset karna, jo bahut si alag heights par `O(n^2)` waapas le aata hai.
- `j < m` check karne se pehle `vals[j]` padhna.
- Ginti, ya 2 counts ka guna, 32-bit `int` me rakhna.

Is chapter ke related problems: `budget-pair-count-sorted` (budget ke andar sum wale pairs gino, dono ends se pointers), `closest-pair-to-target` (target ke sabse kareeb pair sum) aur `smallest-gap-two-lists` (2 sorted lists ke beech sabse chhota farak, 2 sequences par pointers).

Interview follow-ups:

- **Agar sawaal "farak zyada se zyada `k`" ho?** Tab har `i` ke liye `[vals[i], vals[i] + k]` ki saari heights ginti hain. Ek window rakho: `j` tab tak chalta hai jab tak `h[j] - h[i] ≤ k`, aur har student par `j - i - 1` jodo. Phir bhi `O(n log n)`.
- **Agar sort karna mana ho (order kahin aur zaroori hai)?** Height se count tak hash map use karo. `k > 0` ke liye alag `x` par `cnt[x] · cnt[x + k]` jodo; `k = 0` ke liye `c · (c - 1) / 2`. Expected `O(n)`.
- **Agar pairs ki list chahiye, ginti nahi?** Output me khud `2 · 10^10` lines ho sakti hain, to pehle limits poochho. Phir 2 runs par chalo aur har combination print karo.
- **Agar `k` negative ho sakta hai?** `|h[i] - h[j]|` kabhi negative nahi hota, to jawab 0 hai. Ye bolo aur loop se pehle sambhaalo.
- **Agar 2 alag blocks hon, `k1` aur `k2` cm ke?** Har block ke liye wahi ginti alag se karo aur jodo, bashart `k1 ≠ k2`; agar dono barabar hain, to ek pair do baar gina jaayega, to use ek hi baar gino. Ye sawaal dikhata hai ki tumne "har pair ek baar" ka niyam sach me samjha hai.
- **Agar heights ek-ek karke aayen aur har ek ke baad jawab chahiye?** Counts ka hash map rakho; nayi height `x` khud judne se pehle `cnt[x - k] + cnt[x + k]` naye pairs jodti hai (ya `k = 0` par `cnt[x]`).

**Revision card:** sort; runs (height, count); `k > 0`: same-direction pointers, `j` sirf aage `vals[i] + k` tak, `cnts[i] · cnts[j]` jodo; `k = 0`: har run par `c · (c - 1) / 2`; 64-bit ginti; `O(n log n)`.

**Pair difference ke liye dono pointers ek hi end se shuru karo aur doosre ko sirf aage chalne do; repeats ke liye groups gino, log ek-ek karke nahi.**
