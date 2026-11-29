## Samasya

**Tanvi ne kul `t` minute padhai ki hai (0 ≤ t ≤ 10^6). `t` me poore ghante, ek space, aur bache hue minute chhapo. Ek ghante me 60 minute hote hain.**

```text
Input:  135
Output: 2 15
```

Ye pehli problem hai jahan `/` aur `%` ek team ki tarah kaam karte hain. Ek poore group deta hai. Doosra batata hai ki un groups ke baad kya bacha.

## Samasya samjho

Bounds aur har number ke matlab se shuru karo.

**Input.** Ek poora number `t`, aapke liye pehle se padha hua. Ye 0 ho sakta hai, aur 1000000 jitna bada bhi.

- Kya ye `int` me fit hota hai? **Haan.** 1000000, 2147483647 se bahut neeche hai.
- Kya `t` 60 se chhota ho sakta hai? **Haan.** Tab 0 poore ghante hote hain.
- Kya `t` bilkul ghanton ka number ho sakta hai, jaise 120? **Haan.** Tab 0 minute bachte hain.

**Output.** Ek line par 2 numbers, beech me ek space: pehle ghante, phir minute. Minute hamesha 0 aur 59 ke beech hone chahiye. Agar aapka program kabhi 60 ya zyada minute chhaape, to wo galat hai.

**Process.** Minutes ko 60 ke dabbon me pack ki gayi mithaiyon ki tarah socho. Bhare hue dabbe ghante hain. Khuli mithaiyan bache minute hain.

> **Note:** Dabbe ka size hi unit hai. Yahan ye 60 hai, kyunki ek ghante me 60 minute hote hain. Hamara number system das-das me ginta hai, isliye galti se 100 use karna aasaan hai. Hamesha poochho, "kitni chhoti units milkar ek badi unit banti hain?"

Har jawab ulta bhi jaancha ja sakta hai. Agar aap `h m` chhaapte ho, to `h * 60 + m` wapas `t` dena chahiye, aur `m` 60 se kam hona chahiye. Dono niyam milkar ek hi jawab tay karte hain.

## Hal tak pahuncho

Chalo kaagaz par kuch cases nikalte hain.

**Udaharan 1:** `135` → `2 15`

Kyun ye example? Ye pehla sample hai. 2 poore ghante 120 minute lete hain, aur 15 bachte hain. Ye normal case hai, dono hisse 0 se upar.

**Udaharan 2:** `45` → `0 45`

Kyun ye example? Ye doosra sample hai. Ek bhi poora ghanta nahi hai. Integer division 45 / 60 = 0.75 ko kaatkar 0 kar deta hai, jo humein chahiye.

**Udaharan 3:** `120` → `2 0`

Kyun ye example? Ye bilkul poore ghante hain. Remainder 0 hai, aur humein `0` phir bhi chhapna hai. Sirf `2` chhapna Wrong Answer hai.

**Udaharan 4:** `100` → `1 40`

Kyun ye example? Ye "100 ka ghanta" wala jaal pakadta hai. 100 minute 1 ghanta nahi hai. Ye 1 ghanta (60 minute) aur 40 aur hai.

**Observations.**

- Ghante `t` ko 60 se bhaag dene ka quotient hain, aur minute remainder.
- Quotient whole numbers par `/` se aata hai. Ye kaatta hai, round nahi karta. 119 / 60 1 hai, 2 nahi.
- Remainder `%` se aata hai. Ye hamesha apne right wale number se chhota hota hai.

### Brute force

Sabse seedha tareeka wahi hai jo ek bachcha minutes ke dher ke saath karta: ek baar me ek ghanta hatao aur gino.

```text
h ← 0
WHILE t ≥ 60:
    t ← t − 60
    h ← h + 1
PRINT h, t
```

Jab loop rukta hai, 60 se kam minute bachte hain, aur wahi minutes ka jawab hai. Ye sahi hai. Par `t = 1000000` ke liye ye 16666 rounds chalta hai, aur isme loop chahiye, jo aapne abhi nahi dekha. Operators yahi kaam ek step me karte hain.

### Optimal

Division jawab deta hai "kitne poore group?" Remainder jawab deta hai "kya bacha?"

```text
READ t
h ← t / 60     (whole-number division)
m ← t % 60     (remainder)
PRINT h, " ", m
```

