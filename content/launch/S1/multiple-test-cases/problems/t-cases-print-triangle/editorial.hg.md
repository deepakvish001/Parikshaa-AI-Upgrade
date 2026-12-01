## Samasya

**Revathi Erode me ek nursery class padhati hai. `t` bachche (1 ≤ t ≤ 10) har ek `n` height ki star seedhi maangte hain (1 ≤ n ≤ 50). Har bachche ke liye `n` rows ka triangle chhaapo, jisme row `i` me `i` stars hon. 2 triangles ke beech ek khaali line rakho, aur aakhri ke baad koi khaali line nahi.**

```text
Input:  2
        3
        2
Output: *
        **
        ***

        *
        **
```

Pattern chapter me tumne ek triangle chhaapa tha. Ab program kai triangle ek ke baad ek chhaapta hai, aur unke beech output ka ek tay shape hai. Case ke andar ka kaam aasan hai. Saari savdhaani cases ke beech ki seema par hai.

## Samasya samjho

**Input.** Line 1 me `t` hai. Phir `t` lines aati hain, har ek me ek height `n`. Starter khaali hai, isliye sab kuch tum khud padhoge.

- Ek triangle me kitni rows hoti hain? Bilkul `n`. Row 1 me 1 star, row 2 me 2 stars, aur row `n` me `n` stars.
- Kya stars ke beech spaces hain? **Nahi.** 3 ki row `***` hai.
- Khaali lines kahan jaati hain? Sirf 2 triangles ke **beech**. `t` triangles ke saath `t - 1` khaali lines hoti hain.
- Agar `t = 1` ho to? Tab ek triangle hai aur koi khaali line nahi.
- Kya 2 bachche ek hi height maang sakte hain? **Haan.** Har bachche ko phir bhi poora triangle milta hai.

**Output.** Saare triangles, input ke kram me, har jodi ke beech ek khaali line ke saath.

> **Note:** "Beech" hi asli shabd hai. Khaali line har triangle se pehle aati hai, **pehle wale ko chhod kar**. Isliye ise tab chhaapo jab `tc > 1`, case `tc` ki rows se pehle.

## Hal tak pahuncho

Dhaancha wahi purana hai. `t` padho. `tc` ko 1 se `t` tak chalao. Andar `n` padho, agar ye pehla case nahi hai to gap chhaapo, phir 2 nested loops se triangle chhaapo.

Gap case se pehle kyun chhaapein, baad me kyun nahi? Kyunki case ke baad hume abhi pata nahi hota ki aur case aayega ya nahi. Case se pehle turant pata hota hai: agar `tc > 1`, to isse pehle ek triangle chhap chuka hai.

**Udaharan 1:** heights `3 2` → 3 ka triangle, ek khaali line, 2 ka triangle

Kyun ye example? Ye pehla sample hai. Ye gap dikhata hai, aur dikhata hai ki doosra triangle apna `n = 2` use karta hai, pehla `n` nahi.

**Udaharan 2:** heights `1 4 1` → `*`, gap, 4 rows, gap, `*`

Kyun ye example? Ye doosra sample hai. Height 1 ka triangle bas ek star hai. 3 cases ke saath bilkul 2 khaali lines hoti hain.

**Udaharan 3:** heights `1 1 1` → `*`, gap, `*`, gap, `*`

Kyun ye example? Gaps ke bina output 3 lines par 3 stars hai, aur ek lamba column jaisa dikhta hai. Sirf khaali lines hi 3 triangles ko alag batati hain.

**Udaharan 4:** heights `2 5` → 2 rows, gap, 5 rows

Kyun ye example? Jo program `n` sirf ek baar, loop se pehle, padhta hai, wo height 2 ke 2 triangles chhaapta hai. Ye input dikhata hai ki har case ko apni height khud padhni hai.

| Case | n | Pehle gap? | Rows chhapi |
|---|---|---|---|
| 1 | 3 | nahi | 3 |
| 2 | 2 | haan | 2 |

**Observations.**

- Kul lines ki ginti saare `n` ka jod hai, plus `t - 1` khaali lines.
- Sirf row `i` hi `i` par tikti hai. Gap sirf `tc` par tikta hai.
- Sabse bada output height 50 ke 10 triangles hain, yaani 12750 stars. Ye bahut chhota hai.

### Brute force

Har triangle ko pehle text ke ek block ki tarah banao. Block ki rows ko line breaks se jodo. Phir saare blocks ko beech me ek khaali line ke saath jodo, aur nateeja ek baar chhaapo.

