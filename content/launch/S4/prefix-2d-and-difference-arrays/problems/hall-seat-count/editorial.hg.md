## Samasya

**`n` rows aur `m` columns ka hall ka map diya hai, jisme `.` khaali seat hai aur `#` bhari. `q` requests ka jawab do. Har request ek block ko uski aage-baayen seat `(r1, c1)` aur peeche-daayen seat `(r2, c2)` se batati hai, aur poochti hai ki block me kitni khaali seats hain.**

```
Input:
3 5 3
.#..#
##.#.
..#..
1 1 3 5
2 2 3 4
1 3 2 3

Output:
9
3
2
```

Rows me 3, 2 aur 4 khaali seats hain, to poore hall me 9. Block rows 2 se 3, columns 2 se 4 `#.#` ke neeche `.#.` hai, jisme `1 + 2 = 3` khaali seats hain. Block rows 1 se 2, column 3 `.` ke neeche `.` hai, to 2.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki kya gina jaata hai aur map kaise padha jaata hai.

Block seats ka ek **rectangle** hai: rows `r1` se `r2` aur columns `c1` se `c2` tak ki har seat, **dono sire shaamil**. Hum sirf `.` wali seats ginte hain, khaali wali. `#` kuch nahi jodta.

Map **strings** ke roop me aata hai, har row ki 1 line, bina spaces ke. Line `i` row `i` hai, aur us line ka character `j` column `j` hai. Zyaadatar languages string ko 0 se index karti hain, to row `i`, column `j` (dono 1-based) ki seat line `i` ka character `j - 1` hai. Ye khiskaav ek hi jagah rakho, jahan seat padhte ho, aur baaki har jagah 1-based rows aur columns use karo.

Jodi ka pehla number hamesha **row** hai, doosra **column**. Hamara hall chauda (`n < m`) ya lamba (`n > m`) ho sakta hai, aur Example 2 lamba hai: 4 rows, 2 columns. Agar code inhe mila de, to wo galat seats ginta hai, ya hall ke kinaare ke paar padhta hai.

Hal ka dhaancha, use jaanne se pehle hi:

```
read the map -> turn each seat into 1 (free) or 0 (taken) -> prepare once -> each block in O(1) -> print
```

> **Note:** "Range me X waali cheezein gino" chhupa hua jod hai. Har cheez ko 1 do agar wo X maanti hai aur 0 agar nahi, aur ginti un 0 aur 1 ka jod hai. Ab har prefix sum trick ginti ke liye bhi chalti hai.

### Input ke baare me sawaal

- Hall kitna bada hai? **`1000 × 1000` tak, yaani 10^6 seats tak.**
- Kitni requests? **10^5 tak.**
- Kaunse characters aa sakte hain? **Sirf `.` aur `#`,** har line me theek `m`.
- Line kaisi dikhti hai? **`m` characters chipke hue, jaise `.#..#`.** Tum use ek string ki tarah padhte ho, `m` alag tokens ki tarah nahi.
- Kya har block hall ke andar hai, `r1 ≤ r2` aur `c1 ≤ c2` ke saath? **Haan.**
- Kya 64 bits chahiye? **Nahi.** Ginti zyaada se zyaada `10^6` hai, `int` ki limit lagbhag `2.1 · 10^9` se bahut neeche.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan,** jab block ki har seat bhari ho.
- Kya jawab hamesha hai? **Haan.** Block me kam se kam 1 seat hoti hai.
- Har request ki ek line, kram se? **Haan.**

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se karte hain.

**Example 1:** upar wala 3 × 5 hall, blocks `1 1 3 5`, `2 2 3 4` aur `1 3 2 3` → `9, 3, 2`.

**Kyun ye example?** Doosra block row 2 se shuru hota hai, to galti se row `r1` kaatne wala formula row 2 ki khaali seat kho deta hai aur 3 ki jagah 2 print karta hai. Teesra block 1 column chauda hai, sabse patla block jo akeli seat nahi hai.

