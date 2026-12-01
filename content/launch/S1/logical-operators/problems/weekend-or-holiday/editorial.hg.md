## Samasya

**Din `d` hai (1 = Monday, 7 = Sunday) aur holiday par `h` 1 hai. Agar `d` 6 ya 7 hai ya `h` 1 hai, to `OFF` chhapo. Warna `WORK` chhapo.**

```text
Input:  7 0
Output: OFF
```

Exam gate wale problem me **dono** kaagaz chahiye the, isliye `&&` laga. Ye rule ulti kism ka hai. Saturday kaafi hai. Sunday kaafi hai. Holiday kaafi hai. Koi bhi **ek** wajah chhutti de deti hai. Ye `||`, yaani OR operator, hai. Rule ke 3 hisse bhi hain, isliye hum ek line me 3 comparisons jodte hain.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `d` aur `h`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Weekend ke din kaunse hain? Din 6 (Saturday) aur din 7 (Sunday). Din 1 se 5 school ke din hain.
- Kya holiday Sunday ko pad sakta hai? **Haan.** Tab chhutti ki 2 wajahein hain. Jawab phir bhi bas `OFF` hai.
- Kya `d` 0 ya 8 ho sakta hai? **Nahi.** `d` hamesha 1 se 7 tak hai, aur `h` hamesha 0 ya 1.
- Kitne alag inputs ho sakte hain? 7 din guna 2 flags: 14. Itne kam ki har ek ke baare me socha ja sake.

**Output.** Bilkul 1 line: `OFF` ya `WORK`.

**Process.** 3 chhote sawaal poochho: kya `d` 6 hai? Kya `d` 7 hai? Kya `h` 1 hai? Agar **koi bhi** jawab haan hai, to Ravi ki chhutti hai.

> **Note:** Rule me shabd "ya" `||` ka signal hai. Par ise likhne ke tareeke par dhyaan do. Bolchaal me hum kehte hain "agar din 6 ya 7 hai". Code me `||` ki har side poora comparison honi chahiye: `d == 6 || d == 7`.

## Hal tak pahuncho

Chalo Ravi ka hafta plan karte hain.

**Udaharan 1:** `7 0` → `OFF`

Kyun ye example? Ye pehla sample hai. `d == 6` false hai. `d == 7` true hai. OR me ek true hissa jawab tay kar deta hai, isliye check yahin ruk sakta hai. `h` ko dekha bhi nahi jaata. Ye short-circuit ka kaam hai.

**Udaharan 2:** `3 0` → `WORK`

Kyun ye example? Ye doosra sample hai. Wednesday, koi holiday nahi. Saare 3 hisse false hain. OR sirf tab false hota hai jab har hissa false ho. Sirf aisa hi input `WORK` chhapta hai.

**Udaharan 3:** `6 0` → `OFF`

Kyun ye example? Ek saadha Saturday. Ye sochna aasaan hai ki "weekend hafte ka aakhri hissa hai" aur `d > 6` likh dena. Par `d > 6` sirf 7 ke liye true hai. Saturday chhoot jaata hai, aur Ravi band school tak khaali van le jaate hain.

**Udaharan 4:** `4 1` → `OFF`

Kyun ye example? Hafte ke beech me holiday. Din wala hissa false hai, par `h == 1` true hai. Ye us code ko pakadta hai jo sirf weekend check karta hai aur holiday bhool jaata hai.

Ye rahi truth table ka ek hissa, har kism ke din ke liye ek row:

| d | h | d == 6 | d == 7 | h == 1 | print |
|---|---|---|---|---|---|
| 3 | 0 | false | false | false | WORK |
| 3 | 1 | false | false | true | OFF |
| 6 | 0 | true | false | false | OFF |
| 7 | 0 | false | true | false | OFF |
| 7 | 1 | false | true | true | OFF |

**Observations.**

- `WORK` sirf tab aata hai jab saare 3 hisse false hon. Baaki har row `OFF` hai.
- `d == 6` aur `d == 7` kabhi ek saath true nahi ho sakte. `d` ki sirf ek value hai.
- Ek saath 2 wajahein, jaise `7 1`, phir bhi ek hi shabd chhapti hain.

### Brute force

Ek baar me ek sawaal poochho, nested `if` ke saath aur bina logical operator ke:

```text
READ d, h
IF h = 1:
    PRINT "OFF"
ELSE:
    IF d >= 6:
        PRINT "OFF"
    ELSE:
        PRINT "WORK"
```

Ye sahi hai. Par `OFF` 2 jagah likha hai, aur rule 2 levels me bant gaya hai. Agar school teesri wajah jode, jaise "exam day", to aap teesra level jodte ho. `||` ke saath aap bas usi line me ek aur hissa jod dete ho.

### Optimal

