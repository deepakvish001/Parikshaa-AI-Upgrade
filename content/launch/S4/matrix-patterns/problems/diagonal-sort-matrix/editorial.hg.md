## Samasya

**`n` by `m` ki book numbers wali deewar di hai. Har slant (cubbies ki line jo neeche aur right jaati hai, jahan `i - j` fixed hai) ko uske upar wale sire se neeche wale sire tak increasing order me sort karo, aur deewar print karo.**

```
Input:
3 4
9 4 7 2
6 8 1 5
3 5 2 6

Output:
2 1 5 2
5 8 4 7
3 6 9 6
```

Main slant me `9, 8, 2` hain aur wo `2, 8, 9` ban jaata hai. Row 1, column 2 se shuru hone wale slant me `4, 1, 6` hain aur wo `1, 4, 6` ban jaata hai. Slant `7, 5` ban jaata hai `5, 7`, slant `6, 5` ban jaata hai `5, 6`, aur 2 kone wale slants me se har ek me 1 kitaab hai, isliye wo waise hi rehte hain.

## Samasya samjho

Turant code par mat koodo. Poori problem ek hi sawaal ke baare me hai: **kaunsi cubbies ek saath hain?** Ye saaf ho jaaye, to baaki bas "ek list sort karo" hai, jo har language hamare liye kar deti hai.

Slant har step par 1 row neeche aur 1 column right jaata hai. To slant par `i` 1 badhta hai aur `j` bhi 1 badhta hai, aur unka fark `i - j` kabhi nahi badalta. Wahi fark slant ka naam hai. Ye raha Sample 1, har cubby me `i - j` likha hua (rows aur columns 0 se gine, jaise code me):

| i - j | col 0 | col 1 | col 2 | col 3 |
|---|---|---|---|---|
| row 0 | 0 | -1 | -2 | -3 |
| row 1 | 1 | 0 | -1 | -2 |
| row 2 | 2 | 1 | 0 | -1 |

Saare 0 milkar main slant banate hain, saare -1 uske theek upar wala slant, aur aise hi aage. Values top-right kone me `-(m - 1)` se bottom-left kone me `n - 1` tak jaati hain, isliye `n + m - 1` slants hain. Sample 1 ke liye ye `3 + 4 - 1 = 6` slants hain.

Doosri disha, neeche aur **left** ki taraf, `i + j` ko fixed rakhti hai. Un lines ko anti-diagonals kehte hain. Is problem me yahi classic gadbad hai, kyunki kaagaz par dono tarah ki lines "diagonal" jaisi dikhti hain.

> **Note:** Interview me koi bhi code likhne se pehle bol kar batao ki kaunsa diagonal matlab hai: "top-left se bottom-right, to `i - j` constant hai". Is problem ke aadhe galat jawab sahi numbers ko galat lines par sort karte hain.

Solution ka shape, use jaanne se pehle hi:

```
read n, m and the wall -> for every slant: take its numbers, sort them, put them back -> print the wall
```

### Input ke baare me sawaal

- Deewar kitni badi hai? **Kul milakar zyada se zyada `2 · 10^5` cubbies,** `n · m ≤ 2 · 10^5` ke saath. Koi bhi side `2 · 10^5` tak lambi ho sakti hai, jab doosri side 1 ho.
- Ek number kitna bada hai? **1 se `10^6` tak.** Ye `int` me aaram se aata hai, aur kuch bhi joda nahi jaata, isliye overflow ho hi nahi sakta.
- Kya numbers repeat ho sakte hain? **Haan,** ek hi slant par bhi. Sort ke baad barabar numbers bas aaspaas baith jaate hain.
- Kya deewar ek hi row ya ek hi column ki ho sakti hai? **Haan.** Tab har slant me 1 cubby hai aur kuch nahi hilta.

### Output ke baare me sawaal

- Kya print hota hai? **Poori deewar, `m` numbers ki `n` lines,** input jaise hi layout me.
- Kya jawab unique hai? **Haan.** Ek list ka sirf 1 sorted order hota hai (barabar numbers barabar hain, isliye unhe badalne se kuch dikhne wala nahi badalta).
- Kya koi kitaab apna slant chhodti hai? **Kabhi nahi.** Har slant par numbers ka multiset same rehta hai; sirf slant par unka order badalta hai.