**Example 2:** 4 rows aur 2 columns ka lamba hall (`..`, `#.`, `.#`, `..`), blocks `2 1 4 2` aur `1 2 1 2` → `4, 1`.

**Kyun ye example?** `n = 4` aur `m = 2` alag hain. Rows aur columns ulatne wala program "row 2, column 4" dhoondhta hai, ek seat jo hai hi nahi. Doosra block ek akeli seat hai.

**Example 3:** hall `###` ke neeche `#.#`, blocks `1 1 2 3` aur `1 1 1 3` → `1, 0`.

**Kyun ye example?** Lagbhag har seat bhari hai. Jawab chhote hain, aur doosra 0 hai. `.` ki jagah `#` ginne wala program 5 aur 3 print karta hai, jo gadbad turant dikha deta hai.

Chalo index 0 se Example 1 par, block `2 2 3 4` ke saath, haath se ginte hain. Row 2 `##.#.` hai; uske columns 2 se 4 `#.#` hain, 1 khaali seat. Row 3 `..#..` hai; uske columns 2 se 4 `.#.` hain, 2 khaali seats. Total 3. Ek 2 × 3 block ke liye 6 seats dekhni padi.

Observations:

- **Haath se ginne ki keemat block ka area hai.** `w` seats ki `h` rows matlab `h · w` baar dekhna.
- **Ginti 0 aur 1 ka jod hai.** Khaali 1 hai, bhari 0.
- **To lesson wali 2D prefix table har block ka jawab 4 lookups me deti hai.**
- **Naya hissa sirf badlaav hai** character se number me, aur use `.` ko 1 banana hai, `#` ko nahi.

### Brute force

Seedha tareeka har block ki har seat dekhta hai.

```
for each block (r1, c1, r2, c2):
    free = 0
    for i = r1 to r2:
        for j = c1 to c2:
            if map[i][j] is '.': free = free + 1
    print free
```

Ye saaf taur par sahi hai: block ki har seat ek baar dekhi jaati hai, aur sirf `.` gina jaata hai.

Ye kitna dheema hai? Block poora hall ho sakta hai, `10^6` seats, aur `10^5` requests ho sakti hain: `10^5 · 10^6 = 10^11` baar dekhna. Ek second me lagbhag `10^9` simple kadam ke hisaab se ye kareeb 100 seconds hai. Hamare chhote tests par yahi checker hai, `brute.py`.

### Better

Pehla sudhaar sirf 1D tool use karta hai. Har row ke liye uska apna prefix count banao: `R[i][j]` = row `i` me, columns 1 se `j` tak ki khaali seats. Phir block ki ek row `R[i][c2] - R[i][c1 - 1]` hai, ek akela ghataav, aur block uski saari rows par iska jod hai:

```
free = 0
for i = r1 to r2:
    free = free + R[i][c2] - R[i][c1 - 1]
```

Ab har request `r2 - r1 + 1` kadam leti hai, zyaada se zyaada `n = 1000`. `10^5` requests ke liye ye `10^8` kadam tak hai. Ye `10^11` se bahut bada sudhaar hai, aur C++ me ye pass bhi ho jaata. Par ye ab bhi rows par ek ek karke chalta hai, aur Python me `10^8` kadam bahut zyaada samay lete hain. Rows hi wo hissa hain jo hum ab bhi baar baar jod rahe hain. To chalo rows ko bhi jodte hain: row prefixes ka rows par prefix theek 2D table hai.

### Optimal

Hall ko numbers me badlo: `seat(i, j) = 1` agar seat `.` hai, warna `0`. Phir define karo

```
P[i][j] = the free seats in rows 1..i and columns 1..j
```

row 0 aur column 0 poore 0 ke saath. Ye bilkul kisi bhi 2D prefix table ki tarah bharti hai:

```
P[i][j] = seat(i, j) + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
```

`(i, j)` ke upar ka block aur uske baayen ka block apna overlap, `P[i - 1][j - 1]`, do baar ginte hain, to hum use ek baar ghataate hain.

