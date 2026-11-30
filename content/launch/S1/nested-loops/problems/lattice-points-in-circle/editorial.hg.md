## Samasya

**Point `(0, 0)` ke chaaron taraf `r` radius ki gol deewar hai (0 ≤ r ≤ 2000). Poore `x` aur `y` aur `x² + y² ≤ r²` wale grid points `(x, y)` gino, yaani deewar ke andar ya us par wale points.**

```text
Input:  2
Output: 13
```

Seedha plan 2 nested loops wala grid scan hai: bahar `x`, andar `y`, har point par ek test. Ye sahi hai, par `r = 2000` ke liye ye lagbhag 1.6 × 10^7 tests karta hai. Ye problem us kaam ko ginne ke baare me hai, aur jab language dheemi ho to andar wala loop hatane ke baare me.

## Samasya samjho

**Input.** Ek poora number `r`, aapke liye pehle se padha hua.

Point `(x, y)` deewar ke andar ya us par tab hai jab kuen se uski doori zyada se zyada `r` ho. Dono taraf square karne se test `x² + y² ≤ r²` milta hai, sirf poore numbers ke saath, to test me koi square root nahi.

- `(0, 0)` hamesha ginta hai. `r = 0` ke liye yahi akela point hai, to jawab 1 hai.
- Deewar par ke points ginte hain. `r = 2` ke liye `(2, 0)` ka `4 + 0 = 4` hai, jo `r²` ke barabar hai.
- Points negative ho sakte hain. `(−1, −1)` ka `1 + 1 = 2 ≤ 4` hai, to wo `r = 2` ke liye ginta hai.

**Output.** Ek number: ginti.

> **Note:** Har point me `−r ≤ x ≤ r` aur `−r ≤ y ≤ r` hai, kyunki akele `x²` ko bhi zyada se zyada `r²` hona hai. To `−r` se `r` tak ke square me hamare saare points hain, aur uske bahar ka kuch nahi ginta.

## Hal tak pahuncho

`r = 2` ke liye ek baar me ek column dekho. Column `x` me test `y² ≤ r² − x²` hai.

- `x = 0`: `y² ≤ 4`, to `y = −2 .. 2`, yaani 5 points.
- `x = ±1`: `y² ≤ 3`, to `y = −1 .. 1`, yaani har ek me 3 points.
- `x = ±2`: `y² ≤ 0`, to sirf `y = 0`, yaani har ek me 1 point.

Ye milkar 13 hai. Shape par dhyan do: har column me sahi points `−y_max` se `y_max` tak ek thos block hain.

**Udaharan 1:** `2` → `13`

Kyun ye example? Ye pehla sample hai. Isme deewar par points hain, `(±2, 0)` aur `(0, ±2)`, to ye `<=` ki jagah `<` pakadta hai: usse 9 aata hai.

**Udaharan 2:** `1` → `5`

Kyun ye example? Ye doosra sample hai. Kona `(1, 1)` ka `1 + 1 = 2 > 1` hai, to wo bahar hai. Ye dikhata hai ki square circle se bada hai.

**Udaharan 3:** `0` → `1`

Kyun ye example? Loops 0 se 0 tak, ek ek baar chalte hain. Kuan akela point hai, aur `0 ≤ 0` sach hai.

**Udaharan 4:** `5` → `81`

Kyun ye example? `(±5, 0)` aur `(0, ±5)` ke alawa points `(±3, ±4)` aur `(±4, ±3)` bhi bilkul deewar par hain, kyunki `9 + 16 = 25`. To 12 points deewar par baithe hain, aur har ek `<=` ko test karta hai.

| x | r² − x² | y range | Points |
|---|---|---|---|
| −2 | 0 | 0 to 0 | 1 |
| −1 | 3 | −1 to 1 | 3 |
| 0 | 4 | −2 to 2 | 5 |
| 1 | 3 | −1 to 1 | 3 |
| 2 | 0 | 0 to 0 | 1 |

**Observations.**

- Jawab `π × r²` ke kareeb hai, jo circle ka area hai. `r = 1000` ke liye ye 3141549 hai.
- Tasveer 4 quarters me ek jaisi hai. 0 se chalne wale loops sirf 1 quarter ginte hain, aur axes quarters ke beech saanjhe hain, to seedha 4 se guna karna bhi galat hai.
- `r × r` zyada se zyada 4 × 10^6 hai, aur `x × x + y × y` zyada se zyada 8 × 10^6. Dono `int` me aa jaate hain.

### Brute force

Seedha scan: poore square par 2 nested loops, har point par ek test.

```text
READ r
count ← 0
FOR x FROM −r TO r:
    FOR y FROM −r TO r:
        IF x × x + y × y ≤ r × r THEN count ← count + 1
PRINT count
```

Ye `(2r + 1)²` tests karta hai, `r = 2000` ke liye lagbhag 1.6 × 10^7. C, C++, Java aur JavaScript me ye ek second se kaafi kam leta hai, to un languages ke references yahi use karte hain. Python me har step bahut mehenga hai, to wahan ye scan sirf check hai.

