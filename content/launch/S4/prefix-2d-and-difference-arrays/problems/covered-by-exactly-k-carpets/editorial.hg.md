## Samasya

**Ek yard me cells ki `n` rows aur `m` columns hain. Uspar `k` sheets daali jaati hain; sheet `s` row `r1`, column `c1` se row `r2`, column `c2` tak ka rectangle dhakti hai. `t` diya hai; print karo kitni cells theek `t` sheets ke neeche hain, aur kitni cells kam se kam 1 sheet ke neeche hain.**

```
Input:
3 4 3 2
1 1 2 2
2 2 3 4
1 2 2 3

Output:
2 10
```

Har cell par sheets ki ginti row 1 me `1 2 1 0`, row 2 me `1 3 2 1` aur row 3 me `0 1 1 1` hai. Theek 2 sheets cells (1, 2) aur (2, 3) par hain, to pehla number 2 hai. 12 me se sirf 2 cells khaali hain, to `12 - 2 = 10` cells dhaki hain.

## Samasya samjho

Turant code par mat koodo. Task ke 2 hisse hain jo aasaani se mil jaate hain: har cell par kitni sheets hain ye **banana**, aur us number ke hisaab se cells **ginna**. Pehla hissa `carpet-layers-grid` jaisa hi hai; doosre hisse me ye problem apne jaal bichhata hai. Chalo tukdon ke naam rakhte hain.

- **Cell ki cover ginti:** `k` me se kitni sheets use dhakti hain. Ise `cover[i][j]` kaho. Khaali cell ke liye ye 0 hai.
- **Pehla jawab:** `cover[i][j] = t` wali cells ki ginti. Theek `t`, `t` ya zyada nahi.
- **Doosra jawab:** `cover[i][j] ≥ 1` wali cells ki ginti. Ye `n · m` me se khaali cells ghataane ke barabar hai.

Ye raha Sample 1 cover gintiyon ke grid ki tarah:

| | col 1 | col 2 | col 3 | col 4 |
|---|---|---|---|---|
| row 1 | 1 | 2 | 1 | 0 |
| row 2 | 1 | 3 | 2 | 1 |
| row 3 | 0 | 1 | 1 | 1 |

`t = 2` ke saath hum 2 dhoondhte hain: aise 2 hain. Cell (2, 2) me 3 hai, aur 3 2 se zyada hai, par "theek 2" use shaamil nahi karta. 0 wali khaali cells hain: unme se 2, to 10 cells dhaki hain.

