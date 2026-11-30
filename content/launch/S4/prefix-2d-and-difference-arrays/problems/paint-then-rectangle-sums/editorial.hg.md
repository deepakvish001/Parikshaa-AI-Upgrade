## Samasya

**`n` rows aur `m` columns ki ek deewar 0 se shuru hoti hai. `k` throws me se har ek ek rectangle ki har tile par `v` gram jodta hai. Saare throws ke baad `q` sawaal me se har ek ek rectangle ke kul gram poochhta hai. Har total print karo.**

```
Input:
3 3 2 3
1 1 2 2 5
2 2 3 3 1
1 1 3 3
2 2 3 3
2 1 2 3

Output:
24
9
12
```

Pehla throw rows 1 se 2 aur columns 1 se 2 par 5 gram daalta hai. Doosra rows 2 se 3 aur columns 2 se 3 par 1 gram daalta hai. Deewar ban jaati hai

```
5 5 0
5 6 1
0 1 1
```

Poori deewar me 24 gram hain, neeche-daayen 2 x 2 block me `6 + 1 + 1 + 1 = 9`, aur row 2 me `5 + 6 + 1 = 12`.

## Samasya samjho

Ye problem lesson ki 2 problems hai, ek ke baad ek. Pehle aate hain **updates**: "ek rectangle ki har tile me `v` jodo". Phir aate hain **sawaal**: "ek rectangle ka total kya hai?". Statement ka zaroori shabd hai **pehle**: saare throws pehle sawaal se pehle ho chuke the. To jab tak koi poochhta hai, deewar tay ho chuki hai.

Yahi order chaabi hai. Agar sawaal aur throws mile-jule hote, to 2 sawaalon ke beech deewar badal jaati, aur hume kahin bhaari tool chahiye hota. Yahan hum kaam saaf phases me kar sakte hain:

1. Saare throws padho aur unhe sasta likho.
2. Likhe hue ko final deewar me badlo.
3. Deewar ko rectangle sums ke liye taiyaar karo.
4. Har sawaal ka jawab O(1) me do.

> **Note:** "Updates aur sawaal" ke liye technique chunne se pehle poochho: "Kya saare updates saare sawaalon se pehle aate hain?" Agar haan, to problem **offline** hai, aur difference arrays plus prefix sums kaafi hain. Agar mile-jule hain, to aisa structure chahiye jo live update aur jawab de, jaise Fenwick tree.

Chalo Sample 1 ko phir dekhte hain, tiles unki row aur column ke saath:

| | col 1 | col 2 | col 3 |
|---|---|---|---|
| row 1 | 5 | 5 | 0 |
| row 2 | 5 | 6 | 1 |
| row 3 | 0 | 1 | 1 |

