## Samasya

**3 side lengths `a b c`, har ek 1 se 2000000000 tak. Agar ye triangle nahi bana sakte to `INVALID` chhapo. Warna `EQUILATERAL`, `ISOSCELES` ya `SCALENE` chhapo.**

```text
Input:  7 7 10
Output: ISOSCELES
```

Is problem ke 4 jawab hain, aur har input ke liye unme se bilkul 1 sahi hai. Yahi else-if ladder ki shakal hai: program upar se rungs poochhta hai aur pehle true rung par ruk jaata hai. Mushkil koi ek check nahi hai. Mushkil hai rungs ka **order**, kyunki kuch jawab doosre jawabon ke andar chhupe hote hain.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `a b c`. Starter ne unhe pehle se `long long` variables (Java me `long`) me padh liya hai.

- Kya koi side 0 ho sakti hai? **Nahi.** Har side kam se kam 1 hai.
- Kya side hamesha `int` me aati hai? **Haan**, 2000000000 `int` me fit hota hai. Par 2 sides ka **sum** 4000000000 ho sakta hai, aur wo fit nahi hota. Isliye sums ko 64 bits chahiye.
- Kya sides seedhi line me let sakti hain? **Haan.** `1 2 3` me 1 + 2, 3 ke barabar hai. Ye seedhi line hai, triangle nahi, isliye `INVALID` hai.
- Kya sides sorted order me aati hain? **Nahi.** Sabse lambi side `a`, `b` ya `c` koi bhi ho sakti hai.

**Output.** Capital letters me ek shabd: `INVALID`, `EQUILATERAL`, `ISOSCELES` ya `SCALENE`.

**Process.** Pehle poochho ki triangle banta hai ya nahi. Uske baad hi poochho ki kitni sides barabar hain.

> **Note:** Equilateral triangle me bhi 2 sides barabar hoti hain. Isliye "2 sides barabar hain" `EQUILATERAL` aur `ISOSCELES` dono ke liye true hai. Jab ek rule doosre ke andar ho, to ladder me pehle tang (narrow) rule aana chahiye.

## Hal tak pahuncho

Chalo kuch triangles ka naam haath se rakhte hain, jaise Agastya ki quiz app ko rakhna chahiye.

**Udaharan 1:** `7 7 10` → `ISOSCELES`

Kyun ye example? Ye pehla sample hai. 7 + 7 = 14, 10 se zyada hai, isliye sides triangle banati hain. 2 sides barabar hain aur teesri nahi.

**Udaharan 2:** `2 2 5` → `INVALID`

Kyun ye example? Ye doosra sample hai. 2 + 2 = 4, 5 se kam hai, isliye 2 chhoti sides mil hi nahi sakti. Isme bhi 2 barabar sides hain, isliye jo ladder pehle barabar sides poochhti hai wo yahan `ISOSCELES` kehti hai.

**Udaharan 3:** `5 5 5` → `EQUILATERAL`

Kyun ye example? Saari 3 sides barabar hain, isliye `a == b || b == c || a == c` bhi true hai. Agar `ISOSCELES` wala rung pehle aaye, to wo ye jawab chura leta hai.

**Udaharan 4:** `4 7 7` → `ISOSCELES`

Kyun ye example? Barabar wali jodi `b` aur `c` hai, `a` aur `b` nahi. Jo code sirf `a == b` check karta hai wo `SCALENE` kehta hai.

**Observations.**

- Triangle rule ke 3 hisse hain jo `&&` se jude hain: `a + b > c`, `a + c > b` aur `b + c > a`. Har hissa 1 side ke bahut lambe hone se bachata hai.
- Rule me `>` hai, `>=` nahi. Jab 2 sides ka jod bilkul teesri ke barabar ho, to jawab `INVALID` hai.
- "Teeno barabar" hai `a == b && b == c`. "Kam se kam 2 barabar" hai `a == b || b == c || a == c`.
- Agar 3 me se koi jodi barabar nahi, to saari 3 sides alag hain, isliye aakhri `else` `SCALENE` hai.

### Brute force

Pehle 3 sides ko sort karo. Phir sirf 2 chhoti sides ko sabse lambi se aage nikalna hai. Uske baad gino ki kitni alag lengths hain:

```text
READ a, b, c
sort them so that s1 <= s2 <= s3
IF s1 + s2 <= s3: PRINT "INVALID"
ELSE:
    k ← number of different values among s1, s2, s3
    IF k == 1: PRINT "EQUILATERAL"
    ELSE IF k == 2: PRINT "ISOSCELES"
    ELSE: PRINT "SCALENE"
```

Ye sahi hai, aur Python me `sorted` aur `set` se chhota bhi hai. Par sorting aur sets humne abhi nahi seekhe, aur C me sort tumhe khud likhna padega. Seedhi ladder ko sirf comparisons chahiye.

### Optimal

```text
READ a, b, c                      (64-bit)
valid ← a + b > c AND a + c > b AND b + c > a
IF NOT valid:                     ans ← "INVALID"
ELSE IF a == b AND b == c:        ans ← "EQUILATERAL"
ELSE IF a == b OR b == c OR a == c: ans ← "ISOSCELES"
ELSE:                             ans ← "SCALENE"
PRINT ans
```

