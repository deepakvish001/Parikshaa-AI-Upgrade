## Samasya

**`P` rupaye ka loan (1 ≤ P ≤ 10^9) `t` saal (1 ≤ t ≤ 30) tak `r` percent saalana (1 ≤ r ≤ 20) par chalta hai. Simple interest `P × r × t / 100` chhapo, poore rupayon tak neeche kaat kar, aur phir total `P + interest`.**

```text
Input:  12345 7 3
Output: 2592
        14937
```

Yahan do purane sabak milte hain. Product `P × r × t` `int` ki limit paar kar sakta hai, isliye use 64 bits chahiye. Aur 100 se division **aakhir me** aana chahiye, warna cut asli paisa phenk deta hai.

## Samasya samjho

**Input.** Ek line me 3 poore numbers: `P`, `r` aur `t`. Starter ne inhe pehle hi `long long` / `long` me padh liya hai.

- Kya `P` chhota ho sakta hai, jaise 1? **Haan.** Tab interest aksar 0 hota hai.
- `P × r × t` kitna bada hai? Zyada se zyada 10^9 × 20 × 30 = 6·10^11. Ye 2147483647, yaani `int` ki limit, se bahut aage hai, par 64 bits ke liye chhota hai.
- Total kitna bada hai? Zyada se zyada 10^9 + 6·10^9 = 7·10^9. Total bhi `int` me fit nahi hota.

**Output.** 2 lines: interest, phir total. Dono poore rupaye hain.

**Process.** 3 numbers ko multiply karo, 100 se kaato, phir `P` jodo.

> **Note:** Simple interest ka matlab hai har saal ka interest usi `P` par nikalta hai. Isliye `t` saal bilkul ek saal ka `t` guna kamaate hain: har saal `P × r / 100`, kul `P × r × t / 100`. Sirf aakhri cut paise girata hai.

## Hal tak pahuncho

Chalo kuch loans haath se nikaalte hain.

**Udaharan 1:** `12345 7 3` → `2592` aur `14937`

Kyun ye example? Ye pehla sample hai. 12345 × 7 × 3 = 259245, aur 259245 / 100 = 2592.45, cut karke 2592. Total 12345 + 2592 = 14937 hai. Agar hum pehle kaatein, to 12345 / 100 = 123, aur 123 × 21 = 2583. Ye 9 rupaye kam hai.

**Udaharan 2:** `250000000 12 15` → `450000000` aur `700000000`

Kyun ye example? Ye doosra sample hai. 250000000 × 12 × 15 = 45000000000, lagbhag 4.5·10^10. `int` me ye overflow hota hai, aur program ek galat, ajeeb number chhaapta hai. 64 bits me ye exact hai, aur cut 450000000 deta hai.

**Udaharan 3:** `99 20 30` → `594` aur `693`

Kyun ye example? 99 × 600 = 59400, aur 59400 / 100 = 594. Par poore numbers me `99 / 100` 0 hai, isliye "pehle divide" wala tareeka kehta hai ki loan kuch bhi nahi kamaata.

**Udaharan 4:** `1 1 1` → `0` aur `1`

Kyun ye example? Ye sabse chhota loan hai. 1 × 1 × 1 / 100 0.01 hai, cut karke 0. Total bas `P` hai. Ye jaanchta hai ki hum upar round nahi karte.

**Observations.**

- `*` aur `/` ka order jawab tay karta hai. Pehle sab multiply karo; cut ek baar, aakhir me aata hai.
- Type sabse badi beech ki value, `P × r × t`, se tay hota hai, inputs se nahi. Akela `P` `int` me fit hota hai, par product nahi.
- Total seedhe `P + interest` se chhap sakta hai. Use koi nayi rounding nahi chahiye.

> **Note:** Lesson wali size table banao: `P × r` zyada se zyada 2·10^10 hai, pehle hi `int` se aage. Isliye `int` me `P * r / 100 * t` bhi toot jaata hai. C++ me safe tareeka hai `P`, `r` aur `t` ko shuru se `long long` me rakhna, jaise starter karta hai.

### Brute force

Bank ki passbook ki tarah chalo. Har saal `P × r / 100` ko exact fraction ki tarah jodo, paise rakhte hue. `t` saal ke baad paise kaat do:

```text
earned ← 0 (exact fraction)
REPEAT t times: earned ← earned + P × r / 100
interest ← whole part of earned
PRINT interest, then P + interest
```

