## Samasya

**Ek farsh me tiles ki `n` rows aur `m` columns hain. Uspar `k` carpet bichhaaye jaate hain; carpet `t` row `r1`, column `c1` se row `r2`, column `c2` tak ka rectangle dhakta hai, aur andar ki har tile me `v` millimetre jodta hai. Har tile ki kul motaai print karo.**

```
Input:
3 4 3
1 1 2 3 2
2 2 3 4 1
3 1 3 1 5

Output:
2 2 2 0
2 3 3 1
5 1 1 1
```

Carpet 1 rows 1 se 2, columns 1 se 3 me 2 jodta hai. Carpet 2 rows 2 se 3, columns 2 se 4 me 1 jodta hai. Carpet 3 akeli tile (3, 1) me 5 jodta hai. Tile (2, 2) carpet 1 aur 2 ke neeche hai, to wo `2 + 1 = 3` hai. Tile (1, 4) kisi carpet ke neeche nahi, to wo 0 hai.

## Samasya samjho

Turant code par mat koodo. Grid wale problem me array wale problem se zyada jagah phisalne ki hai: 1 ki jagah 2 indexes, 2 ki jagah 4 kinaare, aur output 1 number nahi balki poori tasveer. To chalo task dheere se padhte hain.

- **Input weight wale rectangles ki list hai.** Har line `r1 c1 r2 c2 v` kehti hai "`(r1, c1)` se `(r2, c2)` tak ki har tile me `v` jodo". Dono kone shaamil hain: carpet `r2 - r1 + 1` rows aur `c2 - c1 + 1` columns dhakta hai.
- **Carpet sirf jodte hain.** Koi carpet kabhi hataaya nahi jaata, aur kram se fark nahi padta: pehle 2 phir 1 jodna wahi tile deta hai jo pehle 1 phir 2.
- **Output poora farsh hai.** `n` lines, har ek me `m` numbers. Jis tile par koi carpet nahi wo 0 print karti hai, aur use bhi print karna zaroori hai.

Ye raha Sample 1 farsh ki tarah, 1 carpet ek baar me. Cells har carpet ke baad ki motaai dikhaate hain:

| ke baad | row 1 | row 2 | row 3 |
|---|---|---|---|
| carpet 1 | 2 2 2 0 | 2 2 2 0 | 0 0 0 0 |
| carpet 2 | 2 2 2 0 | 2 3 3 1 | 0 1 1 1 |
| carpet 3 | 2 2 2 0 | 2 3 3 1 | 5 1 1 1 |

Table ki aakhri row hi jawab hai.

