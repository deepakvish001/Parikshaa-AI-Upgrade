## Samasya

**Ek saree `p` rupaye ki hai aur buyer `q` sarees order karta hai. Dukaan `d` percent off deti hai, neeche poore rupayon tak round karke. `p × q − p × q × d / 100` chhapo. Bill 10^12 tak ja sakta hai, isliye har step ko 64-bit box chahiye, aur `×` aur `/` ka order maayne rakhta hai.**

```text
Input:  800000 5000 15
Output: 3400000000
```

Is problem me 2 jaal hain. Ek numbers ka size hai. Doosra steps ka order.

## Samasya samjho

Bounds padho aur wo sabse badi value dhoondho jo program banayega.

**Input.** Ek line me 3 poore numbers: keemat `p`, ginti `q` aur discount percent `d`. Starter ne inhe pehle hi `long long` (C, C++) ya `long` (Java) me padh liya hai.

- Keemat aur ginti har ek zyada se zyada 10^6 hain. Har ek aaraam se `int` me fit hota hai.
- Bill `p × q` zyada se zyada 10^6 × 10^6 = 10^12 hai. Ye `int` limit 2147483647 ka lagbhag 500 guna hai.
- Beech ki value `p × q × d` zyada se zyada 10^12 × 100 = 10^14 hai. `long long` / `long` lagbhag 9·10^18 tak rakhta hai, isliye ye safe hai.
- Kya `d` 0 ho sakta hai? **Haan:** koi discount nahi, poora bill do. Kya `d` 100 ho sakta hai? **Haan:** sab muft, 0 do.

**Output.** Ek line me ek poora number: pay karne wali rakam.

**Process.** 3 chhote steps: bill banao, discount banao, use ghatao.

> **Note:** Yahan "neeche round" ka matlab hai ki dukaan kabhi rupaye ka hissa nahi deti. Agar discount 41.79 rupaye banta hai, to buyer ko 41 rupaye off milte hain. C, C++ aur Java me poore-number division ye khud karta hai. Python me `//` use karo.

Order kyun maayne rakhta hai? Poore-number division point ke baad wala hissa **usi pal** phenk deta hai. Agar aap jaldi divide karte ho, to bada tukda phenkte ho, aur uske baad ka multiply nuksaan aur bada kar deta hai. Agar aakhir me divide karte ho, to sirf 1 rupaye se neeche ka aakhri hissa phenkte ho, jo bilkul wahi hai jo dukaan chahti hai.

## Hal tak pahuncho

Chalo kuch orders haath se nikaalte hain. Har ek ke liye 2 sawaal poocho: bill kitna bada hai, aur kya bill 100 ka multiple hai?

**Udaharan 1:** `250 12 10` → `2700`

Kyun ye example? Ye pehla sample hai. Bill 3000, 100 ka multiple hai, isliye discount 300 me koi rounding nahi. Ye basic steps jaanchta hai.

**Udaharan 2:** `800000 5000 15` → `3400000000`

Kyun ye example? Ye doosra sample hai. Bill 4000000000 `int` me fit nahi hota. `int` program yahan wrap hota hai aur bekaar number chhaapta hai.

**Udaharan 3:** `99 1 50` → `50`

Kyun ye example? Bill 99 hai, 100 se kam. Aadha off 49.5 hai, neeche round karke 49, isliye buyer 50 deta hai. Agar pehle 100 se divide karo, to 99 / 100 = 0, discount gayab, aur buyer 99 deta hai.

**Udaharan 4:** `1 1 99` → `1`

Kyun ye example? Bill 1 rupaya hai aur discount 0.99 rupaya. Neeche round karke 0, isliye buyer ab bhi 1 deta hai. Ye dikhata hai ki neeche round karne se discount gayab ho sakta hai, aur ye sahi hai.

**Observations.**

- Dono samples ke bill 100 ke multiple hain. Isliye samples "pehle divide" aur "aakhir me divide" me fark nahi bata sakte. Sirf hidden tests bata sakte hain.
- Jawab kabhi negative nahi hota, aur kabhi bill se zyada nahi hota.
- JavaScript me `Number` 2^53 − 1, lagbhag 9·10^15, tak exact hai. Beech ki value 10^14 usse neeche hai, isliye dhyaan se divide karo to saada `Number` chal jaata hai.

### Brute force

Ek doosra, alag tareeka: socho buyer kya deta hai, dukaan kya ghatati hai wo nahi. Buyer bill ka `(100 − d)` percent deta hai.

```text
part ← p × q × (100 − d)       (the pay, times 100)
pay  ← part / 100, rounded UP
PRINT pay
```

**Upar** round kyun? Dukaan discount neeche round karti hai, isliye rupaye ka koi bhi hissa bill ke saath rehta hai. Wo hissa buyer ki rakam me judta hai. `99 1 50` ke liye: part = 99 × 50 = 4950, aur 4950 / 100 = 49.5, upar round karke 50. Match karta hai. Ye achha checker hai, par upar round karna ek aur idea hai jise sahi karna padta hai, isliye ye pehla likhne wala code nahi.

