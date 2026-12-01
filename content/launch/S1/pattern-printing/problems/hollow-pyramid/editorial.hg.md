## Samasya

**Rafiq `n` rows ka khokhla pyramid paint karta hai (1 ≤ n ≤ 100). Row `i` me `n - i` spaces aur phir `2i - 1` jagahein hain. Sirf pehli aur aakhri jagah par star lagta hai, siwaay row `n` ke, yaani base ke, jahan har jagah star hai.**

```text
Input:  4
Output:    *
          * *
         *   *
        *******
```

Tum poora pyramid pehle hi chhaap chuke ho: `n - i` spaces aur phir `2i - 1` stars. Ye problem wahi bahar ka shape rakhta hai par andar khaali kar deta hai. Isliye doosra andar wala loop ab har baar ek hi character nahi chhaapta. Use har jagah par tay karna padta hai ki paint karna hai ya nahi.

## Samasya samjho

**Input.** Ek line me `n`. Starter use pehle hi padh chuka hai.

- Kitni rows? Bilkul `n`.
- Row `i` ki shuruaat me kitne spaces? `n - i`. Row `n` me koi nahi, aur row 1 me `n - 1`.
- Spaces ke baad kitni jagahein? `2i - 1`, bilkul poore pyramid jaisi. Row 1 me 1 jagah, row 2 me 3, row 3 me 5.
- Kin jagahon par star? Rows 1 se `n - 1` me sirf jagah 1 aur jagah `2i - 1`. Row `n` me sab par.
- Row 1 ka kya? Usme 1 jagah hai. Wahi jagah pehli bhi hai aur aakhri bhi, isliye row **ek** star hai, 2 nahi.
- Kya aakhri star ke baad spaces hain? **Nahi.** Har row ki aakhri jagah star hai, isliye row `*` par khatam hoti hai.

**Output.** `n` lines jo outline banati hain.

> **Note:** Shuruaat ke spaces jawab ka hissa hain. Judge line ke aakhir ke spaces ignore karta hai, par **shuruaat** me ek space kam ya zyada star ko khiska deta hai aur jawab galat ho jaata hai.

## Hal tak pahuncho

Har row 2 hisson me banao, poore pyramid jaisi. Hissa 1 baayein ka gap hai: `n - i` spaces. Hissa 2 khud chhat hai: `2i - 1` jagahein. Jagahon ko `k = 1, 2, ..., 2i - 1` number do.

Ab har jagah ek sawaal poochhti hai: kya ye shape ke border par hai? Baayan kinara `k == 1` hai. Daayan kinara `k == 2i - 1` hai. Base `i == n` hai. Inme se koi bhi sach ho to star paint karo. Koi sach na ho to jagah chhat ke andar hai, isliye space chhaapo. Code me ye `k == 1 || k == 2i - 1 || i == n` hai, wahi "ya" wala idea jo lesson ke hollow square me tha.

**Udaharan 1:** `n = 5` → rows `    *`, `   * *`, `  *   *`, ` *     *`, `*********`

Kyun ye example? Ye pehla sample hai. Isme 3 khokhli rows hain, aur andar ka gap har row 2 se badhta hai: 1, 3, 5 spaces.

**Udaharan 2:** `n = 2` → ` *`, `***`

Kyun ye example? Ye doosra sample hai. Isme koi khokhli row hai hi nahi. Ye dikhata hai ki base poora bhara hota hai, chahe wo sirf row 2 ho.

**Udaharan 3:** `n = 1` → `*`

Kyun ye example? Row 1 hi base hai, aur pehli jagah hi aakhri hai. Test phir bhi ek star deta hai, pehle koi space nahi.

**Udaharan 4:** `n = 3` → `  *`, ` * *`, `*****`

Kyun ye example? Ye khokhli row wali sabse chhoti outline hai. Jo program har jagah bhar deta hai wo yahan ` ***` chhaapta hai, aur ye input use pakad leta hai.

| Row i | Spaces n − i | Jagahein 2i − 1 | Stars | Andar ke spaces |
|---|---|---|---|---|
| 1 | 4 | 1 | 1 | 0 |
| 2 | 3 | 3 | 2 | 1 |
| 3 | 2 | 5 | 2 | 3 |
| 4 | 1 | 7 | 2 | 5 |
| 5 | 0 | 9 | 9 | 0 |

Table `n = 5` ke liye hai. Khokhli row me andar ke spaces hamesha `2i - 3` hote hain, yaani jagahein minus 2 kinare wale stars.

**Observations.**

- Row `i` me spaces plus jagahein `n - i + 2i - 1 = n + i - 1` hai. Isliye row `i` ka daayan kinara column `n + i - 1` par hai.
- Row `i` ka baayan kinara column `n - i + 1` par hai. Dono, yaani 2 kinare, har row ek column bahar khiskte hain.
- Output chhota hai: `n = 100` ke liye lagbhag 15000 characters.

### Brute force