Request bada kona-block hai, minus row `r1` ke upar ka sab, minus column `c1` ke baayen ka sab, plus wo kona jo do baar ghataya gaya:

```
free = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
```

Chalo Example 1 ke liye `P` bharte hain. Har seat ke neeche uski 0/1 value, phir table:

```
map:     0/1:         P:
                      0  0  0  0  0  0
.#..#    1 0 1 1 0    0  1  1  2  3  3
##.#.    0 0 1 0 1    0  1  1  3  4  5
..#..    1 1 0 1 1    0  2  3  5  7  9
```

Ek cell jaancho: `P[2][3] = 1 + P[1][3] + P[2][2] - P[1][2] = 1 + 2 + 1 - 1 = 3`. Haath se, rows 1 se 2 aur columns 1 se 3 `.#.` aur `##.` hain, 3 khaali seats. Mel khaata hai.

Ab 3 blocks:

- `1 1 3 5`: `P[3][5] - P[0][5] - P[3][0] + P[0][0] = 9 - 0 - 0 + 0 = 9`.
- `2 2 3 4`: `P[3][4] - P[1][4] - P[3][1] + P[1][1] = 7 - 3 - 2 + 1 = 3`.
- `1 3 2 3`: `P[2][3] - P[0][3] - P[2][2] + P[0][2] = 3 - 0 - 1 + 0 = 2`.

Haath wale jawab hi.

**Ye sahi kyun hai?** `P[i][j]` kona-block `(1, 1)..(i, j)` ki 0/1 values jodta hai, to wo wahan ki khaali seats ki ginti hai. Request me, block ke andar ki seat `P[r2][c2]` me ek baar gini jaati hai aur kisi kaat me nahi. Block ke upar ki seat (`r1` se pehle ki rows) `P[r2][c2]` aur `P[r1 - 1][c2]` me hai, to kat jaati hai. Block ke baayen ki seat isi tarah `P[r2][c1 - 1]` se kat jaati hai. Upar aur baayen wali seat sabhi 4 terms me hai: `1 - 1 - 1 + 1 = 0`. Sirf block ki apni seats bachti hain, aur har ek apna 0 ya 1 jodti hai.

Ab lalchaane wale galat mod.

Pehla hai **`r1` par off-by-one**. "Block ke upar ki rows kaato" code me `P[r1][c2]` ban jaata hai, kyunki `r1` hi wo number hai jo hume mila. Ye row `r1` ko bhi kaat deta hai, aur row `r1` block ke andar hai. `2 2 3 4` par ye 3 ki jagah `7 - 4 - 2 + 1 = 2` print karta hai: row 2, column 3 ki khaali seat kat gayi. **Par row 1 se shuru hone wala block bhi galat hota hai!** `P[1][...]` 0 nahi hai, to poora hall `9 - 3 = 6` nikalta hai. Bug sirf tab chhupta hai jab block ki row `r1` me koi khaali seat na ho. **Row `r1` ke upar ki rows `r1 - 1` par khatam hoti hain.** Har baar zor se bolo, row ke liye bhi aur column ke liye bhi.

Doosra hai **galat character ginna**. "Map par ek nishaan" sochte hue `== '#'` likh dena aasaan hai. Tab table bilkul sahi hai, par bhari seats ginti hai. Example 3 par ye 5 aur 3 print karta hai. Seekh: aisa case test karo jahan dono ginti bahut alag hon, taaki gadbad chhup na sake.

Teesra hai **rows aur columns ulte**. Kuch log jodi ko `(x, y)` padhte hain, `x` daayen jaata hua, to `x` column hai. Phir code `P[c2][r2]` maangta hai. Square hall par ye block ki mirror image ginta hai, jo aksar alag number hai. `n ≠ m` wale hall par ye aisi row maang sakta hai jo hai hi nahi. Ilaaj ek niyam hai, har jagah rakha hua: **pehla index row, doosra index column**, map me, `P` me, aur request me.

