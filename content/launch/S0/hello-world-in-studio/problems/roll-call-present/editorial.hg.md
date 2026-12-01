## Samasya

**Bhopal ke Gyan Jyoti School me class tablet attendance lagata hai. Roll number pehle se `r` me padha hua hai. Tablet ko line `Roll <r>: Present` jodni hai.**

```text
Input:  23
Output: Roll 23: Present
```

Number fixed shuruaat `Roll ` aur fixed ant `: Present` ke beech jaata hai.

## Samasya samjho

Ye `token-number-call` jaisa dikhta hai, aur shakal bhi same hai: fixed text, ek number, fixed text. Do cheezein nayi hain. Number ke baad ka nishaan colon hai, jiska apna spacing niyam hai. Aur number bahut bada ho sakta hai, 100000 tak.

> **Note:** Code likhne se pehle bounds padho. Bound batata hai ki variable ko kaunsa type chahiye. Starter `r` ke liye pehle se `int` use karta hai, aur aapko use waisa hi rakhna chahiye.

**Input.** Ek line me ek integer: roll number. Starter ne ise pehle hi `r` naam ke integer variable me padh liya hai.

- Sabse chhota roll number kya hai? **1.**
- Sabse bada kya hai? **100000.** Ye 6 digits hain.
- Kya isme sign ya aage zero ho sakte hain? **Nahi.** Input sirf saade digits hai.

**Output.** Ek line. Ise tukde-tukde dekho:

1. `Roll`, capital `R` ke saath, phir **ek** space.
2. Number `r`, aage koi zero nahi.
3. Number ke turant baad colon `:`, usse pehle koi space nahi.
4. Colon ke baad **ek** space.
5. `Present`, capital `P` ke saath.

**Process.** Kuch nahi. Hum fixed text, number, aur fixed text chhaapte hain.

Solution ki shakal ye hai:

