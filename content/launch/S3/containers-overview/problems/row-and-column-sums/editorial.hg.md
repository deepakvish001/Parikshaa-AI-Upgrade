## Samasya

**Ek farm `r` × `c` plots ke grid me bata hai, aur har plot me ek profit ya loss hai. Har row ka total print karo, phir har column ka total. Ek total 32-bit `int` se kahin bada ho sakta hai.**

```
Input:
2 3
1 2 3
4 5 6

Output:
6 15
5 7 9
```

Row 1 hai 1 + 2 + 3 = 6 aur row 2 hai 4 + 5 + 6 = 15. Column 1 hai 1 + 4 = 5, column 2 hai 2 + 5 = 7, aur column 3 hai 3 + 6 = 9.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Kisi bhi grid problem me pehle poochho "kaunsa number rows hai aur kaunsa columns?" Phir poochho "ek sum kitna bada ho sakta hai?" Is problem me dono sawaalon ke peeche ek bug chhupa hai.

Statement ko tod kar dekho:

- **Pehli line `r c` hai:** `r` rows, phir `c` columns.
- **Phir `r` lines**, har ek me `c` numbers: farm ki ek row.
- **2 lines print karo:** `r` row totals, phir `c` column totals.

Hal ka dhaancha:

```
r x c grid -> r row sums, c column sums
```

### Input ke sawaal

- Grid kitna bada? **`r · c ≤ 8 · 10^4`.** Ye 80000 plots ki 1 row ho sakti hai, ya 1 plot ki 80000 rows.
- Ek plot kitna bada? **−10^9 se 10^9.** Ek plot `int` me aata hai.
- Ek sum kitna bada? 8 · 10^4 · 10^9 = 8 · 10^13 tak. Iske liye C++ me `long long` aur Java me `long` chahiye.

### Output ke sawaal

- Kitne numbers? **Pehli line par `r` aur doosri par `c`.**

## Hal tak pahuncho

Chalo kuch farms haath se jodte hain.

**Example 1:** 2 × 3 grid `1 2 3 / 4 5 6` → rows `6 15`, columns `5 7 9`.

**Kyun ye example?** Ye square nahi hai, to dikhta hai ki 2 row totals aur 3 column totals hain.

**Example 2:** 2 × 3 grid `10^9 10^9 10^9 / −10^9 −10^9 −10^9` → rows `3000000000 -3000000000`, columns `0 0 0`.

**Kyun ye example?** 3000000000 sabse bade `int` 2147483647 se bada hai. `int` sums wala program row 1 ke liye -1294967296 aur row 2 ke liye 1294967296 print karta hai: dono disha me galat.

**Example 3:** 3 × 1 grid `−5 / 7 / −2` → rows `-5 7 -2`, column `0`.

**Kyun ye example?** Ye 1 plot ki 3 rows hain. Jo program `r` se pehle `c` padhta hai, wo ise 3 plots ki 1 row samajhta hai aur dono 2 output lines ulat deta hai.

Observations:

- Har plot theek 1 row aur theek 1 column ka hissa hai.
- To har plot 2 sums me judta hai: `rowSum[i]` aur `colSum[j]`.
- Grid par ek walk sums ke dono arrays bhar deta hai.

### Brute force

Grid store karo. Har row ke liye uske `c` cells jodo. Phir alag se, har column ke liye saari `r` rows me neeche chalo aur jodo.

```
for i in 0..r-1: rowSum[i] = sum of grid[i][0..c-1]
for j in 0..c-1: colSum[j] = sum of grid[0..r-1][j]
```

Ye sahi hai aur pehle se O(r · c) hai. Bas grid par 2 baar chalta hai, aur column wala walk row se row koodta hai, jo memory me row ke saath chalne se dheema hai.

### Optimal

Grid par ek baar chalo, row by row, aur har cell ko uske dono sums me jodo:

```
rowSum = r zeros, colSum = c zeros      // 64-bit
for i in 0..r-1:
    for j in 0..c-1:
        rowSum[i] += grid[i][j]
        colSum[j] += grid[i][j]
print rowSum, then colSum
```

Ab containers:

- **C++ `vector<vector<long long>> grid(r, vector<long long>(c))`:** `r` rows ka ek vector, har row `c` cells ka apna vector. `grid[i][j]` matlab row `i`, column `j`. Har row memory ka alag block hai, to isme `r + 1` allocations hote hain. 1 cell ki 80000 rows ke liye ye 80001 chhote blocks hain: chal jaata hai, par `grid[i * c + j]` ke saath ek flat `vector<long long>(r * c)` halka hota.
- **Java `long[][] grid = new long[r][c]`:** wahi shape. Ye row arrays ke `r` references ka ek array hai. `long[]` asli numbers rakhta hai; `ArrayList<ArrayList<Long>>` har cell ko ek object me box karta, jisme kahin zyada memory aur time lagta.
- **Sums** `vector<long long>` / `long[]` hain. Java me ye khud 0 se shuru hote hain; C++ me hum constructor ko 0 dete hain.

