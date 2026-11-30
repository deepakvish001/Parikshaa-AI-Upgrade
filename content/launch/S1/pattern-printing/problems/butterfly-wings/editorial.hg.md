## Samasya

**Tanveer Gwalior me ek park ke gate par stars ki titli paint karta hai. Size `n` (1 ≤ n ≤ 100) ke liye `2n` rows chhaapo. Upar wale half ki row `i` me `i` stars, `2(n − i)` spaces aur `i` stars hain. Neeche wala half upar ki rows ko ulte kram me dohraata hai, isliye row `n`, jo poori stars ki hai, beech me 2 baar aati hai.**

```text
Input:  2
Output: *  *
        ****
        ****
        *  *
```

Ab tak ka ye sabse mushkil tarah ka pattern hai. Har row ke 3 hisse hain, aur doosra half ulta chalta hai. Trick ye hai ki ek hi formula dono halves ka kaam kare.

## Samasya samjho

**Input.** Ek poora number `n`. Ye aapke liye pehle se padha hua hai.

- Kitni rows? Bilkul `2n`: upar wale half me `n` aur neeche wale half me `n`.
- Ek row kitni chaudi hai? Hamesha `2n` characters, kyunki `i + 2(n − i) + i = 2n`.
- Beech me kya hai? Row `n` me koi gap nahi, isliye wo `2n` stars hai. Wo 2 baar chhapti hai, ek ke neeche ek.
- `n = 1` par kya aata hai? `**` ki 2 rows.
- Kya row ke ant me spaces hain? Nahi. Har row ek star par khatam hoti hai, isliye kaatne ko kuch nahi.

**Output.** `2n` rows, upar se neeche tak.

> **Note:** Titli ki row ke spaces pankhon ke **beech** baithte hain, ant me nahi. Wo picture ka hissa hain, aur judge unhe milaata hai. Ek space zyada ya kam bhi galat jawab hai.

## Hal tak pahuncho

`n = 4` ke liye ek table se shuru karo. Ise row dar row bharo, phir har column ka formula dhoondo.

| row r | i | left stars | spaces | right stars |
|---|---|---|---|---|
| 1 | 1 | 1 | 6 | 1 |
| 2 | 2 | 2 | 4 | 2 |
| 3 | 3 | 3 | 2 | 3 |
| 4 | 4 | 4 | 0 | 4 |
| 5 | 4 | 4 | 0 | 4 |
| 6 | 3 | 3 | 2 | 3 |
| 7 | 2 | 2 | 4 | 2 |
| 8 | 1 | 1 | 6 | 1 |

Har taraf ke stars bas `i` hain. Spaces 6 se shuru hote hain aur har row me 2 kam hote hain, isliye wo `2(n − i)` hain. Sirf `i` wala column hi mushkil hai. Wo 1 se `n` tak badhta hai, phir `n` se 1 tak ghatta hai.

Rows ko `r = 1` se `2n` tak number do. Upar wale half me `i = r`. Neeche wale half me row `r = n + 1` ko `i = n` dena hai, aur row `r = 2n` ko `i = 1`. Formula `i = 2n + 1 − r` dono karta hai: `2n + 1 − (n + 1) = n` aur `2n + 1 − 2n = 1`.

**Udaharan 1:** `n = 2` se `*  *`, `****`, `****`, `*  *` aata hai

Kyun ye example? Ye pehla sample hai. Ye haath se jaanchne layak chhota hai, aur isme double beech wali row pehle se dikhti hai.

**Udaharan 2:** `n = 4` se 8 rows aati hain, aur pehli `*      *` hai, 6 spaces ke saath

Kyun ye example? Ye doosra sample hai. 6 spaces ka gap `2(n − i)` formula ko jaanchta hai, aur 8 rows mirror ko jaanchti hain.

**Udaharan 3:** `n = 1` se `**` aur `**` aata hai

Kyun ye example? Ye sabse chhota case hai. Gap `2(1 − 1) = 0` hai, isliye dono rows 2 stars ki hain. Jo program gap me 1 jod deta hai, wo yahan `* *` chhaapta hai.

**Udaharan 4:** `n = 3` se statement wali picture aati hai

Kyun ye example? Rows 3 aur 4 dono `******` hain. Agar aapki rows 4 se 6 `*    *`, `**  **`, `******` padhti hain, to aapne upar wala half mirror karne ki jagah 2 baar chhaap diya.

**Observations.**

- Har row ki chaudai ek jaisi hai, `2n`, isliye titli characters ka ek poora rectangle bharti hai.
- Picture 2 tarah se symmetric hai: left se right, aur upar se neeche.
- Kul output `2n` characters ki `2n` rows hai, zyada se zyada 200 × 200 = 40000 characters.

### Brute force

Har row ke har column `c` ko, 1 se `2n` tak, dekho aur akele tay karo ki wahan kya aayega. Column `c` left pankh me hai jab `c <= i`. Wo right pankh me hai jab `c > 2n − i`. Baaki har column ek space hai.

