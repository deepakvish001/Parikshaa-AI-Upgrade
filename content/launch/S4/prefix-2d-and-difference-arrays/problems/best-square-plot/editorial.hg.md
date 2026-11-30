## Samasya

**`n × m` plots ka khet diya hai, har plot par profit `a[i][j]` (kuch negative ho sakte hain), aur ek size `k`. Sabse bade total wala `k × k` square dhoondho. Total aur uske top-left plot ki row aur column print karo. Tie par sabse chhoti row, aur phir sabse chhota column print karo.**

```
Input:
3 4 2
1 -2 3 0
4 5 -1 2
-3 2 6 1

Output:
12 2 2
```

`2 × 2` ke 6 squares hain. Jinka top-left plot row 1 me hai unke total 8, 5 aur 4 hain; row 2 wale 8, 12 aur 8. Sabse accha row 2, column 2 ka square hai: `5 + (-1) + 2 + 6 = 12`.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki square kya hai aur kitne hain.

Square **theek `k` rows aur `k` columns ke plots** hai. Hum use uske top-left plot `(r, c)` se pehchaante hain. Wo rows `r` se `r + k - 1` aur columns `c` se `c + k - 1` ko dhakta hai. Uski neeche wali row `r + k - 1` maujood honi chahiye, to `r + k - 1 ≤ n`, yaani `r ≤ n - k + 1`. Isi tarah `c ≤ m - k + 1`. To:

- top-left row `r` **`1, 2, ..., n - k + 1`** par chalti hai,
- top-left column `c` **`1, 2, ..., m - k + 1`** par chalta hai,
- aur **`(n - k + 1) · (m - k + 1)` squares** hain.

`n = 3`, `m = 4` aur `k = 2` ke saath ye `2 · 3 = 6` hai, jaise example me. Sire jaancho: `k = 1` ke saath har plot apna square hai, `n · m`. `k = n = m` ke saath theek 1 square hai, poora khet. Formula ke dono sire sahi nikle.

Ab wo details jo output tay karti hain:

- **Profits negative ho sakte hain.** Sookhe saal me har square nuksaan me ho sakta hai. Tab jawab ek negative total hai, sabse kam bura.
- **Tie sabse chhoti row, phir sabse chhote column ko jaata hai.** Same total wale 2 squares me upar wala jeetta hai; agar same row par hain, to zyaada baayen wala.
- **Rows aur columns 1 se gine jaate hain.** Hum 1-based positions print karte hain.
- **Hum 3 numbers print karte hain:** total, phir `r`, phir `c`.

Hal ka dhaancha, use jaanne se pehle hi:

```
read the field -> for every top-left (r, c): total of its k x k square -> keep the best (tie rule) -> print
```

> **Note:** Loop likhne se pehle `k = 1` aur `k = n = m` ke liye squares gino. Agar tumhari seemaayein `n · m` aur 1 deti hain, to wo lagbhag pakka sahi hain. Ye 10 second ki jaanch 1D aur 2D dono me window ki zyaadatar off-by-one galtiyan pakad leti hai.

### Input ke baare me sawaal

- Khet kitna bada hai? **`1000 × 1000` tak.**
- Square kitna bada hai? **1 se `min(n, m)` tak.** Wo hamesha kam se kam ek baar samaata hai.
- Profit kitna bada hai? **-10^9 se 10^9 tak.**
- Total kitna bada ho sakta hai? **Size me `10^6 · 10^9 = 10^15` tak.** Iske liye 64 bits chahiye. 10^9 ka ek `2 × 2` square bhi `4 · 10^9` banata hai, `int` ki limit ke paar.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan,** kyunki `k ≤ n` aur `k ≤ m`.
- Kya jawab negative ho sakta hai? **Haan.**
- Kya 2 output sahi ho sakte hain? **Nahi.** Tie ka niyam ek square chunta hai.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se karte hain.

**Example 1:** upar wala `3 × 4` khet, `k = 2` → `12 2 2`.

**Kyun ye example?** Isme faayde aur nuksaan mile-jule hain, sabse accha square pehli row me nahi hai, aur 3 doosre squares 8 par tie karte hain, jo best nahi hai. Ye itna chhota hai ki har square haath se jaancha ja sake.