Ab hum kaam jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch deewarein haath se sort karte hain.

**Example 1:** Sample 1, 3 by 4 ki deewar `9 4 7 2 / 6 8 1 5 / 3 5 2 6` → `2 1 5 2 / 5 8 4 7 / 3 6 9 6`.

**Kyun ye example?** Isme 1 se 3 tak har lambai ke slants hain, aur dono tarah ke starts: left column se shuru hone wale slants (`i - j ≥ 0`) aur top row se shuru hone wale slants (`i - j < 0`). Jo solution ek tarah ka start bhool jaata hai wo yahan fail hota hai.

**Example 2:** 1 by 5 ki deewar `5 3 9 1 4` → `5 3 9 1 4`.

**Kyun ye example?** 1 row me agli cubby `(i + 1, j + 1)` kabhi hoti hi nahi, isliye har slant me 1 cubby hai. Output input ke barabar hai. Jo "rows sort karo" sochta hai wo `1 3 4 5 9` print karega, jo galat hai.

**Example 3:** 4 by 2 ki deewar `7 7 / 3 1 / 6 9 / 8 2` → `1 7 / 3 7 / 2 9 / 8 6`.

**Kyun ye example?** Ye lambi, patli deewar hai, isliye zyadatar slants left column se shuru hote hain. Isme number 7 wali 2 kitaabein hain jo tie jaisi lagti hain par alag slants par hain (`i - j = 0` aur `i - j = -1`), isliye wo kabhi nahi milti. Aur slant `3, 9` pehle se sorted hai, isliye use badalna nahi chahiye.

**Example 4:** 4 by 4 ki deewar `16 15 14 13 / 12 11 10 9 / 8 7 6 5 / 4 3 2 1`.

**Kyun ye example?** Har slant decreasing order me hai, isliye 2 ya zyada cubbies wala har slant poora ulta hona chahiye. Main slant `16, 11, 6, 1` ban jaata hai `1, 6, 11, 16`. Jo bhi method kitaabon ko ek-ek step khiskata hai, uske liye ye sabse bura case hai.

Chalo bottom-left kone se shuru karte hain aur Example 1 ko haath se sort karte hain, ek baar me 1 slant. Har slant ka naam `i - j` se aur uski pehli cubby (0-based) se rakhte hain.

- `i - j = 2`, `(2, 0)` se shuru: sirf kitaab 3. Wo waise hi rehti hai.
- `i - j = 1`, `(1, 0)` se shuru: cells `(1, 0), (2, 1)` me `6, 5` hain. Sorted: `5, 6`. 5 ko `(1, 0)` me aur 6 ko `(2, 1)` me likho.
- `i - j = 0`, `(0, 0)` se shuru: cells `(0, 0), (1, 1), (2, 2)` me `9, 8, 2` hain. Sorted: `2, 8, 9`.
- `i - j = -1`, `(0, 1)` se shuru: cells `(0, 1), (1, 2), (2, 3)` me `4, 1, 6` hain. Sorted: `1, 4, 6`.
- `i - j = -2`, `(0, 2)` se shuru: cells `(0, 2), (1, 3)` me `7, 5` hain. Sorted: `5, 7`.
- `i - j = -3`, `(0, 3)` se shuru: sirf kitaab 2. Wo waise hi rehti hai.

Ab deewar ko row by row padhne par `2 1 5 2`, `5 8 4 7`, `3 6 9 6` milta hai, jo expected output hai.

Observations:

