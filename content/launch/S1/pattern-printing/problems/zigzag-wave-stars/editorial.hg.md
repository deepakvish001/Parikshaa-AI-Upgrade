## Samasya

**Joydeep Cuttack ke ek cricket stadium me crowd ki wave film karta hai aur use `n` stars (1 ≤ n ≤ 1000) se 3 rows me banata hai. Column `j` me bilkul ek star hai: row 1 me jab `j % 4 == 2`, row 3 me jab `j % 4 == 0`, aur warna row 2 me. Baaki har jagah space hai, aur koi row space par khatam nahi hoti.**

```text
Input:  5
Output:  *
        * * *
           *
```

Ye pattern aam picture ko palat deta hai. Row ab "kuch spaces, phir kuch stars" nahi hai. Har **column** tay karta hai ki uska star kahan jaayega, aur har row ko saare `n` columns se apne stars ikattha karne hain. Mushkil hissa row ka ant hai: tumhe us row ke aakhri star par rukna hai, column `n` par nahi.

## Samasya samjho

**Input.** Ek poora number `n`. Ye aapke liye pehle se padha hua hai.

- Kitni lines? Hamesha 3: upar wali, beech wali aur neeche wali row.
- Kitne stars? Bilkul `n`, har column me ek.
- Column `j` ka star kis row me jaata hai? `j % 4` dekho. Remainder 2 matlab upar wali row, remainder 0 matlab neeche wali row, aur remainder 1 ya 3 matlab beech wali row.
- Row kahan khatam hoti hai? Apne aakhri star ke theek baad. `n = 9` ke liye upar wali row column 6 par khatam hoti hai, beech wali column 9 par, aur neeche wali column 8 par.
- Kya koi row khaali ho sakti hai? Haan. `n = 1` par upar aur neeche wali row me koi star nahi, aur `n = 2` ya `n = 3` par neeche wali row me koi nahi. Khaali row ek khaali line ki tarah chhapti hai.

**Output.** 3 rows, upar wali pehle.

> **Note:** Star se **pehle** ke spaces hi use sahi column tak le jaate hain. Agar ek bhi chhoot gaya, to us row me uske baad ka har star 1 jagah left khisak jaata hai. Sirf aakhri star ke baad ke spaces chhode jaate hain.

## Hal tak pahuncho

`n = 9` ke columns unki rows ke saath likho:

| j | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| `j % 4` | 1 | 2 | 3 | 0 | 1 | 2 | 3 | 0 | 1 |
| row | 2 | 1 | 2 | 3 | 2 | 1 | 2 | 3 | 2 |

Wave har 4 columns me dohraati hai: beech, upar, beech, neeche. Isliye rule ko sirf remainder `j % 4` chahiye.

Ab row `r` chhaapo. Columns `j = 1` se `n` tak chalo. Agar column `j` ka star row `r` me hai, to `*` chhaapo, warna ek space. Isse har row `n` characters chaudi chhapti hai, jo rows 1 aur 3 ke ant me spaces chhod deta hai. Unse bachne ke liye pehle wo **aakhri** column dhoondo jiska star row `r` me hai, aur sirf wahan tak chalo.

**Udaharan 1:** `n = 5` se ` *`, `* * *`, `   *` aata hai

Kyun ye example? Ye pehla sample hai. Ye ek poori wave aur agli ki shuruaat dikhata hai. Upar wali row column 2 par rukti hai, neeche wali column 4 par.

**Udaharan 2:** `n = 12` se 3 poori waves aati hain

Kyun ye example? Ye doosra sample hai. Column 12 neeche wali row me hai, isliye saari 3 rows lagbhag ant tak chalti hain. Ye jaanchta hai ki wave sach me har 4 columns me dohraati hai.

**Udaharan 3:** `n = 1` se ek khaali line, `*`, aur ek khaali line aati hai

Kyun ye example? Column 1 ka remainder 1 hai, isliye uska star beech me hai. Rows 1 aur 3 khaali hain. Jo program columns 0 se ginta hai, wo ye star neeche wali row me rakh deta hai.

**Udaharan 4:** `n = 9` se statement wali picture aati hai

Kyun ye example? 3 rows 3 alag columns par khatam hoti hain: 6, 9 aur 8. Agar aapki upar wali row column 9 tak spaces chhaapti hai, to aapke paas trailing spaces hain.

**Observations.**

- Beech wali row me har odd column me star hai, isliye wo `* * * ...` hai aur aakhri odd column par khatam hoti hai.
- Upar wali row me stars columns 2, 6, 10 aur aage hain, 4 ki doori par. Neeche wali me 4, 8, 12 aur aage.
- Column `j` ka star hamesha bilkul ek row me hota hai, isliye 3 rows milkar bilkul `n` stars rakhti hain.

### Brute force