**Example 2:** `n = 2, m = 3, k = 2`, rows `-5 -1 -4` aur `-6 -3 -2` → `-10 1 2`.

**Kyun ye example?** Har plot nuksaan me hai. 2 squares ke total -15 aur -10 hain. Jawab -10 hai, ek negative number. Best ko 0 se shuru karne wala program yahan `0 1 1` print karta hai, aisa total jo kisi square ka nahi.

**Example 3:** `n = 3, m = 3, k = 2`, rows `0 0 5`, `0 0 5`, `5 5 0` → `10 1 2`.

**Kyun ye example?** 3 squares 10 par tie karte hain: `(1, 2)`, `(2, 1)` aur `(2, 2)`. Niyam pehle sabse chhoti row chahta hai, to `(1, 2)` jeetta hai, bhale hi `(2, 1)` ka column chhota hai. Column dar column chalne wala loop pehle `(2, 1)` se milega aur galat kona print karega.

Chalo index 0 se Example 1 par har square haath se jodte hain:

- `(1, 1)`: `1 + (-2) + 4 + 5 = 8`.
- `(1, 2)`: `-2 + 3 + 5 + (-1) = 5`.
- `(1, 3)`: `3 + 0 + (-1) + 2 = 4`.
- `(2, 1)`: `4 + 5 + (-3) + 2 = 8`.
- `(2, 2)`: `5 + (-1) + 2 + 6 = 12`.
- `(2, 3)`: `-1 + 2 + 6 + 1 = 8`.

Sabse bada 12 hai, `(2, 2)` par. Shabdon me yahi brute force hai.

Observations:

- **`(n - k + 1) · (m - k + 1)` squares hain,** aur best inme se koi bhi ho sakta hai.
- **Square ka total ek rectangle sum hai.** 2D prefix table koi bhi rectangle 4 lookups me deti hai.
- **Padosi squares apne zyaadatar plots baant-te hain.** `(1, 1)` aur `(1, 2)` ek poora column baant-te hain. Unhe phir se jodna bekaar kaam hai.
- **Best ko asli square se shuru hona chahiye,** 0 se nahi.
- **Ghoomne ka kram tie tay karta hai.** Bahar rows, andar columns, aur strict `>` "sabse chhoti row, phir sabse chhota column" dete hain.

### Brute force

Seedha tareeka har square ko shuru se jodta hai.

```
best = total of the square at (1, 1), br = 1, bc = 1
for r = 1 to n - k + 1:
    for c = 1 to m - k + 1:
        total = 0
        for i = r to r + k - 1:
            for j = c to c + k - 1:
                total = total + a[i][j]
        if total > best: best = total, br = r, bc = c
print best, br, bc
```

Ye sahi hai: har square jaancha jaata hai, rows kram se chalti hain, aur ek row ke andar columns kram se, to best total wala pehla square sabse chhoti row, phir column wala hai.

Ye kitna dheema hai? `(n - k + 1) · (m - k + 1)` squares hain, har ek me `k²` plots. Ye guna `k` par nirbhar hai. `k = 1` par ye `n · m` hai, chhota. `k = n = m` par ye `n²` hai, 1 bada square. Sabse bura beech me hai, `k = n / 2` ke paas: `n = m = 1000` aur `k = 500` ke liye ye `501 · 501 · 250000` hai, lagbhag **6 · 10^10 jod**. Hamare tests `k = 320` ke saath `600 × 700` khet use karte hain: `281 · 381 · 102400`, lagbhag `1.1 · 10^10` jod, aur C++ ka brute force wahan time se bahar ho jaata hai. Chhote tests par ye accha checker hai, hamara `brute.py`.

> **Note:** Jab keemat `(n - k + 1)² · k²` jaisa guna ho, to sabse dheema case beech wala `k` hai, sabse bada nahi. Andaaza lagaate waqt, aur tests banaate waqt, hamesha beech ki value aazmao.

### Better

