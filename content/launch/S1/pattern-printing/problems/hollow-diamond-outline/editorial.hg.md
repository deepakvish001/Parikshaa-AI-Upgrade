## Samasya

**Daksha Vadodara me patang banati hai. Wo stars se ek diamond patang ki outline banati hai. Size `n` (1 ≤ n ≤ 100) ke liye diamond ki `2n − 1` rows chhaapo, par har row me sirf uske 2 kinare wale stars. Sabse upar aur sabse neeche wali row me bas 1 star hai.**

```text
Input:  3
Output:   *
         * *
        *   *
         * *
          *
```

Solid diamond tum jaante ho: ek pyramid, uske neeche ek ulta pyramid. Yahan andar khaali hai. Isliye har row 2 sawaal poochhti hai: left kinara kahan hai, aur right kinara kahan hai?

## Samasya samjho

**Input.** Ek poora number `n`. Ye aapke liye pehle se padha hua hai.

- Kitni rows? `2n − 1`. Sabse chaudi row, row `n`, ek baar chhapti hai.
- Sabse chaudi row kitni chaudi hai? `2n − 1` characters, dono siron par ek star.
- Ek row me kitne stars? 2, sirf sabse upar aur sabse neeche wali row ko chhod kar, jinme 1 hai.
- `n = 1` par kya aata hai? Bas ek star `*`.
- Kya right star ke baad spaces hain? Nahi. Row ko uske right kinare par rok do.

**Output.** `2n − 1` rows, upar se neeche tak.

> **Note:** Left star se **pehle** ke aur 2 stars ke **beech** ke spaces hi picture hain. Sirf right star ke baad ke spaces trailing hote, aur wo tum kabhi chhaapte hi nahi.

## Hal tak pahuncho

`n = 4` ke liye ek table bharo. Rows ko `r = 1` se `7` tak number do, aur `i` ko row ki "pyramid row" maano: ye 1, 2, 3, 4 chalti hai aur phir wapas 3, 2, 1.

| row r | i | pehle spaces | andar spaces | stars |
|---|---|---|---|---|
| 1 | 1 | 3 | koi nahi | 1 |
| 2 | 2 | 2 | 1 | 2 |
| 3 | 3 | 1 | 3 | 2 |
| 4 | 4 | 0 | 5 | 2 |
| 5 | 3 | 1 | 3 | 2 |
| 6 | 2 | 2 | 1 | 2 |
| 7 | 1 | 3 | koi nahi | 1 |

**Left kinara.** Usse pehle ke spaces `n − i` hain, bilkul pyramid jaise. Row `n` me 0.

**Andar ka gap.** Solid diamond ki row me `2i − 1` stars hote hain. Sirf 2 siron ko rakho, to unke beech `2i − 1 − 2 = 2i − 3` spaces bachte hain. Jaancho: `i = 2` se 1, `i = 4` se 5.

**Nok.** `i = 1` par formula `2 × 1 − 3 = −1` deta hai. −1 ki chaudai ka koi matlab nahi: left aur right kinara ek hi cell hain. Isliye nok ek special case hai: ek star chhaapo aur ruk jao.

**Mirror.** Upar `i = r`. Neeche row `r = n + 1` ko `i = n − 1` dena hai, aur row `r = 2n − 1` ko `i = 1`. Formula `i = 2n − r` dono karta hai.

**Udaharan 1:** `n = 3` se upar wali 5 rows aati hain

Kyun ye example? Ye pehla sample hai. Isme ek nok hai, 1 ke gap wali 2 rows hain, aur 3 ke gap wali beech ki row.

**Udaharan 2:** `n = 5` se 9 rows aati hain, beech wali `*       *`, andar 7 spaces ke saath

Kyun ye example? Ye doosra sample hai. Ye `i = 5` par `2i − 3` ko jaanchta hai, aur ye bhi ki beech wali row sirf ek baar chhapti hai.

**Udaharan 3:** `n = 1` se ek star aata hai

Kyun ye example? Yahan nok hi poora diamond hai. Special case ke bina code `**` chhaapta hai.

**Udaharan 4:** `n = 2` se ` *`, `* *`, ` *` aata hai

Kyun ye example? Ye asli gap wala sabse chhota diamond hai. Jo program andar bhar deta hai, wo beech me `***` chhaapta hai, aur outline kho jaati hai.

**Observations.**

- Rows `r` aur `2n − r` ek jaisi hain, isliye picture upar se neeche symmetric hai.
- Har row column `n` ke aas paas bhi mirror hoti hai. 2 stars usse `i − 1` columns left aur right hain.
- Output zyada se zyada 199 rows ka hai, har ek zyada se zyada 199 characters lambi.

### Brute force