> **Note:** Jab task "theek" (exactly) kahe, to interviewer ko ek number ke saath wapas bolo: "3 sheets ke neeche wali cell `t = 2` ke liye nahi ginegi, sahi?". Is tarah ke problem par zyaadatar galat jawab "theek" ko "kam se kam" padhne se, ya ulta, aate hain, aur dono version kai chhote inputs par ek jaisa output dete hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, k, t -> record each sheet cheaply -> build every cover count once -> count == t and >= 1 -> print 2 numbers
```

### Input ke sawaal

- Yard kitna bada? **1000 by 1000 tak,** yaani `10^6` cells tak.
- Kitni sheets? **10^5 tak.**
- Kya sheet 1 cell ya poora yard ho sakti hai? **Haan aur haan.**
- Kya sheets overlap ya repeat ho sakti hain? **Haan.** Har copy ginti hai.
- `t` kya values le sakta hai? **0 se `k` tak.** `t = 0` chalta hai, aur `t = k` bhi.
- Kya sheet ki har cell yard ke andar hai? **Haan:** `1 ≤ r1 ≤ r2 ≤ n` aur `1 ≤ c1 ≤ c2 ≤ m`, kone shaamil.

### Output ke sawaal

- Kya print hota hai? **1 line me 2 numbers.**
- Kya pehla number 0 ho sakta hai? **Haan,** jab kisi cell par theek `t` sheets na hon. Ye galti nahi; hum 0 print karte hain.
- Kya doosra number 0 ho sakta hai? **Nahi.** Kam se kam 1 sheet hai aur wo kam se kam 1 cell dhakti hai.
- Ye kitne bade ho sakte hain? Zyada se zyada `n · m = 10^6`. Cover ginti zyada se zyada `k = 10^5` hai. Dono `int` me aate hain; totals ke liye phir bhi hum 64 bits lete hain, kyunki iski koi keemat nahi.
- `t = 0` ka matlab kya hai? **Pehla number khaali cells ginta hai.** Tab 2 numbers jud kar theek `n · m` bante hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch yard haath se ginte hain.

**Example 1:** Sample 1, 3 by 4 ka yard 3 sheets aur `t = 2` ke saath → `2 10`.

**Kyun ye example?** Isme 0, 1, 2 aur 3 sheets wali cells hain, to "theek 2" aur "kam se kam 2" alag jawab dete hain (2 aur 3). Ek sheet aakhri row aur column se pehle ruk jaati hai, to uska 4th kona asli cell par girta hai, aur ek sheet aakhri row aur aakhri column tak pahunchti hai. Ye 12 cells hain, aankh se check karne layak chhota.

**Example 2:** 2 by 3 ka yard, row 1 par 1 sheet, `t = 0` → `3 3`.

**Kyun ye example?** Ye `t = 0` wala case hai. Pehla number ab khaali cells ginta hai, aur 2 numbers jud kar yard ki 6 cells bante hain. Ye ye bhi check karta hai ki aakhri column tak pahunchne wali sheet sambhal li jaaye.

**Example 3:** 2 by 2 ka yard 3 sheets ke saath: poora yard, cell (1, 1) aur cell (2, 2), `t = 3` → `0 4`.

**Kyun ye example?** 3 sheets hain, par koi cell teeno, yaani 3 ke neeche nahi. Pehle sawaal ka jawab 0 hai, jo ek sahi jawab hai, ghayab jawab nahi.

**Example 4:** 5 by 5 ka yard 3 ek-ke-andar-ek sheets ke saath, `1 1 5 5`, `2 2 4 4` aur `3 3 3 3`, `t = 2` → `8 25`.

**Kyun ye example?** Cover gintiyan chhalle banaati hain: 16 cells ke bahari chhalle par 1, 8 cells ke beech wale chhalle par 2, kendra me 3. "Theek 2" sirf beech wala chhalla chunta hai. "Kam se kam 2" kendra bhi le leta aur 9 deta.

Chalo Example 1 par seedhe tareeke se shuru karte hain, pehli sheet se:

- Sheet 1 rows 1 se 2, columns 1 se 2 dhakti hai: `(1, 1)`, `(1, 2)`, `(2, 1)`, `(2, 2)` me 1 jodo.
- Sheet 2 rows 2 se 3, columns 2 se 4 dhakti hai: 6 cells me 1 jodo. `(2, 2)` banti hai 2.
- Sheet 3 rows 1 se 2, columns 2 se 3 dhakti hai: 4 cells me 1 jodo. `(1, 2)` banti hai 2, `(2, 2)` banti hai 3, `(1, 3)` banti hai 1, `(2, 3)` banti hai 2.

Phir gino. 2 ke barabar cells `(1, 2)` aur `(2, 3)` hain: 2 cells. 0 ke barabar cells `(1, 4)` aur `(3, 1)` hain: 2 cells, to `12 - 2 = 10` dhaki hain.

Observations:

- **Cover grid ban gaya to dono jawab 1 pass hain.** Har cell ko ek baar dekho, `t` se milao, 0 se milao. Ye O(n · m) hai, aur isse bach nahi sakte: koi bhi cell jawab badal sakti hai.
- **Keemat grid banane me hai.** Sheet ko cell-cell bichhaana uske area jitna padta hai, aur sheet poora yard ho sakti hai.
- **Har sheet ek rectangle me ek hi maatra, 1, jodti hai.** Ye rectangle range update hai, theek wahi jiske liye 2D difference array bana hai.
- **"Theek `t`" monotone nahi hai.** Zyada sheets ke neeche wali cell "zyada theek `t`" nahi hoti. To "bade rectangles gino" jaisa koi shortcut kaam nahi karta; hume har cell ki asli ginti chahiye.

**Pehle ek galat raasta.** "Kam se kam `t` sheets wali cells" ginne ka mann karta hai, kyunki dhakna "kaafi sheets" jaisa lagta hai. Example 1 par ye deta hai `(1, 2)`, `(2, 2)` aur `(2, 3)`: 3 cells. **Lekin ye galat jawab hai!** Jawab 2 hai: cell (2, 2) par 3 sheets hain, 2 nahi. **Seekh: ginne se pehle shart ko code ki tarah likho: `cover == t`, `cover >= t` nahi.** Ye 2 jude zaroor hain: theek `t` = (kam se kam `t`) minus (kam se kam `t + 1`). Jab problem dono poochhe to ye kaam aata hai.

**Doosra galat raasta.** `t = 0` par poore array par, spare row aur column samet, ginne ka mann karta hai, kyunki "wo bhi to 0 hain". Example 2 par padding ke saath array 4 by 5 hai. Row 3 aur column 4 tak chalne wala loop spare row 3 (4 cells) aur spare column 4 (2 aur cells) bhi dekhta hai, aur saari 6 me 0 hai: pehla number 3 ki jagah 9 ban jaata hai. **Seekh: padding formulas ka auzaar hai, yard ka hissa nahi. Sirf rows 1 se `n` aur columns 1 se `m` gino.**

### Brute force

Har sheet ko cell-cell bichhaao, phir gino:

```
cover = n x m zeros
for each sheet (r1, c1, r2, c2):
    for r = r1 .. r2:
        for c = c1 .. c2:
            cover[r][c] += 1