Tile (2, 2) dono throws me hai, to usme `5 + 1 = 6` hai. Tile (1, 3) kisi me nahi, to usme 0 hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, k, q -> 4 marks per throw -> 2 passes over the n x m wall -> 4 lookups per question -> print q lines
```

### Input ke sawaal

- Deewar kitni badi? **1 x 1 se 1000 x 1000 tak,** yaani `10^6` tiles tak.
- Kitne throws aur sawaal? **Har ek 1 se 5 · 10^4 tak.**
- Throw kitna bada? **`1 ≤ v ≤ 10^5` gram.** Ye kabhi 0 ya negative nahi hota.
- Kya rectangle 1 tile ya poori deewar ho sakta hai? **Haan, dono.** `r1 = r2` aur `c1 = c2` 1 tile hai; `1 1 n m` poori deewar hai.
- Kya throws overlap kar sakte hain? **Haan.** Gram jud jaate hain.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Kya jawab 0 ho sakta hai? **Haan,** jab kisi throw ne us rectangle ko nahi chhua. Sample 3 ye dikhata hai.
- Jawab kitna bada ho sakta hai? Ek tile ko zyada se zyada `k · v = 5 · 10^4 · 10^5 = 5 · 10^9` gram milte hain. Ye akela hi 32-bit `int` se zyada hai, jo `2,147,483,647` par ruk jaata hai. Poori deewar ka sawaal aisi `10^6` tiles jodta hai: `5 · 10^15` tak. **Isliye sab kuch 64 bits me chahiye:** C++ me `long long`, Java me `long`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

**Example 1:** Sample 1, 2 overlap karte throws wali 3 x 3 deewar → `24`, `9`, `12`.

**Kyun ye example?** Throws tile (2, 2) par overlap karte hain, to har tile ki value sirf 1 throw ki copy nahi hai. Sawaal `2 2 3 3` row 2 aur column 2 se shuru hota hai, to uske jawab ko poora rectangle formula chahiye, saare 4 kono ke saath. Sawaal `2 1 2 3` 1 poori row hai.

**Example 2:** 1 x 5 deewar, throws `1 1 1 5 100000` aur `1 3 1 4 7` → `500014` aur `200007`.

**Kyun ye example?** 1 row ke saath problem 1D version ban jaati hai: ek difference array aur ek prefix sum. Ye achha test hai ki 2D code tab bhi chale jab deewar ek line ho. Isme sabse bada `v` bhi hai, to totals bade hone lagte hain.

**Example 3:** 2 x 2 deewar, tile (2, 2) par 1 throw, sawaal `1 1 1 2` aur `1 1 2 2` → `0` aur `3`.

**Kyun ye example?** Sawaal ko bilkul gulal na dikhe, aisa ho sakta hai, aur tab jawab 0 hai, kisi nishaan ka bacha hua kuch nahi. Isme aakhri row aur aakhri column par throw bhi hai, to uske clean-up nishaan deewar ke bahar girte hain.

Chalo Example 1 ko shuru se, dheeme tareeke se, haath se chalaate hain. Zeros ki 3 x 3 deewar se shuru karo.

- Throw `1 1 2 2 5`: tiles (1, 1), (1, 2), (2, 1), (2, 2) me se har ek ko 5 milte hain.
- Throw `2 2 3 3 1`: tiles (2, 2), (2, 3), (3, 2), (3, 3) me se har ek ko 1 milta hai.
- Ab deewar `5 5 0 / 5 6 1 / 0 1 1` hai.
- Sawaal `1 1 3 3`: saari 9 tiles jodo: `10 + 12 + 2 = 24`.
- Sawaal `2 2 3 3`: `6 + 1 + 1 + 1 = 9`.
- Sawaal `2 1 2 3`: `5 + 6 + 1 = 12`.

Observations:

- **2 alag kaam hain.** Throw ek rectangle par **range update** hai. Sawaal ek rectangle par **range sum** hai. Lesson me dono ke liye tool hai: pehle ke liye 2D difference grid, doosre ke liye 2D prefix sums.
- **2 kaam final deewar se judte hain.** Difference grid har tile ki final value deta hai. Prefix sums unhi final values par bante hain.
- **Throws ka order maayne nahi rakhta.** Sirf final deewar maayne rakhti hai, aur jod ko order ki parvaah nahi.
- **Sawaal ko poora rectangle chahiye, 1 tile nahi.** Deewar jaan lena kaafi nahi; uske upar tez rectangle sums abhi bhi chahiye.

**Pehle ek galat mod.** Lesson ne dikhaya tha ki difference grid par 1 2D prefix pass deewar deta hai. Aur sawaal ka formula `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]` dimaag me taaza hai. To haath 1 pass karta hai aur result par turant wahi formula laga deta hai. Example 1 par, sawaal `1 1 3 3`, 1 pass ke baad array khud deewar hai, aur formula deta hai `g[3][3] - g[0][3] - g[3][0] + g[0][0] = 1 - 0 - 0 + 0 = 1`. **Par ye galat jawab deta hai!** Jawab 24 hai. 1 pass ke baad cell (3, 3) me tile (3, 3) **par** ka gulal hai, (3, 3) tak ki **saari** tiles ka gulal nahi. Rectangle formula sirf prefix sums par chalta hai. **Seekh: 1 pass difference ko hataata hai aur values deta hai. Rectangle sum ko un values par 1 pass aur chahiye. Pass gino: 2D difference + 2 pass = deewar ke prefix sums.**

**Doosra galat mod.** Ab 2 pass ke saath formula yaad se likha jaata hai, aur ek term kho jaata hai: `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1]`. Example 1 par, sawaal `1 1 3 3`, chhoota term `P[0][0] = 0` hai, to jawab abhi bhi 24 hai. Theek lagta hai. Par sawaal `2 2 3 3` deta hai `24 - 10 - 10 = 4`. **Par ye galat jawab deta hai!** Jawab 9 hai. Rows 1..1 aur columns 1..1 ka block, `P[1][1] = 5`, "upar ki rows" aur "baayen ke columns" dono ke andar hai, to wo do baar ghataya gaya. Use ek baar wapas jodna hai. **Seekh: rectangle formula ko `r1 > 1` aur `c1 > 1` wale sawaal par test karo. Row 1 ya column 1 se shuru hone wala sawaal chhoota kona chhupa leta hai, kyunki wo kona 0 hai.**

### Brute force

Seedha tareeka kahani ke saath chalta hai: har throw ki har tile paint karo, phir har sawaal ki har tile jodo.

```
wall = n x m zeros (64-bit)
for each throw (r1, c1, r2, c2, v):
    for i = r1 .. r2: for j = c1 .. c2: wall[i][j] += v