### Optimal

Andar wale loop ko ek calculation se badlo. Column `x` ke liye sabse bada sahi `y`, `y_max` hai, jo `rest = r² − x²` ka poora square root hai. Tab column me `2 × y_max + 1` points hain.

```text
READ r
count ← 0
FOR x FROM −r TO r:
    rest ← r × r − x × x
    y_max ← whole part of sqrt(rest)
    WHILE y_max × y_max > rest: y_max ← y_max − 1
    WHILE (y_max + 1) × (y_max + 1) ≤ rest: y_max ← y_max + 1
    count ← count + 2 × y_max + 1
PRINT count
```

2 chhote `while` loops `sqrt` ki har rounding chook theek karte hain, to `y_max` bilkul sahi hai. Ab sirf `2r + 1` columns hain, lagbhag 4001 steps. Python reference yahi karta hai.

**Ek galat mod: 0 se loops.** `x = 0 .. r` aur `y = 0 .. r` likhna natural lagta hai, kyunki hum aksar 0 se ginte hain. Par ye sirf upar-right quarter cover karta hai. `r = 2` ke liye ye 6 chhapta hai.

**Ek aur galat mod: `<=` ki jagah `<`.** Kahani kehti hai ki deewar par ke points ko paudha milta hai. `<` ke saath wo points kho jaate hain. Har `r ≥ 1` ke liye axes ke 4 points kho jaate hain, aur 5, 25 aur 65 jaise numbers ke liye aur bhi.

> **Note:** 2 loops likhne se pehle unke sizes guna karo. 4001 × 4001, 1.6 × 10^7 hai. Ye C++ ke liye theek hai par Python ke liye bhaari. Agar andar wala loop sirf ek thos block ginta hai, to block ka size calculate karo.

## Code likho

Submit karne se pehle ye check karo:

- Kya dono loops `-r` se shuru hokar `r` par khatam hote hain, `<=` ke saath?
- Kya test `x * x + y * y <= r * r` hai, `<=` ke saath?
- Column wale tareeke me, kya `y_max` 2 chhote `while` loops se theek kiya gaya hai?
- Kya har column `2 * y_max + 1` jodta hai, `y_max` nahi?
- Kya `count` ek baar, bahar wale loop se pehle, 0 set hota hai?
- Kya `2`, `1` aur `0` par `13`, `5` aur `1` chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `2` par code ka dry run karte hain.

[[visual:circle-dry-run]]

| Column x | row | count |
|---|---|---|
| −2 | 1 | 1 |
| −1 | 3 | 4 |
| 0 | 5 | 9 |
| 1 | 3 | 12 |
| 2 | 1 | 13 |

Program `13` chhapta hai.

**Time complexity (samay) kya hai?** Grid scan O(r²) hai: `(2r + 1)²` tests, `r = 2000` ke liye lagbhag 1.6 × 10^7. Column wala tareeka O(r) hai: `2r + 1` columns, har ek me ek square root aur ek sudhaar jo lagbhag kabhi nahi chalta.

**Space complexity kya hai?** O(1): bas `r`, `x`, `y` ya `y_max`, aur `count`.

**Dilchasp observations.**

- `r` badhne par ginti ko `r²` se bhaag dene par 3.14159 ke kareeb aata hai. Points ginna π ka andaaza lagane ka dheema par imaandaar tareeka hai.
- Columns symmetric hain: column `x` aur column `−x` ka size ek jaisa hai. Aap `x = 0` ek baar aur columns `x = 1 .. r` 2 baar gin sakte ho.

**Aam galtiyan.**

- 0 se `r` tak loops, jo sirf ek quarter ginte hain.
- `<=` ki jagah `<`, jo deewar par ke points chhod deta hai.
- Ek quarter ko 4 se guna karna, jo axis ke points 2 baar ginta hai.
- Column ke liye `2 * y_max + 1` ki jagah `y_max` jodna.
- `y_max * y_max <= rest` check kiye bina `sqrt` par bharosa.

> **Note:** `−k` se `k` tak ke thos block me `2k + 1` items hain, `2k` nahi: beech ka 0 bhi ginta hai. Loop tracing chapter ka ye fence-post rule kai grid countings me aata hai.

**Related problems.** `diagonal-sums-grid` bhi 2 loops ke andar har grid point par ek rule test karta hai. `sum-of-three-squares-ways` andar wale loop ko hatane ke liye yahi `while` sudhaar wala poora square root use karta hai.

**Interview follow-up.** Sirf strictly andar wale points, `x² + y² < r²` ke saath, kaise ginoge? `<` use karo, ya column wale tareeke me `y² < rest` wala sabse bada `y` dhoondho. `r = 2` ke liye isse 9 aata hai.

**`x` aur `y` ko `-r` se `r` tak `<=` ke saath scan karo, loops likhne se pehle kaam gino, aur Python me `y` par loop chalane ki jagah har column ka `2 * y_max + 1` ek saath jodo.**