exact = number of cells with cover == t
covered = number of cells with cover > 0
```

Ye saaf sahi hai. Ye kitna dheema hai? Ek sheet saari `10^6` cells dhak sakti hai, aur `10^5` sheets ho sakti hain: `10^11` jod tak. Hamare sabse bade tests me lagbhag `7 · 10^4` sheets hain jo har ek lagbhag poora yard dhakti hain, lagbhag `7 · 10^10` jod; C++ version 1 second ki limit ke saamne 20 second se zyada chalta hai. Random rectangles wale tests bhi, jinka ausat area yard ka lagbhag nauvaan hissa hai, arabon jod maangte hain.

Barbaadi kahan hai? Sheet ke andar har cell ko wahi `+1` milta hai. Sirf sheet ke kinaare dilchasp hain, aur wo kinaare 4 numbers se bataaye jaate hain, `10^6` cells se nahi.

### Better

Har sheet ko rows me todo aur har row me 1D difference array lagao: `r1` se `r2` tak har row `r` ke liye `(r, c1)` par `+1` aur `(r, c2 + 1)` par `-1` likho. Ant me har row ke saath running sum nishaanon ko cover gintiyon me badal deta hai.

```
for each sheet (r1, c1, r2, c2):
    for r = r1 .. r2:
        diff[r][c1] += 1
        diff[r][c2 + 1] -= 1