for each question (r1, c1, r2, c2):
    total = 0
    for i = r1 .. r2: for j = c1 .. c2: total += wall[i][j]
    print total
```

Ye saaf taur par sahi hai: ye theek wahi karta hai jo statement kehta hai, tile-ba-tile.

Kitna dheema hai? Ek rectangle poori deewar ho sakta hai, `10^6` tiles. `k = q = 5 · 10^4` ke saath ye `10^11` tak tile steps hain. Hamare sabse bade tests me lagbhag `5.4 · 10^4` lagbhag-poore rectangles hain, lagbhag `5 · 10^10` steps. C++ version wahan 1 second ki limit ke saamne 30 second se zyada chalta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Har throw das lakh tak tiles chhoota hai jabki wo 5 numbers se describe hota hai. Har sawaal das lakh tak tiles jodta hai, aur sawaal wahi tiles baar-baar jodte hain. Dono kaamon ko shortcut chahiye.

### Optimal

**Step 1: har throw ko 4 nishaanon se likho.** Size `(n + 2) x (m + 2)` ka 2D difference grid `D` lo, saare zeros. Throw `r1 c1 r2 c2 v` ke liye:

```
D[r1][c1]         += v
D[r1][c2 + 1]     -= v
D[r2 + 1][c1]     -= v
D[r2 + 1][c2 + 1] += v
```

Yahi 4 kyun? 2D prefix sum ke baad `(a, b)` par `+v` ka nishaan uske neeche aur daayen ki har tile me `v` jodta hai, yaani har `(i, j)` jahan `i ≥ a` aur `j ≥ b`. To `(r1, c1)` par `+v` zyada paint karta hai: throw ke kone se poora neeche-daayen hissa. `(r1, c2 + 1)` par `-v` rectangle ke daayen wala hissa hataata hai. `(r2 + 1, c1)` par `-v` uske neeche wala hissa hataata hai. Neeche **aur** daayen wala hissa do baar hata, to `(r2 + 1, c2 + 1)` par `+v` use ek baar wapas deta hai. Jo bachta hai wo theek rectangle hai.

**Step 2: pehla 2D prefix pass deewar deta hai.** `g` ko `D` ka 2D prefix sum maano:

```
g[i][j] = D[i][j] + g[i - 1][j] + g[i][j - 1] - g[i - 1][j - 1]
```

`i = 1..n` aur `j = 1..m` ke liye, row 0 aur column 0 ko 0 rakhkar. Ab `g[i][j]` tile `(i, j)` par ka gulal hai.

**Step 3: doosra 2D prefix pass rectangle sums deta hai.** `P` ko `g` ka 2D prefix sum maano, wahi formula phir se:

```
P[i][j] = g[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
```

Ab `P[i][j]` rows `1..i` aur columns `1..j` ki saari tiles ka gulal hai.

**Step 4: har sawaal 4 lookups hai.**

```
answer = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
```

`P[r2][c2]` neeche-daayen kone tak sab kuch hai. Rectangle ke upar ki rows, `P[r1 - 1][c2]`, aur uske baayen ke columns, `P[r2][c1 - 1]`, ghataao. Upar-baayen block, `P[r1 - 1][c1 - 1]`, dono me tha, to use wapas jodo.

Chalo Example 1 chalaate hain. 2 throws `D` me ye nishaan lagate hain (rows aur columns 1 se 4 dikhaye; row 4 aur column 4 spare wale hain):

| D | col 1 | col 2 | col 3 | col 4 |
|---|---|---|---|---|
| row 1 | 5 | 0 | -5 | 0 |
| row 2 | 0 | 1 | 0 | -1 |
| row 3 | -5 | 0 | 5 | 0 |
| row 4 | 0 | -1 | 0 | 1 |

Pehla pass, row-ba-row: `g` ki row 1 running sum `5 5 0` hai. Row 2 uska apna running sum `0 1 1` plus `g` ki row 1 hai: `5 6 1`. Row 3 hai `-5 -5 0` plus `5 6 1`: `0 1 1`. Yahi deewar hai.

Doosra pass `P` deta hai:

| P | col 1 | col 2 | col 3 |
|---|---|---|---|
| row 1 | 5 | 10 | 10 |
| row 2 | 10 | 21 | 22 |
| row 3 | 10 | 22 | 24 |

- `1 1 3 3`: `P[3][3] - P[0][3] - P[3][0] + P[0][0] = 24 - 0 - 0 + 0 = 24`.
- `2 2 3 3`: `P[3][3] - P[1][3] - P[3][1] + P[1][1] = 24 - 10 - 10 + 5 = 9`.
- `2 1 2 3`: `P[2][3] - P[1][3] - P[2][0] + P[1][0] = 22 - 10 - 0 + 0 = 12`.

Saare 3 haath wale run se milte hain. Dhyaan do ki row 4 aur column 4 ke nishaan print hone wale hisse tak kabhi nahi pahunchte: wo use cancel karte hain jo throws row 3 ke neeche ya column 3 ke daayen paint karte.

Example 3 kinaare ka case dikhata hai. 2 x 2 deewar par throw `2 2 2 2 3` `D[2][2]` par `+3`, `D[2][3]` par `-3`, `D[3][2]` par `-3` aur `D[3][3]` par `+3` lagata hai. Sirf pehla nishaan deewar ke andar hai; baaki 3 spare row aur column me baithe hain. Pehle pass ke baad deewar `0 0 / 0 3` hai, to `P` hai `0 0 / 0 3`, aur sawaal `1 1 1 2` deta hai `P[1][2] - P[0][2] - P[1][0] + P[0][0] = 0`. Deewar ke bahar ke nishaan aam taur par phir bhi maayne rakhte hain: badi deewar par wahi paint ko rokte hain.

> **Note:** `D` ko 1 spare row aur 1 spare column do: size `(n + 2) x (m + 2)`. Aakhri row tak pahunchne wala throw row `n + 1` me likhta hai, aur aakhri column tak pahunchne wala column `m + 1` me. `g` aur `P` ko zeros ki row 0 aur column 0 do, taaki `r1 = 1` ke saath `P[r1 - 1][...]` aur `c1 = 1` ke saath `P[...][c1 - 1]` ko koi `if` na chahiye.

**C++.**

```cpp
vector<vector<long long>> D(n + 2, vector<long long>(m + 2, 0));
// for each throw (r1, c1, r2, c2, v):
D[r1][c1] += v;
D[r1][c2 + 1] -= v;
D[r2 + 1][c1] -= v;
D[r2 + 1][c2 + 1] += v;
// after all throws:
vector<vector<long long>> g(n + 1, vector<long long>(m + 1, 0)), P(n + 1, vector<long long>(m + 1, 0));
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) g[i][j] = D[i][j] + g[i - 1][j] + g[i][j - 1] - g[i - 1][j - 1];
    for (int j = 1; j <= m; j++) P[i][j] = g[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
}
// for each question (r1, c1, r2, c2):
long long ans = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
```

2 pass rows par 1 loop baant sakte hain: `P` ki row `i` ko sirf `g` ki row `i` aur `P` ki row `i - 1` chahiye, aur dono tab tak taiyaar hain.

**Java.**

```java
long[][] D = new long[n + 2][m + 2];
// for each throw (r1, c1, r2, c2, v):
D[r1][c1] += v;
D[r1][c2 + 1] -= v;
D[r2 + 1][c1] -= v;
D[r2 + 1][c2 + 1] += v;
// after all throws:
long[][] g = new long[n + 1][m + 1], P = new long[n + 1][m + 1];
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) g[i][j] = D[i][j] + g[i - 1][j] + g[i][j - 1] - g[i - 1][j - 1];
    for (int j = 1; j <= m; j++) P[i][j] = g[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
}
// for each question (r1, c1, r2, c2):
long ans = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
```

Java arrays zeros se bhare shuru hote hain, to row 0 aur column 0 taiyaar hain. Lagbhag `10^6` `long` values ke 3 grids lagbhag 24 MB hain, 256 MB ke kaafi andar.

**Ye sahi kyun hai?** 1 throw lo. Pehle pass ke baad uske 4 nishaan theek uske rectangle par `v` jodte hain, jaise Step 1 me dikhaya. Pehla pass linear hai, to saare throws ke nishaan milkar saare throws ka jod dete hain, jo deewar hai. Doosra pass deewar ka aam 2D prefix sum hai, to `P[i][j]` rows `1..i` aur columns `1..j` ka total hai. Sawaal ka formula aise 4 blocks par inclusion aur exclusion hai: rectangle ke andar ki har tile ek baar gini jaati hai, uske upar ya baayen ki har tile `+1 - 1 = 0` baar, aur upar-baayen block ki har tile `+1 - 1 - 1 + 1 = 0` baar.

**Complexity ke dabbe.** Brute force O((k + q) · n · m) hai. Kya deewar chhodkar seedhe throws se sawaal ka jawab de sakte hain? Har sawaal ke liye har throw ka `v` guna overlap area jod sakte hain: har sawaal O(k), limits par `2.5 · 10^9` steps, abhi bhi bahut dheema. O(n · m + k + q) ka matlab har throw O(1), har sawaal O(1) aur deewar par 1 sweep, jo 4 nishaan, 2 pass aur 4 lookups dete hain. `10^6` tiles par sweep yahan zaroori hai, kyunki deewar me utni tiles hain jo sab alag ho sakti hain.

## Code likho

Agar 3 grids saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `D` ka size `(n + 2) x (m + 2)` hai, taaki row `n + 1` aur column `m + 1` maujood hon?
- Kya 4 nishaan `+v`, `-v`, `-v`, `+v` hain, `(r1, c1)`, `(r1, c2 + 1)`, `(r2 + 1, c1)`, `(r2 + 1, c2 + 1)` par?
- Kya dono pass hue, doosra pehle ke result par?
- Kya sawaal ke formula me saare 4 terms hain, `- - +` ke saath?
- Kya `D`, `g`, `P` aur jawab sab 64-bit hain, aur `v` bhi 64-bit me padha gaya?
- Kya saare pass saare throws padhne ke baad, aur pehle sawaal se pehle hue?

**Input ke size ke baare me.** Sabse bade tests me lagbhag 54000 lines hain, lagbhag 830 KB input. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`), aur dono poora output print karne se pehle 1 string me banate hain.

