## Samasya

**Baldev stars ki ek ret ghadi chahta hai (1 ≤ n ≤ 100). Upar ka hissa `n` rows ka ulta pyramid hai, `2n - 1` stars se ghat kar 1 star ki kamar tak. Neeche ka hissa `n - 1` rows ka pyramid hai jo waapas `2n - 1` stars tak badhta hai. Kamar ek baar chhapti hai.**

```text
Input:  3
Output: *****
         ***
          *
         ***
        *****
```

Tum pyramid aur ulta pyramid alag alag shapes ki tarah jaante ho. Ye problem dono ko jod deta hai. Bas jod hi mushkil hissa hai: dono hisse akele star wali row "chahte" hain, par wo ek hi baar aani chahiye.

## Samasya samjho

**Input.** Ek line me `n`. Starter use pehle hi padh chuka hai.

- Ghadi me kitni rows hain? Upar wale hisse me `n` aur neeche wale me `n - 1`, yaani `2n - 1`.
- Upar wale hisse ki row `i` kya hai? `i - 1` spaces aur phir `2(n - i) + 1` stars. Row 1 me koi space nahi aur `2n - 1` stars; row `n` me `n - 1` spaces aur 1 star.
- Neeche wale hisse ki row `i`, `i` 2 se `n` tak, kya hai? `n - i` spaces aur `2i - 1` stars. Ye pyramid ke jaane pehchaane formulas hain.
- Neeche wala hissa row 2 se kyun shuru hota hai? Kyunki pyramid ki row 1 akela star hai, aur upar wala hissa use pehle hi chhaap chuka.
- Agar `n = 1` ho to? Upar wala hissa ek star hai aur neeche wale me 0 rows. Ghadi bas `*` hai.

**Output.** `2n - 1` lines jo ghadi banati hain.

> **Note:** Ghadi ki har star row ek hi column, column `n`, ke beech me hai. Isiliye upar wale hisse me spaces 1 se badhte hain jabki stars 2 se ghatte hain, aur neeche wale hisse me ulta.

## Hal tak pahuncho

2 bahar ke loops likho, ek ke baad ek. Pehla loop upar wala hissa chhaapta hai. Doosra loop neeche wala hissa chhaapta hai. Har bahar wale loop me 2 andar ke loops hain, ek spaces ke liye aur ek stars ke liye, bilkul pyramid ki row jaise.

Upar ke formulas kaise milte hain? Row 1 me `2n - 1` stars hone chahiye aur har agli row me 2 kam. Isliye row `i` me `2n - 1 - 2(i - 1)` stars hain, jo `2(n - i) + 1` hai. Spaces 0 se shuru hote hain aur 1 se badhte hain, isliye row `i` me `i - 1` spaces hain. Row `n` jaancho: `2(n - n) + 1 = 1` star aur `n - 1` spaces. Yahi kamar hai.

**Udaharan 1:** `n = 3` → `*****`, ` ***`, `  *`, ` ***`, `*****`

Kyun ye example? Ye pehla sample hai. Ye upar ki 3 rows aur neeche ki sirf 2 rows dikhata hai, to tum dekh sakte ho ki kamar dobara nahi aati.

**Udaharan 2:** `n = 2` → `***`, ` *`, `***`

Kyun ye example? Ye doosra sample hai. Neeche wala hissa ek hi row hai, aur uske aage 0 spaces hain.

**Udaharan 3:** `n = 1` → `*`

Kyun ye example? 2 se 1 tak wala neeche ka loop 0 baar chalta hai, aur ghadi ek star hai. Jo program neeche wala hissa 1 se shuru karta hai wo 2 lines par 2 stars chhaapta hai.

**Udaharan 4:** `n = 5` → 9 rows, 9 stars se 1 tak aur waapas 9 tak

Kyun ye example? Isme neeche ki 4 rows hain. Jis program me neeche wale hisse me ek space zyada hai wo un 4 ko ek column daayein khiska deta hai, aur ghadi tedhi dikhti hai.

| Hissa | i | Spaces | Stars |
|---|---|---|---|
| upar | 1 | 0 | 5 |
| upar | 2 | 1 | 3 |
| upar | 3 | 2 | 1 |
| neeche | 2 | 1 | 3 |
| neeche | 3 | 0 | 5 |

Table `n = 3` ke liye hai. Ise kamar se bahar ki taraf padho: kamar ke upar aur neeche ki rows jodiyon me milti hain.

**Observations.**

- Upar ki row me spaces plus stars `i - 1 + 2(n - i) + 1 = 2n - i` hai. Row ka daayan sira har row ek column baayein khiskta hai.
- Neeche wala hissa upar wala hissa hi hai, upar ki taraf padha hua, bina kamar ke.
- Sabse bada output 199 rows ka hai, har ek me zyada se zyada 199 stars, 30000 characters se kam.

### Brute force

Saari `2n - 1` rows par ek hi loop chalao, `r` 1 se `2n - 1` tak. Row `r` kamar se `d = |r - n|` rows door hai. `2n - 1` columns chauda ek grid socho. Column `j` me star hai jab `|j - n| <= d`, yaani jab wo beech wale column se zyada se zyada `d` columns door ho. Columns 1 se aakhri star `n + d` tak chhaapo.