Picture ko columns 1 se `2n - 1` wale grid ki tarah socho. Row `i` ka baayan kinara column `n - i + 1` par hai aur daayan kinara column `n + i - 1` par. Columns par 1 se daayein kinare tak chalo. Star chhaapo agar column kinara ho, ya ye aakhri row ho aur column baayein kinare ke baad ho. Baaki har column ke liye space chhaapo.

```text
READ n
FOR i FROM 1 TO n:
    left ← n - i + 1
    right ← n + i - 1
    FOR j FROM 1 TO right:
        IF j == left OR j == right OR (i == n AND j >= left) THEN PRINT "*"
        ELSE PRINT " "
    PRINT a line break
```

Ye sahi hai. Par isme kinaron ke liye 2 extra formulas chahiye, aur ye baayein ka gap aur andar ka gap ek hi loop me mila deta hai, isliye padhna aur jaanchna mushkil hai.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    REPEAT n - i TIMES: PRINT " "
    FOR k FROM 1 TO 2i - 1:
        IF k == 1 OR k == 2i - 1 OR i == n THEN PRINT "*"
        ELSE PRINT " "
    PRINT a line break
```

**Ek galat mod: base bhool jaana.** Bahut log sirf `k == 1 || k == 2i - 1` likhte hain. Upar ka hissa ekdum sahi dikhta hai. Par aakhri row `*` phir spaces phir `*` ban jaati hai, to pyramid ka farsh hi nahi. Base alag rule hai, isliye use apna `|| i == n` chahiye.

**Ek aur galat mod: har row me 2 stars.** Kuch log har row ke liye "star chhaapo, gap chhaapo, star chhaapo" likhte hain. Isse row 1 toot jaati hai, jisme phir 1 ki jagah 2 stars aate hain. Jagah wala test row 1 ko apne aap sambhal leta hai, kyunki wahan `k == 1` aur `k == 2i - 1` ek hi jagah hai.

> **Note:** `||` (ya) use karo, `&&` (aur) nahi. `&&` ke saath jagah ko ek saath pehli **aur** aakhri **aur** base me hona padta, jo lagbhag kabhi nahi hota.

## Code likho

Submit karne se pehle ye jaancho:

- Kya row `i` bilkul `n - i` spaces se shuru hoti hai?
- Kya jagah wala loop `2i - 1` baar chalta hai?
- Kya test `k == 1 || k == 2i - 1 || i == n` hai?
- Kya row 1 ek akela star hai?
- Kya aakhri row `2n - 1` stars hai?
- `n = 5` ke liye kya row 4 ke 2 stars ke beech 5 spaces hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `n = 5` par code ka dry run karte hain.

[[visual:hollow-pyramid-dry-run]]

| i | lead | width | Chhapi row |
|---|---|---|---|
| 1 | 4 | 1 | `    *` |
| 2 | 3 | 3 | `   * *` |
| 3 | 2 | 5 | `  *   *` |
| 4 | 1 | 7 | ` *     *` |
| 5 | 0 | 9 | `*********` |

Sirf row 5 test ka `i == n` wala hissa use karti hai.

**Time complexity (samay) kya hai?** Row `i` `n + i - 1` characters chhaapti hai. Saari rows milakar lagbhag 1.5 × n × n characters hote hain, isliye time O(n^2) hai. Agar tum saath saath chhaapte ho to space O(1) hai.

**Dilchasp observations.**

- Har khokhli shape ek hi plan maanti hai: poori shape ke har cell par chalo aur poochho "kya ye border par hai?"
- Row 1 me tests `k == 1` aur `k == 2i - 1` ek hi jagah ki taraf ishaara karte hain. Isliye upar ke liye koi khaas rule nahi chahiye; sirf base ke liye chahiye.

**Aam galtiyan.**

- Test me `i == n` nahi, isliye base khokhla.
- Har jagah bhar dena, jisse poora pyramid banta hai.
- `n - i + 1` spaces, jo poori outline ko ek column daayein khiska deta hai.
- `2i + 1` jagahein, jo har row ko 2 jagah zyada chaudi kar deta hai.
- Row 1 me 2 stars chhaapna.

> **Note:** Aakhri star ke baad spaces chhaapne ki kabhi zaroorat nahi, aur koshish bhi mat karo. Har row ki aakhri jagah hamesha star hai, isliye row apne aap wahin khatam hoti hai.

**Related problems.** `checkerboard-grid` bhi har cell ek test se tay karta hai, par test parity ka hai. `hourglass-stars` wahi spaces aur stars wale formulas use karta hai, ek baar neeche jaate hue aur ek baar upar jaate hue.

**Interview follow-up.** Khokhla diamond kaise banaoge? Ye outline bina poore base ke chhaapo, phir uske neeche yahi outline ulti. Border test bas `k == 1 || k == 2i - 1` reh jaata hai, kyunki diamond ka koi sapaat base nahi hota.

**Pyramid ke spaces aur jagahein rakho, aur jagah tabhi paint karo jab `k == 1 || k == 2i - 1 || i == n`.**
