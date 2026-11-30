## Samasya

**Mr. Hazarika ke drill square me students ki `n` rows aur `n` columns hain (1 ≤ n ≤ 100). Chart 1 chhapo, jisme har row `1 2 … n` hai. Phir 1 khaali line chhapo. Phir chart 2 chhapo, jisme row `i` number `i` ko `n` baar likha hua hai. Ek row ke numbers single spaces se alag hain.**

```text
Input:  3
Output: 1 2 3
        1 2 3
        1 2 3

        1 1 1
        2 2 2
        3 3 3
```

Ye problem do loop ideas milati hai: grid ke liye nested loops, aur ye chunna ki **kaun sa** loop variable chhapna hai. 2 charts ke loops ek jaise hain. Farak sirf print me `j` ya `i` ka hai.

## Samasya samjho

**Input.** Ek poora number `n`, jo aapke liye pehle se padha hua hai.

- Chart 1 me kya hai? Har student apna **column** number pakadta hai. Row ke saath chalte hue column 1, 2, …, n jaata hai. Isliye har row ek jaisi hai: `1 2 … n`.
- Chart 2 me kya hai? Har student apna **row** number pakadta hai. Row `i` me har student `i` pakadta hai. Isliye row 1 me sab 1 hain, row 2 me sab 2, aur aise hi aage.
- Charts ke beech kya aata hai? Bilkul 1 khaali line. Iske bina 2 charts mil kar `2n` rows ban jaate hain.
- `n = 1` ka kya? Chart 1 `1` hai, phir khaali line, phir chart 2 `1` hai. Dono charts same hain, par khaali line phir bhi honi chahiye.
- Output kitna bada hai? `n = 100` ke liye har chart me 100 numbers ki 100 rows hain: kul lagbhag 58,000 characters. Ye chhota hai.

**Output.** `n` lines, 1 khaali line, aur `n` lines.

> **Note:** Grid me bahar wale loop ka variable `i` row hai aur andar wale loop ka variable `j` column. Print likhne se pehle ise zor se bolo: "chart 1 me cell apna column dikhata hai, isliye main `j` chhaapta hoon".

## Hal tak pahuncho

Dono charts `n` rows aur `n` columns ka grid hain. Isliye dono me loops ki wahi jodi lagti hai:

- rows ke liye bahar wala loop `i = 1 … n`,
- columns ke liye andar wala loop `j = 1 … n`,
- andar wala loop khatam hone ke baad ek nayi line.

Chart 1 me cell `j` chhaapta hai. Chart 2 me cell `i` chhaapta hai. 2 loops ke beech hum ek khaali line chhaapte hain.

Single spaces ke liye, number ke baad space tabhi chhapo jab `j < n` ho. Row ke aakhri number ke baad koi space nahi.

**Udaharan 1:** `n = 3`

Kyun ye example? Ye pehla sample hai. Chart 1 `1 2 3` ki 3 rows hai, aur chart 2 `1 1 1`, `2 2 2`, `3 3 3` hai. `i` aur `j` badalne se 2 charts galat order me aate hain, aur chhota `n` ise dekhna aasaan banata hai.

**Udaharan 2:** `n = 4`

Kyun ye example? Ye doosra sample hai. Har chart me 4 numbers ki 4 rows hain. Andar wale loop ki ginti ki galti (jaise `j` 1 se shuru karke `j < n`) har row me sirf 3 numbers deti hai, aur wo yahan dikhti hai.

**Udaharan 3:** `n = 1`

Kyun ye example? Ye sabse chhota input hai. Dono charts bas `1` hain. Unhe badalne se kuch nahi badalta, par khaali line bhoolna phir bhi galat output deta hai: 3 lines ki jagah 2 lines par `1` aur `1`.

**Udaharan 4:** `n = 100`

Kyun ye example? Ye sabse bada input hai. Ab numbers me 1, 2 ya 3 digits hain. Rows saaf columns me line up nahi hoti, aur ye theek hai: sirf single spaces maange gaye hain.

| Cell (i, j) | Chart 1 chhaapta hai | Chart 2 chhaapta hai |
|---|---|---|
| (1, 1) | 1 | 1 |
| (1, 3) | 3 | 1 |
| (2, 1) | 1 | 2 |
| (3, 2) | 2 | 3 |

**Observations.**

- 2 charts ek doosre ke palte hue roop hain: chart 2 chart 1 ko karvat dilane jaisa hai.
- Charts ke beech loops nahi badalte. Sirf chhapne wala variable badalta hai.
- Khaali line ek baar chhapti hai, dono loops ke bahar.

### Brute force