```text
READ n
FOR r FROM 1 TO 2n - 1:
    d ← |r - n|
    FOR j FROM 1 TO n + d:
        IF |j - n| <= d THEN PRINT "*" ELSE PRINT " "
    PRINT a line break
```

Ye sahi hai aur isme sirf ek bahar ka loop hai, isliye kamar apne aap ek baar chhapti hai. Par 2 absolute values shape ko chhupa dete hain, aur sirf code padh kar batana mushkil hai ki kamar kaunsi row hai.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    REPEAT i - 1 TIMES: PRINT " "
    REPEAT 2(n - i) + 1 TIMES: PRINT "*"
    PRINT a line break
FOR i FROM 2 TO n:
    REPEAT n - i TIMES: PRINT " "
    REPEAT 2i - 1 TIMES: PRINT "*"
    PRINT a line break
```

**Ek galat mod: kamar do baar.** Pyramid ka code jaisa hai waisa, `i` 1 se, upar wale hisse ke neeche copy karna swabhavik hai. Tab akela star lagaatar 2 rows par aata hai, aur ghadi me `2n` rows ho jaati hain. Sudhaar ek character ka hai: doosra loop 2 se shuru karo.

**Ek aur galat mod: neeche wala hissa khiskana.** Agar neeche wala hissa apne space loop me `s <= n - i` use kare, to har neeche ki row ko `n - i + 1` spaces milte hain. Stars ki ginti sahi hai, par wo ek column daayein baithte hain, isliye ghadi tedhi hai. Aage ke spaces judge jaanchta hai, isliye ye galat jawab hai.

> **Note:** Jab shape 2 hisson se bane, poochho "beech wali row kis hisse ki hai?" Beech wali row bilkul ek hisse ko do, aur doosre loop ko ek kadam pehle shuru ya khatam karo.

## Code likho

Submit karne se pehle ye jaancho:

- Kya upar wala loop `i` ko 1 se `n` tak `i - 1` spaces ke saath chalata hai?
- Kya upar ki row `i` `2(n - i) + 1` stars chhaapti hai, taaki pehli row me `2n - 1` hon?
- Kya neeche wala loop `i = 2` se shuru hota hai?
- Kya neeche ki row `i` `n - i` spaces aur `2i - 1` stars chhaapti hai?
- Kya kul `2n - 1` lines hain?
- `n = 3` ke liye kya beech wali line `  *` hai, aage 2 spaces ke saath?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `n = 3` par code ka dry run karte hain.

[[visual:hourglass-dry-run]]

| Loop | i | lead | stars | Line |
|---|---|---|---|---|
| upar | 1 | 0 | 5 | `*****` |
| upar | 2 | 1 | 3 | ` ***` |
| upar | 3 | 2 | 1 | `  *` |
| neeche | 2 | 1 | 3 | ` ***` |
| neeche | 3 | 0 | 5 | `*****` |

Neeche wale loop me kabhi `i = 1` nahi hota, isliye akela star sirf ek baar aata hai.

**Time complexity (samay) kya hai?** Ghadi me `2n - 1` rows hain aur har row me zyada se zyada `2n - 1` characters, isliye kaam O(n^2) hai. `n = 100` ke liye ye 30000 characters se kam hai. Agar tum saath saath chhaapte ho to space O(1) hai.

**Dilchasp observations.**

- Kram badlo: pehle pyramid ki rows chhaapo, `i` 1 se `n` tak, aur phir ulti rows `i = 2` se. Diamond milta hai. Wahi 4 formulas dono shapes banate hain.
- Brute force wala idea `|r - n|` naapta hai ki row beech se kitni door hai. Ye beech ke upar aur neeche ek jaisi har shape ko ek loop me badal deta hai.

**Aam galtiyan.**

- Neeche wala loop 1 se shuru karna, jisse kamar double.
- Neeche wale hisse me `n - i + 1` spaces, jisse wo daayein jhukta hai.
- Upar wale hisse me `2(n - i) - 1` stars, jo kamar par -1 stars deta hai aur kamar hi gaayab.
- Upar wale hisse me `i - 1` ki jagah `i` spaces likhna, jisse pehli row bhi daayein khisak jaati hai.
- Star loop ke baad line break bhool jaana.

> **Note:** `n = 1` ko haath se test karo. Bahut se shape bugs bade `n` par chhup jaate hain par ek hissa khaali hote hi turant dikh jaate hain.

**Related problems.** `hollow-pyramid` neeche wale hisse ke formulas use karta hai, par sirf border paint karta hai. `palindrome-number-pyramid` bhi har row aise hisson se banata hai jo ek taraf jaate hain aur phir doosri taraf.

**Interview follow-up.** Khokhli ret ghadi kaise chhapoge, jisme stars sirf kinaron par hon aur sabse upar aur sabse neeche ki rows poori hon? Dono loops rakho, aur star wale hisse me star sirf pehli jagah, aakhri jagah, ya ghadi ki bilkul pehli aur bilkul aakhri row me chhaapo.

**Kamar upar wale hisse ko do, aur neeche wala loop `i = 2` se shuru karo, taaki ghadi me bilkul `2n - 1` rows hon.**