1D tool pehle se madad karta hai. Har row ka prefix sum rakho: `R[i][j]` = row `i` ke plots, columns 1 se `j` tak. Phir square ki ek row `R[i][c + k - 1] - R[i][c - 1]` hai, 1 ghataav, aur square aisi `k` rows ka jod hai. Ab ek square `k²` ki jagah `k` kadam leta hai, aur poori khoj lagbhag `n · m · k` hai. `n = m = 1000` aur `k = 500` ke liye ye lagbhag `1.25 · 10^8` tak hai, jo C++ kar sakta hai, par ye ab bhi har square ke liye `k` row ke tukde jodta hai. Hum ek kadam door hain: rows ko bhi jodo.

### Optimal

2D prefix table aakhri loop hata deti hai. Define karo `P[i][j]` = rows `1..i` aur columns `1..j` ka total, row 0 aur column 0 ko 0 ke barabar rakh kar:

```
P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
```

Top-left `(r, c)` wala square `(r, c)` se `(r2, c2)` tak ka rectangle hai, jahan `r2 = r + k - 1` aur `c2 = c + k - 1`. Uska total block formula hai:

```
total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1]
```

Bada kona-block, minus row `r` ke upar ka sab, minus column `c` ke baayen ka sab, plus wo kona jo do baar kata. `P` banane ke 1 pass ke baad, har square ke 4 lookups.

Chalo Example 1 ke liye `P` bharte hain:

```
a:              P:
                 0   0   0   0   0
 1 -2  3  0      0   1  -1   2   2
 4  5 -1  2      0   5   8  10  12
-3  2  6  1      0   2   7  15  18
```

Ek cell jaancho: `P[2][3] = a[2][3] + P[1][3] + P[2][2] - P[1][2] = -1 + 2 + 8 - (-1) = 10`. Haath se, rows 1 se 2 aur columns 1 se 3 `1 - 2 + 3 + 4 + 5 - 1 = 10` hain. Mel khaata hai.

Ab 6 squares:

- `(1, 1)`: `P[2][2] - P[0][2] - P[2][0] + P[0][0] = 8 - 0 - 0 + 0 = 8`. Best 8, `(1, 1)` par.
- `(1, 2)`: `P[2][3] - P[0][3] - P[2][1] + P[0][1] = 10 - 0 - 5 + 0 = 5`.
- `(1, 3)`: `P[2][4] - P[0][4] - P[2][2] + P[0][2] = 12 - 0 - 8 + 0 = 4`.
- `(2, 1)`: `P[3][2] - P[1][2] - P[3][0] + P[1][0] = 7 - (-1) - 0 + 0 = 8`. Barabar, bada nahi: best `(1, 1)` par rehta hai.
- `(2, 2)`: `P[3][3] - P[1][3] - P[3][1] + P[1][1] = 15 - 2 - 2 + 1 = 12`. Bada: best 12, `(2, 2)` par.
- `(2, 3)`: `P[3][4] - P[1][4] - P[3][2] + P[1][2] = 18 - 2 - 7 + (-1) = 8`.

Hum `12 2 2` print karte hain. 6 total haath wale hi hain.

**Ye sahi kyun hai?** Har valid `(r, c)` ke liye formula block niyam se theek uske `k × k` plots ka jod deta hai. Dono 2 loops har valid `(r, c)` par ek baar jaate hain, rows ke kram me, aur har row ke andar columns ke kram me. `best` hamesha ab tak dekha sabse bada total rakhta hai, aur kyunki wo sirf strictly bade total par badalta hai, `(br, bc)` us kram me best total wala pehla square hai: sabse chhoti row, aur us row me sabse chhota column.

Ab lalchaane wale galat mod.

Pehla hai **`best = 0`**. Example 1 par ye phir bhi `12 2 2` print karta hai. **Par ye galat jawab deta hai!** Example 2 par koi square 0 tak nahi pahunchta, to program `0 1 1` print karta hai, aisa square total jo hai hi nahi. Best ko asli square, `(1, 1)` wale, se shuru karo, ya har sambhav total se neeche ki value se, jaise `LLONG_MIN`.

