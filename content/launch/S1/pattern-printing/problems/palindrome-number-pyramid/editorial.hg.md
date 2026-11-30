## Samasya

**Nilofar `n` rows ka number pyramid banati hai (1 ≤ n ≤ 9). Row `i` me `n - i` spaces, phir digits 1 se upar `i` tak, phir waapas neeche 1 tak, digits ke beech koi space nahi. Row 3 `12321` hai.**

```text
Input:  4
Output:    1
          121
         12321
        1234321
```

Lesson me number wali row sirf ek taraf ginti thi: 1, 2, 3, aur ruk jao. Yahan har row ek chhoti tak chadhti hai aur waapas neeche aati hai. Bahar ka shape wahi beech me rakha pyramid hai jo tum jaante ho. Naya hissa khud row hai, jise 2 ginti wale loops chahiye jo chhoti par milte hain, use do baar chhaape bina.

## Samasya samjho

**Input.** Ek line me `n`. Starter use pehle hi padh chuka hai.

- Row `i` ki shuruaat me kitne spaces? `n - i`. Aakhri row me koi nahi.
- Spaces ke baad kya aata hai? Digits 1, 2, ..., `i`, phir `i - 1`, ..., 1.
- Row `i` me kitne digits hain? `i` upar jaate hue aur `i - 1` neeche aate hue, yaani kul `2i - 1`. Row 3 me 5 digits hain.
- Kya chhoti do baar chhapti hai? **Nahi.** Row 2 `121` hai, `1221` nahi.
- `n` zyada se zyada 9 kyun hai? Taaki har number ek digit ka ho. 10 ke saath row me `10` aata, aur aaine wala shape toot jaata.
- Kya digits ke beech spaces hain? **Nahi.** `12321` 5 characters ka ek hi block hai.

**Output.** `n` lines, har ek pyramid ki ek row.

> **Note:** Har row me `n - i` spaces aur `2i - 1` digits hain, isliye wo column `n + i - 1` par khatam hoti hai. Star pyramid ki rows bhi bilkul wahin khatam hoti hain. Number pyramid ek star pyramid hai jisme stars ki jagah digits hain.

## Hal tak pahuncho

Ek row ko 3 hisson me baanto aur har hisse ko apna loop do. Pehla loop spaces chhaapta hai. Doosra loop chadhta hai: `d` 1 se `i` tak. Teesra loop girta hai: `d` `i - 1` se neeche 1 tak. Loop upar jitna aasani se neeche bhi gin sakta hai: bade se shuru karo, `d >= 1` test karo, aur `d--` use karo.

Girna `i - 1` se kyun shuru hota hai? Kyunki chadhai pehle hi `i` chhaap chuki hai. Chhoti sirf chadhai ki hai. Agar girna bhi `i` se shuru ho, to chhoti do baar aati hai.

**Udaharan 1:** `n = 3` → `  1`, ` 121`, `12321`

Kyun ye example? Ye pehla sample hai. Ye haath se trace karne laayak chhota hai, aur row 3 chadhai `123` aur girawat `21` ko saath saath dikhati hai.

**Udaharan 2:** `n = 5` → aakhri row `123454321` hai

Kyun ye example? Ye doosra sample hai. Aakhri row me 9 digits hain aur koi space nahi, jo jaanchta hai ki `i = n` par spaces wala loop 0 deta hai.

**Udaharan 3:** `n = 1` → `1`

Kyun ye example? Row 1 me girawat hai hi nahi: `i - 1 = 0` se neeche 1 tak wala loop ek baar bhi nahi chalta. Ek extra space wala program ` 1` chhaapta hai, aur `i` se girna shuru karne wala program `11` chhaapta hai.

**Udaharan 4:** `n = 9` → aakhri row `12345678987654321` hai

Kyun ye example? Ye sabse bada input hai. Ye sabse chaudi row ke 17 digits dikhata hai, aur ye ki 9 aakhri single digit hai.

| Row i | Spaces | Upar jaate | Neeche aate | Row |
|---|---|---|---|---|
| 1 | 2 | 1 | (kuch nahi) | `  1` |
| 2 | 1 | 1 2 | 1 | ` 121` |
| 3 | 0 | 1 2 3 | 2 1 | `12321` |

Table `n = 3` ke liye hai.

**Observations.**

- Chadhai me `i` digits hain aur girawat me `i - 1`. Saath me ye `2i - 1` hai, ek odd number, isliye hamesha ek beech wala digit hota hai.
- Har row dono siron se ek jaisi padhti hai. Isiliye ise palindrome row kehte hain.
- Output bahut chhota hai: zyada se zyada 17 characters ki zyada se zyada 9 rows.

### Brute force

Row `i` ki `2i - 1` jagahon par ek hi loop chalao, `j` 1 se `2i - 1` tak. Jagah `j` ka digit `i - |i - j|` hai. Beech wali jagah `j = i` par ye `i` deta hai. Ek jagah baayein ya daayein `i - 1` deta hai, aur aise hi, dono siron par 1 tak.

