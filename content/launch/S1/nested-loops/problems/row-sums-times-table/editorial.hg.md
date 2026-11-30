## Samasya

**Pawan ke tables chart me `n` rows aur `n` columns hain (1 ≤ n ≤ 2000), aur row `i`, column `j` wale cell me `i × j` hai. `n` lines chhapo: har row ka sum, row 1 se row `n` tak. Har row sum ko apna reset chahiye, aur 64-bit type.**

```text
Input:  3
Output: 6
        12
        18
```

Pichhli problem me ek total poore grid par badhta tha. Yahan har row ka apna total hai, jo row khatam hote hi chhap jaata hai. 2 loops waise hi dikhte hain, par 2 lines jagah badalti hain: reset aur print dono bahar wale loop me chale jaate hain.

## Samasya samjho

**Input.** 1 poora number `n`, aapke liye pehle se padha hua.

- Kitni lines chhapni hain? Bilkul `n`, har row ki ek, row 1 se kram me.
- Kya har row column 1 se shuru hoti hai? **Haan.** Har row me saare `n` cells hain. 5 wale chart ki row 3 hai 3, 6, 9, 12, 15.
- Row sum kitna bada ho sakta hai? 2000 wale chart ki aakhri row 2000 × (1 + 2 + ... + 2000) = 2000 × 2001000 = 4002000000 hai. 32-bit `int` 2147483647 par ruk jaata hai, isliye 64-bit type chahiye.
- Output kitna bada hai? Zyada se zyada 2000 lines, har ek me zyada se zyada 10 digits, lagbhag 22000 bytes. Chhota.

**Output.** `n` lines, line `i` me row `i` ka sum.

> **Note:** Jo value "ek row ki" hai, use wahan banana ya reset karna hoga jahan nayi row shuru hoti hai: bahar wale loop ke upar, andar wala loop shuru hone se pehle.

## Hal tak pahuncho

Pawan ko pencil ke saath socho. Wo row 1 par jaata hai, 0 se naya total shuru karta hai, har cell jodta hai, total ko margin me likhta hai, aur tabhi row 2 par jaata hai. Naya shuru karna reset hai, jodna andar wala loop hai, aur margin me likhna print hai.

**Udaharan 1:** `3` → `6`, `12`, `18`

Kyun ye example? Ye pehla sample hai. Row 2 ko 12 dena chahiye, 6 + 12 = 18 nahi. Ye tabhi hota hai jab row sum har row ke liye wapas 0 par aaye.

**Udaharan 2:** `1` → `1`

Kyun ye example? Ye doosra sample hai, sabse chhota chart. Dono loops ek baar chalte hain, aur akela cell 1 × 1 hai.

**Udaharan 3:** `5` → `15`, `30`, `45`, `60`, `75`

Kyun ye example? Har row pehli row ka multiple hai: 15, 2 × 15, 3 × 15, aur aage. Ye pattern seedha neeche wale shortcut tak le jaata hai.

**Udaharan 4:** `2000` → aakhri line `4002000000` hai

Kyun ye example? Ye sabse bada input hai. Row 1074 se aage row sum 2147483647 ko paar kar jaata hai, isliye `int` row sum 927 rows ke liye galat numbers chhapta hai.

| Row i | 3 wale chart ke cells | Row sum |
|---|---|---|
| 1 | 1, 2, 3 | 6 |
| 2 | 2, 4, 6 | 12 |
| 3 | 3, 6, 9 | 18 |

**Observations.**

- Row `i` bilkul row 1 ka `i` guna hai. Row sums barabar kadmon me badhte hain.
- Andar wala loop sirf jodta hai. Wo kabhi print ya reset nahi karta.
- Output me `n` lines hain, isliye print `n` baar chalna chahiye: bahar wale loop ke har round me ek baar.

### Brute force

2 loops se har row ka har cell jodo. Problem yahi tareeka maangti hai, aur zyada se zyada 4 × 10^6 cells ke saath ye tez hai.

```text
READ n
FOR i FROM 1 TO n:
    rowSum ← 0                         (64-bit, reset for every row)
    FOR j FROM 1 TO n:
        rowSum ← rowSum + i × j
    PRINT rowSum
```

Har line kitni baar chalti hai, gino. `rowSum ← 0` aur `PRINT` `n` baar chalte hain. Jodne wali line `n × n` baar chalti hai.

### Optimal

Pehla observation use karo. Row `i` hai `i × 1 + i × 2 + ... + i × n`, yaani `i × (1 + 2 + ... + n)`. Bracket ek baar nikaal lo:

```text
S ← n(n + 1) / 2
FOR i FROM 1 TO n:
    PRINT i × S
```

`3` ke liye `S = 6`, aur rows 6, 12 aur 18 hain. Ye O(n²) ki jagah O(n) hai, aur achha check banta hai. Neeche ka code phir bhi 2 loops use karta hai, kyunki chapter unhi ke baare me hai.

**Ek galat mod: saari rows ke liye ek sum.** Agar `rowSum` bahar wale loop se pehle ek baar banaya jaaye, to pehli row sahi 6 chhapti hai. Par phir row 2, 6 ke upar 12 jodkar 18 chhapti hai, aur row 3, 36. Output "achhe se" badhta dikhta hai, isliye ye bug aasaani se chhoot jaata hai.

**Ek aur galat mod: `j` ko `i` se shuru karna.** Lesson ke triangle loops andar wala loop `i` ya `i + 1` se shuru karte hain. Pairs ke liye ye sahi hai, par ye chart poora square hai. `j = i` ke saath row 2 se cell 2 × 1 chhoot jaata hai aur 12 ki jagah 10 chhapta hai.

> **Note:** Agar aapka output running totals jaisa dikhe, to aisa reset dhoondho jo gayab hai ya bahar wale loop ke bahar baitha hai. Agar sirf pehli row sahi hai, to dekho andar wala loop kahan se shuru hota hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `rowSum` 64-bit type hai (C aur C++ me `long long`, Java me `long`)?
- Kya `rowSum = 0` bahar wale loop ke andar aur andar wale loop se pehle hai?
- Kya andar wala loop `j` ko 1 se `n` tak chalata hai?
- Kya print andar wale loop ke baad par bahar wale loop ke andar hai?
- Kya `3` par 3 lines me 6, 12 aur 18 chhapta hai?

2000 lines ke liye, Java aur JavaScript me pehle output banakar ek baar chhapna tez hai. Java code iske liye `StringBuilder` use karta hai.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `3` par code ka dry run karte hain.

[[visual:row-sums-dry-run]]

| i | j | i × j | rowSum | Chhapa |
|---|---|---|---|---|
| 1 | 1, 2, 3 | 1, 2, 3 | 6 | 6 |
| 2 | 1, 2, 3 | 2, 4, 6 | 12 | 12 |
| 3 | 1, 2, 3 | 3, 6, 9 | 18 | 18 |

Program `6`, `12` aur `18` chhapta hai. Har row phir se 0 se shuru hoti hai.

**Time complexity (samay) kya hai?** Andar ki line `n × n` baar chalti hai, to time O(n²) hai. `n = 2000` ke liye ye 4 × 10^6 additions hain, har language me tez. Shortcut O(n) hai.

**Space complexity kya hai?** Numbers ke liye O(1). Java aur JavaScript versions chhapne se pehle output text rakhte hain, jo zyada se zyada lagbhag 22000 bytes hai.

**Dilchasp observations.**

- Saare row sums ka sum poore chart ka total hai, `S × S`. `3` ke liye ye 6 + 12 + 18 = 36 = 6 × 6 hai.
- Row `i` aur column `i` ka sum same hai, kyunki cell `i × j`, `j × i` ke barabar hai.

**Aam galtiyan.**

- `rowSum` ek baar, bahar wale loop se pehle, banana, jo running totals chhapta hai.
- `int` row sum, jo bade charts par galat ho jaata hai.
- Andar wala loop `i` se shuru karna, jo row ko triangle me kaat deta hai.
- Print andar wale loop me, jo `n × n` lines chhapta hai.

> **Note:** Kai output lines wali problem me pehle lines ki ginti check karo. `n` rows se `n` lines aani chahiye, na zyada na kam.

**Related problems.** `grid-product-sum` isi tarah ke grid ko 1 grand total me jodta hai. `table-of-n` ek akela pahada chhapta hai. `running-total-print` wahi running total hai jisse is problem ko bachna hai.

**Interview follow-up.** Iski jagah column sums kaise chhapoge? Chart symmetric hai, to wo wahi numbers hain. Agar cells `i + j` hote, to row `i` hoti `n × i + n(n + 1) / 2`, aur 2 loops me sirf jodne wali line badalti.

**Row sum ko bahar wale loop ke upar reset karo, andar wale loop me `j = 1` se jodo, andar wale loop ke baad chhapo, aur 64-bit type use karo.**
