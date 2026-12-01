## Samasya

**Ek scooter `m` minute khada raha (1 ≤ m ≤ 10^6). Pehle 60 minute ke 20 rupaye hain. Uske baad har shuru hua ghanta 10 rupaye aur. Fees chhapo.**

```text
Input:  135
Output: 40
```

Ye 2 niyamon wali fees hai: ek chhote time ke liye aur ek lambe time ke liye. `if ... else` bilkul isi ke liye hai. `else` ke andar humein pichhle chapter ki ek skill chahiye: poore numbers se division ko upar round karna.

## Samasya samjho

**Input.** Ek poora number `m`. Starter ne use pehle se `int` me padh liya hai.

- Kya `m` 60 se chhota ho sakta hai? **Haan.** 1 minute bhi poore 20 rupaye deta hai.
- "Har shuru hua ghanta" ka matlab kya hai? Agar scooter naye ghante me 1 minute bhi ruka, to wo poora ghanta charge hota hai. 61 minute pehle ghante ke baad 1 minute hai, to 1 aur ghanta: 30 rupaye.
- Fees kitni badi ho sakti hai? `m = 10^6` ke liye pehle ghante ke baad 999940 minute hain, jo 16666 shuru hue ghante hain. Fees 20 + 166660 = 166680 hai. Ye `int` me aaram se fit hoti hai.

**Output.** Ek poora number: rupaye me fees.

**Process.** Agar `m` zyada se zyada 60 hai, to fees 20 hai. Warna pehle 60 ke baad ke minute lo, unhe ghanton me upar round karo, aur har ghante ke 10 jodo.

> **Note:** "Har shuru hua ghanta" ceil hai, floor nahi. 75 extra minute 1 ghanta nahi, 2 shuru hue ghante hain. Jab bhi kisi cheez ka hissa poore ki tarah charge ho, "upar round karo" socho.

## Hal tak pahuncho

Chalo kuch scooters ko haath se charge karte hain, jaise Sandeep gate par karte.

**Udaharan 1:** `135` → `40`

Kyun ye example? Ye pehla sample hai, aur ye `else` block me jaata hai. Pehle 60 minute ke baad 75 minute bachte hain. Ye 1 poora ghanta aur doosre ghante ke 15 minute hain. To 2 shuru hue ghante, aur fees 20 + 2 × 10 = 40 hai.

**Udaharan 2:** `60` → `20`

Kyun ye example? Ye doosra sample hai, bilkul boundary par. "Pehle 60 minute" me minute 60 bhi shaamil hai, isliye fees 20 hai.

**Udaharan 3:** `120` → `30`

Kyun ye example? Extra time bilkul 60 minute hai, yaani 1 ghanta aur kuch nahi bacha. Jo formula hamesha 1 ghanta jodta hai, wo yahan galti se 40 dega.

**Udaharan 4:** `121` → `40`

Kyun ye example? Exact ghante ke bas 1 minute baad. Fees 30 se 40 par koodti hai. Floor formula ye kood miss karta hai aur 30 par ruka rehta hai.

**Observations.**

- 2 niyam hain, isliye 2 raaste chahiye: `if (m <= 60)` aur `else`.
- `else` me extra time `m - 60` kam se kam 1 hai. Isliye shuru hue ghante kam se kam 1 hain, aur fees kam se kam 30 hai.
- Poore numbers se upar round karna casting chapter wala formula hai: `(extra + 59) / 60`.

### Brute force

Ghanta-ghanta charge karo, jaise ghadi wala guard karta:

```text
fee ← 20
left ← m − 60
WHILE left > 0:
    fee ← fee + 10
    left ← left − 60
PRINT fee
```

Isme loop chahiye, jo S1 me aage aata hai. `m = 10^6` ke liye ye 16666 baar chalta hai. Checker ke liye ye theek hai, par ek division wahi kaam kar deta hai.

### Optimal

```text
READ m
IF m ≤ 60:
    fee ← 20
ELSE:
    extra ← m − 60
    hours ← (extra + 59) / 60      (whole-number division)
    fee   ← 20 + hours × 10
PRINT fee
```

Pehle sample par try karo: extra = 75, hours = 134 / 60 = 2, fee = 40. `120` par: extra = 60, hours = 119 / 60 = 1, fee = 30.