for each row r: running sum from left to right, then count
```

Ab har sheet `2 · (r2 - r1 + 1)` steps leti hai, zyada se zyada 2000. `10^5` sheets ke liye ye `2 · 10^8` steps tak hai, plus running sums ke `10^6`. C++ me ye second ke ek hisse me chalta hai; Python me bahut dheema hai. Aur nishaan ab bhi sheet ki har row me dohraaye jaate hain: `+1` column `c1` me ek khadi qataar banaate hain, aur `-1` column `c2 + 1` me ek khadi qataar. Barabar values ki khadi qataar khud ek range hai, to difference trick phir se lagti hai.

### Optimal

Difference trick columns ke neeche bhi lagao. Column `c1` me rows `r1` se `r2` tak `+1` ki qataar ban jaati hai row `r1` par `+1` aur row `r2 + 1` par `-1`. Column `c2 + 1` me `-1` ki qataar ban jaati hai row `r1` par `-1` aur row `r2 + 1` par `+1`. To har sheet ko grid `D` me sirf 4 nishaan chahiye:

```
D[r1][c1]         += 1
D[r1][c2 + 1]     -= 1
D[r2 + 1][c1]     -= 1
D[r2 + 1][c2 + 1] += 1
```

Phir 2D prefix sum dono difference steps ek saath ulat-ta hai, aur har cell me uski cover ginti aa jaati hai:

```
D[i][j] = D[i][j] + D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1]
```

`i = 1..n` aur `j = 1..m` ke liye, row-dar-row. Cell taiyaar hote hi hum use jaanch sakte hain: `D[i][j] == t` pehle jawab me 1 jodta hai, aur `D[i][j] > 0` doosre me 1 jodta hai. Hume poora taiyaar grid ek saath kabhi nahi chahiye.

**4 nishaan andar theek 1 aur bahar 0 kyun dete hain?** Prefix sum ke baad `(a, b)` ka nishaan har us cell `(i, j)` tak pahunchta hai jahan `i ≥ a` aur `j ≥ b`. Sheet ke andar ki cell tak sirf `(r1, c1)` ka `+1` pahunchta hai: kul 1. Sheet ke daayein, uski rows me, cell tak `+1` aur `(r1, c2 + 1)` ka `-1` pahunchte hain: kul 0. Uske neeche, uske columns me, cell tak `+1` aur `(r2 + 1, c1)` ka `-1` pahunchte hain: kul 0. Neeche-daayein ki cell tak saare 4 pahunchte hain: `+1 - 1 - 1 + 1 = 0`. **4th nishaan hi us aakhri kul ko 0 banata hai; galat sign ke saath wo -2 hota.** Aur upar ya baayein ki cells tak kuch nahi pahunchta.

Chalo Example 1 chalaate hain. `D` me rows 0 se 4 aur columns 0 se 5 hain. 3 sheets ke nishaan:

- Sheet 1, `1 1 2 2`: `D[1][1]` aur `D[3][3]` par `+1`, `D[1][3]` aur `D[3][1]` par `-1`.
- Sheet 2, `2 2 3 4`: `D[2][2]` aur `D[4][5]` par `+1`, `D[2][5]` aur `D[4][2]` par `-1`.
- Sheet 3, `1 2 2 3`: `D[1][2]` aur `D[3][4]` par `+1`, `D[1][4]` aur `D[3][2]` par `-1`.

Ab `D` ki rows 1 se 4 me (columns 1 se 5):

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| row 1 | 1 | 1 | -1 | -1 | 0 |
| row 2 | 0 | 1 | 0 | 0 | -1 |
| row 3 | -1 | -1 | 1 | 1 | 0 |
| row 4 | 0 | -1 | 0 | 0 | 1 |

2D prefix sum, row-dar-row, har row ke baad ki ginti ke saath:

- Row 1: `D[1][1] = 1`, `D[1][2] = 1 + 1 + 0 - 0 = 2`, `D[1][3] = -1 + 2 + 0 - 0 = 1`, `D[1][4] = -1 + 1 + 0 - 0 = 0`. Row 1 hai `1 2 1 0`: ek 2, teen dhaki cells. Ginti: 1 aur 3.
- Row 2: `D[2][1] = 0 + 0 + 1 - 0 = 1`, `D[2][2] = 1 + 1 + 2 - 1 = 3`, `D[2][3] = 0 + 3 + 1 - 2 = 2`, `D[2][4] = 0 + 2 + 0 - 1 = 1`. Row 2 hai `1 3 2 1`: ek 2, chaar dhaki. Ginti: 2 aur 7.
- Row 3: `D[3][1] = -1 + 0 + 1 - 0 = 0`, `D[3][2] = -1 + 0 + 3 - 1 = 1`, `D[3][3] = 1 + 1 + 2 - 3 = 1`, `D[3][4] = 1 + 1 + 1 - 2 = 1`. Row 3 hai `0 1 1 1`: koi 2 nahi, teen dhaki. Ginti: 2 aur 10.

Program `2 10` print karta hai, jaisa chahiye. Row 4 aur column 5 kabhi nikaale ya gine nahi jaate.

Dekho 4th kone par galat sign yahan kya karta hai. Agar sheet 1 `D[3][3]` par `-1` likhti, to us cell me 1 ki jagah -1 hota, aur cells (3, 3) aur (3, 4) 2 kam nikalti: `-1` aur `-1`. Pehla jawab kismat se 2 rehta hai, par doosra 10 se 8 par gir jaata hai. Negative values wala cover grid sign ki galti ki pakki nishaani hai.

> **Note:** `D` ko `(n + 2) x (m + 2)` size do. Row 0 aur column 0 wo zero hain jo prefix formula upar aur baayein kinaare par padhta hai. Row `n + 1` aur column `m + 1` un sheets ke nishaan pakadte hain jo aakhri row ya column tak pahunchti hain. Wo spare cells hamesha 0 par khatam hoti hain, isliye **unhe kabhi ginna nahi chahiye**; `t = 0` par wo saari khaali cells jaisi dikhengi.

**C++.**

```cpp
vector<vector<int>> D(n + 2, vector<int>(m + 2, 0));
// for each sheet (r1, c1, r2, c2):
D[r1][c1] += 1;
D[r1][c2 + 1] -= 1;
D[r2 + 1][c1] -= 1;
D[r2 + 1][c2 + 1] += 1;
// after all sheets:
long long exact = 0, covered = 0;
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++) {
        D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
        if (D[i][j] == t) exact++;
        if (D[i][j] > 0) covered++;
    }
