## Samasya

**Karim Moradabad me peetal ke photo frame ka khaaka banata hai. `r` rows aur `c` columns diye hain (1 ≤ r, c ≤ 100), ek rectangle chhaapo jisme har border cell `*` ho aur har andar wala cell space. Agar `r = 1` ya `c = 1` ho, to shape stars ki ek bhari hui line hai.**

```text
Input:
4 6

Output:
******
*    *
*    *
******
```

Ab tak ki shapes me har row ki ek ginti thi: "row `i` me `i` signs". Hollow frame alag hai. Beech ki rows me stars, phir spaces, phir dobara ek star hai. Hisse ginna chalta hai, par chhote sizes par toot jaata hai. Ek saaf tarika hai **har cell se ek sawaal** poochhna: kya ye border par hai?

## Samasya samjho

**Input.** Ek line me 2 poore numbers `r` aur `c`. Starter unhe pehle hi padh chuka hai.

- Kitni lines chhapti hain? Bilkul `r`.
- Har line me kitne characters hain? Bilkul `c`, andar ke spaces milakar.
- Kaunse cells stars hain? Jo pehli row, aakhri row, pehle column ya aakhri column me hain.
- Kaunse cells spaces hain? Baaki sab, jo poori tarah andar hain.
- Kya line space par khatam ho sakti hai? **Nahi.** Row ka aakhri cell column `c` me hai, jo hamesha border par hai.
- Agar `r = 1` ho to? Akeli row top bhi hai aur bottom bhi, isliye wo **ek baar** chhapti hai, stars se bhari.
- Agar `c = 1` ho to? Har row ek akela `*` hai.

**Output.** `c` characters wali `r` lines.

> **Note:** Yahan andar ke spaces maayne rakhte hain, kyunki unke baad hamesha ek star aata hai. Unhe chhod doge to right border left khisak jaayega. Judge ko `*    *` ki jagah `**` dikhega.

## Hal tak pahuncho

Row/column tarika lagao, par ab ek akele cell ke level par. Rows `i` ko 1 se `r` tak aur columns `j` ko 1 se `c` tak gino. `r = 4` aur `c = 6` ka frame banao, aur nishaan lagao ki kaunse cells stars hain.

| row i | j = 1 | j = 2 se 5 | j = 6 | chhapi line |
|---|---|---|---|---|
| 1 | star | star | star | `******` |
| 2 | star | space | star | `*    *` |
| 3 | star | space | star | `*    *` |
| 4 | star | star | star | `******` |

Cell star hai jab `i == 1` **ya** `i == r` **ya** `j == 1` **ya** `j == c`. 4 me se koi bhi ek kaafi hai. Isliye test unhe `||` se jodta hai.

**Udaharan 1:** `4 6` → 2 poori rows, aur `*    *` wali 2 rows

Kyun ye example? Ye pehla sample hai, aur yahi upar wala table hai. Test ka har hissa use hota hai: top, bottom, left aur right.

**Udaharan 2:** `1 7` → `*******`

Kyun ye example? Sirf 1 row ke saath `i == 1` aur `i == r` dono saath me sach hain. Test phir bhi row ek baar chhaapta hai. Jo code "top row" aur "bottom row" ko 2 steps me chhaapta hai, wo use 2 baar chhaapta hai.

**Udaharan 3:** `6 1` → 6 lines, har ek `*`

Kyun ye example? Sirf 1 column ke saath `j == 1` aur `j == c` dono saath me sach hain. Jo code "star, `c - 2` spaces, star" chhaapta hai, wo yahan `**` deta hai, kyunki wo 1 chaudi row ke liye 2 stars chhaapta hai.

**Udaharan 4:** `3 3` → `***`, `* *`, `***`

Kyun ye example? Ye andar wala sabse chhota frame hai: bas 1 cell. Ye pehla input hai jahan bhara hua rectangle aur hollow rectangle alag dikhte hain.

**Observations.**

- Jab `r` aur `c` dono kam se kam 2 hon, to andar (r - 2) × (c - 2) cells hain. `r = 2` ya `c = 2` ke saath andar khaali hai.
- Test kabhi spaces ki ginti use nahi karta. Isiliye ye bina special cases ke har size par chalta hai.
- Pehli aur aakhri lines hamesha `c` stars hain.

### Brute force

Pehle poora dabba bharo aur baad me theek karo. `r` rows aur `c` columns ki ek grid banao, saari stars. Phir sirf andar ke cells, rows 2 se `r - 1` aur columns 2 se `c - 1`, par jao aur unhe spaces bana do. Ant me grid row dar row chhaapo.

```text
READ r, c
grid <- r rows of c stars
FOR i FROM 2 TO r - 1:
    FOR j FROM 2 TO c - 1:
        grid[i][j] <- " "
FOR each row of grid:
    PRINT the row
```

