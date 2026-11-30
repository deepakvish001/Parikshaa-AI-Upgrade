## Samasya

**Nellore me Nilofer ka science club ek countdown chart likhta hai. `n` diya hai (1 ≤ n ≤ 100), `n` rows chhaapo. Row `i`, `n` se `i` tak neeche ginti hai, 2 numbers ke beech bilkul 1 space ke saath. To pehli row `n` se neeche 1 tak hai, aur aakhri row sirf `n` hai.**

```text
Input:  4
Output: 4 3 2 1
        4 3 2
        4 3
        4
```

Ye ek number pattern hai, aur isme 2 cheezein nayi hain. Inner loop ab **neeche** ginta hai. Aur numbers ke beech spaces chahiye, par row ke shuru me kabhi nahi. Asli kaam phir bhi row/column tarika karta hai: pata karo ki har row kahan shuru hoti hai aur kahan rukti hai.

## Samasya samjho

**Input.** Ek line me ek poora number `n`. Starter ise pehle hi padh chuka hai.

- Kitni rows hain? Bilkul `n`.
- Row `i` kahan se shuru hoti hai? Hamesha `n` se. Har row ek hi number se shuru hoti hai.
- Row `i` kahan rukti hai? `i` par. Row 1, 1 par rukti hai, row `n`, `n` par.
- Row `i` me kitne numbers hain? `n` se neeche `i` tak, yaani `n - i + 1` numbers.
- Kya pehle number se pehle space hai? **Nahi.** Sirf 2 numbers ke beech.
- Agar `n = 1` ho to? Tab ek row hai, aur wo sirf `1` hai.

**Output.** `n` lines, upar se neeche. Pehli line sabse lambi hai.

> **Note:** Ye shape ulti seedhi hai: pehli row sabse lambi hai. Par row ke andar ke numbers row number **nahi** hain. `n = 4` ki row 3 hai `4 3`, `3 3` nahi.

## Hal tak pahuncho

`n = 5` ke liye chart banao aur table bharo. Har row ke liye likho ki wo kahan shuru hoti hai, kahan rukti hai aur usme kitne numbers hain.

| row i | shuru | ruk | ginti |
|---|---|---|---|
| 1 | 5 | 1 | 5 |
| 2 | 5 | 2 | 4 |
| 3 | 5 | 3 | 3 |
| 4 | 5 | 4 | 2 |
| 5 | 5 | 5 | 1 |

Shuru kabhi nahi badalta: wo `n` hai. Ruk `i` hai. Ginti `n - i + 1` hai. Row 1 par jaancho: 5 - 1 + 1 = 5. Row 5 par: 5 - 5 + 1 = 1. Dono milte hain.

To inner loop ek neeche chalne wala loop hai: `k`, `n` se shuru hota hai, aur tab tak chalta hai jab tak `k >= i`, `k--` ke saath.

**Udaharan 1:** `n = 4` → `4 3 2 1`, `4 3 2`, `4 3`, `4`

Kyun ye example? Ye pehla sample hai. Har row upar wali row se ek number chhoti hai, aur jo number hatta hai wo hamesha sabse chhota hota hai.

**Udaharan 2:** `n = 1` → `1`

Kyun ye example? Ye sabse chhota input hai. Inner loop ek baar chalta hai, `k = 1` ke saath. Jo loop ek kadam pehle rukta hai, `k > i` ke saath, wo yahan khaali line chhaapta hai.

**Udaharan 3:** `n = 10` → row 1 hai `10 9 8 7 6 5 4 3 2 1`, aur aakhri row hai `10`

Kyun ye example? Ye doosra sample hai. Shuru me ab 2 digits hain, isliye ek row me 2 digit aur 1 digit wale numbers mile hue hain. Ye theek hai: hum har number ko jaisa hai waisa chhaapte hain.

**Udaharan 4:** `n = 3` → `3 2 1`, `3 2`, `3`

Kyun ye example? Ye kram ki galti pakadta hai. Jo loop upar ginta hai wo row 1 par `1 2 3` chhaapta hai. Numbers wahi hain, par judge text milata hai, isliye kram maayne rakhta hai.

**Observations.**

- Har row ka pehla number `n` hai. Yahi baat space ka rule aasan banati hai.
- Numbers ki kul ginti n + (n - 1) + ... + 1 = n × (n + 1) / 2 hai.
- Row `i`, `i` par khatam hoti hai, isliye rows ke aakhri numbers, upar se neeche padho to, 1, 2, 3, ... `n` tak hain.

### Brute force

Har row ke liye pehle numbers jama karo, aur baad me chhaapo. Ek list banao, usme `n`, `n - 1`, ..., `i` daalo, phir list ko single spaces se jodo aur nateeja chhaapo.

```text
READ n
FOR i FROM 1 TO n:
    numbers <- empty list
    k <- n
    WHILE k >= i:
        add k to numbers
        k <- k - 1
    PRINT numbers joined by " "
```