```

Grid me lagbhag `10^6` `int`s hain, 4 MB, 256 MB ke andar aaram se. Ginti prefix loop ke andar hai, to grid ek hi baar padha jaata hai.

**Java.**

```java
int[][] D = new int[n + 2][m + 2];
// for each sheet (r1, c1, r2, c2):
D[r1][c1] += 1;
D[r1][c2 + 1] -= 1;
D[r2 + 1][c1] -= 1;
D[r2 + 1][c2 + 1] += 1;
// after all sheets:
long exact = 0, covered = 0;
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++) {
        D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
        if (D[i][j] == t) exact++;
        if (D[i][j] > 0) covered++;
    }
```

Loops 1 se `n` aur 1 se `m` tak chalte hain, kabhi `n + 1` ya `m + 1` tak nahi. Wahi 1 baarik baat sahi program aur `t = 0` wale har test me fail hone wale program ka fark hai.

**Python version jaan-boojh kar alag hai.** `10^6` cells par pure Python double loop lagbhag ek second leta hai. Python reference har row library calls se karta hai: `accumulate` row ke saath running sum deta hai, aur upar ki taiyaar row jodne se 2D prefix sum milta hai, kyunki `cover[i][j] = (D[i][1] + ... + D[i][j]) + cover[i - 1][j]`. Phir row par `count(t)` aur `count(0)` tez built-ins hain. Ye wahi formula 2 kadam me hai.

**Complexity ke dabbe.** Brute force O(k · n · m) hai. Better tareeka O(k · n + n · m) hai. 4 nishaan ise O(k + n · m) bana dete hain. Kya isse behtar ho sakta hai? Nahi: hum `4k` numbers padhte hain, aur `n · m` me se har cell dekhni padti hai, kyunki unme se koi bhi wo ho sakti hai jis par theek `t` sheets hain.

## Code likho

Agar 4 nishaan aur ginti ka niyam saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `D` ka size `(n + 2) x (m + 2)` hai, saare zero?
- Kya signs `+1, -1, -1, +1` hain `(r1, c1)`, `(r1, c2 + 1)`, `(r2 + 1, c1)`, `(r2 + 1, c2 + 1)` par?
- Kya prefix pass bahar wale loop me `i` ko 1 se `n` aur andar `j` ko 1 se `m` chalata hai?
- Kya pehli ginti `== t` hai, `>= t` nahi?
- Kya doosri ginti `> 0` hai, taaki har `t` ke liye chale, `t = 0` samet?
- Kya sirf rows 1 se `n` aur columns 1 se `m` gine jaate hain?
- Kya 2 numbers 1 line par, 1 space se alag, print hote hain?

**Input ke size ke baare me.** Sabse bade tests me lagbhag `7 · 10^4` sheet lines hain, 900 KB ke kareeb. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` se stream syncing band karta hai, aur Java chhoti `In` class se padhta hai. Output chhota hai, to printing par dhyaan ki zaroorat nahi.