### Optimal

Dukaan ke apne steps follow karo, 64-bit box me:

```text
READ p, q, d                   (already in long long / long)
bill     ← p × q
discount ← bill × d / 100      (multiply first, divide last)
pay      ← bill − discount
PRINT pay
```

**Ek galat mod.** "Percent ka matlab 100 se divide, to main `bill / 100 * d` likhunga." Kaagaz par ye ek jaisa dikhta hai. Par `99 1 50` par `99 / 100` pehle hi 0 hai, aur 0 × 50 = 0. Buyer ko koi discount nahi milta aur wo 99 deta hai. `12345 7 37` par bill 86415 hai, aur `86415 / 100` sirf 864 rakhta hai, isliye discount 31973 ki jagah 31968 aata hai.

**Ek aur galat mod.** "Har input `int` me fit hota hai, aur maine bill bade box me rakha, to main safe hoon": `int p, q;` aur `long long bill = p * q;`. Multiply pehle hota hai, `int` me, aur wrap ho jaata hai. Uske baad hi toota hua value bade box me copy hota hai. Left ka type right ke kaam ko nahi bachaata.

> **Note:** Cast operation se pehle karo, baad me nahi. Agar inputs `int` hote, to fix C++ me `1LL * p * q` ya Java me `(long) p * q` hai. Yahan starter seedha `long long` / `long` me padh kar ye problem taal deta hai.

## Code likho

Code me kaam ki 3 lines hain. Submit se pehle ye check karo:

- Kya `bill`, `discount` aur `pay` sab `long long` (C, C++) ya `long` (Java) hain?
- Kya discount `bill * d / 100` hai, multiply pehle?
- C me kya main `%lld` se chhaapta hoon?
- Python me kya maine `//` use kiya? JavaScript me kya 10^14 tak ke numbers ke liye division exact hai?
- Kya maine sirf number chhapa?
- Kya maine `99 1 50`, `1 1 100` aur `1000000 1000000 1` test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `250 12 10` par dry-run karte hain.

[[visual:saree-bill-dry-run]]

| Step | p | q | d | bill | discount | pay |
|---|---|---|---|---|---|---|
| read | 250 | 12 | 10 | – | – | – |
| bill | 250 | 12 | 10 | 3000 | – | – |
| discount | 250 | 12 | 10 | 3000 | 300 | – |
| pay | 250 | 12 | 10 | 3000 | 300 | 2700 |

Ab yahi kaagaz par `99 1 50` ke saath karo. Discount wali row 4950 / 100 = 49 dikhati hai, aur pay wali row 50. `bill / 100 * d` ke saath discount wali row 0 dikhati. Wahi ek row bug hai.

**Time complexity (samay) kya hai?** O(1). 2 multiply, 1 division, 1 subtraction aur 1 print.

**Space complexity kya hai?** O(1): 6 boxes.

**Dilchasp observations.**

- `bill * d / 100` aur `bill / 100 * d` sirf tab barabar hain jab bill 100 ka multiple ho. Isiliye gol keemat wale dukaan ke examples bug chhupa lete hain.
- Program ka sabse bada number na jawab hai na bill. Wo `bill × d` hai, 10^14 tak. Box uske hisaab se chuno.
- `d = 0` par discount 0 hai, aur `d = 100` par poora bill. Dono kinare bina kisi special case ke chalte hain.

**Aam galtiyan.**

- `int` bill, ya `int` inputs ke saath `long long bill = p * q;`.
- `d` se multiply karne se pehle 100 se divide karna.
- `double` use karna: `bill * 0.15` 599999999.99999 jaisa aa sakta hai aur galat rupaye par round ho sakta hai.
- C me `%lld` ki jagah `%d`.

> **Note:** Poore numbers ke saath percent aur ratio ke kaam me safe aadat ye hai: pehle sab multiply karo, ek baar divide karo, aakhir me. Phir check karo ki multiply ki hui value ab bhi 64 bits me fit hoti hai.

**Related problems.** `average-of-two-big` me beech ka step jawab se bada hai. `field-area-64bit` 2 `int` sides ko multiply karta hai aur use sahi jagah cast chahiye.

**Interview follow-up.** Agar keemat aur ginti har ek 10^9 tak ho sakti? Tab bill 10^18 tak hai, aur `bill × d` 10^20 tak, jo 64 bits me fit nahi hota. Aap bill ko tod sakte ho: `bill / 100 * d + bill % 100 * d / 100`. Pehla hissa exact hai, aur doosra hissa 100 rupaye se neeche ka bacha hua sambhalta hai. Ye bina wo bahut badi beech ki value banaye wahi jawab deta hai.

**Pehle multiply, aakhir me divide, aur box sabse badi beech ki value ke hisaab se chuno: yahan wo `bill × d` hai, bill nahi.**