**Brute force ke saamne test karo.** 6 x 6 tak ki random deewaron aur kuch throws aur sawaalon wala stress test is problem ka har galat mod kuch hi koshishon me pakad leta hai: 1-pass wali galti lagbhag kisi bhi input par, chhoota kona `r1 > 1` aur `c1 > 1` wale pehle sawaal par, aur chhoota 4th nishaan us pehle throw par jo aakhri row aur aakhri column se pehle khatam hota hai. Dhyaan rakho ki generator aise rectangles bhi bana sake jo aakhri row aur column ko chhuein, warna chhota `D` pakda nahi jaata.

**Kisi bhi output par ek jhatpat check.** Poori deewar me saare throws par `v · (r2 - r1 + 1) · (c2 - c1 + 1)` ka jod hona chahiye. Example 1 par ye `5 · 2 · 2 + 1 · 2 · 2 = 20 + 4 = 24` hai, sawaal `1 1 3 3` ka jawab. `P[n][m]` print karke is jod se milaana 2 line ka test hai jo galat nishaan turant pakadta hai.

**Overflow kaisa dikhta hai.** Ek hidden test me `10^5` gram ke 20000 throws 1000 x 1000 tiles ki poori deewar cover karte hain. Poori deewar ke sawaal ko `2000000000000000` print karna chahiye. `int` wala Java solution `1233977344` print karta hai. Ye positive hai aur asli jawab jaisa dikhta hai, jo ise crash se zyada khatarnak banata hai.

