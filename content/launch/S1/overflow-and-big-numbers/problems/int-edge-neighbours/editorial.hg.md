## Samasya

**Iyer sir ke computer lab me board par ek poora number `x` likha hai, `int` range me kahin bhi, −2147483648 se 2147483647 tak. Uske 2 padosi, `x − 1` aur `x + 1`, ek line me chhapo. Range ke 2 kinaron par ek padosi `int` ke bahar chala jaata hai, isliye kaam 64 bits me hona chahiye.**

```text
Input:  2147483647
Output: 2147483646 2147483648
```

Ye sabse chhota possible jod hai, `+ 1`, aur ye bhi overflow ho sakta hai. Poori baat yahi hai.

## Samasya samjho

Pehle bounds padho. Yahan ye bilkul `int` range hain, aur yahi chetavni hai.

**Input.** Ek line me 1 poora number `x`. Ye negative, zero ya positive ho sakta hai. Starter ne ise pehle hi `long long` (C, C++) ya `long` (Java) me padh liya hai.

- `x` kitna chhota ho sakta hai? −2147483648, yaani −2^31, sabse chhota `int`.
- `x` kitna bada ho sakta hai? 2147483647, yaani 2^31 − 1, sabse bada `int`.
- To `x` khud hamesha `int` me fit hota hai. Par `x − 1` −2147483649 ho sakta hai, aur `x + 1` 2147483648. Dono `int` ke bahar hain.

**Output.** Ek line: `x − 1`, ek space, `x + 1`. Left padosi pehle.

**Process.** Ek subtraction aur ek addition, aise box me jo `int` ke kinaron ke paar ja sake.

> **Note:** Jo input kisi type me fit hota hai, wo aisa jawab bana sakta hai jo fit na ho, `+ 1` se bhi. Jab bounds kisi type ke kinare ko chhoote hain, to jawab use paar karega.

Range tedhi kyun hai, −2147483648 se 2147483647, aur dono taraf barabar kyun nahi? `int` me 2^32 patterns hain. Unme se ek 0 hai, isliye baaki 2^31 negative numbers aur 2^31 − 1 positive numbers me batte hain. Negative taraf 1 number zyada hai.

## Hal tak pahuncho

Chalo board par kuch numbers try karte hain.

**Udaharan 1:** `7` → `6 8`

Kyun ye example? Ye pehla sample hai. Chhota aur positive: koi bhi type ise sahi karta hai. Ye order aur single space jaanchta hai.

**Udaharan 2:** `2147483647` → `2147483646 2147483648`

Kyun ye example? Ye doosra sample hai, upar wala kinara. `x − 1` theek hai, par `x + 1` sabse bade `int` se 1 aage hai. Java ke `int` me ye wrap hokar −2147483648 ban jaata hai, sabse negative number.

**Udaharan 3:** `-2147483648` → `-2147483649 -2147483647`

Kyun ye example? Ye neeche wala kinara hai. Yahan `x + 1` theek hai, aur `x − 1` neeche se gir jaata hai. `int` me ye wrap hokar 2147483647 ban jaata hai, sabse positive number.

**Udaharan 4:** `0` → `-1 1`

Kyun ye example? Zero beech me baitha hai. Uska left padosi negative hai, isliye output me minus sign hai. Program ko negative numbers sahi chhapne chahiye.

**Observations.**

- Sirf 2 inputs, 2 kinare, `int` program tod sakte hain. Random test inhe lagbhag kabhi nahi chhoota, isliye tests ko inhe jaan-boojh kar rakhna hota hai.
- 64-bit box me dono padosi hamesha fit hote hain: 64 bits lagbhag ±9.2·10^18 tak jaate hain.
- Python me poore numbers zaroorat ke hisaab se badhte hain. JavaScript me `Number` 2^53 − 1 tak exact hai, isliye ±2147483649 koi dikkat nahi.

### Brute force

Number line par `x` ke aas-paas ke 3 numbers likho, aur bahar wale 2 rakho:

```text
line ← [x − 1, x, x + 1]
PRINT first of line, " ", last of line
```