Poori picture ko ek bade text ki tarah banao. Har chart ke liye har cell `(i, j)` dekho, tay karo ki wahan kaun sa number aata hai, aur use jodo. Aakhir me text ek saath chhapo.

```text
text ← empty
FOR chart IN 1, 2:
    FOR i FROM 1 TO n:
        FOR j FROM 1 TO n:
            IF chart = 1: add j to text
            ELSE: add i to text
            IF j ≠ n: add a space
        add a new line
    IF chart = 1: add an empty line
PRINT text
```

Ye sahi hai, par ye har ek cell me poochhta hai "ye kaun sa chart hai?". Ye poora output memory me bhi rakhta hai.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        PRINT j, and a space if j < n
    PRINT a new line
PRINT an empty line
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        PRINT i, and a space if j < n
    PRINT a new line
```

**Ek galat mod: chart 1 me `i` chhaapna.** Ye sochna aasaan hai ki "row 1 me 1 dikhte hain". Par chart 1 me har student apna column number pakadta hai. Pehle loop me `i` aur doosre me `j` ke saath, 2 charts galat order me aate hain. Tab 1 se bada har `n` galat hai.

**Ek aur galat mod: khaali line nahi.** Program bina gap ke `2n` rows chhaapta hai. Har row sahi hai, par output ka shape nahi. Judge line by line compare karta hai, isliye chart 1 ke baad wali line match nahi hoti.

> **Note:** Judge line ke end ke spaces aur bilkul end ki khaali lines ignore karta hai. Beech ki khaali line wo ignore **nahi** karta. Wo line jawab ka hissa hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya chart 1 `j` chhaapta hai aur chart 2 `i`?
- Kya dono andar wale loops bilkul `n` baar chalte hain (`j = 1` ke saath `j <= n`)?
- Kya nayi line andar wale loop ke baad chhapti hai, uske andar nahi?
- Kya charts ke beech bilkul 1 khaali line hai?
- Kya numbers ke beech single spaces hain?
- Kya `n = 1` par `1`, ek khaali line, aur `1` chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:charts-dry-run]]

| Line | Kya chhapa | Kahan se |
|---|---|---|
| 1 | 1 2 3 | chart 1, i = 1 |
| 2 | 1 2 3 | chart 1, i = 2 |
| 3 | 1 2 3 | chart 1, i = 3 |
| 4 | (khaali) | charts ke beech |
| 5 | 1 1 1 | chart 2, i = 1 |
| 6 | 2 2 2 | chart 2, i = 2 |
| 7 | 3 3 3 | chart 2, i = 3 |

`n = 3` ke liye ye `2n + 1` lines hain: 7 lines.

**Time complexity (samay) kya hai?** O(n²). Har chart n × n numbers chhaapta hai, isliye 2 × n × n print steps hain: `n = 100` ke liye 20,000. Ye turant hai. Brute force bhi utne hi steps karta hai.

**Space complexity kya hai?** Optimal code ke liye O(1): bas `i`, `j` aur `n`. Brute force poora output rakhta hai, jo O(n²) hai.

**Interesting observations.**

- Output me hamesha `2n + 1` lines hoti hain. Lines ginna pattern program ka ek jaldi wala check hai.
- Chart 1 ko `i` par loop chahiye, bhale hi `i` kabhi chhapta nahi. `n` rows banane ke liye bahar wala loop phir bhi `n` baar chalna chahiye.

**Common mistakes.**

- Print me `i` aur `j` badal dena.
- Khaali line bhoolna, ya use loop ke andar chhaapna jisse bahut saari ban jaayein.
- Nayi line andar wale loop me chhaapna, jisse har number apni line par aa jaata hai.
- Andar wala loop `n − 1` ya `n + 1` baar chalana.

> **Note:** Kisi bhi pattern ke liye `n = 1` test karo aur apne output ki lines gino. Ek kam ya zyada line turant dikh jaati hai.

**Related problems.** `product-grid-print` grid ke har cell me `i × j` chhaapti hai. `checkerboard-grid` har cell `i + j` se tay karti hai. `concentric-number-square` har cell ka number border se uski doori se chunti hai.

**Interview follow-up.** Agar chart 2 ko `i × j` dikhana ho aur chart 1 ko `i + j`? Loops bilkul wahi rehte hain. Sirf chhapne wala expression badalta hai. Zyada tar grid patterns yahi double loop hain, ek cell ke liye alag formula ke saath.

**Dono charts ke liye wahi double loop use karo, chart 1 me `j` aur chart 2 me `i` chhapo, aur unke beech bilkul 1 khaali line rakho.**