> **Note:** Interview me kisi bhi rectangle input par code likhne se pehle 2 baatein poochho: "kya kone shaamil hain?" aur "rows aur columns 0 se gine jaate hain ya 1 se?". Yahan dono kone shaamil hain aur dono 1 se shuru hote hain. Kisi ek par galat andaaza har carpet ko 1 tile khiska deta hai, aur har test fail hota hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, k -> record each carpet cheaply -> build the floor once -> print n lines of m numbers
```

Abhi hume nahi pata ki "sasta record" ka matlab kya hai. Poora problem wahi hai.

### Input ke sawaal

- Farsh kitna bada? **350 by 350 tak,** yaani `122,500` tiles tak.
- Kitne carpet? **10^5 tak.**
- Kya carpet 1 tile ka ho sakta hai? **Haan,** jab `r1 = r2` aur `c1 = c2`.
- Kya carpet poora farsh ho sakta hai? **Haan,** `1 1 n m`.
- Kya carpet overlap ya bilkul repeat ho sakte hain? **Haan aur haan.** Unki motaai jud jaati hai.
- Carpet kitna mota? **1 se 1000 tak.** Kabhi 0 nahi, kabhi negative nahi.
- Kya farsh 1 row ya 1 column ka ho sakta hai? **Haan.** Tab problem seedha 1D range update hai.

### Output ke sawaal

- Kitne numbers? **`n · m`,** `n` lines me.
- Kya tile 0 ho sakti hai? **Haan,** jab koi carpet use na dhake.
- Tile kitni moti ho sakti hai? Zyada se zyada `10^5` carpet, har ek `1000` ka: `10^8`. Ye `int` (jo `2,147,483,647` tak rakhta hai) me aaram se aata hai, to yahan 32 bits kaafi hain.
- Output kitna bada? `122,500` numbers tak. C++ aur Java me inhe ek-ek call se print karna dheema hai, to hum poora farsh 1 string me jama karke ek baar print karte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch farsh haath se banaate hain.

**Example 1:** Sample 1, 3 by 4 ka farsh 3 carpets ke saath → `2 2 2 0 / 2 3 3 1 / 5 1 1 1`.

**Kyun ye example?** Isme upar-baayein kone me ek carpet hai jo aakhri row aur column se pehle ruk jaata hai, ek carpet jo aakhri row aur aakhri column dono tak pahunchta hai, ek 1 tile ka carpet, ek overlap, aur ek tile jis par koi carpet nahi. Lagbhag har kinaare wala case 12 tiles par dikh jaata hai, jo dimaag me rakhne layak chhota hai.

**Example 2:** 2 by 2 ka farsh 2 carpets ke saath jo dono poora farsh dhakte hain, 3 mm aur 4 mm → `7 7 / 7 7`.

**Kyun ye example?** Har carpet chaaron, yaani 4 deewaron ko chhoota hai. Jo bhi trick carpet ke "theek baad" nishaan likhti hai, wo yahan farsh ke bahar likhti hai. Agar array me aakhri row aur column ke baad jagah nahi, to yahin tootega.

**Example 3:** 1 by 5 ka farsh, carpets `1 2 1 4 10` aur `1 4 1 5 1` → `0 10 10 11 1`.

**Kyun ye example?** 1 row ke saath 2D problem hi 1D problem hai. Agar 1D difference array aata hai, to apne 2D idea ko yahan usse mila sakte ho.

**Example 4:** 4 by 4 ka farsh ek carpet `2 2 3 3 7` ke saath → `0 0 0 0 / 0 7 7 0 / 0 7 7 0 / 0 0 0 0`.

**Kyun ye example?** Carpet beech me tairta hai, chaaron, yaani 4 taraf asli tiles ke saath, jisme tile `(4, 4)` bhi hai jo tirchhe neeche-daayein hai. Wahi tile hai jahan bhoola hua kona dikhta hai.

Chalo Example 1 par seedhe tareeke se shuru karte hain, carpet-dar-carpet, pehli tile se:

- Carpet 1: rows 1 se 2, columns 1 se 3. `(1, 1)`, `(1, 2)`, `(1, 3)`, `(2, 1)`, `(2, 2)`, `(2, 3)` me 2 jodo. Ye 6 jod hain.
- Carpet 2: rows 2 se 3, columns 2 se 4. 6 tiles me 1 jodo: `(2, 2)` banti hai `2 + 1 = 3`, `(2, 3)` banti hai 3, `(2, 4)` banti hai 1, aur `(3, 2)`, `(3, 3)`, `(3, 4)` banti hain 1.
- Carpet 3: `(3, 1)` me 5 jodo. 1 jod.

Kul 13 jod, aur jawab mil gaya. Chhote farsh par ye theek hai.

Observations:

- **Paint karne ka kaam area hai.** `a` rows aur `b` columns ka carpet `a · b` jod leta hai. Bade carpet mehenge hain, chhote saste.
- **Jawab ko kam se kam `n · m` steps chahiye.** Har tile print karni hai, to koi hal farsh ke size se tez nahi ho sakta. Lakshya har carpet ko sasta banana hai, printing ko nahi.
- **Kram se fark nahi padta.** Jod ka kram badal sakte hain, to hum pehle saare carpet record karke ant me farsh bana sakte hain. Yahi azaadi difference array ko mumkin banaati hai.
- **Carpet 2 dishaon me ek range hai.** Har dhaki row me ye column range `c1..c2` hai, aur ye rows `r1..r2` dhakta hai.

### Brute force

Har carpet ko tile-tile paint karo:

```
floor = n x m zeros
for each carpet (r1, c1, r2, c2, v):
    for r = r1 .. r2:
        for c = c1 .. c2:
            floor[r][c] += v