Ye sahi hai, aur space se jodna spaces ko bilkul numbers ke beech rakhta hai. Par isme list aur join chahiye, aur lists humne abhi nahi seekhi. Ye chhaapne se pehle poori row memory me bhi rakhta hai.

### Optimal

Har number turant chhaapo. Bas space ka dhyan rakhna hai. Use number se **pehle** chhaapo, par pehle number se pehle nahi. Har row ka pehla number `n` hai, isliye test bas `k < n` hai.

```text
READ n
FOR i FROM 1 TO n:
    FOR k FROM n DOWN TO i:
        IF k < n THEN PRINT " "
        PRINT k
    PRINT a line break
```

**Ek galat mod: har number ke baad space.** Jaldi wala tarika hai `k` chhaapo aur phir ek space. Tab har row space par khatam hoti hai. Ye judge use ignore karta hai, par kuch judges nahi karte, isliye hum isse bachte hain.

**Isse bura galat mod: har number se pehle space.** Har baar `" " + k` chhaapne se har row ke shuru me space aa jaata hai. Shuru ka space asli content hai, isliye har line galat hai.

**Ek aur galat mod: `k > i`.** Ye `k >= i` jaisa hi dikhta hai. Par ab row `i`, `i + 1` par ruk jaati hai. Row 1 se `1` chhoot jaata hai, aur aakhri row khaali hoti hai.

> **Note:** Jab loop neeche chalta hai, to uske 3 hisse saath me jaancho: shuru `n` par, test `k >= i`, kadam `k--`. Galti se `k++` likh diya to `k` hamesha badhta rahega aur loop kabhi nahi rukega.

## Code likho

Submit karne se pehle ye jaancho:

- Kya outer loop `i` ko 1 se `n` tak chalata hai?
- Kya inner loop `k = n` se shuru hota hai aur `k--` se chalta hai?
- Kya test `k >= i` hai, taaki row bilkul `i` par khatam ho?
- Kya space `k` se pehle chhapta hai, aur sirf jab `k < n`?
- Kya line break inner loop ke baad hai?
- `n = 4` ke liye kya row 1 `4 3 2 1` hai aur row 4 sirf `4`?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 4`, par code ka dry run karte hain.

[[visual:countdown-rows-dry-run]]

| i | k kahan tak | chhapi line |
|---|---|---|
| 1 | 4, 3, 2, 1 | `4 3 2 1` |
| 2 | 4, 3, 2 | `4 3 2` |
| 3 | 4, 3 | `4 3` |
| 4 | 4 | `4` |

Har row me pehla `k` 4 hai, isliye uske pehle koi space nahi aata. Har baad wala `k`, 4 se chhota hai aur use pehle ek space milta hai.

**Time complexity (samay) kya hai?** Row `i`, `n - i + 1` numbers chhaapti hai. Kul milakar ye n × (n + 1) / 2 numbers hain, isliye kaam O(n^2) hai. `n = 100` ke liye ye 5050 numbers hain.

**Space complexity kya hai?** O(1). Loop har number turant chhaapta hai. Brute force `n` tak numbers ki list rakhta hai, isliye wo O(n) leta hai.

**Dilchasp observations.**

- "Pehle space, par pehle wale se pehle nahi" wali trick har row par chalti hai. Yahan ye aasan hai, kyunki pehli value hamesha `n` hai.
- Loop jo chhaapta hai use badlo aur naye charts milte hain. `k` ki jagah `i` chhaapo, to row `i` ek hi number dohraati hai.
- Neeche ginne wala loop upar ginne wale jaisa hi hai, bas doosre sire se padha hua.

**Aam galtiyan.**

- `i` se `n` tak upar ginna, isliye kram ulta.
- `k > i`, isliye har row ek number pehle rukti hai.
- Har number se pehle space, isliye har row space se shuru hoti hai.
- Neeche chalne wale loop me `k++`.
- Inner loop me `i` chhaapna, jab `k` chhaapna chahiye.

> **Note:** `n = 100` ke liye pehli row 3 digits ke number se shuru hoti hai. Judge ko number ki chaudai se matlab nahi, sirf text se. Isliye har number jaisa hai waisa chhaapo, bina extra padding ke.

**Related problems.** `hash-staircase` me rows 1 se `n` tak badhti hain; yahan rows ghatti hain. `alphabet-staircase` yahi dhaancha use karta hai par letters chhaapta hai.

**Interview follow-up.** Chart ko neeche se upar kaise chhaapoge, taaki pehli line sirf `n` ho aur aakhri line poori countdown? Sirf outer loop badalta hai: `i` ko `n` se neeche 1 tak chalao. Inner loop aur space ka rule waise hi rehte hain.

**`k` ko `n` se neeche gino jab tak `k >= i`, space sirf tab chhaapo jab `k < n`, aur har row ek line break par khatam karo.**