**Ek galat mod.** "`%` ghante deta hai, `/` minute deta hai." Dono, yaani 2 operators ulte karne par `135` `15 2` chhaapta hai. Judge Wrong Answer kehta hai. Ek jaldi test: minute kabhi 60 ya zyada nahi ho sakte. Agar aapke ghante chhote number jaise dikhein, to operators ulte hain.

**Ek aur galat mod.** `m = t - h`. Ye ghanton ki ginti, 2, ghatata hai, unke andar ke minute, 120, nahi. `135` ke liye ye `2 133` chhaapta hai. Sudhaar hai `m = t - h * 60`, jo `t % 60` jaisi hi value deta hai.

**Teesra galat mod.** `h = t / 100` aur `m = t % 100`. Ye 45 ke liye chalta hai aur 135 par fail hota hai (`1 35`). Ek ghanta 60 minute ka hai. Sirf 60 ya zyada wale `t` tests ise pakadte hain, isiliye samples me 135 hai.

> **Note:** Python me `/` hamesha decimal deta hai: `135 / 60` `2.25` hai. Whole-number division ke liye `//` use karo. JavaScript me bhi `/` decimal deta hai, isliye `Math.trunc(t / 60)` likho.

## Code likho

Kaam 2 lines ka hai. Submit se pehle ye check karo:

- Kya ghante wali line `t / 60` (C, C++, Java) ya `t // 60` (Python) hai?
- Kya minute wali line `t % 60` hai?
- Kya main pehle ghante, phir minute chhaapta hoon?
- Kya beech me bilkul ek space hai, aur `hours` jaise shabd nahi?
- Kya maine `0`, `59`, `60` aur `1439` test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `135` par dry-run karte hain.

[[visual:study-minutes-dry-run]]

| Step | t | h | m | printed |
|---|---|---|---|---|
| read | 135 | – | – | – |
| hours | 135 | 2 | – | – |
| minutes | 135 | 2 | 15 | – |
| print | 135 | 2 | 15 | `2 15` |

Jawab ulta jaancho: 2 × 60 + 15 = 135. Ye `t` se milta hai, aur 15, 60 se kam hai. Ab kaagaz par `1439` try karo. Aapko 23 aur 59 milna chahiye, din ka aakhri minute.

**Time complexity (samay) kya hai?** O(1). Ek division, ek remainder aur ek print, `t` kitna bhi bada ho. Brute force O(t) hai, kyunki uska loop lagbhag t / 60 baar chalta hai.

**Space complexity kya hai?** O(1): 3 boxes, `t`, `h` aur `m`.

**Dilchasp observations.**

- `t == (t / 60) * 60 + t % 60` har non-negative `t` ke liye sach hai. Division aur remainder hamesha aise hi saath fit hote hain.
- Yahi 2 lines har unit badalne par kaam karti hain: seconds se minute (60), din se hafte (7), paise se rupaye (100).
- Sirf number 60 badalne se poori problem badal jaati hai. Isliye ye code ka sabse zaroori number hai.

**Aam galtiyan.**

- `/` aur `%` ko ulta karna.
- 60 ki jagah 100 use karna.
- `t - h * 60` ki jagah `t - h` likhna.
- Python me `/` use karna, jo `2.25` chhaapta hai, `2` nahi.
- Jab minute 0 hon to sirf ek number chhapna.

> **Note:** Submit se pehle apna output ulta jaancho. Badi unit ko uske size se guna karo, bacha hua jodo, aur aapko wapas input milna chahiye.

**Related problems.** `last-digit-and-rest` yahi jodi 60 ki jagah 10 ke saath use karta hai. `seconds-to-hms` ise do baar use karta hai, seconds ko ghante, minute aur seconds me todne ke liye.

**Interview follow-up.** Time ko `2:05` ki tarah, minutes ke 2 digits ke saath, kaise chhapoge? 10 se chhoti har minute value se pehle ek `0` chhapoge. Ek aur: agar `t` negative ho sakta, jaise shuruaat se pehle ka time? C++ aur Java me `-135 / 60` `-2` hai aur `-135 % 60` `-15` hai, isliye pehle tay karna hoga ki jawab kaisa dikhna chahiye.

**Poore ghante `/` se aate hain, bache minute `%` se, aur ghante ka size 60 hai, 100 nahi.**