Isme loop hai, jo baad ke module me aata hai, isliye yahan ye sirf checker hai. Ye formula se milta hai kyunki simple interest har saal ek jaisa hai.

### Optimal

```text
READ P, r, t          (64-bit)
big      ← P × r × t
interest ← big / 100       (whole-number division)
total    ← P + interest
PRINT interest
PRINT total
```

`12345 7 3` ke liye: big = 259245, interest = 2592, total = 14937.

**Ek galat mod.** `int` inputs ke saath `int interest = P * r * t / 100;`. Doosre sample ke liye 4.5·10^10 fit nahi hota, isliye value ghoom jaati hai aur chhapa hua interest bekaar hai.

**Ek aur galat mod.** `P / 100 * r * t`. Kaagaz par ye ek jaisa dikhta hai, par cut pehle chalta hai. Multiply se pehle hi `P` ke aakhri 2 digits chale jaate hain: `12345 7 3` 2592 ki jagah 2583 chhaapta hai.

## Code likho

Submit se pehle ye check karo:

- Kya `P`, `r` aur `t` (ya kam se kam product) 64 bits me hain?
- Kya main 100 se divide karne se **pehle** saare 3 numbers multiply karta hoon?
- Kya total `P + interest` hai, `int` me nikala gaya `P × r × t / 100 + P` nahi?
- Kya main 2 lines chhaapta hoon, pehle interest?
- Kya `250000000 12 15` 450000000 aur 700000000 chhaapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample `12345 7 3` par dry-run karte hain.

[[visual:simple-interest-dry-run]]

| Step | P | r | t | big | interest | total |
|---|---|---|---|---|---|---|
| read | 12345 | 7 | 3 | – | – | – |
| product | 12345 | 7 | 3 | 259245 | – | – |
| cut | 12345 | 7 | 3 | 259245 | 2592 | – |
| total | 12345 | 7 | 3 | 259245 | 2592 | 14937 |

Phir 2592 aur 14937 chhapte hain. "Pehle divide" ke saath table pehle step ke baad 123 dikhati, aur interest 2583 hota.

**Time complexity (samay) kya hai?** O(1). Do multiplication, ek division, ek addition aur 2 prints. Brute force O(t) hai, kyunki wo ek ek saal jodta hai.

**Space complexity kya hai?** O(1): kuch 64-bit boxes.

**Dilchasp observations.**

- 6·10^11 2^53 se bahut neeche hai, isliye JavaScript me seedha `Number` yahan abhi bhi exact hai. Overflow ka jaal C, C++ aur Java me hai.
- Interest kaata jaata hai, round nahi hota, kyunki statement yahi kehta hai. Alag bank niyam ("nearest rupaye tak round") ko `distance-time-minutes` wali `+ 50` trick chahiye hogi.
- Galat `int` jawab negative bhi ho sakta hai. Agar kabhi negative interest dikhe, turant overflow par shak karo.

**Aam galtiyan.**

- Inputs ko `int` me rakhna aur ummeed karna ki result ka box bacha lega.
- Multiply se pehle 100 se divide karna.
- Total ko interest wali line par hi chhaapna.
- `P * (r * t / 100)` likhna, jo `r × t` 100 se kam hone par `r × t / 100` ko 0 kar deta hai.

> **Note:** Jab formula me `*` aur `/` dono hon, poocho: "Kya koi `/` aisi value kaatega jo mujhe abhi chahiye?" Agar haan, to us `/` ko aakhir me le jao aur badi beech ki value ka size check karo.

**Related problems.** `five-digit-reverse-padded` digits par `/` aur `%` ka revision karta hai. `water-tank-fill-time` ceil division ke saath 64-bit values ka revision karta hai.

**Interview follow-up.** Agar `P` 10^18 tak ho sakta to? Tab `P × r × t` 6·10^20 tak ja sakta hai, 64 bits se bhi aage. Ek hal: `P` ko `P / 100` aur `P % 100` me todo. Interest `(P / 100) × r × t + (P % 100) × r × t / 100` hai, aur har hissa fit hota hai. Python me koi limit nahi, aur Java me `BigInteger` hai.

**Pehle 64 bits me multiply karo, aakhir me ek baar 100 se kaato, phir loan jodo: ye simple interest hai bina ek bhi rupaya khoye.**