Pehle poori picture memory me banao: `n` spaces ki 3 rows. Phir columns par ek baar chalo aur har star ko uski row me rakho. Ant me har row ke ant ke spaces kaat kar use chhaapo.

```text
READ n
grid ← 3 rows of n spaces
FOR j FROM 1 TO n:
    put "*" in column j of the row that j % 4 chooses
FOR r FROM 1 TO 3:
    PRINT row r without its spaces at the end
```

Ye sahi aur simple hai. Par isme ek grid chahiye, yaani lists ki list, aur spaces kaatne ka ek string tool. Dono abhi aaye nahi hain, isliye loop wala tareeka hi seekhna hai.

### Optimal

```text
READ n
FOR r FROM 1 TO 3:
    last ← 0
    FOR j FROM 1 TO n:
        IF the star of column j is in row r THEN last ← j
    FOR j FROM 1 TO last:
        IF the star of column j is in row r THEN PRINT "*" ELSE PRINT " "
    PRINT a line break
```

Har row columns par 2 baar chalti hai: ek baar `last` dhoondne, ek baar chhaapne.

**Ek galat mod: columns 0 se ginna.** Loop `for j in range(n)` se `j = 0, 1, ..., n − 1` milta hai. Rule columns 1 se `n` ke liye likha hai, isliye har remainder ek se khisak jaata hai, aur har star 1 jagah left chala jaata hai. `n = 1` par star neeche wali row me pahunch jaata hai. `j` ko 1 se `n` tak rakho, ya test me `j + 1` use karo.

**Ek aur galat mod: upar aur neeche badal jaana.** "Remainder 0 matlab group ka ant" soch kar kuch log wo star upar rakh dete hain. Tab wave neeche ki taraf shuru hoti hai. Statement ise tay karta hai: remainder 2 upar hai, remainder 0 neeche.

> **Note:** Pehle loop ko `j < n` tak chhota mat karo. Column `n` me hamesha ek star hota hai, aur wo star hamesha apni row ka aakhri hota hai. Use chhodne se wo row chhoti ho jaati hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `j` 1 se `n` tak chalta hai, 0 se nahi?
- Kya remainder 2 upar wali row hai aur remainder 0 neeche wali?
- Kya tum har row ko chhaapne se pehle uska `last` dhoondte ho?
- Kya chhaapne wala loop `last` par rukta hai, taaki koi row space par khatam na ho?
- Kya khaali row ke liye bhi tum line break chhaapte ho?
- `n = 5` ke liye kya rows ` *`, `* * *` aur `   *` hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 5`, par code ka dry run karte hain.

[[visual:wave-dry-run]]

| r | row r me star wale columns | last | chhapi row |
|---|---|---|---|
| 1 | 2 | 2 | ` *` |
| 2 | 1, 3, 5 | 5 | `* * *` |
| 3 | 4 | 4 | `   *` |

Har row bilkul `last` characters chhaapti hai, aur unme aakhri ek star hai.

**Time complexity (samay) kya hai?** 3 rows me se har ek `n` columns par 2 baar chalti hai, isliye kaam lagbhag `6n` kadam hai: O(n). `n = 1000` par ye 6000 kadam hai. Brute force bhi O(n) hai, par wo memory me `3n` characters rakhta hai.

**Space complexity kya hai?** Loop wale tareeke me O(1) extra, jo chalte chalte chhaapta hai. Brute force ka grid O(n) hai.

> **Note:** Yahan judge line ke ant ke spaces ignore karta hai, isliye trailing spaces fail nahi karenge. Par kai judges unhe ginte hain, aur statement unhe na chhaapne ko kehta hai. Abhi aadat bana lena aage kaam aata hai.

**Aam galtiyan.**

- Columns 0 se gine, isliye har star 1 jagah left khisak gaya.
- Rows 1 aur 3 badal gayi.
- Pehla loop `j < n` ke saath, jo column `n` chhod deta hai.
- Har row me column `n` tak spaces chhaapna.
- Khaali row ke liye koi line hi nahi, isliye agli row upar chadh jaati hai.

**Related problems.** `butterfly-wings` rows ko columns ki jagah runs se banata hai. `concentric-number-square` bhi poochhta hai "cell `(i, j)` me kya hai?", har cell ke ek formula ke saath. `spiral-number-square` is set ka sabse mushkil formula-per-cell pattern hai.

**Interview follow-up.** Kya tum har row 2 ki jagah ek hi chakkar me chhaap sakte ho? Haan: ek counter rakho jo bataye kitne spaces baaki hain. Space par usme 1 jodo. Star par baaki spaces chhaapo, phir star, aur counter ko 0 kar do. Ant ke spaces kabhi chukaaye nahi jaate, isliye kabhi chhapte nahi.

**Har column `j` ko `j % 4` se apni row chunne do, pehle har row ka aakhri star dhoondo, aur har row ko sirf us star tak chhaapo.**