```text
READ r               (already done by the starter)
PRINT "Roll " + r + ": Present"
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `23` → `Roll 23: Present`

Kyun ye example? Ye pehla sample hai. Ye `Roll` ke baad space, number se chipka colon, aur colon ke baad space dikhata hai.

**Udaharan 2:** `1` → `Roll 1: Present`

Kyun ye example? Ye sabse chhota roll number hai. Line sabse chhoti hoti hai: 15 characters.

**Udaharan 3:** `1000` → `Roll 1000: Present`

Kyun ye example? Ye zero par khatam hota hai. Ye asli digits hain aur rehne chahiye.

**Udaharan 4:** `100000` → `Roll 100000: Present`

Kyun ye example? Ye sabse bada roll number hai. Ye C, C++ ya Java ke `short` ke liye bahut bada hai, isliye ye galat type pakadta hai.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Output ki lambai `r` ke digits ki ginti plus 14 hai.
- Colon English likhaai ke comma jaisa hai: ye apne pehle wale shabd se chipakta hai, aur uske baad ek space aata hai.
- `r` ka type maayne rakhta hai, chahe hum koi maths na karein. Variable ko har allowed value rakhni aani chahiye.

### Brute force

Sabse seedha tareeka hai har chhote tukde ko apne print call se, kram me chhapna: `Roll`, ek space, number, colon, ek space, `Present`, aur line ka ant.

```text
WRITE "Roll"
WRITE " "
WRITE r
WRITE ":"
WRITE " "
WRITE "Present"
WRITE NEWLINE
```

Ye sahi hai, aur isme har space dikhta hai. Par output ki ek line ke liye ye 7 line hai. Itne tukdon me ek space kho dena ya ek extra jod dena aasaan hai.

### Optimal

Teen asli tukde, `Roll `, number aur `: Present`, jodo aur ek print se chhapo. Python me `"Roll " + str(r) + ": Present"` use karo. Java me `+` `r` ko text bana deta hai. C me `printf("Roll %d: Present\n", r)` use karo. C++ me `<<` ke saath `cout`, ya `to_string(r)` use karo.

```text
line ← "Roll " + r + ": Present"
PRINT line
```

**Ek galat raasta.** C beginner sochta hai, "Roll number chhote hain, to `short` kaafi hai." `short` sirf 32767 tak ke number rakhta hai. Roll number 100000 usme nahi aata. Value ghoom jaati hai, aur program `Roll -31072: Present` chhaapta hai. Jo beginner sirf 23 jaise chhote number se test karta hai, use ye kabhi nahi dikhta. Doosra sample, 40817, `short` ke liye pehle hi bahut bada hai, aur wo fail hota hai. **Seekh: type statement ke bound se chuno, andaaze se nahi.** C, C++ aur Java me `int` 2147483647 tak rakhta hai, jo yahan kaafi hai.

**Ek aur galat raasta.** Java me beginner `"Roll" + r + ": Present"` likhta hai. `+` text ko bina kisi space ke jodta hai, isliye output `Roll23: Present` aata hai. Java aapke liye kabhi space nahi jodta. Space text ke andar hona chahiye: `"Roll "`.

**Ek aur.** Colon ke baad space ke bina `":Present"` likhne se `Roll 23:Present` banta hai. Line ke beech ek space kam hai, isliye judge Wrong Answer kehta hai.

## Code likho

Agar examples aur pseudocode saaf hain, to code chhota hai. Submit se pehle ye check karo:

- Kya C, C++ aur Java me `r` ek `int` hai (`short` nahi)?
- Kya `Roll` aur number ke beech ek space hai?
- Kya colon number se chipka hai, aur uske baad ek space hai?
- Kya maine `Present` capital `P` ke saath copy kiya?
- Kya maine variable `r` use kiya, sample ka 23 nahi?

[[code-tabs]]

> **Note:** Judge line ke ant ke spaces ignore karta hai, par beech ke kabhi nahi. `Roll 23:Present` aur `Roll23: Present` dono Wrong Answer hain.

## Jaancho aur seekho

Chalo sample `23` par code ka dry run karte hain.

[[visual:roll-dry-run]]

| Kadam | r | line | chhapa |
|---|---|---|---|
| read | `23` | – | – |
| build | `23` | `Roll 23: Present` | – |
| print | `23` | `Roll 23: Present` | `Roll 23: Present` |

**Time complexity (samay) kya hai?** O(1). Number me zyada se zyada 6 digits hain aur fixed text kabhi nahi badalta.

**Space complexity kya hai?** O(1). Judi hui line me zyada se zyada 20 characters hain.

**Dilchasp observations.**

- Doosra sample, 40817, pehle hi `short` ko tod deta hai. Samples aapki madad ke liye chune jaate hain, isliye unhe chalao.
- Type ek vaada hai ki variable kaun si values rakh sakta hai. Yahan bound 100000 faisla karta hai.
- Har language text aur number jodne ka apna tareeka rakhti hai, par output sabhi 5 me same hona chahiye.

**Aam galtiyan.**

- `r` ke liye `short`, jisse bade roll number negative ho jaate hain.
- `Roll` ke baad space nahi, kyunki Java ya JavaScript me `+` space nahi jodta.
- Colon ke baad space nahi, ya usse pehle space.
- `present` me chhota `p`.

**Related sawaal.** `token-number-call` se milao, jahan comma number se chipakta hai. Phir `exam-hall-ticket` try karo, jo ek se zyada values se lambi line banata hai.

**Interview follow-up.** Agar roll number 10000000000 tak jaayein to? Ye 2147483647 se zyada hai, isliye `int` chhota hai. C aur C++ me `long long` aur Java me `long` use karoge. Python ka `int` khud badhta hai.

> **Note:** Aadat banao: input ke har number ke liye uski sabse badi value dekho aur bolo kaunsa type use rakhega. Isme 5 second lagte hain aur ye aapko un wrong answers se bachata hai jo sirf bade tests par dikhte hain.

**Bound padho, type chuno, aur colon ke aas-paas ka har space copy karo.**
