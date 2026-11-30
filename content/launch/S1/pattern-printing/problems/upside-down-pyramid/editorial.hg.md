## Samasya

**Revanna `n` rows ka stars ka ek funnel paint karta hai (1 ≤ n ≤ 100). Sabse upar wali row me `2n - 1` stars hain aur wo baayein kinare se shuru hoti hai. Har neeche wali row 1 jagah aur daayein se shuru hoti hai aur usme 2 stars kam hote hain. Sabse neeche wali row me 1 star hai. Funnel chhaapo.**

```text
Input:  4
Output: *******
         *****
          ***
           *
```

Lesson me tumne pyramid banaya tha: row `i` me `n - i` spaces aur `2i - 1` stars the. Ye funnel wahi pyramid ulta hai. Tum pyramid copy karke rows ulti chala sakte the, par row `i` ke 2 counts seedhe picture se nikaalna zyada saaf hai. Yahi skill ye problem sikhata hai: **table banao, phir usse formula padho**.

## Samasya samjho

**Input.** Ek line me ek poora number `n`. Starter ise pehle hi padh chuka hai.

**Output.** Bilkul `n` lines.

- Upar wali row kitni chaudi hai? `2n - 1` stars, unse pehle koi space nahi. `n = 4` ke liye ye 7 hai.
- Ek row upar wali se kaise alag hai? Aage 1 space zyada aur 2 stars kam. Har taraf se ek star kam hota hai, isliye funnel beech me rehta hai.
- Sabse neeche wali row kya hai? `n - 1` spaces aur phir 1 star. Uska star upar wali row ke theek beech ke neeche hai.
- Kya aage ke spaces zaroori hain? **Haan.** Wahi har row ko daayein khiskaate hain. Unke bina funnel odd rows ka ek baayein-aligned triangle ban jaata hai.
- Kya stars ke baad spaces chahiye? **Nahi.** Har line apne aakhri star par khatam hoti hai.

> **Note:** Judge line ke aakhir ke spaces ignore karta hai, par line ki **shuruaat** ke spaces picture ka hissa hain. Aage ka ek space kam hua to poori row khisak jaati hai aur jawab galat ho jaata hai.

## Hal tak pahuncho

`n = 4` ke counts ek table me likho, phir har column me pattern dhoondho.

| row `i` | spaces | stars |
|---|---|---|
| 1 | 0 | 7 |
| 2 | 1 | 5 |
| 3 | 2 | 3 |
| 4 | 3 | 1 |

Spaces 0 se shuru hote hain aur 1 se badhte hain, to wo **`i - 1`** hain. Stars 7 se shuru hote hain aur 2 se ghatte hain. Jo count 2 se ghatta hai uska roop 2 × (jo 1 se ghatta hai) + 1 hota hai. Yahan `n - i` 3 se 0 tak ghatta hai, to stars **`2 × (n - i) + 1`** hain. Jaancho: row 1 deti hai `2 × 3 + 1 = 7`, aur row 4 deti hai `2 × 0 + 1 = 1`.

Ab har row 2 chhote loops hai, ek ke baad ek: spaces chhaapo, phir stars chhaapo, phir line khatam karo.

**Udaharan 1:** `n = 3` → `*****`, ` ***`, `  *`

Kyun ye example? Ye pehla sample hai. Upar wali row 5 chaudi hai, aur har row 1 jagah daayein khisakti hai.

**Udaharan 2:** `n = 5` → upar wali row me 9 stars aur neeche wali me 4 spaces aur 1 star

Kyun ye example? Ye doosra sample hai. Ye ek bade funnel ke dono siron par dono formulas jaanchta hai.

**Udaharan 3:** `n = 1` → `*`

Kyun ye example? 1 row ke saath `i - 1 = 0` spaces aur `2 × 0 + 1 = 1` star. Kai galat formulas bhi ye case paas kar lete hain, isliye ye akela kaafi nahi.

**Udaharan 4:** `n = 2` → `***`, ` *`

Kyun ye example? Ye pyramid wale space formula ko pakadta hai. `n - i` spaces ke saath row 1 me aage 1 space aata aur row 2 me koi nahi, to funnel galat taraf jhuk jaata.

**Observations.**

- Ek row ke spaces aur (stars - 1) ka aadha milkar hamesha `n - 1` banate hain. Isi se har row upar wali row ke beech me rehti hai.
- Kul stars 1 + 3 + 5 + ... + (2n - 1) = n^2 hain. `n = 100` ke liye ye 10000 stars hain.
- Row `i` ki lambai `(i - 1) + 2 × (n - i) + 1 = 2n - i` characters hai, to lines har baar 1 se chhoti hoti hain.

### Brute force

Ek box socho jo `n` rows ooncha aur `2n - 1` columns chauda hai. Har cell par jao. Row `i` me stars columns `i` se `2n - i` tak bharte hain. To `*` chhaapo agar `i ≤ j ≤ 2n - i`, warna space. Row ke ant me daayein ke spaces hata do.