[[code-tabs]]

C++ aur Java code step-dar-step milte hain: throws padho aur har ek ke liye `D` me 4 nishaan daalo, phir rows par 1 loop jo `g` ki ek row aur `P` ki ek row bharta hai, phir har sawaal par 4 lookups. C version memory bachata hai: wo 2D prefix pass ek hi flat array `D` par do baar chalata hai, jo pehle deewar aur phir prefix sums ban jaata hai. Python version `g` aur `P` ki har row `accumulate` aur `map` se banata hai, jo `10^6` tiles ko tez rakhta hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak exact hain; yahan totals `5 · 10^15` se neeche rehte hain, aur uska code `P` ko row ke running sum se banata hai, to koi akela jod usse aage nahi jaata.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki 2 throws `D` me apne nishaan lagate hain, phir deewar aur `P` ki har row aati hai, phir 3 sawaal har ek 4 lookups se jawab paate hain.

[[visual:gulal-wall-dry-run]]

Deewar `5 5 0 / 5 6 1 / 0 1 1` aati hai, `P` `5 10 10 / 10 21 22 / 10 22 24`, aur sawaal `24 - 0 - 0 + 0 = 24`, `24 - 10 - 10 + 5 = 9` aur `22 - 10 - 0 + 0 = 12`.