```text
READ n
FOR i FROM 1 TO n:
    REPEAT n - i TIMES: PRINT " "
    FOR j FROM 1 TO 2i - 1:
        PRINT i - |i - j| with no line break
    PRINT a line break
```

Ye sahi hai, aur isme sirf ek digit wala loop hai. Par formula shuru me dikhna mushkil hai, isme absolute value chahiye, aur agar isme galti ho to code dekh kar dhoondhna mushkil hai.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    REPEAT n - i TIMES: PRINT " "
    FOR d FROM 1 TO i:
        PRINT d with no line break
    FOR d FROM i - 1 DOWN TO 1:
        PRINT d with no line break
    PRINT a line break
```

**Ek galat mod: sirf chadhai.** Bahut si pehli koshishein `1`, `12`, `123` chhaapti hain. Ye numbers ka pyramid jaisa dikhta hai, isliye wahin ruk jaana aasan hai. Par statement aaina maangta hai, aur girawat ke bina row 2 se aage har row galat hai.

**Ek aur galat mod: chhoti do baar.** Agar girawat `d` ko `i` se neeche 1 tak likha jaaye, to row 2 `1221` ban jaati hai. Tab har row ek digit lambi hai, aur pyramid daayein jhuk jaata hai. Row ke digits gino: `2i - 1` hone chahiye, ek odd number.

> **Note:** Neeche ginne wale loop me ek saath 3 badlaav chahiye: bade value se shuru karo, `d >= 1` tak chalte raho, aur `d--` se kadam lo. Galti se `d <= 1` ya `d++` likhne par loop 0 baar chalta hai ya kabhi nahi rukta.

## Code likho

Submit karne se pehle ye jaancho:

- Kya row `i` `s < n - i` use karke bilkul `n - i` spaces se shuru hoti hai?
- Kya chadhai `d` ko 1 se `i` tak chhaapti hai?
- Kya girawat `i - 1` se shuru hoti hai aur 1 ke baad rukti hai?
- Kya digits ke beech koi space nahi?
- Kya row 1 apne spaces ke baad bas `1` chhaapti hai?
- `n = 3` ke liye kya aakhri row `12321` hai, aage koi space nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `n = 3` par code ka dry run karte hain.

[[visual:number-pyramid-dry-run]]

| i | Chhape spaces | Up loop jodta hai | Down loop jodta hai | Line |
|---|---|---|---|---|
| 1 | 2 | 1 | kuch nahi | `  1` |
| 2 | 1 | 1, 2 | 1 | ` 121` |
| 3 | 0 | 1, 2, 3 | 2, 1 | `12321` |

Row 1 me down loop 0 se shuru hota hai, isliye uska test `d >= 1` turant false hai aur wo kuch nahi jodta.

**Time complexity (samay) kya hai?** Row `i` `n - i` spaces aur `2i - 1` digits chhaapti hai, yaani `n + i - 1` characters. Saari rows milakar ye O(n^2) hai. `n` zyada se zyada 9 ke saath ye lagbhag 120 characters hai, isliye yahan speed maayne nahi rakhti; shape rakhta hai.

**Dilchasp observations.**

- Chadhai ko `i` se shuru karke neeche le jao, aur girawat ko upar, to `32123` jaisi rows milti hain: chhoti ki jagah ghaati.
- Brute force formula `i - |i - j|` kisi jagah ki "kinare se doori" hai. Yahi idea ek loop se kai symmetric shapes banata hai.

**Aam galtiyan.**

- Sirf chadhai chhaapna.
- Girawat `i` se shuru karna, jisse chhoti double.
- `n - i + 1` spaces, jo pyramid ko ek column daayein khiska deta hai.
- Har digit ke baad space, jisse `121` ki jagah `1 2 1` banta hai.
- Down loop me `d <= 1` likhna: row 3 se aage wo kabhi nahi chalta, aur row 2 me kabhi nahi rukta.

> **Note:** Row ke aage ke spaces judge jaanchta hai, aur aakhir ke spaces nahi. Isliye row ke aakhir me extra space se nuksaan nahi, par shuruaat me extra space galat jawab hai.

**Related problems.** `hollow-pyramid` wahi `n - i` spaces aur `2i - 1` jagahein use karta hai, par unhe border test se bharta hai. `hourglass-stars` ek seedhe pyramid ke upar ek ulta pyramid rakhta hai. `checkerboard-grid` ek grid hai jisme har cell ka apna rule hai.

**Interview follow-up.** Letter wala version, `A`, `ABA`, `ABCBA`, kaise chhapoge? Wahi 3 loops use karo, par digit `d` ki jagah alphabet ki position `d` wala letter chhaapo. C++ me ye `char('A' + d - 1)` hai.

**1 se `i` tak chadho, `i - 1` se 1 tak giro, aur aage bilkul `n - i` spaces rakho.**