Doosra hai **loop ki seema**. 0-based code me kone `0..n - k` aur `0..m - k` hain, aur `r < n - k` 1 pehle ruk jaata hai. Ye konon ki aakhri row kabhi nahi aazmata, na konon ka aakhri column. To jis khet me best square neeche ke kinaare ya daayen kinaare ko chhoota hai, wahan ye ek bura square chunta hai. `k = n` ke saath loop `r < 0` kabhi chalta hi nahi, aur program wahi print karta hai jisse `best` shuru hua tha. `k = n = m` se jaancho: theek 1 square aazmaya jaana chahiye.

Teesra hai **`>` ki jagah `>=`**. Tab baad ka har barabar total wala square jagah le leta hai, aur Example 3 par program `10 1 2` ki jagah `10 2 2`, aakhri tie wala square, print karta hai. Operator loop ke kram ke saath tie ka niyam uthaata hai.

> **Note:** "Sabse chhoti row, phir sabse chhota column" wahi kram hai jisme row dar row chalne wala double loop squares se milta hai. Agar tie ka niyam tumhare loop ke kram se mel khaata hai, to strict `>` use muft me de deta hai. Agar mel na khaata (jaise "pehle sabse chhota column"), to tum loops ulat dete ya positions ki bhi tulna karte.

**C++: `long long` ki `(n + 1) × (m + 1)` table, 1-based.**

```cpp
vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
long long best = P[k][k];
int br = 1, bc = 1;
for (int r = 1; r <= n - k + 1; r++)
    for (int c = 1; c <= m - k + 1; c++) {
        int r2 = r + k - 1, c2 = c + k - 1;
        long long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
        if (total > best) { best = total; br = r; bc = c; }
    }
cout << best << " " << br << " " << bc << "\n";
```

`P[k][k]` `(1, 1)` wala square hai: rows 1 se `k` aur columns 1 se `k`, kaatne ko kuch nahi. Aakhri kone par `r2 = n` aur `c2 = m`, table ka aakhri cell, to kuch bhi range se bahar nahi jaata.

**Java: wahi `long[][]` ke saath.**

```java
long[][] P = new long[n + 1][m + 1];
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
long best = P[k][k];
int br = 1, bc = 1;
for (int r = 1; r <= n - k + 1; r++)
    for (int c = 1; c <= m - k + 1; c++) {
        int r2 = r + k - 1, c2 = c + k - 1;
        long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
        if (total > best) { best = total; br = r; bc = c; }
    }
System.out.println(best + " " + br + " " + bc);
```

Profits `in.nextLong()` se ek `long[][]` me padho, taaki har jod 64 bits me ho.

## Code likho

Pehle sanity checks:

- Kya `P` 64-bit hai, `(n + 1) × (m + 1)`, zero border ke saath?
- Kya `r` `n - k + 1` tak aur `c` `m - k + 1` tak chalte hain, dono shaamil?
- Kya `r2 = r + k - 1` hai, `r + k` nahi?
- Kya `best` square `(1, 1)` se shuru hota hai, 0 se nahi?
- Kya rows bahar ka loop aur columns andar ka hain, strict `>` ke saath?
- Kya print hui row aur column 1-based hain?

[[code-tabs]]

Sabhi 5 programs `P` 1 pass me banaate hain, `(1, 1)` wale square ko shuruaati best lete hain, phir har kone ko 4 lookups se jaanchte hain aur best ko sirf strictly bade total par badalte hain. C++, Java aur C 64-bit integers use karte hain; JavaScript numbers `2^53` tak, lagbhag `9 · 10^15`, exact hain, to size me `10^15` tak ke totals safe hain. C program har value seedhe `P[i][j]` me padhta hai, to use khet ke liye alag array nahi chahiye.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur table bharte, phir har square ko 4 lookups bante dekhte hain.

[[visual:square-dry-run]]

`P` ki rows 2, 12 aur 18 par khatam hoti hain. 6 squares 8, 5, 4, 8, 12 aur 8 dete hain. Best sirf ek baar khiskta hai, 8 se 12, `(2, 2)` par. `(2, 1)` par 8 ka tie use nahi hilaata.

