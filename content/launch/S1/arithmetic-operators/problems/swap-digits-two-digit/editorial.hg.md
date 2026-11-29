## Samasya

**Route number `n` me theek 2 digits hain. Wo number chhapo jo 2 digits ki jagah badalne par banta hai. Jawab ek poora number hai, isliye `40` ban jaata hai `4`, `04` nahi.**

```text
Input:  47
Output: 74
```

Ye pehli baar hai jab hum ek number ko todte hain aur uske tukdon se naya number banate hain. Ye 2 auzaar lesson wali jodi hain: `/` aur `%`.

## Samasya samjho

**Input.** Ek poora number `n`, 10 se 99 tak. Starter ne ise pehle hi `int` me padh liya hai.

- Kya `n` me hamesha 2 digits hain? **Haan.** Ye kabhi 10 se neeche ya 99 se upar nahi jaata. To hamesha ek tens digit (1 se 9) aur ek ones digit (0 se 9) hota hai.
- Kya ones digit 0 ho sakta hai? **Haan**, 10, 20, ..., 90 ke liye. Yahi tricky cases hain, kyunki swap ke baad 0 aage aa jaata hai.
- Kya overflow ka khatra hai? Nahi. Jawab zyada se zyada 99 hai.

**Output.** Ek poora number, normal tareeke se chhapa hua. Number kabhi 0 se shuru nahi hota, isliye `40` ka swap `4` chhapta hai.

**Process.** `n` ko uske 2 digits me todo, phir unhe ulte order me wapas jodo.

> **Note:** "`n` ke digits" kahin store nahi hote. `int` sirf ek value rakhta hai. Digits hum arithmetic se nikaalte hain: `n / 10` aakhri digit hata deta hai, aur `n % 10` sirf aakhri digit rakhta hai.

Socho ki 2-digit number asal me kya hai. 47 ka matlab 4 tens aur 7 ones: 47 = 4 × 10 + 7. Ye lesson ka niyam a = b × (a / b) + (a % b) hai, b = 10 ke saath. To tens digit `n / 10` hai aur ones digit `n % 10`.

## Hal tak pahuncho

Chalo kuch numbers haath se try karte hain.

**Udaharan 1:** `47` → `74`

Kyun ye example? Ye pehla sample hai, aur ek seedha case. 47 / 10 = 4 aur 47 % 10 = 7. Ulte number me 7 tens aur 4 ones hain: 7 × 10 + 4 = 74.

**Udaharan 2:** `40` → `4`

Kyun ye example? Ye doosra sample hai, aur wahi wajah jisse ye problem trivial nahi hai. 40 / 10 = 4 aur 40 % 10 = 0. Ulta number 0 × 10 + 4 = 4 hai. Agar aap 2 digits ek ke baad ek chhapte ho, to `04` aata hai, aur wo Wrong Answer hai.

**Udaharan 3:** `55` → `55`

Kyun ye example? Jab dono digits same hon, to swap kuch nahi badalta. Jo galat program `n` ko bina badle chhaapta hai, wo bhi ye test pass kar lega, isliye ye akela test kuch sabit nahi karta. Achhe test sets me dono tarah ke case hote hain.

**Udaharan 4:** `19` → `91`

Kyun ye example? Jawab `n` se bahut door hai: chhota digit aur bada digit jagah badalte hain. Ye us program ko pakadta hai jo galat tukda jodta hai, jaise `n % 10 * 10 + n` (jo yahan 109 deta hai).

**Observations.**

- Har 2-digit number `tens × 10 + ones` hai. Swap ka matlab bas `ones × 10 + tens`.
- Jab ones digit 0 ho, to jawab me sirf 1 digit hota hai: 10 → 1, 20 → 2, 90 → 9.
- Sabse chhota jawab 1 hai (10 se) aur sabse bada 99 (99 se).

### Brute force

Number ko text ki tarah dekho, jaise kaagaz par karte. 2 characters ulte order me likho, phir text ko wapas number ki tarah padho:

```text
READ n as text, for example "40"
reversed ← second character + first character   ("04")
PRINT reversed as a number                      (4)
```

`"04"` ko number banane se aage ka 0 hat jaata hai. Ye achha checker hai, aur Python me chhota bhi hai. Par isme text tools chahiye jo aapne abhi nahi dekhe, aur ye digit wali trick nahi sikhata jo aage ke chapters baar-baar use karte hain.

### Optimal

`/` aur `%` se todo, phir banao:

```text
READ n
tens ← n / 10
ones ← n % 10
PRINT ones × 10 + tens
```