print floor
```

Ye saaf sahi hai: har tile ko theek un carpets ki motaai milti hai jo use dhakte hain.

Ye kitna dheema hai? Ek carpet poora farsh dhak sakta hai, `350 · 350 = 122,500` tiles, aur `10^5` carpet ho sakte hain. Ye lagbhag `1.2 · 10^10` jod hain. Hamare sabse bade tests me lagbhag `6 · 10^4` carpet hain jo har ek lagbhag poora farsh dhakte hain, lagbhag `7 · 10^9` jod; Java version 2 second ki limit ke saamne 6 second se zyada chalta hai. Ye chhote tests ka achha checker hai, bas.

Barbaadi kahan hai? Ek bada carpet 122,500 tiles chhoota hai, par use sirf 5 numbers batate hain. Hum uske andar par kaam kharch karte hain, jahan kuch dilchasp nahi hota: har andar wali tile ko wahi `+v` milta hai. Motaai sirf carpet ke kinaaron par badalti hai.

### Better

"Range me `v` jodo" ke liye hume 1D ka ek auzaar pata hai: **difference array**. Ek row ki positions `l..r` me `v` jodne ke liye `l` par `+v` aur `r + 1` par `-v` likho. Saare updates ke baad baayein se running sum nishaanon ko asli values me badal deta hai: `+v` row ke saath aage chalta hai aur range khatam hote hi `-v` use cancel kar deta hai.

Chalo Example 3 par check karte hain, 1 row wala farsh. Columns 1 se 5, aur ek spare column 6:

- Carpet `1 2 1 4 10`: column 2 par `+10`, column 5 par `-10`.
- Carpet `1 4 1 5 1`: column 4 par `+1`, column 6 par `-1`.

Nishaan hain `0 10 0 1 -10 -1`. Running sum hai `0 10 10 11 1 0`. Pehle 5 numbers jawab hain, `0 10 10 11 1`, aur spare column 0 par khatam hota hai, jaisa hona chahiye.

To 2D farsh par ek carpet ko rows me tod sakte hain: `r1` se `r2` tak har row `r` ke liye `(r, c1)` par `+v` aur `(r, c2 + 1)` par `-v` likho. Ant me har row par running sum lo.

```
diff = n x (m + 2) zeros
for each carpet (r1, c1, r2, c2, v):
    for r = r1 .. r2:
        diff[r][c1] += v
        diff[r][c2 + 1] -= v
