## Samasya

**Bhuvana ko `n` rows aur `m` columns (1 ≤ n, m ≤ 100) wala pahade ka chart chahiye. Row `i` aur column `j` wala number `i × j` hai. Chart chhapo, har line me ek row, numbers ke beech single spaces ke saath.**

```text
Input:  2 3
Output: 1 2 3
        2 4 6
```

Ye nested loops chapter ki pehli problem hai, aur main rule ki sabse saaf tasveer hai: bahar wale loop ke har round ke liye, andar wala loop poora chalta hai. Yahan bahar ka ek round ek row hai, aur andar ka ek round us row ka ek number.

## Samasya samjho

**Input.** 2 poore numbers `n` aur `m`, aapke liye pehle se padhe hue. `n` rows ki ginti hai, `m` columns ki.

- Kaunsa number kahan jaata hai? Row `i`, column `j` me `i × j` hai. Row 1 hai `1 2 3 ... m`. Row 2 hai `2 4 6 ... 2m`.
- Kitni lines? Bilkul `n`, har row ki ek. `m` nahi.
- Har line me kitne numbers? Bilkul `m`.
- Kya spaces check hote hain? Judge line ke end ke spaces ignore karta hai, par 2 numbers ke beech space chhoot jaye to `1 2` ban jaata hai `12`, jo galat hai.

**Output.** `n` lines, har ek me `m` numbers.

> **Note:** Rows page par neeche jaati hain aur columns aar-paar. Code me bahar wala loop dheere badalta hai, isliye wo row hona chahiye. Andar wala loop tez badalta hai, ghadi ke seconds ki tarah, isliye wo ek row ke aar-paar chalta hai.

## Hal tak pahuncho

Chhote kaam se shuru karo: sirf row 1 chhapo. Wo `j` par 1 se `m` tak ek loop hai, jo `1 × j` chhapta hai. Ab row 2 wahi loop hai `2 × j` ke saath. Row 3 `3 × j` use karti hai. Row se row tak sirf pehla number badalta hai. To hum row wale loop ko `i` ke loop ke andar rakh dete hain, aur `i × j` chhapte hain.

**Udaharan 1:** `2 3` → `1 2 3` / `2 4 6`

Kyun ye example? Ye pehla sample hai. Isme rows se zyada columns hain, to dikhta hai ki har line `m = 3` lambi ek row hai, aur lines `n = 2` hain.

**Udaharan 2:** `3 1` → `1` / `2` / `3`

Kyun ye example? Ye doosra sample hai. 1 column ke saath har row me ek hi number hai. Agar 2 loops ulat do, to 3 numbers ki 1 row chhapti hai, `1 2 3`, jo galat hai. `4 4` jaisa square chart ye galti kabhi nahi pakad sakta.

**Udaharan 3:** `1 1` → `1`

Kyun ye example? Ye sabse chhota chart hai. Dono loops bilkul ek baar chalte hain. Ye check karta hai ki loops 1 se shuru hon aur `<=` use karein, kyunki `<` wala loop kuch nahi chhapega.

**Udaharan 4:** `2 9` → `1 2 ... 9` / `2 4 ... 18`

Kyun ye example? Agar andar wala loop `j = 0` se shuru ho, to har row `0` se shuru hoti hai aur `8 × i` par ruk jaati hai. Lambi row me ye galti aasaani se dikhti hai.

| n m | Lines | Har line me numbers | Aakhri number |
|---|---|---|---|
| 2 3 | 2 | 3 | 6 |
| 3 1 | 3 | 1 | 3 |
| 1 1 | 1 | 1 | 1 |
| 2 9 | 2 | 9 | 18 |

**Observations.**

- Chart ka aakhri number hamesha `n × m` hota hai.
- Row `i`, `i` ke steps me badhti hai. Column `j`, `j` ke steps me neeche jaata hai.
- Andar wale loop ki shuruaat, `j = 1`, har row ke liye phir se chalti hai, isliye har row column 1 se nayi shuru hoti hai.

### Brute force

Jis bachche ne pahade yaad nahi kiye, wo aage ginkar likhta hai: row 3 me 3, phir 3 aur yaani 6, phir 3 aur yaani 9. Hum bhi bina multiplication ke yahi kar sakte hain.

```text
READ n, m
FOR i FROM 1 TO n:
    value ← 0
    parts ← empty
    REPEAT m TIMES:
        value ← value + i
        add value to parts
    PRINT parts joined by single spaces
```

Isse wahi chart banta hai, kyunki `i` ko baar baar jodna hi `i × j` ka matlab hai. Ye achha check hai, par ye poori row ek list me rakhta hai, aur lists baad ke chapter me aati hain.