Ye sahi hai, aur chhote cases bhi sahi aate hain, kyunki andar ke loops chalte hi nahi. Par ye poori grid store karta hai, jiske liye lists ki lists chahiye, aur wo humne abhi nahi seekhi.

### Optimal

Har cell tak pahunchte hi uska faisla karo, aur use turant chhaapo.

```text
READ r, c
FOR i FROM 1 TO r:
    FOR j FROM 1 TO c:
        IF i == 1 OR i == r OR j == 1 OR j == c THEN
            PRINT "*" with no line break
        ELSE
            PRINT " " with no line break
    PRINT a line break
```

**Ek galat mod: test me `&&`.** Kuch learners `(i == 1 || i == r) && (j == 1 || j == c)` likhte hain. Iska matlab hai "kinare wali row me **aur** kinare wale column me". Sirf 4 kone paas hote hain. Output 4 stars hai, beech me spaces ke saath.

**Ek aur galat mod: 3 alag hisse.** Top row chhaapo, phir beech ki rows "star, spaces, star" ki tarah, phir bottom row. Ye saaf dikhta hai aur zyadatar sizes par chalta hai. Par `r = 1` ke liye row 2 baar aati hai, aur `c = 1` ke liye har beech ki row `**` hai.

> **Note:** Jab shape ke kinare hon, to sabse chhote sizes kaagaz par jaancho: 1 row, 1 column, aur dono ke 2. Hollow shapes ki zyadatar galtiyan sirf wahin dikhti hain.

## Code likho

Submit karne se pehle ye jaancho:

- Kya loops `i` ko 1 se `r` tak aur `j` ko 1 se `c` tak chalate hain?
- Kya border test bilkul `i == 1 || i == r || j == 1 || j == c` hai?
- Kya tumne `||` likha, `&&` nahi?
- Kya andar ke cells space chhaapte hain, aur kuch-nahi nahi?
- Kya line break inner loop ke baad hai?
- `1 4` ke liye kya tumhe bilkul 1 line `****` milti hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `r = 4` aur `c = 6`, par code ka dry run karte hain.

[[visual:hollow-frame-dry-run]]

| i | kyun | chhapi line |
|---|---|---|
| 1 | `i == 1`, har cell paas | `******` |
| 2 | sirf `j == 1` aur `j == c` paas | `*    *` |
| 3 | sirf `j == 1` aur `j == c` paas | `*    *` |
| 4 | `i == r`, har cell paas | `******` |

Rows 2 aur 3 me columns 2 se 5 ke cells saare 4 tests me fail hote hain, isliye wo spaces chhaapte hain.

**Time complexity (samay) kya hai?** 2 loops har cell par ek baar jaate hain, isliye kaam O(r × c) hai. `100 100` ke liye ye 10000 cells hain.

**Space complexity kya hai?** O(1). Kuch store nahi hota; har cell faisla hote hi chhap jaata hai. Brute force poori grid rakhta hai, jo O(r × c) hai.

**Dilchasp observations.**

- Border test apne aap me ek pattern hai. Sawaal badlo aur nayi shapes milti hain. Jaise, `i == j` square me ek tirchhi line banata hai.
- Moti frame, 2 cells chaudi, sirf test badalti hai: `i <= 2 || i > r - 2 || j <= 2 || j > c - 2`.
- Triangles ke liye har row ke hisse ginna theek hai. Chhed wali shapes ke liye har cell ka test sahi karna aasan hai.

**Aam galtiyan.**

- Koi border test nahi, isliye andar stars se bhar jaata hai.
- `||` ki jagah `&&`, isliye sirf kone dikhte hain.
- Andar ke cells ke liye space chhaapne ki jagah unhe chhod dena.
- Top aur bottom ke liye alag code, jo `r = 1` par tootta hai.
- Har beech ki row ke liye "star, `c - 2` spaces, star", jo `c = 1` par tootta hai.

> **Note:** Agar andar wale cell ke liye kuch nahi chhaapoge, to line chhoti ho jaati hai aur right border left khisak jaata hai. Khaali cell bhi ek cell hai: use 1 jagah leni hi hai.

**Related problems.** `star-pyramid-tall` har cell ke test ki jagah har row ki 2 ginti use karta hai. `hash-staircase` sabse seedhi row-ginti wali shape hai, isse milaane ke liye achhi.

**Interview follow-up.** Square frame ke beech me ek cross kaise jodoge, taaki 2 diagonals bhi bane? Usi `||` chain me 2 aur tests jodo: `i == j` aur `i + j == c + 1`. Loops waise hi rehte hain; sirf sawaal bada hota hai.

**Har cell se ek sawaal poochho, 4 kinare ke tests ko `||` se jodo, aur wahi test 1 row aur 1 column bhi sambhaale.**