Har rung maan sakta hai ki uske upar ka har rung false tha. Jab hum `ISOSCELES` wale rung par pahunchte hain, hum pehle se jaante hain ki sides triangle banati hain aur saari 3 barabar nahi. Isliye yahan "kam se kam 2 barabar" ka asli matlab hai "bilkul 2 barabar".

**Ek galat mod: `EQUILATERAL` se pehle `ISOSCELES`.** "Kuch barabar" se "sab barabar" ki taraf jaana natural lagta hai. Par tab `5 5 5` `ISOSCELES` wale rung par ruk jaata hai, aur `EQUILATERAL` wala rung kabhi nahi aata.

**Ek aur galat mod: validity aakhir me.** Kuch code pehle shape ka naam rakhta hai aur triangle rule end me check karta hai. Tab `1 1 5` `ISOSCELES` chhapta hai, par 1 aur 1 wali sides 5 ke paar kabhi nahi pahunch sakti.

**Teesra galat mod: `int` sides.** Har side `int` me fit hoti hai, isliye `int` theek lagta hai. Par `1500000000 + 1500000000` 3000000000 hai, jo 2147483647 se zyada hai. Java me sum ghoom kar negative number ban jaata hai, test `a + b > c` fail hota hai, aur asli triangle `INVALID` chhapta hai.

> **Note:** Ek value `int` me fit ho sakti hai jabki 2 values ka sum nahi. Sirf wo sabse bada number mat dekho jo code padhta hai; wo sabse bada number dekho jo code **banata** hai.

## Code likho

Submit se pehle ye check karo:

- Kya sides C aur C++ me `long long` hain, aur Java me `long`?
- Kya validity wala rung sabse pehle hai, barabar sides ke kisi bhi check se pehle?
- Kya `valid` saare 3 hisson me `>` use karta hai, taaki seedhi line wala triangle `INVALID` ho?
- Kya `EQUILATERAL` `ISOSCELES` se pehle aata hai?
- Kya `ISOSCELES` wala rung saari 3 jodiyan check karta hai: `a == b`, `b == c` aur `a == c`?
- Kya tum 4 shabd bilkul sahi, capital letters me chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `7 7 10`, par dry-run karte hain.

[[visual:triangle-dry-run]]

| Step | a | b | c | valid | ans |
|---|---|---|---|---|---|
| read | 7 | 7 | 10 | – | – |
| valid | 7 | 7 | 10 | true | – |
| rung | 7 | 7 | 10 | true | ISOSCELES |

Phir `ISOSCELES` chhapta hai. `INVALID` wala rung false tha kyunki `valid` true hai. `EQUILATERAL` wala rung false tha kyunki 7, 10 nahi hai. Teesra rung pehla true rung tha, isliye ladder wahin ruk gayi, aur `SCALENE` kabhi poochha hi nahi gaya.

**Time complexity (samay) kya hai?** O(1): zyada se zyada 3 jod aur 6 comparisons, sides kuch bhi hon. Brute force bhi O(1) hai, kyunki wo hamesha bilkul 3 numbers sort karta hai.

**Space complexity kya hai?** O(1): 3 numbers, 1 `bool` aur jawab.

**Dilchasp observations.**

- Equilateral triangle hamesha valid hai: `a + a > a` 1 se upar har `a` ke liye sach hai. Isliye pehle 2 rungs ka order sirf `2 2 5` jaisi isosceles shapes ke liye matter karta hai.
- `INVALID` inputs me bhi barabar sides ho sakti hain. Isiliye "kitni sides barabar hain" ko tab tak rukna chahiye jab tak pata na chale ki triangle exist karta hai.
- Sorting 3 checks ko 1 bana deta hai. Hamari ladder sort chhod deti hai aur badle me 3 chhote checks deti hai.

**Aam galtiyan.**

- `EQUILATERAL` se pehle `ISOSCELES` poochhna.
- Shape ka naam rakhne ke baad triangle rule check karna, ya bilkul na karna.
- Triangle rule me `>=`, jisse `1 2 3` triangle ban jaata hai.
- 2 barabar sides ke liye sirf `a == b` check karna.
- `int` sides, jisse `2000000000 + 2000000000` jaisa sum overflow hota hai.

> **Note:** Har ladder ke liye ek input test karo jo har rung par giray, aur ek input jo bilkul 2 rungs ke beech ke edge par baitha ho. Yahan iska matlab hai `1 2 3` (seedhi line), `5 5 5`, `4 7 7`, `3 4 5` aur `2 2 5`.

**Related problems.** `max-of-three-ternary` bhi 3 numbers ko har jodi me compare karta hai, ternary operator ke saath. `quadratic-roots-kind` 3 jawabon wali ek aur ladder hai jahan edge case, 0 wala discriminant, ko apna alag rung chahiye.

**Interview follow-up.** Ye bhi kaise bataoge ki triangle me right angle hai? Sides sort karo, phir check karo `s1 * s1 + s2 * s2 == s3 * s3`. 2000000000 tak ki sides ke saath squares 4000000000000000000 tak pahunchte hain, jo abhi bhi 64-bit `long long` me fit hota hai, par bas mushkil se.

**Input ko reject karne wala rule sabse pehle rakho, phir sabse tang shape, phir chaudi shapes, aur bache hue ko aakhri `else` pakad le.**
