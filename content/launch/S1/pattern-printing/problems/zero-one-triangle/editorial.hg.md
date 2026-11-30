## Samasya

**Kuhu `n` rows ka shells aur seeds ka ek triangle plan karti hai (1 ≤ n ≤ 100). Row `i` me `i` jagah hain. Row `i`, column `j` wali jagah ko `1` milta hai agar `i + j` even ho, aur `0` agar odd ho. Plan chhaapo, 2 digits ke beech 1 space ke saath.**

```text
Input:  4
Output: 1
        0 1
        1 0 1
        0 1 0 1
```

Lesson me tumne dekha ki 2 nested loops ka ek hi frame kai patterns banata hai, aur sirf chhapne wali value badalti hai. Yahan value position par ek chhota sa rule hai: `i + j` dekho, aur `1` ya `0` chhaapo. Shape seedha left triangle hai. Savdhaani rule ko **har** jagah ke liye sahi rakhne me hai, sirf row ki pehli jagah ke liye nahi.

## Samasya samjho

**Input.** Ek line me ek poora number `n`. Starter ise pehle hi padh chuka hai.

**Output.** Bilkul `n` lines.

- Row `i` me kitne digits hain? Bilkul `i`, to aakhri row me `n` digits hain.
- Sabse pehli jagah, row 1 aur column 1, ko kya milta hai? `1 + 1 = 2` even hai, to use `1` milta hai.
- Row 2 kis se shuru hoti hai? Row 2, column 1: `2 + 1 = 3` odd hai, to `0`. Phir column 2: `2 + 2 = 4` even hai, to `1`. Row 2 hai `0 1`.
- Kya row ke andar digits badalte hain? **Haan.** Ek jagah daayein jaane se `j` me 1 judta hai, to `i + j` even aur odd ke beech palat jaata hai. Har row badal badal kar chalti hai.
- Kya har row `1` par khatam hoti hai? Haan. Row `i` ki aakhri jagah column `i` hai, aur `i + i` hamesha even hai.

> **Note:** Ek number even hai jab 2 se bhaag dene par koi remainder na bache. Code me ye `(i + j) % 2 == 0` hai. Ye C, C++, Java, Python aur JavaScript me ek jaisa chalta hai, kyunki yahan `i + j` kabhi negative nahi hota.

## Hal tak pahuncho

Frame se shuru karo: outer loop `i` 1 se `n` tak, inner loop `j` 1 se `i` tak. Har jagah par digit tay karo aur chhaapo. `j > 1` ho to usse pehle ek space rakho, aur row ko line break se khatam karo.

Faisla ek `if` hai. Agar `(i + j) % 2 == 0`, to digit `1` hai; warna `0`. Aur kuch nahi chahiye: na counter, na pichhli row se laaya hua koi flag.

**Udaharan 1:** `n = 3` → `1`, `0 1`, `1 0 1`

Kyun ye example? Ye pehla sample hai. Ye dikhata hai ki row 2 `0` se shuru hoti hai aur row 3 phir se `1` se.

**Udaharan 2:** `n = 6` → aakhri row `0 1 0 1 0 1` hai

Kyun ye example? Ye doosra sample hai. Even rows `0` se shuru hoti hain, odd rows `1` se, aur har row `1` par khatam hoti hai.

**Udaharan 3:** `n = 1` → `1`

Kyun ye example? Sabse chhota case. Ye us code ko pakadta hai jo `0` aur `1` ko ulat deta hai, kyunki wo code yahan `0` chhaapta hai.

**Udaharan 4:** `n = 2` → `1`, `0 1`

Kyun ye example? Ye us code ko pakadta hai jo sirf row number dekhta hai. Wo code row 2 ke liye `0 0` chhaapta hai, ek hi digit ki row.

| row `i` | `j = 1` | `j = 2` | `j = 3` | `j = 4` |
|---|---|---|---|---|
| 1 | 1 | | | |
| 2 | 0 | 1 | | |
| 3 | 1 | 0 | 1 | |
| 4 | 0 | 1 | 0 | 1 |

**Observations.**

- Kisi bhi column ko neeche padho to digits wahan bhi badalte hain, kyunki neeche jaane se `i` me 1 judta hai.
- Row `i` `1` se shuru hoti hai jab `i` odd ho, aur `0` se jab `i` even ho. Ye bas `j = 1` par rule hai.
- Row `i` me `i` digits aur `i - 1` spaces hain, to uski lambai `2i - 1` characters hai.

### Brute force

Ek zyada step-by-step tareeka: `i + j` test hi mat karo. Sirf row ka pehla digit `i` se tay karo: `i` odd ho to `1`, warna `0`. Phir use chhaapo, palto (`d = 1 - d`), agla chhaapo, aur aise hi jab tak row me `i` digits na ho jaayein.