- **Slants overlap nahi karte.** Har cubby ki `i - j` ki theek 1 value hai, isliye wo theek 1 slant par hai. Ek slant ko sort karna doosre ko kabhi nahi chhedta, aur slants kis order me sambhale jaayein isse fark nahi padta.
- **Har slant border par shuru hota hai.** Slant par ulta chalo, upar aur left, to tum row 0 ya column 0 par pahunchoge. Isliye starts theek left column ki cells `(i, 0)` hain, aur top row ki cells `(0, j)` jahan `j ≥ 1`. Kona `(0, 0)` ek hi baar gina jaata hai.
- **Slant ki lambai uske start se tay hoti hai.** `(si, sj)` se deewar ke bahar jaane se pehle hum `min(n - si, m - sj)` steps le sakte hain: `n - si` cells ke baad rows khatam hoti hain aur `m - sj` cells ke baad columns.
- **Slant bas ek list hai.** Use bahar copy karo, list sort karo, aur cells ke usi order me wapas copy karo. List bahar aane ke baad grid ki koi baat maayne nahi rakhti.

**Pehle ek galat mod.** "Diagonal" ki tasveer hum me se kai logon ko `i + j` ki yaad dilaati hai, kyunki square ka top-right kone se bottom-left kone tak wala anti-diagonal doosra mashhoor diagonal hai. Example 1 par `i + j` se group karne par `(0, 1)` aur `(1, 0)` saath aate hain: `4` aur `6`. Wo line neeche aur left jaati hai. Use sort karne par `4, 6` hi rehta hai, par ye line `(0, 2), (1, 1), (2, 0)` ko bhi, jisme `7, 8, 3` hain, `3, 7, 8` me sort kar deta hai, aur top-left cell 9 hi rehti hai. Output `9` se shuru hota hai, jabki jawab `2` se shuru hota hai. **Par ye galat jawab deta hai!** **Seekh: disha ko 2 padosi cells se jaancho. Down-right ka matlab `(i, j)` aur `(i + 1, j + 1)`, aur jo cheez dono me same hai wo `i - j` hai, `i + j` nahi.**

**Ek doosra galat mod.** Koi disha sahi pakadta hai aur loop likhta hai "har row `i` ke liye `(i, 0)` se shuru hone wala slant sort karo". Example 1 par ye slants `i - j = 2, 1, 0` sort karta hai. `(0, 1)`, `(0, 2)` aur `(0, 3)` se shuru hone wale slants kabhi chhue nahi jaate, isliye slant `4, 1, 6` waisa hi rehta hai, aur row 0 `2 1 5 2` ki jagah `2 4 7 2` print karti hai. **Par ye galat jawab deta hai!** Square deewar par ye poora lag sakta hai, kyunki main slant cover hai aur tasveer symmetric dikhti hai. **Seekh: slants gino. Wo `n + m - 1` hain, aur sirf `n` starts wala loop `m - 1` chhod deta hai.**

### Brute force

Sabse seedha tareeka definition ko shabd-ba-shabd follow karta hai: slant ke har naam `d` ke liye `i - j = d` wali cells dhoondo, unke numbers sort karo, aur wapas rakh do.

```
for d = -(m - 1) .. n - 1:
    vals = []
    for every cell (i, j) in row order:
        if i - j == d: vals.append(g[i][j])
    sort vals
    t = 0
    for every cell (i, j) in row order:
        if i - j == d: g[i][j] = vals[t]; t += 1
print g
```

Ye sahi hai. Row order slant ki cells se upar se milta hai: slant par chhota `i` matlab pehle wali row. To jo pehli cell milti hai use sabse chhota number milta hai, jo theek "neeche jaate hue increasing" hai.

Ye kitna slow hai? `n + m - 1` slants me se har ek ke liye ye saari `n · m` cells scan karta hai, do baar. 2 rows aur 100000 columns wali deewar par ye lagbhag `100001 · 2 · 200000 ≈ 4 · 10^10` steps hain. C++ me ye 1 second ki limit ke saamne 10 seconds se bhi zyada chalta hai. 447 by 447 ki square deewar par ye pass ho jaata, kyunki tab sirf 893 slants hain. Yahi jaal hai: **ye brute force sirf lambi, patli deewaron par slow hai,** isliye patli deewar wala test hi ise pakadta hai.

Barbaadi kahan hai? 1 slant ki cells dhoondhne ke liye brute force deewar ki har cell dekhta hai, jabki hum pehle se theek jaante hain ki slant kahan jaata hai: apne start se, ek baar me 1 step neeche aur 1 step right. Aur har cell sirf 1 slant par hai, isliye use har slant ke liye ek baar dekhna `n + m - 1` guna zyada hai.