**Time complexity:** har throw O(1), 2 pass ke liye O(n · m), aur har sawaal O(1): O(n · m + k + q). Limits par ye lagbhag `2 · 10^6 + 10^5` seedhe steps hain, brute force ke `10^11` tak ke saamne.

**Space complexity:** grids ke liye O(n · m). Dono pass ke liye 1 array dobara use karne par, jaise C version me, ye `(n + 2) x (m + 2)` values ka 1 grid hai.

Dilchasp observations:

- **Difference aur prefix ek doosre ke ulte hain.** 2D difference grid deewar se "1 pass pehle" hai, aur `P` usse "1 pass baad". Nishaanon se rectangle sums tak theek 2 pass hain.
- **Updates kone likhte hain, sawaal kone padhte hain.** Throw `D` ke 4 kone likhta hai; sawaal `P` ke 4 kone padhta hai. Signs ka pattern ek hi hai, `+ - - +`.
- **Offline order hi ise aasaan banata hai.** Saare throws pehle aate hain, to deewar par 1 sweep kaafi hai.
- **1 row ki deewar 1D problem hai.** `n = 1` ke saath row 2 ke nishaan kabhi maayne nahi rakhte, aur tareeka 1D difference array plus prefix sums hai.
- **Har level par size badhta hai.** `v` `10^5` tak, ek tile `5 · 10^9` tak, ek sawaal `5 · 10^15` tak.