Ye board ki seedhi tasveer hai. Isme list chahiye, jo aap baad me dekhoge. Ye theek checker hai, par andar wahi `− 1` aur `+ 1` karta hai, isliye isko bhi wahi bada type chahiye.

### Optimal

2 steps 64 bits me karo:

```text
READ x               (already in long long / long)
left ← x − 1
right ← x + 1
PRINT left, " ", right
```

**Ek galat mod.** "`x` `int` me fit hota hai, to sab kuch `int`." C me ye `int x;` ke saath `printf("%d %d\n", x - 1, x + 1)` hai. 7 ke liye ye `6 8` chhaapta hai, aur zyaadatar inputs ke liye sahi hai. 2147483647 ke liye `x + 1` overflow hota hai. C aur C++ me ye undefined behaviour hai, aur asal me aksar −2147483648 chhapta hai. Java me ye tay hai: ye wrap hokar −2147483648 banta hai. Dono tarah jawab galat hai.

**Ek aur galat mod.** "Main bada wala pehle chhapunga." `x − 1` se pehle `x + 1` chhapne par 7 ke liye `8 6` aata hai. Judge poori line compare karta hai, isliye order utna hi maayne rakhta hai jitna values.

> **Note:** Sabse bade `int` ka padosi sabse chhota `int` nahi hai. Number line par 2147483647 + 1 = 2147483648 hai. Sirf bahut chhota box use −2147483648 bana deta hai.

## Code likho

Kaam 3 chhoti lines ka hai. Submit se pehle ye check karo:

- Kya `x`, `left` aur `right` sab `long long` (C, C++) ya `long` (Java) hain?
- C me kya padhne ke liye aur chhapte waqt dono values ke liye `%lld` hai?
- Kya left padosi pehle chhapa hai, bilkul ek space ke saath?
- Kya negative numbers apne minus sign ke saath aate hain?
- Kya maine dono kinare test kiye, `-2147483648` aur `2147483647`?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `7` par dry-run karte hain.

[[visual:padosi-dry-run]]

| Step | x | left | right | printed |
|---|---|---|---|---|
| read | 7 | – | – | – |
| left | 7 | 6 | – | – |
| right | 7 | 6 | 8 | – |
| print | 7 | 6 | 8 | `6 8` |

Ab kaagaz par `-2147483648` ke liye karo. Left wali row −2147483649 dikhati hai. `int` me wo row uski jagah 2147483647 dikhati: range ka bilkul doosra sira.

**Time complexity (samay) kya hai?** O(1). 2 chhote steps aur ek print.

**Space complexity kya hai?** O(1): 3 boxes, `x`, `left` aur `right`.

**Dilchasp observations.**

- Overflow sirf products ke liye nahi hai. Kinaron par `+ 1` aur `− 1` kaafi hain.
- `int` ek gol ghere ki tarah behave karta hai: ek sire se aage chalo aur aap doosre sire par pahunch jaate ho. 64-bit box bahut bada ghera hai, isliye yahan aap kabhi uske sire tak nahi pahunchte.
- Type ke bilkul kinaron par tests is bug ko dhoondhne ka sabse sasta tareeka hai.

**Aam galtiyan.**

- `x − 1` aur `x + 1` ke liye `int` arithmetic.
- C me `long long` ke liye `%d`.
- 2 padosi galat order me.
- Sirf chhote positive numbers test karna.

> **Note:** Jab constraints input ke liye "`int` me fit hota hai" kahein, tab bhi poochho ki output kya ho sakta hai. Yahan output range har taraf 1 zyada chaudi hai.

**Related problems.** `total-paise-from-rupees` ka input kisi bhi kaam se pehle hi `int` ke paar hai. `average-of-two-big` divide karne se pehle `int` ke kinare ke paas ki 2 values jodta hai, aur raaste me wahi overflow milta hai.

**Interview follow-up.** Jab `x` −2147483648 ho to `−x` kya hai? Jawab, 2147483648, `int` me fit nahi hota. Isliye `int` me `−x` aur absolute value bhi wapas −2147483648 dete hain. 64-bit box me ye seedha 2147483648 hai.

**`+ 1` bhi overflow ho sakta hai: jab input `int` ke kinare ko chhoota hai, to kaam 64 bits me karo.**