### Optimal

```text
READ n, m
FOR i FROM 1 TO n:                 (one round = one row)
    FOR j FROM 1 TO m:             (one round = one number)
        IF j > 1 THEN PRINT " "
        PRINT i × j
    PRINT newline                  (after the inner loop: once per row)
```

**Ek galat mod: newline andar wale loop ke andar.** Number chhapkar newline chhapna natural lagta hai. Par andar wale loop ke andar ki line har number ke liye ek baar chalti hai. Tab chart `n × m` numbers ka ek lamba column ban jaata hai. Sirf `m = 1` wala chart sahi dikhega.

**Ek aur galat mod: `n` aur `m` ulat dena.** Bahar `for i in 1..m` aur andar `for j in 1..n` likhne se `n` numbers ki `m` rows chhapti hain. Square chart par fark dikhta hi nahi, isliye tests `3 7` jaise charts use karte hain.

> **Note:** Har loop ko apna naam do: row ke liye `i` aur column ke liye `j`. Agar andar wala loop bhi `i` use kare, to wo row chhapte chhapte hi row number badal dega.

## Code likho

Submit karne se pehle ye check karo:

- Kya bahar wala loop `i` ko 1 se `n` tak aur andar wala `j` ko 1 se `m` tak chalata hai, dono `<=` ke saath?
- Kya number `i * j` hai, `i * i` ya `j * j` nahi?
- Kya row ke pehle number ko chhodkar har number se pehle space hai?
- Kya newline andar wale loop ke baad, bahar wale loop ke andar hai?
- Kya `2 3` aur `3 1` 2 sample charts chhapte hain?

[[code-tabs]]

Java me hum poora chart ek `StringBuilder` me jama karke ek baar chhapte hain. 10000 tak numbers ko alag alag print karna Java me dheema hoga. Python me hum ek row ek string me banakar chhapte hain, har row me ek baar.

## Jaancho aur seekho

Chalo pehle sample `2 3` par code ka dry run karte hain.

[[visual:grid-dry-run]]

| i | j | i × j | Ab tak ki row |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 1 | 2 | 2 | 1 2 |
| 1 | 3 | 3 | 1 2 3 → chhapa |
| 2 | 1 | 2 | 2 |
| 2 | 2 | 4 | 2 4 |
| 2 | 3 | 6 | 2 4 6 → chhapa |

Row 2 dekho: `j` phir se 1 par hai, kyunki andar wala loop bahar wale loop ke har round ke liye phir se shuru hota hai.

**Time complexity (samay) kya hai?** Andar ki line `n` rows me se har ek ke liye `m` baar chalti hai, yaani kul `n × m` baar: O(n × m). Sabse bade chart ke liye ye 10000 numbers hain, jo turant ho jaata hai.

**Space complexity kya hai?** Output ke alawa O(1), agar chalte chalte chhapo. Pehle ek row banane me O(m) lagta hai.

**Dilchasp observations.**

- Chart symmetric hai: row `i`, column `j` barabar hai row `j`, column `i` ke. Isiliye square chart ulat-pulat wali galti chhupa leta hai.
- Row `i` ka har number `i` ka multiple hai.

**Aam galtiyan.**

- Rows aur columns ulat gaye, to chart karvat le leta hai.
- Andar wala loop 0 se, jo har row me ek 0 jod deta hai aur aakhri column gira deta hai.
- Newline andar wale loop ke andar, to har number apni alag line par.
- `<=` ki jagah `<`, to aakhri row ya aakhri column gayab.

> **Note:** Jab koi test fail ho, to aisa chart chalao jo square na ho, jaise `2 5`, aur lines aur har line ke numbers gino. Ginti batati hai ki kaunsa loop galat hai.

**Related problems.** `list-all-pairs` 2 loops rakhta hai par andar wala loop `i` ke baad se shuru karta hai, to sirf `i < j` wali jodiyan aati hain. `dice-pair-total` jodiyon ka wahi poora grid use karta hai, par chhapne ki jagah ginta hai.

**Interview follow-up.** Chart ka sirf diagonal par aur uske upar wala hissa, jahan `j ≥ i` ho, kaise chhapoge? Andar wala loop 1 ki jagah `j = i` se shuru karo. Tab row `i` me `m − i + 1` numbers honge.

**Bahar wala loop row chunta hai, andar wala loop har baar column 1 se uske aar-paar chalta hai, aur newline andar wale loop ke baad aati hai taaki wo har row me ek baar chale.**