**Ek galat mod: floor.** `hours = (m - 60) / 60`. Ye sirf poore ghante ginta hai. `135` ke liye ye 1 ghanta aur 30 ki fees deta hai, to doosre ghante ke 15 minute free ho jaate hain. Har us stay par jo exact ghanta nahi hai, Sandeep ka nuksaan hota hai.

**Ek aur galat mod: hamesha plus one.** `hours = (m - 60) / 60 + 1`. Dono samples pass hote hain, isliye ye sahi lagta hai. Par `120` jaise exact ghante par ye 2 ghante aur 40 ki fees deta hai, jabki sirf 1 ghanta shuru hua hai.

**Teesra galat mod: poore `m` ko upar round karna.** `else` me `hours = (m + 59) / 60`. Ye pehle 60 minute ghatana bhool jaata hai, isliye pehla ghanta do baar charge hota hai: `135` se 20 + 3 × 10 = 50 aata hai.

> **Note:** `m <= 60` ki jagah `m < 60` ka kya? Yahan ye sanyog se same jawab deta hai. `m = 60` par `else` block chalta hai, extra 0 hai, hours 0 hai, aur fees phir bhi 20 hai. Ye kismat hai, niyam nahi. Zyadatar slab problems me boundary par 2 taraf ke jawab match nahi karte, isliye hamesha wahi operator likho jo shabdon se match kare: "pehle 60 minute" ka matlab `<= 60` hai.

## Code likho

Submit se pehle ye check karo:

- Kya condition `m <= 60` hai, "pehle 60 minute" se match karti hui?
- `else` me kya main upar round karne se **pehle** 60 ghatata hoon?
- Kya main `(extra + 59) / 60` se upar round karta hoon, saadhe `extra / 60` se nahi?
- JavaScript me kya main `Math.floor` se fraction kaat-ta hoon?
- Kya maine `120` (30) aur `121` (40) test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `135` par dry-run karte hain.

[[visual:parking-dry-run]]

| Step | m | extra | hours | fee |
|---|---|---|---|---|
| read | 135 | – | – | – |
| extra | 135 | 75 | – | – |
| hours | 135 | 75 | 2 | – |
| fee | 135 | 75 | 2 | 40 |

Phir `40` chhapta hai. Lambe tareeke se check karo: minute 1 se 60 ke 20, minute 61 se 120 ke 10, aur minute 121 se 135 ek naya ghanta shuru karte hain, 10 aur. 20 + 10 + 10 = 40.

**Time complexity (samay) kya hai?** O(1): ek comparison aur kuch jod. Brute force O(m / 60) hai, 16666 steps tak.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- Fees seedhiyon me badhti hai: minute 60 tak 20, minute 120 tak 30, minute 180 tak 40, aur aise hi. Kood har exact ghante ke 1 minute baad hoti hai.
- Bahut se bill aise hi chalte hain: shuru hue minute se phone calls, auto-rickshaw ka waiting charge, shuru hue din se hostel guest pass.
- Pehle slab ke liye `if` zaroori hai kyunki uska daam alag hai. Agar har ghanta ek jaisa hota, to ek formula kaafi hota.

**Aam galtiyan.**

- Floor use karna, jisse shuru hua ghanta free ho jaata hai.
- Hamesha 1 ghanta jodna, jo exact ghante par zyada charge karta hai.
- Poore `m` ko upar round karna aur pehla ghanta do baar charge karna.
- `Rs 40` ya `40 rupees` chhapna: sirf number maanga gaya hai.

> **Note:** Slab fees ke liye 4 inputs test karo: ek pehle slab ke andar, exact boundary, uske baad ek exact ghanta, aur us ghante ke 1 minute baad. Yahan ye `59`, `60`, `120` aur `121` hain.

**Related problems.** `compare-two-fractions` bhi faisle ke andar ek `if` use karta hai, par 3 me se 1 shabd chunne ke liye. `product-sign-check` slab ki jagah sign se decide karta hai.

**Interview follow-up.** Agar stand ek daily cap jod de: koi stay 150 rupaye se zyada nahi padta? Fees pehle jaisi nikaalo, phir ek aur saadha `if` lagao: agar `fee > 150`, to `fee = 150` set karo. Ye lesson wala "default, phir sirf kabhi-kabhi badlo" shape hai.

**Slab fees ke liye slabs ko `if ... else` se alag karo, aur shuru hue ghante `(extra + 59) / 60` se upar round karo.**