C reference dikhata hai ki grid store karne ki zaroorat bhi nahi: har number padhte hi use uske 2 sums me jod do.

Ab lalchane wala galat raasta. Har plot `int` me aata hai, to `vector<int> rowSum(r)` theek lagta hai. **Lekin ye galat jawab deta hai!** Example 2 par row 1 hai 10^9 + 10^9 + 10^9 = 3000000000, jo 2147483647 se aage hai. `int` ghoom jaata hai aur program -1294967296 print karta hai. Hisson ka size total ke size ke baare me kuch nahi batata.

> **Note:** C++ me `long long sum = a + b;` bhi galat hai agar `a` aur `b` `int` hain: jod pehle `int` me hota hai. Sum variable ko `long long` banao aur usme jodo, ya ek side ko `1LL *` se cast karo. Java me 2 `int`s ke saath `long sum = a + b;` par bhi yahi baat hai.

Doosra jaal `r` aur `c` ka order hai. Jo program `cin >> c >> r` likhta hai, wo wahi numbers usi order me padhta hai, to kuch crash nahi hota. Par wo unhe galat lambai ki rows me kaat-ta hai. Square grid par isse kuch nahi badalta, isliye ye pehla test jo tum try karo use paas kar sakta hai. Example 3 par ye `0` aur phir `-5 7 -2` print karta hai, dono 2 lines ulti.

> **Note:** Har grid program ko aise grid par test karo jo square na ho, jaise 1 × 5 aur 5 × 1. Square examples row aur column ki gadbad chhupa dete hain.

## Code likho

Pehle sanity checks:

- Kya sums 64-bit hain: `long long` ya `long`?
- Kya `r` `c` se pehle padha jaata hai, aur kya `grid[i][j]` row `i`, column `j` hai?
- Kya code 1 × 80000 aur 80000 × 1 dono par chalta hai?
- Kya output ek string me banke ek baar print hota hai?

[[code-tabs]]

C++ grid ko `vector<vector<long long>>` me rakhta hai. Java `long[][]` use karta hai aur `StreamTokenizer` se padhta hai; uska `double` `nval` 10^9 tak har value theek-theek rakhta hai. Python lists ki list use karta hai, aur uske integers kabhi overflow nahi hote. JavaScript seedhe `Number` sums use kar sakta hai, kyunki 8 · 10^13 2^53 se neeche hai.

## Jaancho aur seekho

Chalo code ko pehle sample, 2 × 3 grid, par chalate hain. Dekho har cell 1 row sum aur 1 column sum me kaise jaata hai.

[[visual:grid-sums-dry-run]]

**Time complexity (samay):** O(r · c): har cell 2 baar juda, ek baar apni row me aur ek baar apne column me.

**Space complexity:** store kiye grid ke liye O(r · c), aur sums ke liye O(r + c). Grid store kiye bina (jaise C me), sirf O(r + c).

Dilchasp observations:

- **Ek cell, do sums.** Ek pass ek saath kai jawab bhar sakta hai.
- **Sum ko apne hisson se chauda type chahiye.** 10^9 ke 3 numbers hi `int` ki seema paar kar dete hain.
- **Grid vectors ka vector hai.** C++ aur Java me har row apna block hai; bahut saari chhoti rows ke liye flat array halka raasta hai.

Aam galtiyan:

- `int` sums, jo 2147483647 ke baad overflow hote hain.
- `r` se pehle `c` padhna, jo sirf non-square grids par dikhta hai.
- Java me `ArrayList<ArrayList<Long>>` use karna, jo har cell ko box karta hai.

Is chapter ke related sawaal: `transpose-jagged-grid` (alag-alag lambai ki rows) aur `insert-at-positions` (size badalne par vector kya karta hai, uske baare me aur).

Interview follow-ups:

- **Agar poore farm ka sum bhi chahiye?** Row sums jod do. Ye zyada se zyada 8 · 10^13 hai, abhi bhi 64 bits ke andar.
- **Agar grid 10^5 × 10^5 ho aur cells 10^9 tak?** Row sum 10^14 tak jaata hai, theek hai; total 10^19 tak jaata hai, jo lagbhag 9.2 · 10^18 ki 64-bit seema paar karta hai. Total ke liye C++ me `__int128` ya Java me `BigInteger` chahiye.

**Revision card:** `vector<vector<long long>>` / `long[][]` jisme `grid[i][j]` = row `i`, column `j`; `c` se pehle `r` padho; ek pass me har cell ko `rowSum[i]` aur `colSum[j]` me jodo; saare sums 64-bit.

**Ek pass, do sums, 64 bits, aur hamesha aisa grid test karo jo square na ho.**