```text
READ t
blocks ← empty list
REPEAT t TIMES:
    READ n
    block ← rows "*", "**", ... up to n stars, joined by line breaks
    add block to blocks
PRINT blocks joined by one empty line
```

Ye sahi hai, aur "khaali line se jodo" gaps ko bilkul blocks ke beech rakhta hai. Par ye poora output memory me rakhta hai, aur isme list chahiye. Lists abhi aayi nahi hain, isliye yahan loop wala tareeka hi seekhna hai.

### Optimal

```text
READ t
FOR tc FROM 1 TO t:
    READ n
    IF tc > 1 THEN PRINT an empty line
    FOR i FROM 1 TO n:
        FOR j FROM 1 TO i:
            PRINT "*" with no line break
        PRINT a line break
```

**Ek galat mod: `n` ek baar padhna.** Upar hi `t` aur `n` saath padh lena, phir `t` baar loop chalana aasan lagta hai. Pehla case sahi aata hai. Har agla case phir se pehli height chhaapta hai, aur baaki heights input me bina padhe reh jaati hain.

**Ek aur galat mod: gap bhool jaana.** Stars sab sahi hain, par 2 triangles chipak jaate hain. Judge lines milaata hai, isliye khaali line bhi jawab ka hissa hai.

> **Note:** Khaali line bas ek line break hai jiske pehle kuch nahi. C++ me `cout << "\n";` likho, Java me `System.out.println();`, Python me `print()`.

## Code likho

Submit karne se pehle ye jaancho:

- Kya tum `n` cases wale loop ke andar padhte ho?
- Kya gap sirf tab chhapta hai jab `tc > 1`?
- Kya row `i` bilkul `i` stars chhaapti hai, `j <= i` ke saath?
- Kya stars ke beech koi space nahi hai?
- Kya har row line break par khatam hoti hai?
- Pehle sample ke liye kya 6 lines aati hain, aur line 4 khaali hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:triangle-cases-dry-run]]

| tc | n | Chhapa |
|---|---|---|
| 1 | 3 | `*`, `**`, `***` |
| 2 | 2 | khaali line, `*`, `**` |

Khaali line case 2 se aati hai, uski bilkul shuruaat me, kyunki `tc = 2 > 1`.

**Time complexity (samay) kya hai?** Height `n` ka ek triangle 1 + 2 + ... + n = n × (n + 1) / 2 stars chhaapta hai. To har case ka kaam O(n^2) hai, aur kul O(t × n^2). `t = 10` aur `n = 50` ke saath ye 12750 stars hai.

**Space complexity kya hai?** Loop wale tareeke me O(1): ye chalte chalte chhaapta hai. Brute force poora output rakhta hai, jo O(t × n^2) hai.

**Dilchasp observations.**

- Output ka size `n^2` ki tarah badhta hai. Isiliye yahan `n` sirf 50 tak hai. Bade `n` wale triangle problems output limit tod denge.
- "Pehle gap, jab pehla na ho" wali trick kisi bhi separator par chalti hai: numbers ke beech commas, ya groups ke beech lines.

**Aam galtiyan.**

- Triangles ke beech khaali line nahi.
- Pehle triangle se pehle ek khaali line.
- `n` ko ek baar, loop ke bahar padhna.
- `j < i`, jisse har row me ek star kam aata hai aur row 1 khaali hoti hai.
- Stars ke beech spaces.

> **Note:** Bilkul aakhri triangle ke baad ek extra khaali line nuksaan nahi karti, kyunki judge aakhir ke line breaks ko ignore karta hai. Bilkul upar ek khaali line asli galti hai.

**Related problems.** `t-cases-is-prime` me wahi `t`-case dhaancha hai, har case ki ek line ke saath. `t-cases-reverse-each` kai cases padhta hai aur har ek ka ek number chhaapta hai. Triangle khud pattern chapter se aata hai; yahan wahi nested loops bas har case me ek baar chalte hain.

**Interview follow-up.** Agar har case triangle ke saath ek label maange, jaise uske upar apni line par `Case #2:`? Tab label ko gap ke turant baad chhaapo. `for (tc ...)` wala tareeka case number muft me deta hai.

**Har case ka apna `n` padho, khaali line sirf tab chhaapo jab `tc > 1`, aur row `i` ko bilkul `i` stars chhaapne do.**
