## Samasya

**Simran phulkari motif ke liye stars ka ek diamond banati hai (1 ≤ n ≤ 100). Upar wala aadha `n` rows ka beech me rakha pyramid hai. Uske neeche `n - 1` rows ka ulta pyramid aata hai. Sabse chaudi row, `2n - 1` stars, sirf ek baar aati hai. Saari `2n - 1` rows chhaapo.**

```text
Input:  4
Output:    *
          ***
         *****
        *******
         *****
          ***
           *
```

Lesson ne tumhe pyramid dikhaya aur phir diamond ko "pyramid jiske neeche ulta pyramid ho". Ye problem kehta hai ki ise khud banao aur 2 jodon ko sahi rakho: upar wala aadha kahan khatam hota hai, aur neeche wala kahan shuru. Lagbhag har galat diamond apne har aadhe ke shape me sahi hota hai aur beech me galat.

## Samasya samjho

**Input.** Ek line me ek poora number `n`. Starter ise pehle hi padh chuka hai.

**Output.** Bilkul `2n - 1` lines.

- Diamond kitna ooncha hai? Upar `n` rows aur neeche `n - 1` rows, yaani `2n - 1` rows. `n = 4` ke liye ye 7 hai.
- Beech wali row kitni chaudi hai? `2n - 1` stars, unse pehle koi space nahi. Ye akeli row hai jo baayein kinare ko chhooti hai.
- Pehli row kya hai? `n - 1` spaces aur 1 star. Aakhri row bilkul wahi hai.
- Kya diamond upar aur neeche ek jaisa hai? **Haan.** Row 1 aakhri row se milti hai, row 2 usse pehle wali se, aur aise hi aage.
- `n = 1` se kya milta hai? Ek akela star. Upar wale aadhe me 1 row hai aur neeche wale me 0 rows.

> **Note:** Rows ginna diamond ka sabse tez check hai. Agar `n = 4` ke liye tumhare output me 7 ki jagah 8 lines hain, to sabse chaudi row do baar chhapi hai.

## Hal tak pahuncho

Diamond ko uski sabse chaudi row par kaato. Upar wala aadha, rows 1 se `n`, bilkul lesson wala pyramid hai: row `i` me `n - i` spaces aur `2i - 1` stars.

Neeche wale aadhe me upar wale aadhe ki hi rows hain, uski aakhri row ke bina, ulte kram me. To hume naye formulas ki zaroorat hi nahi. Hum ek doosra loop chalate hain jisme `i` `n - 1` se 1 tak **neeche** jaata hai, aur har row **wahi** 2 formulas se chhaapte hain. `n` ki jagah `n - 1` se shuru karna hi sabse chaudi row ko do baar aane se rokta hai.

| line | `i` | spaces `n - i` | stars `2i - 1` |
|---|---|---|---|
| 1 | 1 | 3 | 1 |
| 2 | 2 | 2 | 3 |
| 3 | 3 | 1 | 5 |
| 4 | 4 | 0 | 7 |
| 5 | 3 | 1 | 5 |
| 6 | 2 | 2 | 3 |
| 7 | 1 | 3 | 1 |

**Udaharan 1:** `n = 2` → ` *`, `***`, ` *`

Kyun ye example? Ye pehla sample hai. Ye asli neeche wale aadhe wala sabse chhota diamond hai: beech ke neeche bas 1 row.

**Udaharan 2:** `n = 5` → 9 lines, beech wali line me 9 stars

Kyun ye example? Ye doosra sample hai. Ye rows ki ginti, `2 × 5 - 1 = 9`, jaanchta hai, aur ye ki neeche wala aadha upar wale ka aaina hai.

**Udaharan 3:** `n = 1` → `*`

Kyun ye example? Neeche wala loop 0 se neeche 1 tak chalta hai, yaani 0 baar. Tumhare code ko yahan koi extra star ya khaali line nahi chhaapni chahiye.

**Udaharan 4:** `n = 3` jisme neeche wala aadha khiska hua hai → uski aakhri row me 2 ki jagah 3 spaces

Kyun ye example? Ye doosri purani galti dikhata hai. Jab neeche wale aadhe ko 1 space zyada milta hai, to beech ke neeche ki har row 1 daayein khisak jaati hai aur diamond jhuk jaata hai.

**Observations.**

- Upar wale aadhe ki har line `i` aur neeche wale aadhe ki milti-julti line barabar hain, to output upar se aur neeche se ek jaisa padha jaata hai.
- Har row me spaces aur (stars - 1) ka aadha milkar `n - 1` banate hain. Isiliye saari rows ka ek hi centre column hai, column `n`.
- Kul stars `n^2 + (n - 1)^2` hain. `n = 100` ke liye ye 19801 hai.

### Brute force

Poori picture ko `2n - 1` by `2n - 1` cells ka ek square socho, jiska centre row `n`, column `n` par hai. Ek cell diamond ke andar hai jab usse centre tak ke kadam, aar-paar plus upar ya neeche, zyada se zyada `n - 1` hon. To `*` chhaapo agar `|r - n| + |c - n| ≤ n - 1`, warna space, aur har row ke daayein sire ke spaces kaat do.