**Bubble sort se in place sort karna kaisa?** Kuch solutions copy chhod dete hain aur seedha slant par bubble sort chalate hain, `g[i][j]` ko `g[i + 1][j + 1]` se swap karke. Lambai `L` wale slant ke liye iska kharcha O(L^2) hai. Ye slow lagta hai, par yahan asli dikkat nahi hai: slant zyada se zyada `min(n, m)` lamba hai, aur jab `n · m ≤ 2 · 10^5` ho to `min(n, m) ≤ 447`. Saare slants par ye lagbhag `447^3 / 3 ≈ 3 · 10^7` comparisons hain, jo C++ second ke ek hisse me kar leta hai. Phir bhi kyun, ye jaanna kaam ka hai: **diagonal ki lambai chhoti side se bandhi hai,** isliye slant ki lambai ke liye square case sabse bura hai aur slants ki ginti ke liye patla case sabse bura hai.

### Optimal

Har slant par ek baar jao, sirf uski apni cells par chalte hue.

**Step 1: starts ki list.** Left column neeche se upar, `(n - 1, 0), (n - 2, 0), ..., (0, 0)`, phir top row left se right, `(0, 1), (0, 2), ..., (0, m - 1)`. Ye `n + m - 1` starts hain, har slant ka ek, bottom-left kone se top-right kone tak order me.

**Step 2: har start `(si, sj)` ke liye lambai nikaalo.** `k = min(n - si, m - sj)`. Cells hain `(si + t, sj + t)`, jahan `t = 0, 1, ..., k - 1`.

**Step 3: copy, sort, wapas likho.** `k` numbers ko ek list `vals` me copy karo, use sort karo, aur `vals[t]` ko `(si + t, sj + t)` me likho. Sabse chhota number `t = 0` par jaata hai, upar wale sire par.

**Step 4: deewar ko row by row print karo.**

Chalo Example 3 chalate hain, 4 by 2 ki deewar `7 7 / 3 1 / 6 9 / 8 2`. Starts hain `(3, 0), (2, 0), (1, 0), (0, 0), (0, 1)`: yaani `4 + 2 - 1 = 5` slants.

| start | k | cells | numbers | sorted |
|---|---|---|---|---|
| (3, 0) | 1 | (3, 0) | 8 | 8 |
| (2, 0) | 2 | (2, 0), (3, 1) | 6, 2 | 2, 6 |
| (1, 0) | 2 | (1, 0), (2, 1) | 3, 9 | 3, 9 |
| (0, 0) | 2 | (0, 0), (1, 1) | 7, 1 | 1, 7 |
| (0, 1) | 1 | (0, 1) | 7 | 7 |

Lambaiyan formula se aati hain: `(2, 0)` ke liye `min(4 - 2, 2 - 0) = 2`; `(0, 0)` ke liye `min(4, 2) = 2`, kyunki deewar me sirf 2 columns hain. Deewar ban jaati hai `1 7 / 3 7 / 2 9 / 8 6`, jo match karti hai.

> **Note:** Lambai ka formula `min(n - si, m - sj)` wahi jagah hai jahan off-by-one galtiyan chhupti hain. Ise 2 kone wale slants par jaancho: start `(n - 1, 0)` deta hai `min(1, m) = 1` aur start `(0, m - 1)` deta hai `min(n, 1) = 1`. Dono kone lambai 1 ke slants hain, jaise hone chahiye.

**C++.**

```cpp
vector<pair<int, int>> starts;
for (int i = n - 1; i >= 0; i--) starts.push_back({i, 0});
for (int j = 1; j < m; j++) starts.push_back({0, j});
vector<int> vals;
for (auto [si, sj] : starts) {
    int k = min(n - si, m - sj);
    vals.assign(k, 0);
    for (int t = 0; t < k; t++) vals[t] = g[si + t][sj + t];
    sort(vals.begin(), vals.end());
    for (int t = 0; t < k; t++) g[si + t][sj + t] = vals[t];
}
```

