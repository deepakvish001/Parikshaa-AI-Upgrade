## Samasya

**Ancy tiles ka ek farsh bichhati hai jisme `r` rows aur `c` columns hain (1 ≤ r, c ≤ 200). Row `i` aur column `j` wali tile dark `#` hai jab `i + j` even ho, aur light `.` jab odd ho. Farsh ka plan chhaapo: `c` characters ki `r` lines, bina space ke.**

```text
Input:  3 5
Output: #.#.#
        .#.#.
        #.#.#
```

Lesson me har shape ki row ek hi tarah ke character se bani thi, ya pehle spaces aur phir stars se. Yahan character har cell me badalta hai, aur rule row aur column **dono** par tikta hai. Is problem me yahi naya idea hai.

## Samasya samjho

**Input.** Ek line me `r` aur `c`. Starter unhe pehle hi padh chuka hai.

- Har line me kya hai? Bilkul `c` characters, har ek `#` ya `.`.
- Kya tiles ke beech spaces hain? **Nahi.** 5 tiles ki row `#.#.#` hai, 5 characters lambi.
- Upar baayein kaunsi tile hai? Row 1, column 1. Jod 1 + 1 = 2 hai, jo even hai, isliye ye hamesha `#` hai.
- Kya har row ek jaisi hai? **Nahi.** Row 2 `.` se shuru hoti hai, kyunki 2 + 1 = 3 odd hai. Rows baari baari aati hain.
- Agar `c = 1` ho to? Tab har line ek character ki hai, aur column upar se `#`, `.`, `#`, ... padhta hai.

**Output.** `r` lines, har ek us row ki tiles baayein se daayein.

> **Note:** Rows aur columns ko 1 se gino, bilkul jaise statement karta hai. Rule "`i + j` even matlab `#`" upar baayein `#` tabhi deta hai jab dono ginti 1 se shuru hon.

## Hal tak pahuncho

Farsh ko cells ki ek table samjho. Har cell ke 2 numbers hain: uski row `i` aur uska column `j`. Bahar wala loop rows par chalta hai, aur andar wala loop ek row ke cells par. Har cell ke liye hum ek sawaal poochhte hain aur ek character chhaapte hain. Andar wala loop khatam hone par row poori ho jaati hai, isliye hum line break chhaapte hain.

Sawaal **parity** ka hai: number even hai ya odd? Code me `x % 2 == 0` ka matlab hai `x` even hai. Isliye cell ka test `(i + j) % 2 == 0` hai.

Isse chessboard kyun banta hai? Ek cell daayein jao: `j` 1 se badhta hai, to `i + j` 1 se badhta hai, aur even jod odd ban jaata hai. Ek cell neeche jao: `i` 1 se badhta hai, aur phir se parity palat jaati hai. Isliye side by side ya upar neeche chhoone wali 2 tiles kabhi ek jaisi nahi hoti.

**Udaharan 1:** `3 5` → `#.#.#`, `.#.#.`, `#.#.#`

Kyun ye example? Ye pehla sample hai. Ye rows ki baari dikhata hai: row 2 `.` se shuru hoti hai aur rows 1 aur 3 ek jaisi hain.

**Udaharan 2:** `4 2` → `#.`, `.#`, `#.`, `.#`

Kyun ye example? Ye doosra sample hai. Sirf 2 columns ke saath dikhta hai ki har row apne upar wali row ka palta hua roop hai.

**Udaharan 3:** `3 1` → `#`, `.`, `#`

Kyun ye example? Ek column ke saath sab kuch row number tay karta hai. Jo program sirf `j` dekhta hai, wo 3 baar `#` chhaapta hai aur yahan fail hota hai.

**Udaharan 4:** `1 3` → `#.#`

Kyun ye example? Isme ek hi row hai. Jis program ke loops alag numbers se shuru hote hain, wo `.#.` chhaapta hai, poora farsh palta hua. Ye test use turant pakad leta hai.

| Cell (i, j) | i + j | Even? | Tile |
|---|---|---|---|
| (1, 1) | 2 | haan | `#` |
| (1, 2) | 3 | nahi | `.` |
| (2, 1) | 3 | nahi | `.` |
| (2, 2) | 4 | haan | `#` |

**Observations.**

- Har cell apne `i` aur `j` se tay hota hai. Pichhle cell se kuch nahi chahiye.
- Rows 1, 3, 5, ... sab ek jaisi hain, aur rows 2, 4, 6, ... sab ek jaisi hain.
- Sabse bada output 200 characters ki 200 rows plus line breaks hai, lagbhag 40200 bytes. Ye chhota hai.

### Brute force