```text
READ n
FOR r FROM 1 TO 2n - 1:
    row ← ""
    FOR c FROM 1 TO 2n - 1:
        IF |r - n| + |c - n| ≤ n - 1 THEN row ← row + "*" ELSE row ← row + " "
    print row without its trailing spaces
```

Ye sahi hai, aur ye dekhne ka sundar tareeka hai ki diamond diamond kyun hai. Par ye saare `(2n - 1)^2` cells par jaata hai, stars ke baad ke un spaces samet jinhe baad me phenk deta hai, aur ise absolute value chahiye, jo 2-loop wala tareeka kabhi use nahi karta.

### Optimal

Do outer loops, ek ke baad ek, same row body ke saath.

```text
READ n
FOR i FROM 1 TO n:
    print n - i spaces, then 2i - 1 stars, then a line break
FOR i FROM n - 1 DOWN TO 1:
    print n - i spaces, then 2i - 1 stars, then a line break
```

**Ek galat mod: neeche wala loop `n` se shuru karna.** Doosre loop ko "`n` se neeche 1 tak" likhna swabhavik lagta hai, pehle ka bilkul ulta. Par tab sabse chaudi row dono loops chhaapte hain. Output me `2n` lines hoti hain, aur diamond ka beech 2 rows ooncha aur chapta ho jaata hai.

**Ek aur galat mod: neeche wale aadhe ke liye naye formulas.** Kuch log neeche wale aadhe ke liye naye formulas likhte hain aur spaces 1 zyada le lete hain, jaise `n - i + 1`. Tab neeche wale aadhe ki har row me 1 space zyada hota hai aur wo daayein khisak jaata hai. Upar wale aadhe ke formulas ghatte `i` ke saath dobara use karne se ye bach jaata hai.

> **Note:** Jab pattern ke 2 hisse ek doosre ke aaine hon, row body ek baar likho aur sirf loop ki disha badlo. Kam formulas matlab off-by-one galti ki kam jagah.

## Code likho

Submit karne se pehle ye jaancho:

- Kya upar wala loop `i` ko 1 se `n` tak chalata hai?
- Kya neeche wala loop `n - 1` se shuru hota hai, `n` se nahi?
- Kya dono loops `n - i` spaces aur `2i - 1` stars use karte hain?
- Kya spaces stars se pehle chhapte hain, aur aakhri star ke baad kuch nahi?
- `n = 4` ke liye kya bilkul 7 lines aati hain?
- `n = 1` ke liye kya bas `*` aata hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 2`, par code ka dry run karte hain.

[[visual:star-diamond-dry-run]]

| loop | `i` | spaces | stars | line |
|---|---|---|---|---|
| upar | 1 | 1 | 1 | ` *` |
| upar | 2 | 0 | 3 | `***` |
| neeche | 1 | 1 | 1 | ` *` |

Neeche wala loop `i = 1` se shuru hota hai, jo `n - 1` hai, isliye 3 stars wali row sirf ek baar chhapti hai.

**Time complexity (samay) kya hai?** Program har row ek baar chhaapta hai. Ek row zyada se zyada `2n - 1` characters ki hai, aur `2n - 1` rows hain, to kaam O(n^2) hai. `n = 100` ke liye output 30000 characters se kam hai.

**Space complexity kya hai?** 2-loop wale tareeke me O(1) extra: bas `n`, `i` aur loop counters. Brute force ko bhi ek baar me ek hi row chahiye, par wo kul `(2n - 1)^2` cells banata hai.

**Dilchasp observations.**

- Beech wali row akeli row hai jiske aage koi space nahi. Baaki har row kam se kam 1 space se shuru hoti hai.
- Diamond 2 problems ka jod hai: upar pyramid aur neeche `upside-down-pyramid`, ek sabse chaudi row baant kar.

**Aam galtiyan.**

- Sabse chaudi row do baar chhaapna.
- Neeche wale aadhe ko 1 space khiska dena.
- Aage ke spaces bhool jaana, jisse diamond baayein jhuka teer ban jaata hai.
- `2i` stars use karna, jisse even rows banti hain jinka koi beech ka star nahi.
- Stars ke beech space chhaapna.

> **Note:** 2 hisson wale kisi bhi pattern ke liye wo sabse chhota input test karo jisme dono hisse hon, yahan `n = 2`. Ye do baar chhapi beech wali row ya khiska hua aadha turant dikha deta hai, sirf 3 lines me.

**Related problems.** `upside-down-pyramid` akela neeche wala aadha hai. `x-cross-pattern` ek aur shape hai jo upar aur neeche ek jaisa hai, par wo counts ki jagah position par test se banta hai.

**Interview follow-up.** Ek khokhla diamond kaise chhaapoge, jisme stars sirf uske kinare par hon? Dono loops aur spaces rakho. Har row me uski `2i - 1` jagahon me se pehli aur aakhri par star chhaapo, aur beech me spaces. Upar aur neeche ki ek-star wali rows waisi hi rehti hain.

**Pyramid ko `i` `n` tak badhaate hue chhaapo, phir wahi rows `i` ko `n - 1` se ghataate hue, taaki sabse chaudi row sirf ek baar aaye.**