```text
READ d, h
IF d = 6 OR d = 7 OR h = 1:
    word ← "OFF"
ELSE:
    word ← "WORK"
PRINT word
```

Pehle sample par `d == 7` true hai, isliye `word` `OFF` hai. Doosre sample par saare 3 hisse false hain, isliye `else` block `word` ko `WORK` set karta hai.

**Ek galat mod: jahan rule "ya" kahe wahan `&&`.** Koi "weekend aur holiday" ko ek hi idea samajhkar likhta hai:

```text
if ((d == 6 || d == 7) && h == 1)
```

Ab Sunday tabhi chhutti hai jab wo **saath me** holiday bhi ho. Pehle sample `7 0` par holiday wala hissa false hai, isliye AND false hai, aur code `WORK` chhapta hai. Rule ne kabhi dono nahi maange the.

> **Note:** `&&` ya `||` type karne se pehle rule ko "dono" ya "koi ek" wale vaakya me bolo. "Van ruk jaati hai agar in me se koi ek true ho" OR hai. "Student tabhi andar jaata hai jab dono true hon" AND hai.

**Ek aur galat mod: `d == 6 || 7`.** Ye "d 6 ya 7 hai" jaisa dikhta hai. C++ ise `(d == 6) || 7` padhta hai. C++ me 0 ke alawa koi bhi akela number true gina jaata hai, isliye poori condition hamesha true hai. Har din `OFF` chhapta hai, saadha Tuesday bhi. Java me yahi line compile error hai, kyunki `7` `boolean` nahi hai. Wo error ek tohfa hai: wo batata hai ki `d == 7` likho.

**Ek chhota galat mod: `d > 6`.** Ye sirf Sunday ke liye true hai. Weekend ke liye `d >= 6` likho, ya `d == 6 || d == 7`. Dono sahi hain. Ye course doosra use karta hai, kyunki wo rule jaisa padhta hai.

## Code likho

Submit se pehle ye check karo:

- Kya operator `||` hai (Python me `or`), `&&` nahi?
- Kya har hissa poora comparison hai: `d == 7`, sirf `7` nahi?
- Kya Saturday (6) shaamil hai, sirf Sunday nahi?
- Kya holiday wala hissa `h == 1` usi condition me hai?
- Kya shabd `OFF` aur `WORK` capital letters me hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `7 0` par dry-run karte hain.

[[visual:van-day-dry-run]]

| Step | d | h | word |
|---|---|---|---|
| read | 7 | 0 | – |
| check | 7 | 0 | – |
| off | 7 | 0 | OFF |

Phir `OFF` chhapta hai. Kyunki `d == 7` true tha, hissa `h == 1` kabhi check hi nahi hua.

**Time complexity (samay) kya hai?** O(1). Zyada se zyada 3 comparisons aur 1 print. Brute force bhi O(1) hai, zyada se zyada 2 comparisons ke saath.

**Space complexity kya hai?** O(1): 2 numbers aur ek word.

**Dilchasp observations.**

- Is rule ka ulta, "Ravi aaj kaam karte hain", `d != 6 && d != 7 && h == 0` hai. Ye De Morgan ka niyam hai: OR ka NOT, NOTs ka AND ban jaata hai.
- `d >= 6 || h == 1` bhi sahi hai aur isme ek comparison kam hai. Ye sirf isliye chalta hai kyunki 7 sabse bada din hai.
- 3 hisson ka order jawab nahi badalta. Wo sirf ye badalta hai ki kaunse comparisons skip hote hain.

**Aam galtiyan.**

- `||` ki jagah `&&`, jo ek saath har wajah maangta hai.
- `d == 6 || 7`, jo C++ me hamesha true hai aur Java me error.
- `d > 6`, jo Saturday bhool jaata hai.
- Weekend check karna aur holiday flag bhool jaana.

> **Note:** OR rule ke liye har hisse ka akele ek input test karo: saadha Saturday, saadha Sunday, weekday holiday. Phir ek input test karo jisme har hissa false ho. Har hissa akele jawab ko `OFF` bana sakna chahiye.

**Related problems.** `exam-entry-both-docs` AND wala jodidaar hai: wahan dono hisse sach hone chahiye. `vowel-or-consonant` `||` se 5 comparisons jodta hai, har vowel ke liye ek.

**Interview follow-up.** School exam days jodta hai: exam day par flag `e` 1 hai, aur tab van **chalni hi** chahiye, Saturday ko bhi. Rule kaise badlega? Ab ye `(d == 6 || d == 7 || h == 1) && e == 0` hai. Brackets zaroori hain. Unke bina `&&` sirf `h == 1` se judta, kyunki `&&` `||` se pehle hota hai.

**"Koi ek wajah" ka matlab `||` hai, aur har hissa poora comparison hona chahiye.**