Vector `vals` har slant ke liye dobara use hota hai, isliye program memory sirf kuch hi baar allocate karta hai. `vals.assign(k, 0)` use abhi wale slant ki lambai jitna kar deta hai.

**Java.**

```java
int[] vals = new int[Math.min(n, m)];
for (int s = 0; s < cnt; s++) {
    int si = startI[s], sj = startJ[s];
    int k = Math.min(n - si, m - sj);
    for (int t = 0; t < k; t++) vals[t] = g[si + t][sj + t];
    Arrays.sort(vals, 0, k);
    for (int t = 0; t < k; t++) g[si + t][sj + t] = vals[t];
}
```

`Arrays.sort(vals, 0, k)` sirf pehli `k` jagah sort karta hai, isliye size `min(n, m)` ka ek buffer, sabse lamba mumkin slant, har slant ke kaam aata hai. Java me `g[si + t]` ek row array ka reference hai, aur `g[si + t][sj + t]` padhna har step par nayi row par koodta hai. Yahan ye theek hai, kyunki slant me zyada se zyada 447 cells hain.

**Ye sahi kyun hai?** Har cell `(i, j)` theek 1 slant par hai, naam `i - j` wale par, aur us slant ka border par theek 1 start hai: `min(i, j)` baar peeche jao aur `(i - min(i, j), j - min(i, j))` par pahuncho, jo row 0 ya column 0 me hai. Hamari starts ki list me left column aur top row ki har border cell theek ek baar hai, isliye har slant theek ek baar process hota hai, aur har cell theek ek baar dobara likhi jaati hai. Har slant ke numbers same rehte hain (hum sirf `vals` ka order badalte hain), aur wapas likhne ke baad sorted `vals` ke saath `g[si + t][sj + t] = vals[t]`, isliye numbers neeche jaate hue badhte hain. Statement theek yahi maangta hai.

**Ek aur tareeka: 1 pass me `i - j` se group karo.** `n + m - 1` lists rakho, index `i - j + (m - 1)` se taaki index kabhi negative na ho. Deewar ko row order me ek baar scan karo aur har number ko uski list me jodo. Har list sort karo. Deewar ko row order me dobara scan karo aur har cell ke liye uski list ka agla number lo. Ye "bucket" version hai: ye har cell ko do baar chhuta hai, aur ye bhi O(n · m · log) hai. Lists ke liye ye O(n · m) extra memory leta hai, jabki chalne wale version ko sirf lambai `min(n, m)` ka 1 buffer chahiye. Dono achhe hain; chalne wala version lesson ke diagonal traversal ke zyada kareeb hai, aur bucket version tab sahi likhna aasaan hai jab line ek formula se define ho jis par aasaani se chala na ja sake.

**Complexity boxes.** Brute force O((n + m) · n · m) hai. Kya hum sorting se bach sakte hain? Aam taur par nahi: agar deewar 1 lamba slant ho (ek square jisme sirf main diagonal dilchasp ho), to kaam me ek list sort karna shaamil hai, jiske liye O(L log L) comparisons chahiye. Lambai `L` ke har slant ko sort karna O(L log L) hai, aur slant lambaiyon ka jod `n · m` hai, isliye kul O(n · m · log(min(n, m))) hai. Deewar padhna aur print karna waise bhi O(n · m) hai. `10^6` tak ke numbers ke liye counting sort log ko bhi hata sakta hai, par in sizes par uski zaroorat nahi.

## Code likho

Idea chhota hai, isliye code bhi chhota hai. Pehle sanity checks:

- Kya theek `n + m - 1` starts hain, aur `(0, 0)` ek hi baar hai?
- Kya slant ki lambai `min(n - si, m - sj)` hai, `min(n, m)` nahi?
- Kya walk `(si + t, sj + t)` use karta hai, dono indexes badhte hue?
- Kya `vals` increasing order me sort hokar `t = 0`, upar wale sire, se wapas likha jaata hai?
- Kya deewar row by row print hoti hai, single spaces ke saath aur line ke ant me koi space nahi?
- Kya input tez padha jaata hai, aur output 1 string me banta hai?