Har cell ko jaancho. Row `r` beech wali row se `d = |n − r|` rows door hai. Uske 2 stars centre column `n` se `n − 1 − d` columns left aur right baithte hain. Isliye cell `(r, c)` tabhi star hai jab `|c − n| = n − 1 − d`.

```text
READ n
FOR r FROM 1 TO 2n − 1:
    d ← |n − r|
    reach ← n − 1 − d
    FOR c FROM 1 TO n + reach:
        IF |c − n| = reach THEN PRINT "*" ELSE PRINT " "
    PRINT a line break
```

Ye sahi hai, aur nok ko koi special case nahi chahiye, kyunki `reach = 0` dono stars ko ek hi cell par rakh deta hai. Par doori wala test "spaces, star, spaces, star" se dekhne me mushkil hai.

### Optimal

```text
READ n
FOR r FROM 1 TO 2n − 1:
    IF r <= n THEN i ← r ELSE i ← 2n − r
    PRINT " " (n − i) times
    PRINT "*"
    IF i > 1:
        PRINT " " (2i − 3) times
        PRINT "*"
    PRINT a line break
```

**Ek galat mod: solid diamond copy karna.** Solid diamond spaces ke baad `2i − 1` stars chhaapta hai. Use copy karo, to patang bhar jaati hai. Outline ko 1 star, ek gap, aur 1 star chahiye.

**Ek aur galat mod: neeche wala half `n` se shuru.** 2 loops ke saath neeche wala loop `i = n` se 1 tak chala dena aasan hai. Tab sabse chaudi row 2 baar chhapti hai, aur picture me `2n` rows ho jaati hain. Neeche wala half `n − 1` se shuru hona chahiye.

> **Note:** `if i > 1` bhoolna ek chupa hua bug deta hai. Andar wala loop −1 baar chalta hai, yaani 0 baar, aur phir doosra star phir bhi chhap jaata hai. Noken `**` ban jaati hain.

## Code likho

Submit karne se pehle ye jaancho:

- Kya bahar wala loop `2n − 1` baar chalta hai?
- Kya mirror `i = 2n − r` hai, taaki row `n + 1` me `i = n − 1` ho?
- Kya left star se pehle `n − i` spaces hain?
- Kya andar ka gap `2i − 3` hai, aur kya `i = 1` par wo chhoot jaata hai?
- `n = 1` ke liye kya aap bilkul ek star chhaapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 3`, par code ka dry run karte hain.

[[visual:diamond-outline-dry-run]]

| r | i | pehle spaces | andar spaces | chhapi row |
|---|---|---|---|---|
| 1 | 1 | 2 | koi nahi | `  *` |
| 2 | 2 | 1 | 1 | ` * *` |
| 3 | 3 | 0 | 3 | `*   *` |
| 4 | 2 | 1 | 1 | ` * *` |
| 5 | 1 | 2 | koi nahi | `  *` |

Rows 4 aur 5 mirror use karti hain: `i = 6 − 4 = 2`, aur phir `i = 6 − 5 = 1`.

**Time complexity (samay) kya hai?** `2n − 1` rows hain, aur har row zyada se zyada `2n − 1` characters chhaapti hai. Isliye kaam O(n^2) hai: `n = 100` par lagbhag 40000 characters tak. Brute force bhi O(n^2) cells dekhta hai.

**Space complexity kya hai?** Chalte chalte chhaapo to O(1) extra.

> **Note:** Outline ke andar ke spaces trailing **nahi** hain. Wo right star se pehle baithte hain, isliye unhe bilkul sahi chhaapna hai. Andar 3 ki jagah 2 spaces wala diamond ek alag picture hai.

**Aam galtiyan.**

- Bhara hua diamond: 2 kinaron ki jagah `2i − 1` stars.
- Nok wali rows me 2 stars, kyunki `i > 1` wali jaanch nahi hai.
- Beech wali row 2 baar chhapna, `n` se shuru hone wale neeche ke loop se.
- Left star se pehle `n − i + 1` spaces, jo poori patang ko 1 column right khiska deta hai.

**Related problems.** `butterfly-wings` bhi apna upar wala half mirror karta hai, par wahan beech wali row jaan boojh kar 2 baar chhapti hai. `concentric-number-square` wahi "kinare se doori" wala idea `min` ke saath use karta hai. `spiral-number-square` sabse mushkil kadam hai: har cell ki value uske ring se aati hai.

**Interview follow-up.** Outline ka sirf left half, yaani `<` shape, kaise chhaapoge? Spaces aur pehla star rakho, aur andar ka gap aur doosra star hata do. Tab har row me bilkul 1 star hota hai, aur baaki kuch nahi badalta.

**`n − i` spaces, 1 star, aur sirf `i > 1` par `2i − 3` spaces aur doosra star chhaapo, upar `i = r` aur neeche `i = 2n − r` ke saath.**