Farsh bina kisi jod ke bhi ban sakta hai. Abhi wali tile ek variable me rakho. Cell chhaapne ke baad use palat do: `#` ban jaata hai `.` aur `.` ban jaata hai `#`. Nayi row upar wali row se doosri tile se shuru honi chahiye, isliye har row ki pehli tile ke liye doosra variable rakho, aur har row ke baad use bhi palat do.

```text
READ r, c
start ← "#"
REPEAT r TIMES:
    ch ← start
    REPEAT c TIMES:
        PRINT ch with no line break
        flip ch
    PRINT a line break
    flip start
```

Ye sahi hai, par palatne wali 2 cheezein hain, aur doosri bhoolne par wahi row baar baar aati hai. Palatne ka kram galat karna bhi aasan hai.

### Optimal

```text
READ r, c
FOR i FROM 1 TO r:
    FOR j FROM 1 TO c:
        IF (i + j) % 2 == 0 THEN PRINT "#" with no line break
        ELSE PRINT "." with no line break
    PRINT a line break
```

**Ek galat mod: sirf column dekhna.** `if j % 2 == 1` likh kar `#` chhaapne ka man karta hai. Row 1 sahi aati hai, isliye pehli nazar me output theek lagta hai. Par ab har row `#.#.#...` hai, aur farsh bas dhaariyan hai. Row number test ka hissa hona hi chahiye.

**Ek aur galat mod: 0 aur 1 milana.** Kuch log aadat se bahar wala loop `for (i = 0; i < r; i++)` likhte hain, aur andar wala 1 se. Tab upar baayein jod 0 + 1 = 1 hai, jo odd hai, aur poora farsh `.` se shuru hota hai. Dono loops ek hi number se shuru hone chahiye.

> **Note:** Agar tumhe 0 se loops pasand hain, to **dono** 0 se shuru karo. Tab `(0 + 0) % 2 == 0`, upar baayein phir bhi `#` hai, aur pattern wahi hai. Dikkat sirf milane me hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya bahar wala loop `r` baar aur andar wala `c` baar chalta hai?
- Kya dono loops ek hi number se shuru hote hain?
- Kya test `(i + j) % 2 == 0` hai, jisme `i` aur `j` dono hain?
- Kya tiles ke beech koi space nahi chhap raha?
- Kya line break andar wale loop ke baad hai, uske andar nahi?
- `3 5` ke liye kya row 2 `.#.#.` padhti hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `3 5` par code ka dry run karte hain.

[[visual:checkerboard-dry-run]]

| i | jod i + j, j = 1..5 ke liye | Chhapi row |
|---|---|---|
| 1 | 2 3 4 5 6 | `#.#.#` |
| 2 | 3 4 5 6 7 | `.#.#.` |
| 3 | 4 5 6 7 8 | `#.#.#` |

Har row ke jod upar wali row plus 1 hain, isiliye rows baari baari aati hain.

**Time complexity (samay) kya hai?** Andar ka kaam har cell ke liye ek baar chalta hai, isliye ye O(r × c) hai. `r = c = 200` ke saath ye 40000 cells hain. Agar tum saath saath chhaapte ho to space O(1) hai; Java version text ko `StringBuilder` me rakhta hai, jo O(r × c) hai par sirf speed ke liye.

**Dilchasp observations.**

- `(i + j) % 3` wala test 3 tarah ki tirchhi dhaariyan deta hai. Modulo tay karta hai ki tile kitni tarah ki hongi.
- `if` me 2 characters ki jagah badalne se `.` se shuru hone wala farsh milta hai. Yahan wo alag jawab hai, isliye kram maayne rakhta hai.

**Aam galtiyan.**

- Sirf `j` dekhna, jisse saari rows ek jaisi.
- Ek loop 0 se aur doosra 1 se shuru karna.
- Har tile ke baad space chhaapna.
- Line break andar wale loop ke andar rakhna, jisse har tile apni line par.
- `r` aur `c` ki jagah badal dena, jo sirf tab dikhta hai jab farsh square na ho.

> **Note:** Judge line ke bilkul aakhir ke spaces ko ignore karta hai, par tiles ke beech ke spaces ko nahi. `# . #` galat hai, chahe wo farsh jaisa "dikhe".

**Related problems.** `hollow-pyramid` bhi har cell ek test se tay karta hai, par test shape ke border ka hai. `palindrome-number-pyramid` bhi har cell me alag character chhaapta hai, ek digit jo badhta hai aur phir ghatta hai.

**Interview follow-up.** Aisa farsh kaise chhapoge jisme har dark square 2 by 2 tiles bada ho? Poore number wale division ke saath `((i - 1) / 2 + (j - 1) / 2) % 2 == 0` use karo. Idea wahi hai: cell ko ek number me badlo aur uski parity test karo.

**Ek cell, ek test: `#` chhaapo jab `(i + j) % 2 == 0`, aur dono loops ek hi number se shuru karo.**
