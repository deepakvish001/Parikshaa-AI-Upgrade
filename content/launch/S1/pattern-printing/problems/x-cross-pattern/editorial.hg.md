## Samasya

**Hariom `n` rows aur `n` columns ke ek square board par ek bada X paint karta hai, jahan `n` odd hai (1 ≤ n ≤ 99). Jo cell kisi bhi diagonal par ho use star milta hai, baaki ko space. Board chhaapo, aur har line uske aakhri star par khatam karo.**

```text
Input:  5
Output: *   *
         * *
          *
         * *
        *   *
```

Is chapter ke pyramids aur diamonds counts se bane the: itne spaces, phir itne stars. X us nuskhe me theek se nahi baithta, kyunki stars ek block me nahi hain. Lesson ka doosra tool use karna aasan hai, jo hollow square me tha: **har cell `(i, j)` par jao aur uske baare me haan ya na wala sawaal poochho**. Yahan sawaal hai "kya ye cell diagonal par hai?"

## Samasya samjho

**Input.** Ek line me ek odd poora number `n`. Starter ise pehle hi padh chuka hai.

**Output.** Bilkul `n` lines.

- Pehle diagonal par kaun se cells hain? Jahan row aur column barabar hon: `j = i`. Ye upar-baayein kone se neeche-daayein kone tak jaata hai.
- Doosre diagonal par kaun se cells hain? Ye upar-daayein kone `(1, n)` se neeche-baayein kone `(n, 1)` tak jaata hai. Jab `i` 1 badhta hai, `j` 1 ghatta hai, to `i + j` wahi rehta hai. Upar ye `1 + n` hai. To rule hai `j = n + 1 - i`.
- `n` odd kyun hona chahiye? Tab 2 diagonals bilkul ek beech wale cell me milte hain, row aur column `(n + 1) / 2` par, aur X ka ek hi centre star hota hai.
- Line kahan khatam hoti hai? Apne aakhri star par, `i` aur `n + 1 - i` me jo bada ho. Uske baad ke cells spaces hain, aur hum unhe nahi chhaapte.

> **Note:** 2 stars ke **beech** ke spaces asli output hain. Sirf aakhri star ke baad ke spaces chhode jaate hain. `n = 5` ki row 1 me tum ek star, 3 spaces, aur ek star chhaapte ho.

## Hal tak pahuncho

Har row `i` ke liye `other = n + 1 - i` nikaalo, doosre diagonal ka column. Chhapne wala aakhri column `i` aur `other` me bada wala hai. Phir `j` ko 1 se us aakhri column tak chalao. Har `j` par `*` chhaapo agar `j == i` ya `j == other`, warna space chhaapo.

**Udaharan 1:** `n = 3` → `* *`, ` *`, `* *`

Kyun ye example? Ye pehla sample hai, 2 bhujaon wala sabse chhota X. Row 2 centre hai, jahan dono diagonals column 2 par aate hain.

**Udaharan 2:** `n = 7` → beech wali row 3 spaces aur 1 star hai

Kyun ye example? Ye doosra sample hai. Centre se upar ki rows `other` par khatam hoti hain, aur neeche ki rows `i` par. Dono tarah ki rows aati hain.

**Udaharan 3:** `n = 1` → `*`

Kyun ye example? Poora board 1 cell hai, aur wo ek saath dono diagonals par hai. X bas ek star hai.

**Udaharan 4:** `n = 5`, row 4 → ` * *`

Kyun ye example? Yahan `i = 4` aur `other = 2`. Pehla star column 2 par hai aur aakhri column 4 par, to line `i` par khatam hoti hai, `other` par nahi. Jo program hamesha `other` par rukta hai wo is line ko chhota kaat dega.

| row `i` | `other = n + 1 - i` | stars wale columns | aakhri column |
|---|---|---|---|
| 1 | 5 | 1, 5 | 5 |
| 2 | 4 | 2, 4 | 4 |
| 3 | 3 | 3 | 3 |
| 4 | 2 | 2, 4 | 4 |
| 5 | 1 | 1, 5 | 5 |

**Observations.**

- Har row me 2 stars hain, siwaay beech wali row ke, jisme 1 hai. To X me `2n - 1` stars hain.
- Picture upar aur neeche se ek jaisi hai: row `i` aur row `n + 1 - i` same line chhaapti hain.
- Line ki lambai beech me `(n + 1) / 2` tak ghatti hai aur phir wapas `n` tak badhti hai.

### Brute force

Poora square bharo: har `j` ke liye 1 se `n` tak, `*` jodo agar `i == j` ya `i + j == n + 1`, warna space. Phir chhaapne se pehle row ke daayein sire ke spaces kaat do.

```text
READ n
FOR i FROM 1 TO n:
    row ← ""
    FOR j FROM 1 TO n:
        IF i = j OR i + j = n + 1 THEN row ← row + "*" ELSE row ← row + " "
    print row without its trailing spaces
```