**Input size ke baare me.** Sabse bade tests me input me `2 · 10^5` numbers hain aur output me `2 · 10^5` numbers, har ek lagbhag 600 KB. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`), aur dono output ko print karne se pehle 1 string me banate hain. `2 · 10^5` numbers ko ek-ek `cout` se print karna bhi chalta hai, par bina wajah slow hai.

**Deewar ko usi shape me rakho jaisi wo hai.** C++ me `vector<vector<int>>` aur Java me `int[][]` deewar ki rows ki nakal karte hain. 1 row aur `2 · 10^5` columns wali deewar ke liye ye 1 lambi row hai; `2 · 10^5` rows aur 1 column ke liye ye `2 · 10^5` chhoti rows hain, jo har row par thodi memory leti hain par 256 MB se bahut neeche rehti hain. C reference poori deewar ko `g[i * m + j]` ke saath 1 flat array me rakhta hai, jo us overhead se bachata hai.

**Brute force ke against test karo.** Starts aur lambaiyon par bharosa karne ka sabse tez tareeka chhota stress test hai. 1 se 6 tak `n` aur `m` wali random deewarein banao, tez solution aur bucket brute force chalao, aur pehle fark par ruk jao. Aisa loop `m ≥ 2` wali kisi bhi deewar par "sirf left column" bug turant pakad leta hai, pehli non-square deewar par galat lambai formula pakadta hai, aur `i + j` lagbhag hamesha pakadta hai. Dhyan rakho ki loop me 1 row wali aur 1 column wali deewarein bhi hon; yahi wo cases hain jahan `min(n - si, m - sj)` chhoti side se tay hota hai.

[[code-tabs]]

C++ aur Java code step by step match karte hain: deewar padho, starts ki list banao, har slant par chalo, sort karo, wapas likho, print karo. Python version slant ko generator expression aur `sorted` se banata hai. C version har start ko 1 counter `s` se nikaalta hai, pehle `n` slants ke liye `si = n - 1 - s` aur uske baad `sj = s - n + 1` use karke, aur `qsort` se sort karta hai. JavaScript har slant ko ek `Int32Array` me copy karta hai, jiska `sort` numbers ko value se compare karta hai, text ki tarah nahi.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum 6 slants ko sort hote dekhte hain, bottom-left kone se top-right kone tak, aur phir 3 rows ko print hote.

[[visual:slant-sort-dry-run]]

Slants bante hain `3`, phir `5 6`, phir `2 8 9`, phir `1 4 6`, phir `5 7`, phir `2`. Print hui rows hain `2 1 5 2`, `5 8 4 7` aur `3 6 9 6`.

**Time complexity:** har cell ek baar bahar copy hoti hai aur ek baar wapas likhi jaati hai, sorting ke alawa: kul O(n · m · log(min(n, m))). `2 · 10^5` cells ke liye ye kuch million seedhe steps hain. Brute force ko patli deewar par lagbhag `4 · 10^10` tak chahiye.

**Space complexity:** deewar ke liye O(n · m), aur buffer `vals` ke liye O(min(n, m)). Bucket version ko O(n · m) extra chahiye.

Dilchasp observations:

- **Diagonal ka ek naam hota hai.** Down-right ke liye `i - j`, down-left ke liye `i + j`. Naam pata ho to diagonals par group karna, ginna ya sort karna rows par karne jaisa hi hai.
- **Diagonals 2 sides se shuru hote hain.** Left column aur top row milkar `n + m - 1` starts dete hain. Ek side bhoolna diagonal loops ka sabse aam bug hai.
- **Lambai chhoti side se bandhi hai.** `min(n - si, m - sj) ≤ min(n, m)`. Patli deewar me bahut se chhote slants hote hain; square deewar me kam, lambe slants.
- **Alag-alag tukde ek-ek karke hal ho sakte hain.** Slants koi cell share nahi karte, isliye har ek ek independent chhoti problem hai. Yahi soch rows, columns, spiral ke rings aur grid ke blocks par bhi kaam karti hai.
- **Barabar numbers ko khaas dhyan nahi chahiye.** Sorting unhe aaspaas rakh deti hai, aur koi bhi copy pehle aaye, output same rehta hai.

Humne kaise test kiya:

- `i - j` se bucket karne wale brute force ne har chhota test jaancha.
- 1 row aur 1 column wali deewarein jaanchti hain ki jab har slant me 1 cubby ho to kuch nahi hilta.
- Aisi deewarein jahan left column se shuru hone wale slants pehle se sorted hain, par top row wale ulte hain, "sirf left column" loop ko pakadti hain.
- Aisi deewarein jahan har slant decreasing hai, decreasing sort ko aur `i + j` ko bhi pakadti hain, kyunki wahan har anti-diagonal me barabar numbers hain aur use sort karne se kuch nahi badalta.
- 1 by `2 · 10^5` ki deewar, 2 by `10^5` ki deewar aur 4 by `5 · 10^4` ki deewar us brute force ko pakadti hain jo har slant ke liye poori deewar scan karta hai.
- `10^6` ke paas ke numbers se bhari deewarein sabse lambi output lines banati hain.

Aam galtiyan:

- `i + j` se group karna, yaani anti-diagonals.
- Decreasing order me sort karna, ya sorted list ko neeche wale sire se wapas likhna.
- Slants ko sirf left column se, ya sirf top row se shuru karna.
- `(0, 0)` ko do baar list karna, jo jawab ke liye nuksaan nahi karta par dikhata hai ki start list samjhi nahi gayi; ya har slant ki lambai `min(n, m)` maan lena, jo deewar ke bahar chala jaata hai.
- Har slant ke liye poori deewar ek baar scan karna, jo square par theek hai aur patli deewar par bahut slow.

Is chapter ki related problems: `zigzag-diagonal-print` (anti-diagonals `i + j` par baari-baari se ulti dishaon me chalna), `rotate-layer-k-steps` (ek aur grid jo independent tukdon me bantta hai, wahan rings, har ek apne aap ghoomta hai) aur `spiral-cell-value-query` (phir se rings, chalne ki jagah formula se gine hue).

Interview follow-ups:

- **Agar slants ko decreasing sort karna ho, ya unki jagah anti-diagonals ko?** Comparison badlo, ya line ka naam `i + j` se rakho aur top row aur right column se shuru karo.
- **Agar numbers chhote hon, maan lo 1 se 100?** Har slant par counting sort use karo: gino ki har number kitni baar aata hai, phir numbers ko order me wapas likho. Isse log factor hat jaata hai.
- **Agar extra memory bilkul use na karni ho?** Slant par index map ke saath in place sort karo: slant ki position `t` hai `g[si + t][sj + t]`, to koi bhi in-place sort (insertion sort, heap sort) use array maan kar kaam karta hai. Heap sort ise O(1) extra space ke saath O(L log L) rakhta hai.
- **Agar deewar memory me na samaaye, aur row by row aaye?** Har slant bahut si rows me phaila hai. Rows aate hue har slant ki 1 list rakho, ant me unhe sort karo, phir har list se agla number lekar rows dobara print karo. Ye bucket version hai, aur ise waise bhi poori deewar jitni memory chahiye.
- **Agar sawaal sirf "kya har slant pehle se sorted hai?" ho?** Tab koi sorting nahi chahiye: jis bhi cell ka down-right padosi ho uske liye `g[i][j] ≤ g[i + 1][j + 1]` jaancho. Ye O(n · m) hai.

**Revision card:** slant ka naam `i - j` hai; uska start `(i, 0)` ya `(0, j)` hai, kul `n + m - 1`; `(si, sj)` se `min(n - si, m - sj)` cells chalo, copy karo, sort karo, wapas likho; O(n · m · log); kabhi `i + j` nahi, kabhi starts ki sirf ek side nahi, kabhi har slant ke liye ek poora scan nahi.

**Jab grid ka kaam diagonals par ho, pehle wo cheez dhoondo jo line par fixed rehti hai, phir list banao ki har line kahan shuru hoti hai: har line ek seedha array ban jaati hai jise tum pehle se sambhalna jaante ho.**