> **Note:** Grids ke liye acchi aadat: loop variables ka naam hamesha row ke liye `i` aur column ke liye `j` rakho, aur har jodi ko `(row, column)` padho. Jab naamon ka matlab kabhi nahi badalta, to code padhte waqt ulte indexes turant dikh jaate hain.

**C++: map `vector<string>` ke roop me, `P` `(n + 1) × (m + 1)` ints ke roop me.**

```cpp
vector<string> hall(n);
for (auto& row : hall) cin >> row;
vector<vector<int>> P(n + 1, vector<int>(m + 1, 0));
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++) {
        int seat = hall[i - 1][j - 1] == '.' ? 1 : 0;
        P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
    }
// for each request:
int free = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
```

`cin >> row` map ki ek poori line padhta hai, kyunki map me spaces nahi hain. `hall[i - 1][j - 1]` akeli jagah hai jahan 0-based string 1-based grid se milti hai.

**Java: `String[]` aur `int[][]`.**

```java
String[] hall = new String[n];
for (int i = 0; i < n; i++) hall[i] = in.next();
int[][] P = new int[n + 1][m + 1];
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++) {
        int seat = hall[i - 1].charAt(j - 1) == '.' ? 1 : 0;
        P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
    }
// for each request:
int free = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
```

`in.next()` agla word deta hai, aur map ki line ek word hai. `int` kaafi hai kyunki koi ginti `10^6` se aage nahi jaati.

## Code likho

Agar formula saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya map ki har line `m` characters ki ek string ki tarah padhi jaati hai?
- Kya `.` 1 aur `#` 0 banta hai?
- Kya `P` ka size `(n + 1) × (m + 1)` hai, zero border ke saath?
- Kya row `i`, column `j` ki seat line `i - 1` ke character `j - 1` (0-based) se padhi jaati hai?
- Kya request `r1 - 1` aur `c1 - 1` use karti hai, kabhi akela `r1` ya `c1` nahi?
- Kya pehla index hamesha row hai?

[[code-tabs]]

Sabhi 5 programs table bharte waqt har seat ko 0 ya 1 me badalte hain, phir har request ka jawab 4 lookups se dete hain. Wo output jama karke ek baar print karte hain, kyunki `10^5` lines ho sakti hain. JavaScript program `P` ko ek flat `Int32Array` me rakhta hai, jahan `P[i][j]` `i · (m + 1) + j` par baithta hai. C program map ki har line `scanf("%1001s")` se 1002 bytes ke buffer me padhta hai, jo 1000 characters aur aakhri `\0` ke liye kaafi hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur table ko row dar row bharte, phir har request ko 4 lookups bante dekhte hain.

[[visual:hall-dry-run]]

3 rows ke aakhri cells 3, 5 aur 9 hain: aage ki 1, 2 aur 3 rows ki khaali seats. Phir blocks `9 - 0 - 0 + 0 = 9`, `7 - 3 - 2 + 1 = 3` aur `3 - 0 - 1 + 0 = 2` dete hain.

**Time complexity:** O(n · m + q). Table banana har seat par 1 kadam hai, `10^6` tak, aur har request 4 lookups hai, `4 · 10^5` tak. Brute force ko `10^11` tak chahiye.

**Space complexity:** O(n · m): map aur table, lagbhag `10^6` characters aur `10^6` ints, kareeb 5 MB.

Kisi bhi output par ek jaldi sanity check: jawab kabhi apne block ke area, `(r2 - r1 + 1) · (c2 - c1 + 1)`, se bada nahi ho sakta, aur kabhi negative nahi. Agar program negative ginti, ya block me jitni seats hain usse zyaada khaali seats print kare, to formula me galat sign ya galat index hai. Example 1 me areas 15, 6 aur 2 hain, aur jawab 9, 3 aur 2 unke andar hain.

Dilchasp observations:

- **Ginna 0 aur 1 jodna hai.** Ye dikh gaya to har prefix sum tool ginti ke liye chalta hai.
- **Badlaav hi akela naya code hai.** Table aur formula wahi hain jo aam ki ginti ya rupayon ke liye.
- **`r1 - 1` aur `c1 - 1` wahan hain jahan "upar" aur "baayen" ke hisse khatam hote hain.** Galti ki ye sabse aam jagah hai.
- **Pehle rows, phir columns.** `n ≠ m` wala hall wo test hai jo ulat-pulat pakadta hai.
- **64 bits nahi chahiye.** Sabse badi sambhav ginti, `10^6`, `int` me aasaani se samaati hai.

Humne kaise test kiya:

- Brute force ne, har block ki har seat gin kar, har chhota test jaancha.
- Aise blocks jinki pehli row hi akeli khaali seats wali hai `P[r1 - 1][...]` ki jagah `P[r1][...]` pakadte hain.
- Zyaadatar khaali ya zyaadatar bhari seats wale halls `#` ginna pakadte hain.
- 1 row, 1 column, aur chaude aur lambe halls ulte rows aur columns pakadte hain.
- Ek square hall jahan block aur uski mirror image ki ginti alag hai, `n = m` hone par bhi ulat-pulat pakadta hai.
- Akeli seat wale blocks, aur aakhri row aur column wale blocks, table ke kinaare jaanchte hain.
- `10^4` requests ke saath `6.4 · 10^5` seats tak ke halls, aur `10^5` requests ke saath 1 seat ka hall, speed jaanchte hain.

Aam galtiyan:

- `- 1` waale roop ki jagah `P[r1][c2]` ya `P[r2][c1]`.
- `.` ki jagah `#` ginna.
- `P[c][r]` dekhna, ya map ko column dar column padhna.
- Map ki line ko spaces maan kar character dar character padhna, jab usme koi space nahi.
- Bhool jaana ki string 0-based hai: column `j` ke liye `row[j - 1]` ki jagah `row[j]`.

Is chapter ke related problems: `orchard-rectangle-mangoes` (wahi table 10^9 tak ke numbers par, jahan 64 bits maayne rakhte hain), `best-square-plot` (block formula har `k × k` square ki tulna ke liye), aur `carpet-layers-grid` (pehle 2D difference array se grid banao, phir gino).

Interview follow-ups:

- **Agar centre head ko fixed size `h × w` ka aisa block chahiye jisme kam se kam `x` khaali seats hon to?** Har top-left kone par chalo aur har block O(1) me jaancho; kul `O(n · m)`.
- **Agar requests ke beech seats bharti jaayein to?** Har badlaav `P` ke kai cells khiskaata hai. Kai badlaavon ke saath 2D Fenwick tree dono ko O(log n · log m) me sambhaalta hai.
- **Agar sabse bada poora-khaali square chahiye to?** Wo alag tool hai, grid par DP, par table kisi bhi ek square ko O(1) me jaanch sakti hai, to side length par binary search bhi chalti hai.
- **Agar seats 3 tarah ki hon, jaise khaali, bhari aur tooti?** Har tarah ki ek table rakho, ya jo tarah ginni hai uski ek table.
- **Agar har request poori row band ki khaali seats poochhe, rows `r1` se `r2`, har column ke saath?** Tab `c1 = 1` aur `c2 = m`, aur formula `P[r2][m] - P[r1 - 1][m]` ban jaata hai, row totals par seedha 1D prefix.
- **Agar map bahut bada ho par usme bas kuch khaali seats hon to?** Khaali seats ko points ki tarah rakho aur rectangle me points sorting aur Fenwick tree se offline gino.

**Revision card:** seat = `.` ke liye 1, `#` ke liye 0; `P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]`; block = `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`; O(n · m + q).

**Rectangle me cheezein ginne ke liye har cheez ko 1 aur baaki sab ko 0 do, aur 2D prefix table kisi bhi block ko 4 lookups me gin deti hai.**
