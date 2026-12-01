## Samasya

**Kanchipuram ka Kavin apni notebook me mandir ki seedhiyan banata hai. `n` diya hai (1 ≤ n ≤ 100), sign `#` ki `n` rows chhaapo. Row `i` me bilkul `i` signs hain. Har row left kinare se shuru hoti hai, bina kisi space ke.**

```text
Input:  4
Output: #
        ##
        ###
        ####
```

Ye chapter ka pehla problem hai, aur row/column tarike ka sabse seedha use hai. Outer loop ek row chunta hai. Inner loop wo chhaapta hai jo us row ko chahiye. Ye aadat yahan, ek aasan shape par, seekh lo, to aage ki mushkil shapes bhi aisi hi lagengi.

## Samasya samjho

**Input.** Ek line me ek poora number `n`. Starter ise pehle hi padh chuka hai.

- Kitni rows hain? Bilkul `n`, har seedhi ki ek.
- Row `i` me kitne signs hain? Bilkul `i`. Row 1 me 1, row `n` me `n`.
- Kya pehle sign se pehle space hai? **Nahi.** Har row left kinare se shuru hoti hai.
- Kya signs ke beech spaces hain? **Nahi.** Row 3 hai `###`.
- Pehle kaunsi row aati hai? Row 1, sabse chhoti. Sabse lambi row neeche hai.
- Agar `n = 1` ho to? Tab poori drawing ek `#` hai.

**Output.** `n` lines, upar se neeche. Line `i` me `i` signs aur phir ek line break.

> **Note:** Judge tumhara output line dar line milata hai. Line break chhoot jaaye to 2 rows judkar ek lambi row ban jaati hain. Ye wrong answer hai, chahe signs ki ginti sahi ho.

## Hal tak pahuncho

Lesson ke 4 steps lagao. Chhote `n` ke liye shape banao. Har row me kya hai, gino. Ginti ko `i` ke formula me likho. Phir formula ko loops me badlo.

`n = 5` ke liye banao aur table bharo:

| row i | spaces | signs | signs ka formula |
|---|---|---|---|
| 1 | 0 | 1 | i |
| 2 | 0 | 2 | i |
| 3 | 0 | 3 | i |
| 4 | 0 | 4 | i |
| 5 | 0 | 5 | i |

Kisi row me spaces nahi hain, isliye row ka sirf ek hissa hai: signs. Unki ginti `i` hai. Formula ko pehli row (1) aur aakhri row (5) par jaancho. Dono milte hain.

**Udaharan 1:** `n = 4` → `#`, `##`, `###`, `####`

Kyun ye example? Ye pehla sample hai. Ye dikhata hai ki shape har row me ek sign se badhti hai, aur chhoti row upar hai.

**Udaharan 2:** `n = 1` → `#`

Kyun ye example? Ye sabse chhota input hai. Outer loop ek baar chalta hai aur inner loop bhi ek baar. Jo loop 0 se shuru hota hai, wo yahan iski jagah khaali line chhaapta hai.

**Udaharan 3:** `n = 2` → `#`, `##`

Kyun ye example? Ye chhota hai, par ye abhi se 2 galtiyan pakad leta hai. Agar rows ulte kram me aayein, to pehli line `##` hai. Agar row `i` ko `i + 1` signs milein, to bhi pehli line `##` hai.

**Udaharan 4:** `n = 100` → 100 rows, aur aakhri me 100 signs

Kyun ye example? Ye sabse bada input hai. Output me 1 + 2 + ... + 100 = 5050 signs hain. Ye phir bhi chhota hai, isliye seedha chhaapna kaafi tez hai.

**Observations.**

- Row `i` sirf `i` par nirbhar hai, `n` par kabhi nahi. `n` bas batata hai ki kab rukna hai.
- Har row me upar wali row se bilkul 1 sign zyada hai. Isliye shape seedhi hai, pyramid nahi.
- `n` lines hain, aur signs ki ginti n × (n + 1) / 2 hai.

### Brute force

Drawing ko `n` rows aur `n` columns ka ek poora dabba samjho. Har cell se ek sawaal poochho: "kya column `c`, `i` se zyada nahi hai?" Agar haan, to cell me `#` hai. Agar nahi, to usme space hai. Har row ke ant me right ke spaces kaat do, kyunki unhe chhaapna nahi hai.

```text
READ n
FOR i FROM 1 TO n:
    line <- ""
    FOR c FROM 1 TO n:
        IF c <= i THEN add "#" to line ELSE add " " to line
    remove the spaces at the right end of line
    PRINT line
```