Humne kaise test kiya:

- Tile-ba-tile paint karne aur jodne wale brute force ne har chhota test check kiya.
- Har sample 1-pass wali galti pakadta hai.
- `r1 > 1` aur `c1 > 1` wale sawaal (`inner` sawaal) chhoota kona pakadte hain.
- Aakhri row aur column se pehle khatam hone wale throws, unke neeche aur daayen ki tiles par sawaalon ke saath, chhoota 4th nishaan pakadte hain.
- Aakhri row ya column tak pahunchne wale throws bina spare row aur column wala `D` pakadte hain.
- 1-row aur 1-column deewarein check karti hain ki 2D code line par chale.
- Poori deewar par `10^5` gram ke hazaaron throws totals ko `3 · 10^15` tak le jaate hain, jo `int` pakadta hai.
- 1000 x 1000 deewar par das hazaaron lagbhag-poore rectangles tile-ba-tile brute force pakadte hain.

Aam galtiyan:

- Sirf 1 prefix pass karke rectangle formula lagana.
- Sawaal me `+ P[r1 - 1][c1 - 1]` bhoolna.
- 4th nishaan, `D[r2 + 1][c2 + 1] += v`, bhoolna.
- 0-based indexes ke saath size `n x m` ya `(n + 1) x (m + 1)` ka `D`, to `r2 + 1` ya `c2 + 1` bounds ke bahar.
- Kisi bhi grid ko 32-bit `int` me rakhna.
- Har throw ke baad prefix sums dobara banana, jo O(k · n · m) wapas le aata hai.

Is chapter ki related problems: `carpet-layers-grid` (akela 2D difference grid: deewar print karo), `orchard-rectangle-mangoes` (akele 2D prefix sums: fixed grid par rectangle sums) aur `updates-then-range-queries` (1D array par wahi 2-phase idea).

Interview follow-ups:

- **Agar throws aur sawaal mile-jule aayein?** Sawaalon ke beech deewar badalti hai, to prefix sums purane pad jaate hain. Tab 2D Fenwick trees kaam karte hain: unme se 4, 2 trees wali 1D range-update range-query trick ka 2D roop, har throw aur har sawaal par O(log n · log m) dete hain.
- **Agar deewar 10^9 x 10^9 ho?** Sweep ke liye bahut tiles. Throws aur sawaalon ke coordinates compress karo, taaki grid me zyada se zyada `2(k + q)` alag rows aur columns hon, aur har compressed cell ko uske asli area se weight do.
- **Agar sawaal sirf 1 tile poochhein?** Tab 1 pass kaafi hai: seedha `g[r][c]` jawab do.
- **Agar sawaal total ki jagah rectangle ki sabse badi tile poochhe?** Maximum ke liye ghatana kaam nahi karta. Difference grid se deewar banao, phir uske upar 2D sparse table ya segment tree lo.
- **Agar `v` negative ho sake (dhulai)?** Tareeke me kuch nahi badalta; bas jawab ab negative ho sakta hai, aur 64-bit type use phir bhi rakhta hai.

**Revision card:** size `(n + 2) x (m + 2)` ke `D` me 4 nishaan `+ - - +`; `D` ka 2D prefix = deewar `g`; `g` ka 2D prefix = `P`; jawab = `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`; 64-bit; O(n · m + k + q).

**Jab saare updates saare sawaalon se pehle aayein, to pass gino: difference grid values se 1 pass pehle hai, aur rectangle sums unse 1 pass baad.**
