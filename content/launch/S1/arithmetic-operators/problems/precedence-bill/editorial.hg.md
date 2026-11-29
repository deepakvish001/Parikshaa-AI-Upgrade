## Samasya

**Ek item `p` rupaye ka hai, parent uske `q` piece leta hai, aur dukaan `d` percent kam karti hai. Discount poore rupayon tak kaata jaata hai. Dene wali rakam chhapo: `p × q` minus `p × q × d / 100`.**

```text
Input:  45 7 15
Output: 268
```

Formula aapko diya gaya hai. Yahan seekh wo **order** hai jisme computer ise nikaalta hai. Poore numbers ke saath, wahi maths alag order me likhne par alag bill deta hai.

## Samasya samjho

**Input.** Ek line me 3 poore numbers. Starter ne inhe pehle hi `int` variables me padh liya hai.

- `p` ek item ka daam hai, 1 se 10^4 rupaye tak.
- `q` kitne items, 1 se 100 tak.
- `d` discount percent me hai, 0 se 100 tak. `d` 0 ka matlab koi discount nahi, aur 100 ka matlab items free hain.

**Numbers kitne bade ho sakte hain?** Poora daam `p × q` zyada se zyada 10^4 × 100 = 10^6 hai. Sabse bada product jo hum banate hain wo `p × q × d` hai, zyada se zyada 10^6 × 100 = 10^8. Sabse bada `int` 2147483647 hai, lagbhag 2 × 10^9, isliye `int` har jagah safe hai.

**Output.** Ek poora number: dene wali rakam.

**Process.** 3 steps, isi order me: poora daam, discount, dene wali rakam.

> **Note:** "Poore rupayon tak kaatna" bilkul wahi hai jo `/` poore numbers ke saath karta hai. 4725 / 100 = 47 hai, 47.25 nahi aur 48 bhi nahi. To statement integer division maang raha hai, ek baar, discount par.

Asli shabd hai **ek baar**. Agar computer kaam ke beech me kaat-ta hai, to khoya hua hissa baad me bada ho sakta hai.

## Hal tak pahuncho

Chalo kuch bill haath se nikaalte hain, jaise dukaan ka computer karta hai.

**Udaharan 1:** `120 5 10` → `540`

Kyun ye example? Ye pehla sample hai, aur saaf-suthra. Poora daam 120 × 5 = 600. Discount 600 × 10 / 100 = 6000 / 100 = 60. Rakam 600 − 60 = 540. Kuch nahi kat-ta, isliye lagbhag koi bhi order 540 deta hai. Isiliye aisa sample aapko dhokha de sakta hai.

**Udaharan 2:** `45 7 15` → `268`

Kyun ye example? Ye doosra sample hai, aur yahan kaat maayne rakhta hai. Poora daam 45 × 7 = 315. Discount 315 × 15 = 4725, phir 4725 / 100 = 47 (0.25 kat gaya). Rakam 315 − 47 = 268.

**Udaharan 3:** `99 1 50` → `50`

Kyun ye example? Ye dikhata hai ki pehle bhaag dene se kya hota hai. Sahi tareeka: 99 × 50 = 4950, 4950 / 100 = 49, rakam 99 − 49 = 50. Galat tareeka, `99 / 100 * 50`, 99 / 100 = 0 se shuru hota hai, isliye discount 0 aur bill 99. Poora discount gayab ho gaya.

**Udaharan 4:** `7 3 50` → `11`

Kyun ye example? Poora daam 21, discount 21 × 50 / 100 = 1050 / 100 = 10, rakam 11. Agar aap iske badle dene wali rakam kaatte, to 21 × 50 / 100 bhi 10 deta, aur aap 10 chhaapte. Statement kehta hai ki **discount** kat-ta hai, isliye parent 11 deta hai.

**Observations.**

- `*` aur `/` ek hi level par hain, isliye left se right chalte hain. `total * d / 100` ka matlab `(total * d) / 100`: pehle guna, phir bhaag. Hume yahi chahiye.
- `total / 100 * d` ka matlab `(total / 100) * d`. Kaat pehle hota hai, aur phir `* d` nuksaan ko 100 guna tak bada kar deta hai.
- Brackets order badalte hain. `total * (d / 100)` pehle `d / 100` nikaalta hai, aur wo 100 se chhote har `d` ke liye 0 hai.

### Brute force

Discount sabse dheeme, sabse seedhe tareeke se nikaalo. "`total × d / 100` me kitne poore rupaye aate hain?" wahi sawaal hai jo "`total × d` me se kitni baar 100 ghata sakta hoon?":

```text
total ← p × q
left ← total × d
discount ← 0
WHILE left ≥ 100:
    left ← left − 100
    discount ← discount + 1
PRINT total − discount
```

Ye kabhi bhaag deta hi nahi, isliye jaldi bhaag bhi nahi de sakta. Ye achha checker hai. Par isme loop chahiye, aur ye 10^6 tak steps le sakta hai, jabki ek `/` wahi kaam 1 step me karta hai.