**Brute force se milao.** 6 by 6 tak ke yard, kuch random sheets aur 0 se `k` tak ke random `t` wali stress script is problem ka har bug seconds me pakad leti hai. Zyaadatar baar `t` ko kisi random cell ki cover ginti chuno; akela random `t` aksar 0 milti cells deta hai aur tab "kam se kam" wala bug chhup jaata hai. Dhyaan rakho ki `t = 0` bhi aksar aaye, warna gini gayi padding pakdi nahi jaati.

[[code-tabs]]

C++ aur Java versions kadam-kadam milte hain: sizes padho, har sheet ke 4 nishaan rakho, phir row-dar-row 2D prefix sum chalao aur har row ki 2 gintiyan totals me jodo. Python version har row `accumulate` se banata hai aur `count` se ginta hai, jaisa upar samjhaaya. C version `D` ko 1 flat array me rakhta hai aur 3 padosiyon tak pointer offsets `-1`, `-W` aur `-W - 1` se pahunchta hai, jahan `W = m + 2`. JavaScript `Int32Array` ke saath yahi karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Pehle 3 sheets `D` me apne nishaan rakhti hain. Phir har row ka 2D prefix sum banta hai, aur 2 gintiyan badhti hain.

[[visual:tarpaulin-count-dry-run]]

Rows nikalti hain `1 2 1 0`, `1 3 2 1` aur `0 1 1 1`. Theek 2 sheets wali cells ki ginti 1, 2, 2 chalti hai, aur dhaki cells ki ginti 3, 7, 10. Program `2 10` print karta hai.

**Time complexity:** 4 nishaanon ke liye har sheet par O(1), aur ginti ke saath prefix pass ke liye O(n · m): kul O(k + n · m). `k = 10^5` aur 1000 by 1000 yard ke liye ye lagbhag `1.4 · 10^6` saade steps hain, sheets ko cell-cell bichhaane ke `10^11` tak ke saamne.

**Space complexity:** `D` ke liye O(n · m). Har cell taiyaar hote hi jaanchte hain, to doosre grid ki zaroorat nahi.

Dilchasp observations:

- **Pehle banao, phir gino.** Difference array har cell ki cover ginti deta hai; uske baad akeli cells ke baare me koi bhi sawaal ("theek `t`", "kam se kam 1", "sabse zyada dhaki cell") 1 pass hai.
- **`v = 1` wala difference array parten ginta hai.** Wahi 4 nishaan jo `carpet-layers-grid` me motaai jodte hain, yahan ginte hain ki har cell kitne rectangles me hai.
- **"Theek" aur "kam se kam" jude hain.** Theek `t` = kam se kam `t` minus kam se kam `t + 1`. Cover gintiyon ka histogram sabka jawab ek saath deta hai.
- **Padding jawab me dikhti nahi.** Wo isliye hai ki formulas ko `if` na chahiye, aur ginti ko use chhodna hai.
- **`t = 0` sawaal ulat deta hai.** Ye khaali cells ginta hai, aur tab 2 jawab jud kar `n · m` bante hain, jo muft ka self-check hai.