Ye sahi hai, aur "har cell jaancho" wala idea har shape par chalta hai. Par ye saare n × n cells dekhta hai, tab bhi jab row ko sirf kuch hi chahiye. Ise spaces kaatne ka extra step bhi chahiye.

### Optimal

Sirf wahi chhaapo jo row ko chahiye. Ginti `i` hai, isliye inner loop `i` baar chalta hai.

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO i:
        PRINT "#" with no line break
    PRINT a line break
```

**Ek galat mod: rows 0 se shuru karna.** Code me bahut loops 0 se shuru hote hain. Isliye `for (i = 0; i < n; i++)` likhna aur `j <= i` rakhna lalchata hai. Tab row 0 koi sign nahi chhaapti, aur pehli line khaali hoti hai. Aakhri row me sirf `n - 1` signs hote hain. Formula `i` un rows ke liye bana tha jo 1 se gini jaati hain, isliye loop bhi 1 se shuru hona chahiye.

**Ek aur galat mod: ulta ginna.** `for (i = n; i >= 1; i--)` sabse lambi row pehle chhaapta hai. Tab seedhiyan upar nahi, neeche jaati hain. Sirf `n = 1` sahi dikhta hai.

> **Note:** Line break inner loop ke baad jaata hai, har row me ek baar. Use inner loop ke andar rakhoge to har `#` apni alag line par aayega.

## Code likho

Submit karne se pehle ye jaancho:

- Kya outer loop `i` ko 1 se `n` tak chalata hai?
- Kya inner loop `j` ko 1 se `i` tak chalata hai, `j <= i` ke saath?
- Kya sign bilkul `#` hai, `*` ya `=` nahi?
- Kya signs se pehle ya unke beech koi space nahi hai?
- Kya line break inner loop ke baad hai, andar nahi?
- `n = 4` ke liye kya tumhe 4 lines aur kul 10 signs milte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 4`, par code ka dry run karte hain.

[[visual:hash-staircase-dry-run]]

| i | j kahan tak | chhapi line |
|---|---|---|
| 1 | 1 | `#` |
| 2 | 1, 2 | `##` |
| 3 | 1, 2, 3 | `###` |
| 4 | 1, 2, 3, 4 | `####` |

Har row tab rukti hai jab `j`, `i` se aage nikal jaata hai. Phir line break output ko agli row par le jaata hai.

**Time complexity (samay) kya hai?** Inner loop kul milakar 1 + 2 + ... + n = n × (n + 1) / 2 baar chalta hai. Isliye kaam O(n^2) hai. `n = 100` ke liye ye 5050 signs hain, palak jhapakte chhap jaate hain.

**Space complexity kya hai?** O(1). Code har sign ko tay karte hi chhaap deta hai. Brute force pehle `n` cells ki ek line banata hai, isliye wo O(n) leta hai.

**Dilchasp observations.**

- Output ka size `n^2` ki tarah badhta hai. Isiliye yahan `n` 100 par rukta hai. Badi shapes jaldi bada output bana deti hain.
- Formula badlo aur nayi shape milti hai. Har row me `n - i + 1` signs ke saath seedhi ulti ho jaati hai.
- Yahi dhaancha letters ya numbers bhi chhaapta hai. Bas inner loop ke andar ki cheez badalti hai.

**Aam galtiyan.**

- `j <= i + 1`, isliye har row me ek sign zyada.
- Rows 0 se gini, isliye pehli line khaali.
- Rows ulti gini, isliye drawing ulti.
- Line break inner loop ke andar.
- Har `#` ke baad space chhaapna, jisse signs ke beech spaces aa jaate hain.

> **Note:** Ye judge row ke aakhri sign ke baad wale space ko ignore karta hai, par us par bharosa mat karo. Bilkul utne signs chhaapo jitne formula deta hai, aur unke baad kuch nahi.

**Related problems.** `alphabet-staircase` yahi shape rakhta hai par ek sign ki jagah letters chhaapta hai. `t-cases-print-triangle` aisa hi triangle kai test cases me se har ek ke liye ek baar chhaapta hai.

**Interview follow-up.** Agar har seedhi 2 rows unchi ho to? Tab drawing me 2 × n rows hain, aur seedhi `i` ki `i` signs wali row 2 baar chhapti hai. Inner loop waisa hi rakho, aur use ek chhote loop me lapeto jo 2 baar chale. Ek row ka formula bilkul nahi badalta.

**Row `i` me bilkul `i` signs chhaapo, rows 1 se shuru karo, aur line break inner loop ke baad rakho.**