**Time complexity:** O(n · m). `P` banana har plot par 1 kadam hai, aur khoj har kone par 4 lookups karti hai, zyaada se zyaada `n · m` kone. `10^6` plots ke liye ye kuch million kadam hain, `k = n / 2` par brute force ke lagbhag `6 · 10^10` ke saamne.

**Space complexity:** table ke liye O(n · m), 8 bytes ki `10^6` values, 8 MB.

Dilchasp observations:

- **Fixed-size square ek rectangle sum hai.** 1D ki "length `k` ki window" 2D me "side `k` ka square" ban jaati hai, aur wahi prefix soch uska jawab deti hai.
- **Brute force beech wale `k` par sabse dheema hai.** `(n - k + 1)² · k²` `k = n / 2` ke paas sabse upar hota hai.
- **Shuruaati best asli hona chahiye.** Negative profits ke saath 0 ek nakli total hai.
- **Tie loop ke kram aur operator me rehta hai.** Bahar rows, andar columns, strict `>`.
- **`k = n = m` seema ka test hai.** Theek 1 square aazmaya jaana chahiye.

Humne kaise test kiya:

- Brute force ne, har square cell dar cell jod kar, har chhota test jaancha.
- Jin kheton me har plot nuksaan me hai, wo `best = 0` pakadte hain.
- Jin kheton me neeche-daayen wala square hi akela best hai, aur `k = n` wale khet, 1 pehle rukne wale loops pakadte hain.
- Saare-zero khet, dohraaye gaye pattern aur Example 3 me kai ties hain, aur wo `>=` aur column-pehle loop pakadte hain.
- 10^9 se bhare khet 2^31 se bahut aage ke totals banate hain.
- `k = 320` ke saath `600 × 700` khet cell dar cell brute force se lagbhag `1.1 · 10^10` jod karwata hai.

Aam galtiyan:

- Best ko 0 se shuru karna.
- Kone ke loops jo 1-based code me `n - k` par, ya 0-based code me `n - k - 1` par ruk jaate hain.
- `r + k - 1` ki jagah `r2 = r + k`.
- `>=`, ya columns ko bahar ka loop banana, jo tie ka niyam todta hai.
- 0-based row ya column print karna.
- `P` ko `int` me rakhna.

Is chapter ke related problems: `orchard-rectangle-mangoes` (kai diye gaye rectangles ke liye wahi block formula), `hall-seat-count` (0/1 grid se ginna), aur `remove-one-booking-max-free` (difference arrays, phir saare vikalpon me sabse accha chunaav).

Interview follow-ups:

- **Agar plot square nahi, `h × w` ka ho to?** Wahi loops, `r2 = r + h - 1` aur `c2 = c + w - 1` ke saath; aur kuch nahi badalta.
- **Agar kisi bhi size ka sabse bada square chahiye jiska total budget `B` se zyaada na ho, saare profits positive?** Fixed kone ke liye total side ke saath badhta hai, to table ke saath side par binary search karo, ya pointer khiskao.
- **Agar kisi bhi shape ka sabse accha rectangle chahiye to?** Ye mushkil problem hai: upar aur neeche ki rows fix karo, columns ko column sums ke 1 array me dabao, aur 1D best-subarray scan chalao. Lagbhag O(n² · m).
- **Agar 2 sabse acche squares chahiye jo overlap na karein to?** Har row ke liye uske poori tarah upar aur poori tarah neeche ka best square pehle se nikaalo, phir har bantwaara aazmao.
- **Agar memory tang ho to?** `P` ki sirf aakhri `k + 1` rows rakho, kyunki square ko sirf rows `r - 1` aur `r + k - 1` chahiye.

**Revision card:** `P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]`; square `(r, c)` = `P[r + k - 1][c + k - 1] - P[r - 1][c + k - 1] - P[r + k - 1][c - 1] + P[r - 1][c - 1]`; `r` 1..`n - k + 1`, `c` 1..`m - k + 1`; best `(1, 1)` se shuru; strict `>`; O(n · m), 64-bit.

**Fixed-size square bas ek aur rectangle hai: 2D prefix table ek baar banao, seemaayein `k = 1` aur `k = n` se jaancho, aur loop ka kram aur strict `>` tie ka niyam uthaayein.**