Humne kaise test kiya:

- Brute force, har sheet bichhaa kar, ne har chhota test check kiya.
- Sample 1 aur ek-ke-andar-ek sheets `t` se zyada sheets wali cells dete hain, jo `>= t` ginna pakadte hain.
- Yard ke beech ki sheets kisi bhi kone par galat sign pakadti hain, kyunki neeche-daayein ka hissa asli hai.
- `t = 0` wale tests spare row aur column ginna pakadte hain.
- Jin tests me kisi cell par theek `t` sheets nahi, wo check karte hain ki 0 print ho.
- 1 row aur 1 column ke yard, aakhri row aur column par sheets, aur poore yard ki sheets kinaare check karti hain.
- Lagbhag `7 · 10^4` sheets jo har ek lagbhag poora 1000 by 1000 yard dhakti hain, sheets ko cell-cell bichhaana pakadti hain.

Aam galtiyan:

- `cover == t` ki jagah `cover >= t` ginna.
- 4 me se 1 kone par galat sign, aksar aakhri wale par.
- Poore padded array par ginna, jo `t = 0` tod deta hai.
- `(n + 1) x (m + 1)` ya `n x m` size ka array, jisme `r2 + 1 = n + 1` ki jagah nahi.
- "Dhaki" ko "theek 1" ki tarah nikaalna, jo 2 ya zyada sheets ke neeche ki har cell chhod deta hai.
- `10^6` cells par pure Python double loop, jo dheema hai; row-wise built-ins use karo.

Is chapter ke related problems: `carpet-layers-grid` (motaai `v` ke saath wahi 4 nishaan, poora grid print karna), `meeting-room-peak` (cover gintiyon ka 1D roop: sabse vyast pal par kitni bookings overlap karti hain) aur `remove-one-booking-max-free` (1D me dinon ki cover gintiyan, jahan theek 1 booking wale din tay karte hain ki kaunsi booking hataani hai).

Interview follow-ups:

- **Agar `t` ki bahut si values ka jawab dena ho?** Usi pass me histogram `cnt[c]` = cover `c` wali cells ki ginti banao. Tab har `t` O(1) me `cnt[t]` hai, aur "kam se kam `t`" `cnt` ka suffix sum hai.
- **Agar cells ginni nahi, print karni hon?** Wahi pass har `(i, j)` ki list bana sakta hai jahan `cover == t`; tab output ka size jawab par tika hai.
- **Agar yard 10^9 by 10^9 ho?** Coordinates compress karo: sirf `r1`, `r2 + 1`, `c1` aur `c2 + 1` maayne rakhte hain. Har compressed cell asli cells ka ek block hai, to milne par 1 ki jagah uska area jodo.
- **Agar sheets ke weights hon aur sawaal ho "theek `t` kul weight wali cells"?** 4 nishaanon me 1 ki jagah `v` rakho; baaki sab waisa hi.
- **Agar sawaalon ke beech sheets judti aur hatti rahein?** Ant me ek prefix pass ab kaam nahi karta; 2D Fenwick tree 1 cell ki cover ginti O(log n · log m) me deta hai, par `t` ke barabar saari cells ginne ke liye tab alag structure chahiye.

**Revision card:** har sheet ke 4 nishaan (`+1, -1, -1, +1`), 1 2D prefix pass, phir sirf rows 1 se `n` aur columns 1 se `m` par `== t` aur `> 0` gino; O(k + n · m).

**Jab sawaal poochhe ki kitni cells ki koi theek cover ginti hai, to pehle difference array se har cover ginti banao, phir 1 imaandaar pass se jawab do, aur shart theek waise likho jaise sawaal kehta hai.**