for each row r: running sum from left to right
```

Ab har carpet apne area ki jagah `2 · (r2 - r1 + 1)` steps leta hai: zyada se zyada `700`. `10^5` carpets ke liye ye `7 · 10^7` steps hain, plus running sums ke `n · m`. **In limits par ye kaafi tez hai.** Par ye ab bhi har carpet ki oonchai me linear hai, aur ek pattern chhupata hai jiska hum fayda utha sakte hain. Dekho 1 carpet ke nishaan kaise dikhte hain:

| | col `c1` | col `c2 + 1` |
|---|---|---|
| row `r1` | `+v` | `-v` |
| row `r1 + 1` | `+v` | `-v` |
| ... | ... | ... |
| row `r2` | `+v` | `-v` |

`+v` nishaan column `c1` me rows `r1` se `r2` tak ek **khadi range** banaate hain. `-v` nishaan column `c2 + 1` me ek aur khadi range banaate hain. Aur barabar values ki khadi range theek wahi hai jo 1D difference array 2 nishaanon me rakhta hai.

### Optimal

Difference trick doosri baar lagao, columns ke neeche. Column `c1` me `+v` ki khadi range ban jaati hai row `r1` par `+v` aur row `r2 + 1` par `-v`. Column `c2 + 1` me `-v` ki khadi range ban jaati hai row `r1` par `-v` aur row `r2 + 1` par `+v`. Poore carpet ke liye ye 4 nishaan hain:

```
D[r1][c1]         += v
D[r1][c2 + 1]     -= v
D[r2 + 1][c1]     -= v
D[r2 + 1][c2 + 1] += v
```

Nishaanon ko wapas motaai me badalne ke liye hum dono difference steps ulat dete hain: columns ke neeche running sum aur rows ke saath running sum. Dono ek saath karna hi **2D prefix sum** hai:

```
D[i][j] = D[i][j] + D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1]
```

`i = 1..n` aur `j = 1..m` ke liye, isi kram me, taaki jab zaroorat ho tab `D[i][j - 1]`, `D[i - 1][j]` aur `D[i - 1][j - 1]` pehle se taiyaar hon. `- D[i - 1][j - 1]` wahi inclusion-exclusion hai jo saadi values ke 2D prefix sum me hota hai: upar-baayein ka block `D[i][j - 1]` aur `D[i - 1][j]` dono ke andar hai, to wo do baar juda aur ek baar ghataana padega.

**4 kone sahi kyun hain?** Akele 1 nishaan ke baare me socho. 2D prefix sum ke baad `(a, b)` par `+v` ka nishaan har us tile `(i, j)` me `v` jodta hai jahan `i ≥ a` aur `j ≥ b`: uske neeche-daayein ka poora chauthai-plane. Ab ek carpet ke 4 nishaan saath rakho aur carpet ke aas-paas har hisse ki ek tile dekho:

| tile kahan hai | kaunse nishaan pahunchte hain | kul |
|---|---|---|
| carpet ke andar | `(r1, c1)` par `+v` | `v` |
| uske daayein (rows `r1..r2`, column `> c2`) | `+v`, `(r1, c2 + 1)` par `-v` | 0 |
| uske neeche (row `> r2`, columns `c1..c2`) | `+v`, `(r2 + 1, c1)` par `-v` | 0 |
| neeche aur daayein (row `> r2`, column `> c2`) | saare 4: `+v - v - v + v` | 0 |
| upar ya baayein | koi nahi | 0 |

Sirf andar `v` bachta hai. Table ki aakhri row hi 4th nishaan ki wajah hai: **2 minus nishaan neeche-daayein wale hisse ko do baar dhakte hain, aur `(r2 + 1, c2 + 1)` par `+v` unme se 1 wapas deta hai.** Iske bina wo hissa `-v` par khatam hota hai.

Chalo Example 1 chalaate hain. Grid `D` me rows 0 se 4 aur columns 0 se 5 hain; row 0 aur column 0 0 hi rehte hain. 3 carpets ke baad `D` ki rows 1 se 4 me ye nishaan hain (columns 1 se 5):

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| row 1 | 2 | 0 | 0 | -2 | 0 |
| row 2 | 0 | 1 | 0 | 0 | -1 |
| row 3 | 3 | -5 | 0 | 2 | 0 |
| row 4 | -5 | 4 | 0 | 0 | 1 |

Kuch nishaan ek hi cell me hain. `D[3][1] = 3` carpet 1 ka `-2` plus carpet 3 ka `+5` hai. `D[4][2] = 4` carpet 2 ka `-1` plus carpet 3 ka `+5` hai. Nishaan bas jud jaate hain, to ek cell baantna theek hai.

Ab 2D prefix sum, row-dar-row:

- Row 1: `D[1][1] = 2 + 0 + 0 - 0 = 2`, phir `2`, `2`, phir `D[1][4] = -2 + 2 + 0 - 0 = 0`. Row 1 hai `2 2 2 0`.
- Row 2: `D[2][1] = 0 + 0 + 2 - 0 = 2`. `D[2][2] = 1 + 2 + 2 - 2 = 3`. `D[2][3] = 0 + 3 + 2 - 2 = 3`. `D[2][4] = 0 + 3 + 0 - 2 = 1`. Row 2 hai `2 3 3 1`.
- Row 3: `D[3][1] = 3 + 0 + 2 - 0 = 5`. `D[3][2] = -5 + 5 + 3 - 2 = 1`. `D[3][3] = 0 + 1 + 3 - 3 = 1`. `D[3][4] = 2 + 1 + 1 - 3 = 1`. Row 3 hai `5 1 1 1`.

Teeno, yaani 3 rows paint kiye farsh se milti hain. Hum row 4 ya column 5 kabhi nahi nikaalte: unme sirf cancel karne wale nishaan hain, aur unhe koi print nahi karta.

`D[3][4] = 2` dekho. Ye carpet 1 ka 4th kona hai. Iske bina `D[3][4]` 0 hota aur tile `(3, 4)` nikalti `0 + 1 + 1 - 3 = -1`: ek negative carpet, jo namumkin hai.

> **Note:** `D` ko `(n + 2) x (m + 2)` size ka banao aur tiles ke liye indexes 1 se `n` aur 1 se `m` use karo. Row 0 aur column 0 prefix sum ko upar aur baayein ke zero dete hain, to `D[i - 1][j - 1]` ko kisi `if` ki zaroorat nahi. Row `n + 1` aur column `m + 1` `r2 + 1` aur `c2 + 1` wale nishaanon ko utarne ki jagah dete hain jab carpet aakhri row ya column tak pahunche.

**C++.**

```cpp
vector<vector<int>> D(n + 2, vector<int>(m + 2, 0));
// for each carpet (r1, c1, r2, c2, v):
D[r1][c1] += v;
D[r1][c2 + 1] -= v;
D[r2 + 1][c1] -= v;
D[r2 + 1][c2 + 1] += v;
// after all carpets:
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
```

Prefix wali line pehle se taiyaar 3 cells padhti hai aur `D[i][j]` ko wahin update karti hai. Doosre grid ki zaroorat nahi: jab ek cell me uski motaai aa gayi, to wahan ka purana nishaan ab kisi kaam ka nahi.

**Java.**

```java
int[][] D = new int[n + 2][m + 2];
// for each carpet (r1, c1, r2, c2, v):
D[r1][c1] += v;
D[r1][c2 + 1] -= v;
D[r2 + 1][c1] -= v;
D[r2 + 1][c2 + 1] += v;
// after all carpets:
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
```

`new int[n + 2][m + 2]` har jagah 0 se shuru hota hai, to spare row aur column ko koi setup nahi chahiye. Agar iski jagah 0-based tiles ke saath `new int[n][m]` likho, to aakhri column tak pahunchne wala carpet `D[r][m]` likhta hai, jo hai hi nahi, aur Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai.

**Khatam karne ka doosra tareeka: 2 passes.** 2D prefix line dono running sums ek saath karti hai. Inhe ek ke baad ek bhi kar sakte ho: pehle har row ke saath running sum (`D[i][j] += D[i][j - 1]`), phir har column ke neeche running sum (`D[i][j] += D[i - 1][j]`). Natija wahi hai, kyunki har pass 2 me se 1 difference step ulat-ta hai. Agar 4-term wali line phisalti lage to 2-pass wala roop sahi karna aasan hai; 1-pass wala chhota hai aur har row taiyaar hote hi use print karne deta hai.

**Complexity ke dabbe.** Brute force O(k · n · m) hai. Better tareeka O(k · n + n · m) hai. Kya O(k + n · m) ho sakta hai? Haan: har carpet ke 4 nishaan O(1) me, aur farsh par 1 prefix pass O(n · m) me. Kya isse behtar ho sakta hai? Nahi: akele output me `n · m` numbers hain, aur input ke saare `5k` numbers padhne hain.

## Code likho

Agar 4 kone aur prefix line saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `D` ka size `(n + 2) x (m + 2)` hai, shuru me saare zero?
- Kya 4 signs `+ - - +` is kram me hain: `(r1, c1)`, `(r1, c2 + 1)`, `(r2 + 1, c1)`, `(r2 + 1, c2 + 1)`?
- Kya `c2 + 1` aur `r2 + 1` hai, `c2` aur `r2` nahi? Carpet `c2` ko khud dhakta hai, to cancel karne wala nishaan uske 1 tile baad jaata hai.
- Kya prefix pass `i = 1` aur `j = 1` se shuru hota hai, aur `i` bahar wale loop me chalta hai taaki upar wali row taiyaar ho?
- Kya prefix pass saare carpets ke baad ek baar hota hai, har carpet ke baad nahi?
- Kya sirf rows 1 se `n` aur columns 1 se `m` print hote hain, single spaces ke saath aur line ke ant me space ke bina?
- Kya poora farsh print se pehle 1 string me jama hota hai?

**Input aur output ke size ke baare me.** Sabse bade tests me lagbhag `6 · 10^4` carpet lines hain, 900 KB input ke kareeb, aur `122,500` tak numbers print hote hain. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (ek `BufferedReader` aur `StringTokenizer`) use karta hai, aur dono output ek `string` ya `StringBuilder` me banaate hain. Neeche ke code me har row ke prefix sums hote hi wo text ban jaati hai, jo farsh par 1 pass hai.

**Brute force se milao.** 4 kono par bharosa karne ka sabse tez tareeka stress test hai: ek chhoti script jo 6 by 6 tak ke random farsh kuch random carpets ke saath banaati hai, dono programs chalaati hai aur pehle fark par ruk jaati hai. Bhoola hua 4th kona lagbhag har random input par fail hota hai, kyunki zyaadatar random carpet neeche aur daayein jagah chhodte hain. 1 kone par sign ki galti bhi utni hi jaldi fail hoti hai. Chhota array, `(n + 2) x (m + 2)` ki jagah `n x m`, jaise hi koi carpet aakhri row ya column tak pahunche fail hota hai, jo chhote farsh par aksar hota hai.

[[code-tabs]]

C++, Java aur Python versions kadam-kadam milte hain: farsh ka size aur carpets padho, har carpet ke 4 nishaan rakho, phir row-dar-row 2D prefix sum chalao aur har row banate hi print karo. C version `D` ko `(n + 2) · (m + 2)` numbers ke 1 flat array me rakhta hai, jahan `D[i][j]` index `i · (m + 2) + j` par hai; ye wahi grid hai kam memory overhead ke saath. JavaScript `Int32Array` ke saath yahi karta hai, jo tez hai aur yahan har motaai rakh leta hai, kyunki koi bhi `10^8` se aage nahi jaati.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Pehle har carpet `D` me apne 4 nishaan rakhta hai. Phir 2D prefix sum row-dar-row chalta hai, aur har row final nikalti hai.

[[visual:carpet-grid-dry-run]]

3 carpets ke nishaan upar ki table jaise utarte hain. Row 1 banti hai `2 2 2 0`, row 2 banti hai `2 3 3 1`, aur row 3 banti hai `5 1 1 1`, jo expected output hai.

**Time complexity:** 4 nishaanon ke liye har carpet par O(1), aur prefix pass aur printing ke liye O(n · m): kul O(k + n · m). `k = 10^5` aur 350 by 350 farsh ke liye ye lagbhag `5 · 10^5` saade steps hain, tile-tile paint karne ke `1.2 · 10^10` tak ke saamne.

**Space complexity:** `D` ke liye O(n · m), jo output ka size bhi hai. Final motaai ke liye hum `D` hi dobara use karte hain, to doosra grid nahi.

Dilchasp observations:

- **Difference array range update ko kuch nishaanon me badal deta hai.** 1D me 2 nishaan, 2D me 4. Update ki keemat ab uske size par nahi tiki.
- **2D, 1D ko do baar lagana hai.** Pehle row ranges ne har row ke 2 nishaan diye; wo nishaan khud column ranges the, to doosre difference step ne unhe 4 nishaan tak ghata diya. 2D prefix sum dono steps ek saath ulat-ta hai.
- **4th kona inclusion-exclusion hai.** 2 minus nishaan dono neeche-daayein ke hisse tak pahunchte hain, to 1 plus nishaan ko use wapas jodna padta hai, wahi `- D[i - 1][j - 1]` wala idea jo prefix line me hai.
- **Padding har kinaare wala `if` hata deti hai.** Har taraf ek spare row aur column nishaanon aur prefix formula ko har tile ke liye ek jaisa bana dete hain.
- **Kram azaad hai.** Jod ka kram badal sakte hain, isliye nishaan kisi bhi kram me likh sakte hain aur farsh ant me ek baar banta hai.

Humne kaise test kiya:

- Brute force, har tile paint karke, ne har chhota test check kiya.
- Farsh ke beech ke carpets, neeche aur daayein asli tiles ke saath, bhoole hue 4th kone ko pakadte hain; Sample 1 pehle se ye karta hai.
- Aakhri row ya aakhri column tak pahunchne wale carpets, aur poore farsh wale carpets, bina spare row aur column wale array ko pakadte hain.
- 1 row aur 1 column ke farsh check karte hain ki 2D code 1D case bhi sambhaale.
- Jin tiles ko koi carpet nahi dhakta wo check karti hain ki 0 print ho, aur repeat hue ek jaise carpets check karte hain ki nishaan jud jaayein.
- Lagbhag `6 · 10^4` carpet jo har ek lagbhag poora 350 by 350 farsh dhakte hain, tile-tile paint karne ko pakadte hain.
- 200 by 200 farsh par 1000 mm ke `5 · 10^4` carpet sabse moti tiles dete hain, `5 · 10^7`.

Aam galtiyan:

- `D[r2 + 1][c2 + 1] += v` bhool jaana, jisse neeche-daayein ka hissa negative ho jaata hai.
- 1 kone par galat sign, jaise `(r1, c2 + 1)` par `+v`.
- `c2 + 1` aur `r2 + 1` ki jagah `c2` aur `r2` par nishaan, jo har carpet ka aakhri column aur row kaat deta hai.
- `n x m` size ka array, jisse kinaare wala carpet uske bahar likhta hai.
- Har carpet ke baad prefix pass chalaana: sahi, par wapas O(k · n · m).
- Spare row ya column print karna, ya har line ke ant me space.

Is chapter ke related problems: `paint-the-fence-layers` (1D fence par wahi range update, 2 nishaanon ke saath), `covered-by-exactly-k-carpets` (`v = 1` ke saath wahi 4 nishaan, phir tiles print karne ki jagah ginna) aur `paint-then-rectangle-sums` (grid banane ke liye 2D difference array, phir uspar rectangle sawaalon ke liye 2D prefix sum).

Interview follow-ups:

- **Agar carpets 0-based kono ke saath diye hon?** Padhte waqt har index 1 se khiskaao, aur 1-based `D` ko uski padding ke saath rakho. Formulas ke andar 2 style milaana hi bugs ki jad hai.
- **Agar carpets ke baad bahut se sawaal aayein "ek rectangle ki kul motaai"?** 4 nishaanon se farsh banao, phir farsh ka doosra 2D prefix sum lo, aur har sawaal ka jawab 4-term rectangle formula se O(1) me do.
- **Agar farsh 10^9 by 10^9 ho par sirf 10^5 carpet hon?** Grid fit nahi hota. Coordinates compress karo: sirf `r1`, `r2 + 1`, `c1` aur `c2 + 1` values maayne rakhti hain, to zyada se zyada `2 · 10^5` alag rows aur columns hain. Compressed grid par wahi nishaan chalao, jahan har cell asli tiles ke ek block ki jagah hai.
- **Agar carpet hataaye bhi ja sakein, aur badlaavon ke beech sawaal aayein?** Ant me ek prefix pass ab kaam nahi karta. 2D Fenwick tree wahi 4 nishaan rakhta hai aur "tile `(i, j)` ki motaai" ka jawab prefix sum ki tarah O(log n · log m) me deta hai.
- **Agar carpet 10^9 mm mota ho sake?** Totals 2^31 − 1 se aage jaate hain: C++ me `D` ko `long long` aur Java me `long` karo.

**Revision card:** har rectangle ke 4 nishaan, `(r1, c1)` par `+v`, `(r1, c2 + 1)` par `-v`, `(r2 + 1, c1)` par `-v`, `(r2 + 1, c2 + 1)` par `+v`; 1 2D prefix pass; `D` ka size `(n + 2) x (m + 2)`; O(k + n · m).

**Jab bahut se rectangles andar ki har cell me ek hi value jodein, to unhe paint mat karo: unke 4 kone nishaan karo aur 1 prefix pass ko sabki painting ek saath karne do.**
