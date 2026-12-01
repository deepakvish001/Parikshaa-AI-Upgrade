## Samasya

**Aangan me `n × n` tiles hain (1 ≤ n ≤ 2000), aur tile `(i, j)` par `(i × j) % 10` likha hai. 2 diagonals, `i = j` aur `i + j = n + 1`, ke digits jodo, aur jab `n` odd ho to beech wali tile ek baar gino.**

```text
Input:  3
Output: 20
```

Ye 2 nested loops ka ek classic grid kaam hai. Bahar wala loop ek row chunta hai. Andar wala loop us row ke har column par chalta hai. Dono milkar har tile par bilkul ek baar jaate hain, aur har tile se hum ek hi sawaal poochhte hain: kya is par rassi hai?

## Samasya samjho

**Input.** Ek poora number `n`, aapke liye pehle se padha hua.

Chalo `n = 3` ke liye grid banate hain. Row `i`, column `j` me `i × j` ka aakhri digit hai:

| i \ j | 1 | 2 | 3 |
|---|---|---|---|
| 1 | 1 | 2 | 3 |
| 2 | 2 | 4 | 6 |
| 3 | 3 | 6 | 9 |

- Pehli rassi `(1, 1)`, `(2, 2)` aur `(3, 3)` par hai: digits 1, 4 aur 9.
- Doosri rassi `(1, 3)`, `(2, 2)` aur `(3, 1)` par hai: digits 3, 4 aur 3. Rule check karo: `1 + 3 = 4`, `2 + 2 = 4`, `3 + 1 = 4`, aur `n + 1 = 4`.
- Tile `(2, 2)` dono rassiyon par hai.

**Output.** Ek number: `1 + 4 + 9 + 3 + 3 = 20`. 4 sirf ek baar juda hai.

> **Note:** Rule `i + j = n + 1` kyun hai, `i + j = n` kyun nahi? Kyunki hum 1 se ginte hain. Upar-right tile `(1, n)` hai, aur `1 + n = n + 1`. Agar hum 0 se ginte, to rule `i + j = n − 1` hota. Rule ko hamesha kone wali tile par check karo.

## Hal tak pahuncho

Lesson wala grid pattern seedha fit hota hai. Bahar wala loop `i` hai, 1 se `n` tak. Andar wala loop `j` hai, 1 se `n` tak. Andar tile ka digit `(i * j) % 10` hai. Hum use sirf tab jodte hain jab tile rassi par ho.

**Udaharan 1:** `3` → `20`

Kyun ye example? Ye pehla sample hai, aur `n` odd hai. 2 rassiyan `(2, 2)` par milti hain. Ye dikhata hai ki beech wali tile ek baar kyun ginni hai: pehli rassi se 14 aur doosri se 10 milkar 24 hote hain, aur 24 − 4 = 20.

**Udaharan 2:** `4` → `40`

Kyun ye example? Ye doosra sample hai, aur `n` even hai. Rassiyan tiles ke beech me kaatti hain, to koi tile saanjhi nahi. Saath hi `4 × 4 = 16`, to tile par 6 dikhta hai, 16 nahi. `% 10` zaroori hai.

**Udaharan 3:** `1` → `1`

Kyun ye example? Ye sabse chhota grid hai. Akeli tile `(1, 1)` ek saath upar-left, upar-right aur beech wali tile hai. Jo program use 2 baar jodta hai, wo 2 chhapta hai.

**Udaharan 4:** `2` → `9`

Kyun ye example? Har tile rassi ke neeche hai: `(1, 1)` aur `(2, 2)` pehli ke neeche, `(1, 2)` aur `(2, 1)` doosri ke neeche. Jawab `1 + 4 + 2 + 2 = 9` hai, poore grid ka sum.

**Observations.**

- Har row me zyada se zyada 2 tiles rassi ke neeche hain: `(i, i)` aur `(i, n + 1 − i)`. Ye ek hi tile tab hoti hain jab `i = n + 1 − i`, yaani `n` odd hai aur `i` beech wali row hai.
- To zyada se zyada `2n` tiles ginti hain, aur har digit zyada se zyada 9 hai. Jawab zyada se zyada 36000 hai. `int` kaafi hai.
- Loops `n × n` tiles par jaate hain. `n = 2000` ke liye ye 4 × 10^6 checks hain, jo Python me bhi jaldi ho jaate hain.

### Brute force

Yahan "brute" ulta hai: kaam kam hai, par ek extra sudhaar chahiye. Ye har tile par nahi jaata. Row `i` me ye seedhe 2 rassi wali tiles jodta hai, `(i, i)` aur `(i, n + 1 − i)`. Phir, agar `n` odd hai, to beech wala digit ek baar ghatata hai, kyunki dono rassiyon ne use joda tha.

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    total ← total + (i × i) MOD 10
    total ← total + (i × (n + 1 − i)) MOD 10
IF n is odd THEN
    c ← (n + 1) / 2
    total ← total − (c × c) MOD 10