Kyunki hum ek **number** banate hain, aage ka 0 kabhi dikhta hi nahi. 0 × 10 + 4 bas 4 hai.

**Ek galat mod.** "Main ones digit chhapunga, phir tens digit." C me ye `printf("%d%d", n % 10, n / 10);` hai. 47 ke liye ye `74` chhaapta hai, aur perfect dikhta hai. 40 ke liye ye `04` chhaapta hai. Judge text compare karta hai, aur `04`, `4` nahi hai.

**Ek aur galat mod.** Kaunsa operator kaunsa digit deta hai, ye ulat dena: `tens = n % 10` aur `ones = n / 10`. Tab `ones * 10 + tens` asli number dobara bana deta hai, aur program 47 ke liye 47 chhaapta hai. Yaad rakho: `%` **aakhri** digit rakhta hai, `/` **aage** wala.

> **Note:** Yahan precedence madad karta hai. `n % 10 * 10 + n / 10` ko brackets nahi chahiye. `%`, `*` aur `/` sab `+` se pehle aate hain, isliye `n % 10 * 10` (left se right) aur `n / 10` pehle nikalte hain, aur `+` aakhir me aata hai. Phir bhi alag variables `tens` aur `ones` code ko padhne aur jaanchne me aasaan banate hain.

## Code likho

Kaam 3 chhoti lines ka hai. Submit se pehle ye check karo:

- Kya `tens` barabar `n / 10` hai aur `ones` barabar `n % 10`, ulta nahi?
- Kya main `ones * 10 + tens` ek number ki tarah chhaap raha hoon, 2 digits agal-bagal nahi?
- Kya maine `40` test kiya, jahan jawab `4` hai?
- JavaScript me kya maine `Math.floor(n / 10)` use kiya? JS ka `/` fraction rakhta hai, isliye wahan 47 / 10 = 4.7 hai.
- Kya main sirf number chhaap raha hoon, bina label ke?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `47` par dry-run karte hain.

[[visual:route-swap-dry-run]]

| Step | n | tens | ones | swapped | printed |
|---|---|---|---|---|---|
| read | 47 | – | – | – | – |
| tens | 47 | 4 | – | – | – |
| ones | 47 | 4 | 7 | – | – |
| build | 47 | 4 | 7 | 74 | – |
| print | 47 | 4 | 7 | 74 | `74` |

Ab kaagaz par `40` ke liye yahi karo. tens = 4, ones = 0, swapped = 0 × 10 + 4 = 4. "Digits as text" wale program se sirf aakhri 2 cells alag hain, aur wahi poora bug hai.

**Time complexity (samay) kya hai?** O(1). Ek bhaag, ek remainder, ek guna aur ek jod.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- `n` aur uske swap me hamesha 9 ke multiple ka fark hota hai. 47 aur 74 me fark 27 = 3 × 9 hai. Aisa isliye kyunki (10a + b) − (10b + a) = 9 × (a − b).
- Do baar swap karne se `n` wapas milta hai, siwaay jab ones digit 0 tha: 40 → 4, aur 4 ab 2-digit number nahi hai.
- Yahi `/ 10` aur `% 10` steps, baar-baar use karke, kisi bhi lambai ke number ko tod denge.

**Aam galtiyan.**

- Digits agal-bagal chhapna, jo `04` dikhata hai.
- `/` aur `%` ko ulat dena.
- Tens wale hisse par `/ 10` bhool jaana: `n % 10 * 10 + n`.
- JavaScript me `Math.floor` ke bina `n / 10` use karna.

> **Note:** Jab bhi problem kahe "number ki tarah chhapo", wo case test karo jahan 0 aage aa jaata hai. Wahin text-style jawab toot-te hain.

**Related problems.** `reverse-three-digit` 3-digit number ulta karta hai, isliye use beech wala digit `n / 10 % 10` bhi chahiye. `four-digit-sum-and-reverse` 4 digits tak jaata hai aur digits jodta bhi hai.

**Interview follow-up.** Agar `n` 1 se 99 tak ho sakta, yaani 7 jaisa 1-digit number bhi allowed ho? Hamare code me tens = 0 aur ones = 7, isliye jawab 70 hai. Kya story yahi chahti hai? Code se pehle "sabse chhote input par kya hoga?" poochhna ek aadat hai jo interviewers dhoondte hain.

**Number ko `/ 10` aur `% 10` se todo, aur naya number `* 10 +` se banao, taaki aage ka 0 apne aap gayab ho jaaye.**