```text
READ n
FOR i FROM 1 TO n:
    row ← ""
    FOR j FROM 1 TO 2n - 1:
        IF i ≤ j ≤ 2n - i THEN row ← row + "*" ELSE row ← row + " "
    print row without its trailing spaces
```

Ye sahi hai, aur column wala test shape ko dekhne ka ek achha doosra nazariya hai. Par ye box ke har cell par jaata hai, stars ke baad wale spaces par bhi, aur phir unhe kaatna padta hai.

### Optimal

Har row ko jitne characters chahiye, bilkul utne hi chhaapo.

```text
READ n
FOR i FROM 1 TO n:
    REPEAT i - 1 TIMES: print " "
    REPEAT 2 × (n - i) + 1 TIMES: print "*"
    print a line break
```

**Ek galat mod: pyramid ke spaces copy karna.** Pyramid `n - i` spaces use karta hai. Yahan isse 7 stars wali row se pehle 3 spaces aate hain aur akele star se pehle 0. Rows ab daayein-aligned hain aur neeche baayein jhukti hain. Funnel ke spaces **badhte** hain, isliye unhe `i - 1` hona chahiye.

**Ek aur galat mod: `2 × (n - i)` stars.** `+ 1` chhod dene se har row me 1 star kam ho jaata hai. Rows me ab 6, 4, 2 aur 0 stars hain. Neeche wali row khaali hai, aur kuch bhi beech me nahi. Odd chaudai ko hamesha `+ 1` chahiye.

> **Note:** Formula ko hamesha dono siron par test karo: pehli row aur aakhri row. Agar dono picture se milein, aur count har row me utna hi badle, to formula beech ki har row ke liye sahi hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya row 1 me 0 spaces aur `2n - 1` stars hain?
- Kya row `n` me `n - 1` spaces aur 1 star hai?
- Kya spaces stars se **pehle** chhapte hain?
- Kya aakhri star ke baad kuch nahi chhapta?
- Kya har row line break par khatam hoti hai?
- `n = 4` ke liye kya tumhari aakhri line 3 spaces aur 1 star hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 3`, par code ka dry run karte hain.

[[visual:upside-down-pyramid-dry-run]]

| `i` | `i - 1` | `2 × (n - i) + 1` | line |
|---|---|---|---|
| 1 | 0 | 5 | `*****` |
| 2 | 1 | 3 | ` ***` |
| 3 | 2 | 1 | `  *` |

Har line upar wali se 1 character chhoti hai, aur row 3 ka akela star row 1 ke teesre star ke neeche hai, bilkul beech me.

**Time complexity (samay) kya hai?** Row `i` `2n - i` characters chhaapti hai. Saari rows ka jod lagbhag `1.5 × n^2` characters deta hai, yaani O(n^2). `n = 100` ke liye ye 15000 characters se kam hai.

**Space complexity kya hai?** Loop wale tareeke me O(1) extra: ye chalte chalte chhaapta hai. Brute force bhi ginti ke liye O(1) extra space leta hai, par har baar `2n - 1` cells ki ek row banata hai.

**Dilchasp observations.**

- Is funnel ko pyramid ke neeche rakho to diamond banta hai. Wahi agla problem hai, `star-diamond`.
- Yahi table wali trick har us shape par chalti hai jiske counts ek tay step se badalte hain: 3 ya 4 rows likho, shuruaat aur step dhoondho, aur `start + step × (i - 1)` likho.

**Aam galtiyan.**

- `n - i` spaces, pyramid se liye hue.
- `2 × (n - i)` stars, ek even count jiska koi beech nahi.
- Stars aur spaces galat kram me chhaapna.
- Loop `i = 0` se shuru karna par 1 se shuru hone wale formulas rakhna.
- Stars ke beech space daalna, jaise `* * *`.

> **Note:** Agar loop 1 ki jagah 0 se shuru karo, to us loop ke liye formulas dobara likho. `i` 0 se `n - 1` tak ho to spaces `i` hain aur stars `2 × (n - i) - 1`. 2 styles ko milana off-by-one galtiyon ki aam wajah hai.

**Related problems.** `star-diamond` ek pyramid aur is funnel ko ek shape me jodta hai. `floyd-number-triangle` wahi row frame rakhta hai par numbers chhaapta hai.

**Interview follow-up.** Ek khokhla funnel kaise chhaapoge, jisme stars sirf uske 2 tirchhe kinaron aur poori upar wali row par hon? Upar wali row abhi jaisi poori chhaapo. Baaki rows me spaces ke baad, `2 × (n - i) + 1` jagahon me se pehli aur aakhri par star chhaapo, aur beech me spaces.

**Dono counts table se padho: row `i` ko `i - 1` spaces aur `2 × (n - i) + 1` stars milte hain, aur formula ko pehli aur aakhri row par jaancho.**