```text
READ n
FOR i FROM 1 TO n:
    IF i is odd THEN d ← 1 ELSE d ← 0
    FOR j FROM 1 TO i:
        print d, with 1 space before it if j > 1
        d ← 1 - d
    print a line break
```

Ye sahi hai, aur dikhata hai ki rows kyun badalti hain. Par ye ek value rakhta hai jo har step par badalti hai, aur agar row ki shuruaat me `d` dobara set karna bhool gaye, to aage ki har row galat ho jaati hai. Seedhe rule ko kuch yaad nahi rakhna padta.

### Optimal

Har jagah ko alag se test karo.

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO i:
        IF j > 1 THEN print " "
        IF (i + j) % 2 = 0 THEN print 1 ELSE print 0
    print a line break
```

**Ek galat mod: sirf row dekhna.** "Odd rows me ones, even rows me zeros" sochna aur har jagah `i % 2` chhaapna aasan lagta hai. Row 1 sanyog se sahi aati hai. Row 2 ban jaati hai `0 0` aur row 3 `1 1 1`. Rule `i` aur `j` **dono** use karta hai.

**Ek aur galat mod: ulta rule.** `i + j` odd hone par `1` chhaapna aaine wala pattern deta hai: `0`, `1 0`, `0 1 0`. Har ek digit galat hai. Pehli jagah hamesha haath se check karo: row 1, column 1 `1` hona chahiye.

> **Note:** Jab pattern position par tika ho, rule ek baar likho, phir use un 4 jagahon par test karo jo aasani se mil jaati hain: row 1, row 2 ki pehli jagah, row 2 ki aakhri jagah, aur row `n` ki aakhri jagah.

## Code likho

Submit karne se pehle ye jaancho:

- Kya inner loop `j` ko 1 se `i` tak chalata hai?
- Kya test `i + j` use karta hai, sirf `i` ya sirf `j` nahi?
- Kya digit `1` ke liye `== 0` hai?
- Kya space sirf tab chhapta hai jab `j > 1`?
- Kya har digit ek hi character hai, aas paas extra spaces ke bina?
- `n = 4` ke liye kya tumhari aakhri row `0 1 0 1` hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 3`, par code ka dry run karte hain.

[[visual:zero-one-triangle-dry-run]]

| `i` | `i + 1` | pehla digit | chhapi row |
|---|---|---|---|
| 1 | 2 | 1 | `1` |
| 2 | 3 | 0 | `0 1` |
| 3 | 4 | 1 | `1 0 1` |

Har row ka pehla digit `i + 1` se aata hai, aur baaki wahan se badalte chalte hain. Har row ka aakhri digit `1` hai, jaisa humne socha tha.

**Time complexity (samay) kya hai?** Program 1 + 2 + ... + n jagahon par jaata hai aur har ek par tay kaam karta hai. Ye n × (n + 1) / 2 steps hain, yaani O(n^2). `n = 100` ke liye ye 5050 digits hain.

**Space complexity kya hai?** O(1) extra: sirf `n`, `i`, `j` aur digit. Brute force bhi O(n^2) time aur O(1) extra space hai; wo bas ek aur variable step se step tak le jaata hai.

**Dilchasp observations.**

- Agar triangle ki jagah poora square banao, to `i + j` even wala rule ek chessboard deta hai. Hamara triangle us board ka neeche-baayan aadha hai.
- Row `i` me `1`s ki ginti poore number wale bhaag se `(i + 1) / 2` hai, aur `0`s ki `i / 2`.
- Yahi rule `*` aur space ke saath ek bindiyon wala triangle banayega.

**Aam galtiyan.**

- Test me sirf `i` ya sirf `j` use karna.
- Digits ulat dena, jisse row 1 `0` ho jaaye.
- Digits ke beech space nahi, jaise `101`.
- Digits ke beech 2 spaces, ya row ki shuruaat me space.
- Inner loop `i` ki jagah `n` tak chalana, jo ek square chhaapta hai.

> **Note:** Kai grid patterns, jaise chessboard aur dhaariyan, `i + j` ya `i - j` par ek test se aate hain. Counter uthane se pehle poochna seekho "position ke baare me kya sach hai?"

**Related problems.** `floyd-number-triangle` wahi left triangle counter ke saath use karta hai. `x-cross-pattern` position par ek aur rule hai: star jab `j = i` ya `j = n + 1 - i`.

**Interview follow-up.** Isi rule ke saath poora `n × n` square kaise chhaapoge? Inner loop ko `j` 1 se `n` tak chalao. Test bilkul wahi rehta hai, aur yahi position wale rule ka fayda hai.

**Har digit sirf `i + j` se tay karo: even se `1`, odd se `0`, 2 digits ke beech 1 space ke saath.**