PRINT total
```

Ye achha check hai, kyunki ye beech wali tile ko bilkul alag tareeke se sambhalta hai: ghatakar, mili hui condition se nahi. Ye O(n) me chalta hai, par sudhaar bhoolna aasaan hai.

### Optimal

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        IF i = j OR i + j = n + 1 THEN
            total ← total + (i × j) MOD 10
PRINT total
```

`OR` wala akela `IF` hi chaabi hai. Dono rassiyon wali tile condition ko ek baar paas karti hai, to uska digit ek baar judta hai. Baad me koi sudhaar nahi chahiye.

**Ek galat mod: 2 alag checks.** Har rassi ke liye ek `if` likhna natural lagta hai:

```text
IF i = j THEN add the digit
IF i + j = n + 1 THEN add the digit
```

Har check akele me sahi hai. Par beech wali tile dono paas karti hai, to wo 2 baar judti hai. 3 ke liye 24 aata hai, 7 ke liye 68 ki jagah 74. Agar 2 checks chahiye, to doosre ke liye `else if` use karo.

**Ek aur galat mod: rule `j = n − i`.** Ye 0 se ginne wala off-by-one hai. `n = 3` ke liye ye `(1, 2)` aur `(2, 1)` chunta hai, aur row 3 me `j = 0` chahta hai, jo hai hi nahi. Jawab 18 ban jaata hai.

> **Note:** 2 nested loops wala tareeka ek loop wale se dheema hai: O(n²) banaam O(n). Yahan dono kaafi tez hain. Hum nested loops isliye use karte hain kyunki wo grid ko saaf dikhate hain, aur condition beech wali tile ka rule muft me sambhal leti hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `i` 1 se `n` tak, aur `j` 1 se `n` tak jaata hai, dono `<=` ke saath?
- Kya andar wala loop apne start, check aur update me `j` use karta hai?
- Kya condition `i == j || i + j == n + 1` hai, ek hi `if` me?
- Kya aap `(i * j) % 10` jodte ho, `i * j` nahi?
- Kya `total` ek baar, bahar wale loop se pehle, 0 set hota hai?
- Kya `3`, `4` aur `1` par `20`, `40` aur `1` chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `3` par code ka dry run karte hain.

[[visual:diagonal-dry-run]]

| Tile (i, j) | Rassi par? | Digit | total |
|---|---|---|---|
| (1, 1) | haan, i = j | 1 | 1 |
| (1, 2) | nahi | - | 1 |
| (1, 3) | haan, i + j = 4 | 3 | 4 |
| (2, 2) | haan, dono | 4 | 8 |
| (3, 1) | haan, i + j = 4 | 3 | 11 |
| (3, 3) | haan, i = j | 9 | 20 |

Jo tiles nahi dikhayi, wo rassi par nahi hain. Program `20` chhapta hai.

**Time complexity (samay) kya hai?** Andar wala loop `n` rows me se har ek ke liye `n` baar chalta hai, to check `n × n` baar chalta hai: O(n²). `n = 2000` ke liye ye 4 × 10^6 chhote checks hain.

**Space complexity kya hai?** O(1): bas `n`, `i`, `j` aur `total`. Hum grid kabhi store nahi karte; har digit zaroorat par bana lete hain.

**Dilchasp observations.**

- Grid kabhi store nahi hota. Har digit `i` aur `j` se usi waqt banta hai. Kai grid problems aise hi kaam karti hain.
- Jab beech wali tile par 0 ho, jaise `n = 19` ke liye `10 × 10 = 100`, to use 2 baar ginne se bhi kismat se sahi jawab aata hai. Tests me doosre odd `n` bhi hone chahiye.

**Aam galtiyan.**

- 2 alag `if` checks, to beech wali tile 2 baar judti hai.
- Doosri rassi `j == n - i` ki tarah, jo 1 tile khiski hui hai.
- `% 10` bhool jaana, to tile `(4, 4)` 16 jodti hai.
- `total = 0` bahar wale loop ke andar rakhna, to sirf aakhri row gini jaati hai.
- Andar wale loop ke update me `i` likhna, to loop kabhi khatam nahi hota.

> **Note:** Jab ek hi cheez ke liye 2 conditions sach ho sakti hain aur aap use ek baar ginna chahte ho, to dono ko ek `if` me `||` se jodo. Ye idea har us jagah wapas aata hai jahan 2 lists ya 2 shapes overlap karti hain.

**Related problems.** `product-grid-print` inhi 2 loops se poora grid chhapta hai. `checkerboard-grid` har cell ko `i` aur `j` se tay karta hai, jaise hum yahan karte hain.

**Interview follow-up.** Kya ye ek loop se ho sakta hai? Haan: row `i` me `(i, i)` aur `(i, n + 1 − i)` jodo, aur `n` odd ho to beech wali tile ek baar ghatao. Yahi yahan ka brute hai, aur ye O(n) me chalta hai. Interview me batao ki kaunsi tiles chhod rahe ho aur wo safe kyun hai.

**2 loops se har tile par jao, ek `if` me `i == j || i + j == n + 1` test karo, aur saanjhi beech wali tile apne aap ek baar gini jaati hai.**