```text
READ n
FOR r FROM 1 TO 2n:
    IF r <= n THEN i ← r ELSE i ← 2n + 1 − r
    FOR c FROM 1 TO 2n:
        IF c <= i OR c > 2n − i THEN PRINT "*" ELSE PRINT " "
    PRINT a line break
```

Ye sahi hai, aur ye kabhi spaces nahi ginta. Par har cell ko 2 hisson wala test chahiye, aur row ka shape ek condition ke andar chhup jaata hai.

### Optimal

Har row ko 3 runs ki tarah chhaapo, har run ke liye ek chhota loop.

```text
READ n
FOR r FROM 1 TO 2n:
    IF r <= n THEN i ← r ELSE i ← 2n + 1 − r
    PRINT "*" i times
    PRINT " " 2(n − i) times
    PRINT "*" i times
    PRINT a line break
```

**Ek galat mod: pyramid wala gap.** `2n − 1` chaudai wale pyramid ka beech odd hota hai. Wahi aadat copy karke `2(n − i) + 1` spaces likh dena aasan hai. Tab har row `2n + 1` chaudi ho jaati hai, aur beech ki rows `**** ****` ban jaati hain, ek chhed ke saath. Table row `n` par sahi gap dikhata hai: 0.

**Ek aur galat mod: upar wale half ki 2 copies.** Upar wala loop 2 baar chalane se rows `1, 2, ..., n, 1, 2, ..., n` chhapti hain. Upar ka pankh theek dikhta hai, par neeche ka pankh ulta hai. Doosre half ko `i` neeche ki taraf ginna hai.

> **Note:** Aap 2 alag loops bhi likh sakte ho: `i` 1 se `n` tak, phir `i` `n` se 1 tak. Ye bhi theek hai. `i = 2n + 1 − r` wala ek loop chhota hai, aur row ka code ek hi jagah rakhta hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya bahar wala loop `2n` baar chalta hai, `2n − 1` baar nahi?
- Neeche wale half me kya `i = 2n + 1 − r` hai, taaki neeche ki pehli row phir se row `n` ho?
- Kya gap `2(n − i)` hai, bina `+ 1` ke?
- Kya har row apne aakhri star ke turant baad khatam hoti hai?
- `n = 1` ke liye kya aap `**` ki 2 rows chhaapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 2`, par code ka dry run karte hain.

[[visual:butterfly-dry-run]]

| r | i | gap | chhapi row |
|---|---|---|---|
| 1 | 1 | 2 | `*  *` |
| 2 | 2 | 0 | `****` |
| 3 | 2 | 0 | `****` |
| 4 | 1 | 2 | `*  *` |

Rows 3 aur 4 mirror wali line se aati hain: `i = 2 × 2 + 1 − 3 = 2`, aur phir `i = 5 − 4 = 1`.

**Time complexity (samay) kya hai?** `2n` rows me se har ek `2n` characters chhaapti hai, isliye kaam O(n^2) hai. `n = 100` par ye 40000 characters hai, jo bahut chhota hai. Brute force bhi wahi O(n^2) cells dekhta hai, har cell par ek test ke saath.

**Space complexity kya hai?** Chalte chalte chhaapo to O(1) extra. Pehle ek row ko string me banana us row ke liye O(n) leta hai.

> **Note:** Dono pankh ek hi `i` se bante hain, isliye wo kabhi kadam se bahar nahi ho sakte. Agar left pankh me 3 stars hain, to right pankh me bhi 3 stars hain.

**Aam galtiyan.**

- `2(n − i) + 1` spaces, jisse beech ki rows me chhed ban jaata hai.
- Upar wale half ko mirror karne ki jagah 2 baar chhaapna.
- Row `n` ko sirf ek baar chhaapna, jisse `2n − 1` rows aati hain. Statement beech wali row 2 baar maangta hai.
- Har row ke baad ki jagah har star ke baad line break.

**Related problems.** `hollow-diamond-outline` bhi upar wale half ko isi tarah mirror karta hai, par apni beech wali row ek baar chhaapta hai. `concentric-number-square` 4 tarah se symmetric hai, aur apne mirror ke liye `n + 1 − i` use karta hai. `t-cases-print-triangle` wo simple triangle hai jisse har pankh banta hai.

**Interview follow-up.** Titli ko karvat par letaa hua kaise chhaapoge, ek pankh upar aur ek neeche? Rows aur columns ki bhoomika badal do. Nayi picture ka cell `(r, c)` purani ka cell `(c, r)` hai, isliye wahi star test `r` aur `c` badal kar chal jaata hai.

**Ek formula se har row ka `i` nikalo, upar `i = r` aur neeche `i = 2n + 1 − r`, aur `i` stars, `2(n − i)` spaces aur `i` stars chhaapo.**