Ye sahi hai, aur picture ko padhne ka sabse seedha tareeka hai. Par ye aise cells banata hai jinhe phenk dega, aur ise ek "ant kaato" step chahiye jo har language me aasan nahi.

### Optimal

Har row ko uske aakhri star par roko, taaki kaatne ko kuch na bache.

```text
READ n
FOR i FROM 1 TO n:
    other ← n + 1 - i
    IF i > other THEN last ← i ELSE last ← other
    FOR j FROM 1 TO last:
        IF j = i OR j = other THEN print "*" ELSE print " "
    print a line break
```

**Ek galat mod: sirf ek diagonal.** Sirf `j == i` likhne se upar-baayein se neeche-daayein tak ek tirchhi line banti hai. Aadha X gayab hai. `||` 2 tests ko jodta hai, to cell star hai jab **koi bhi** ek sach ho.

**Ek aur galat mod: `j = n - i`.** Ye sochna aasan hai ki "doosra diagonal `i` ka ulta hai, to `n - i`". Par row 1 me ye column `n - 1` deta hai, ek jagah zyada baayein, aur row `n` me column 0 deta hai, jo hai hi nahi, to neeche-baayein wala star kho jaata hai. Kona jaancho: row 1 ko column `n` chhoona chahiye, to rule hai `n + 1 - i`.

> **Note:** 1 se gine rows aur columns ke liye doosra diagonal hamesha `j = n + 1 - i` hai. 0 se chalne wale loops me ye `j = n - 1 - i` ban jaata hai. 2 styles ko milana is problem ki sabse aam off-by-one galti hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `other` ko `n + 1 - i` se nikaala hai?
- Kya star test `j == i || j == other` hai, `||` ke saath, `&&` nahi?
- Kya inner loop `i` aur `other` me bade wale par rukta hai?
- Kya andar ke spaces chhapte hain, chhode nahi jaate?
- `n = 5` ke liye kya row 1 `*   *` jaisi dikhti hai, 3 spaces ke saath?
- Kya beech wali row me bilkul 1 star hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 3`, par code ka dry run karte hain.

[[visual:x-cross-pattern-dry-run]]

| `i` | `other` | `last` | line |
|---|---|---|---|
| 1 | 3 | 3 | `* *` |
| 2 | 2 | 2 | ` *` |
| 3 | 1 | 3 | `* *` |

Row 2 centre hai: `i` aur `other` dono 2 hain, to bas 1 star hai. Row 3 `i = 3` par khatam hoti hai, kyunki `other = 1` chhota hai.

**Time complexity (samay) kya hai?** Har row zyada se zyada `n` columns par jaati hai, aur `n` rows hain, to kaam O(n^2) hai. `n = 99` ke liye ye 10000 cells se kam hai.

**Space complexity kya hai?** O(1) extra: bas `n`, `i`, `j`, `other` aur `last`. Brute force kaatne se pehle `n` cells ki ek row bhi rakhta hai.

**Dilchasp observations.**

- `||` ki jagah `&&` use karne se star sirf wahan aata hai jahan dono rules sach hon, yaani akela centre cell. Baaki board khaali rehta hai.
- Agar sirf `j == other` chhaapo, to doosri tirchhi line milti hai, upar-daayein se neeche-baayein tak.
- Test `i + j == n + 1` doosra diagonal likhne ka ek aur tareeka hai. Ye dikhata hai ki uske har cell par `i + j` same hai.

**Aam galtiyan.**

- Sirf ek diagonal.
- `n + 1 - i` ki jagah `n - i`.
- 2 stars ke beech ke spaces chhod dena.
- Hamesha `other` par rukna, jo neeche ki rows ko chhota kaat deta hai.
- Test me `||` ki jagah `&&`.

> **Note:** Judge line ke aakhir ke spaces ignore karta hai, to trailing spaces ke saath poora square chhaapna bhi yahan accept hoga. Hum phir bhi aakhri star par rukte hain, kyunki ye achhi aadat hai aur kuch judges sakht hote hain.

**Related problems.** `zero-one-triangle` bhi har cell ko `i` aur `j` par ek test se tay karta hai. `star-diamond` ek aur shape hai jo upar aur neeche se ek jaisa hai, par counts se bana hai.

**Interview follow-up.** X me border kaise jodoge, taaki board ek khokhla square ho jiske andar X ho? `||` me 4 aur tests jodo: `i == 1`, `i == n`, `j == 1` aur `j == n`. Ab har row column `n` par khatam hoti hai, to `last` hamesha `n` hai.

**Har cell par jao, star chhaapo jab `j == i || j == n + 1 - i`, aur har line `i` aur `n + 1 - i` me bade wale par roko.**