### Optimal

Statement ko order me follow karo, `d / 100` ke aas-paas brackets ke bina:

```text
READ p, q, d
total ← p × q
discount ← total × d / 100      (multiply first, then divide)
pay ← total − discount
PRINT pay
```

**Ek galat mod.** "Percent ek fraction hai, to main pehle `d / 100` likhunga." Code me ye `total * (d / 100)` hai. `45 7 15` ke liye `15 / 100` 0 hai, discount 0 hai, aur program 315 chhaapta hai. Kaagaz par `d / 100` 0.15 hai, par poore numbers ke saath wo 0 hai.

**Ek aur galat mod.** "Main pehle bill chhota kar deta hoon: `total / 100 * d`." `45 7 15` ke liye 315 / 100 = 3, aur 3 × 15 = 45, isliye program 315 − 45 = 270 chhaapta hai. Sahi discount 47 tha. Kaat guna se pehle hua, aur guna ne galti badha di.

> **Note:** Lesson ka niyam ek line me: jab poore number ka percentage chahiye, to **bhaag se pehle guna karo**. Ek hi kaat bilkul aakhir me hone do.

Ek aur baareek jaal hai. Kuch log seedha bachi rakam nikaalte hain: `p * q * (100 - d) / 100`. Asli maths me ye wahi hai. Kaat ke saath nahi, kyunki ab discount ki jagah **rakam** kat-ti hai. `45 7 15` ke liye ye 26775 / 100 = 267 deta hai, 268 nahi. Padho ki statement kaunsa number kaat-ta hai.

## Code likho

Kaam 3 chhoti lines ka hai. Submit se pehle ye check karo:

- Kya poora daam `p * q` hai?
- Kya discount `total * d / 100` hai, bhaag se pehle guna, aur `d / 100` ke aas-paas brackets nahi?
- Kya main discount kaat raha hoon, dene wali rakam nahi?
- JavaScript me kya maine `Math.floor(total * d / 100)` use kiya? JS ka `/` fraction rakhta hai.
- Kya main sirf number chhaap raha hoon?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `120 5 10` par dry-run karte hain.

[[visual:notebook-bill-dry-run]]

| Step | p | q | d | total | discount | pay | printed |
|---|---|---|---|---|---|---|---|
| read | 120 | 5 | 10 | – | – | – | – |
| total | 120 | 5 | 10 | 600 | – | – | – |
| discount | 120 | 5 | 10 | 600 | 60 | – | – |
| pay | 120 | 5 | 10 | 600 | 60 | 540 | – |
| print | 120 | 5 | 10 | 600 | 60 | 540 | `540` |

Ab doosra sample `45 7 15` kaagaz par isi table se chalao. total = 315, discount = 47, pay = 268. Phir galat order try karo: discount = 315 / 100 × 15 = 45. Ek row badalti hai, aur bill 2 rupaye galat ho jaata hai.

**Time complexity (samay) kya hai?** O(1). Har input ke liye 2 guna, 1 bhaag aur 1 ghatana.

**Space complexity kya hai?** O(1): kuch `int` boxes.

**Dilchasp observations.**

- Kaam ke andar sabse bada number `total × d` hai, jawab nahi. Overflow ke liye hamesha sabse badi **beech wali** value check karo, sirf input aur output nahi.
- Jab `d` 0 ya 100 ho, to har order wahi jawab deta hai. Sirf "beech ke" percents bug dikhate hain.
- Rupaye dukaan ke faayde me kate ya parent ke? Yahan discount neeche kat-ta hai, isliye parent thoda zyada deta hai. Asli dukaanein aise niyam likh kar rakhti hain.

**Aam galtiyan.**

- `total / 100 * d`: pehle bhaag dena.
- `total * (d / 100)`: aise brackets jo bhaag pehle karwa dete hain.
- `total * (100 - d) / 100`: galat number kaatna.
- Sirf `120 5 10` jaise gol numbers se test karna.

> **Note:** Jab formula me `*` aur `/` dono hon, to ek aisa input try karo jahan bhaag poora na ho, jaise 4725 / 100. Gol inputs order ke bugs chhupa dete hain.

**Related problems.** `percentage-of-marks` isi "pehle guna" niyam se total ka percentage nikaalta hai. `clock-after-minutes` bhi `/` aur `%` ki aisi chain banata hai jahan order maayne rakhta hai.

**Interview follow-up.** Agar dukaan discount ko kaatne ke bajaye sabse paas ke rupaye tak round karti? Poore numbers ke saath aap `(total * d + 50) / 100` likh sakte ho: kaatne se pehle 100 ka aadha jodne se kaat round ban jaata hai. 4725 ke liye ye 4775 / 100 = 47 deta hai, aur 4750 ke liye 48.

**Poore numbers ke saath pehle guna karo aur bhaag aakhir me, taaki point ke baad wala hissa sirf ek baar kate.**
