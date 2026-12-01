## Samasya

**Ek team ne `bl` balls me `r` runs banaye (0 ≤ r ≤ 1000, 1 ≤ bl ≤ 300). Overs ko `o.b` ki tarah chhapo, phir run rate `r × 6 / bl` bilkul 2 decimals ke saath.**

```text
Input:  52 47
Output: 7.5
        6.64
```

Ye problem revision ke 2 tools ek kahani me milata hai. Overs ko poore number wala `/` aur `%` chahiye, kyunki `7.5` asal me 2 poore numbers hain jinke beech ek dot hai. Run rate ko sachcha decimal division aur 2 decimals wala fixed print chahiye. Mushkil hissa hai 2 kaamon ko alag rakhna.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `r` aur `bl`. Starter ne inhe pehle hi `int` variables me padh liya hai.

- Kya `r` 0 ho sakta hai? **Haan.** Tab run rate `0.00` hai.
- Kya `bl` 6 se kam ho sakta hai? **Haan.** Tab 0 poore overs hote hain, jaise `0.4`. Run rate phir bhi matlab rakhta hai.
- Kya `bl` 0 ho sakta hai? **Nahi.** `bl` kam se kam 1 hai, isliye hum kabhi zero se divide nahi karte.
- Numbers kitne bade hain? `r × 6` zyada se zyada 6000 hai. Sab kuch aaram se `int` me fit hota hai.

**Output.** 2 lines. Line 1 overs hai, jaise `7.5` ya `20.0`. Line 2 run rate hai, point ke baad bilkul 2 digits ke saath, jaise `6.64` ya `9.00`.

**Process.** `bl` ko poore overs aur extra balls me baanto. Phir runs ko overs ki asli ginti se divide karo, jo decimal ki tarah `bl / 6` hai. Ye `r × 6 / bl` jaisa hi hai.

> **Note:** Score book me dot sirf alag karne ka nishaan hai. `7.5` overs matlab 7 overs aur 5 balls, yaani 47 balls. Decimal ki tarah 47 balls 7.833 overs hain. 2 numbers ek cheez nahi hain, isliye overs ki jagah kabhi `bl / 6.0` mat chhapo.

## Hal tak pahuncho

Chalo score book haath se bharte hain.

**Udaharan 1:** `52 47` → `7.5` aur `6.64`

Kyun ye example? Ye pehla sample hai. 47 / 6 = 7 aur 47 % 6 = 5, isliye `7.5`. Run rate 52 × 6 / 47 = 312 / 47 = 6.638… hai. Teesra decimal 8 hai, isliye ye upar round hokar 6.64 banta hai.

**Udaharan 2:** `180 120` → `20.0` aur `9.00`

Kyun ye example? Ye doosra sample hai. Balls bilkul 20 overs banati hain, aur extra balls 0 hain. Phir bhi humein `.0` chhaapna hai, isliye line 1 `20.0` hai. Run rate poora number 9 hai, aur use phir bhi 2 decimals chahiye.

**Udaharan 3:** `30 4` → `0.4` aur `45.00`

Kyun ye example? Yahan 1 poora over bhi nahi hai. Jo team 4 balls me 30 banaye, wo 45 runs per over ki speed se chal rahi hai. Jo bhi formula poore overs se divide karta hai, wo yahan 0 se divide karta hai.

**Udaharan 4:** `7 11` → `1.5` aur `3.82`

Kyun ye example? 42 / 11 = 3.818… Run rate upar round hota hai, isliye ye jaanchta hai ki print sach me round karta hai, sirf extra digits kaat nahi deta.

**Observations.**

- Line 1 sirf poore numbers use karti hai: `bl / 6` aur `bl % 6`. Extra balls hamesha 0 se 5 hoti hain, isliye ek hi digit.
- Line 2 ko decimals chahiye. C, C++ aur Java me cast division se pehle aana chahiye: `(double) r * 6 / bl`.
- `r × 6 / bl` aur `r / (bl / 6.0)` ek hi value hain. Pehla aasaan hai aur neeche koi decimal nahi.

> **Note:** 0.125 jaisi value me teesra decimal 5 hai aur uske baad kuch nahi. Ye rounding **tie** hai, aur C++ aur Java ise alag tarah round kar sakte hain. Is problem ke tests me kabhi tie nahi hota: input validator unhe poore numbers se reject karta hai, aur generator unse door hat jaata hai.

### Brute force

Decimals se poori tarah bacho. Run ke hundredths me kaam karo, jo poore numbers hain. Hundredths me exact rate `r × 600 / bl` hai. Ise nearest tak round karne ke liye, divide se pehle `bl` ka aadha jodo:

```text
overs <- bl / 6
extra <- bl - overs * 6
h     <- (r * 600 * 2 + bl) / (2 * bl)      (whole-number division)
PRINT overs, ".", extra
PRINT h / 100, ".", h % 100 with 2 digits
```

`52 47` ke liye: (62400 + 47) / 94 = 664, isliye hum `6.64` chhaapte hain. Ye exact hai, par lamba hai, isliye ye hamara checker hai.

### Optimal

```text
READ r, bl
overs <- bl / 6
extra <- bl % 6
rate  <- (double) r * 6 / bl
PRINT overs, ".", extra
PRINT rate with 2 decimals
```

**Ek galat mod.** Overs ki jagah `bl / 6.0` chhapna. 47 balls ke liye ye 7.83 deta hai, ya 1 decimal ke saath `7.8`. Cricket ka fan `7.8` ko 7 overs aur 8 balls padhta hai, jo ho hi nahi sakta. Score book ko `7.5` chahiye.

**Ek aur galat mod.** Run rate `r / (bl / 6)`, poore overs int me. `52 47` ke liye ye 52 ko 7.833 se nahi, 7 se divide karta hai, aur `7.43` chhaapta hai. `30 4` ke liye poore overs 0 hain, isliye ye 0 se divide karke `inf` chhaapta hai. Aakhri over ki 5 balls asli balls hain, aur unhe ginna zaroori hai.

## Code likho

Submit se pehle ye check karo:

- Kya line 1 `bl / 6`, ek dot aur `bl % 6` se bani hai, sab poore numbers?
- Kya run rate me cast division se **pehle** hai?
- Kya run rate bilkul 2 decimals ke fixed format me chhapta hai?
- Kya `180 120` `20.0` aur `9.00` chhaapta hai?
- Kya `30 4` `0.4` aur `45.00` chhaapta hai, bina `inf` ke?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `52 47` par dry-run karte hain.

[[visual:run-rate-dry-run]]

| Step | r | bl | overs | extra | rate |
|---|---|---|---|---|---|
| read | 52 | 47 | – | – | – |
| overs | 52 | 47 | 7 | – | – |
| extra | 52 | 47 | 7 | 5 | – |
| rate | 52 | 47 | 7 | 5 | 6.638… |

Phir `7.5` aur `6.64` chhapte hain. Print 6.638… ko 2 decimals tak round karta hai.

**Time complexity (samay) kya hai?** O(1). 2 poore number wale operations, 1 decimal division aur 2 prints. Brute force bhi O(1) hai. Space O(1) hai: 4 `int` boxes aur 1 `double`.

**Dilchasp observations.**

- Ek hi input 2 tarah ke jawab deta hai: line 1 poore numbers se kaati jaati hai, line 2 decimals se round hoti hai. Har output niyam ko alag padho aur uske liye tool chuno.
- `bl % 6` ek digit hai, isliye line 1 ko padding nahi chahiye. `time-zone-convert` me minutes 0 se 59 ho sakte hain, aur tab `05` ko aage zero chahiye.
- Python ka `/` aur JavaScript ka `/` pehle se decimals rakhte hain. Fixed format phir bhi har language me maayne rakhta hai.

**Aam galtiyan.**

- Overs ki jagah `bl / 6.0` chhapna.
- Int overs ke saath `r / (bl / 6)`, jo galat hai aur 0 se divide kar sakta hai.
- `(double) (r * 6 / bl)`, jo int division ke decimals kaat dene ke baad cast karta hai: `6.64` ki jagah `6.00`.
- Fixed format nahi, jo `9.00` ki jagah `9` chhaapta hai.

> **Note:** Jab problem poore numbers aur decimals dono chhaapta hai, aisa input test karo jahan decimal jawab poora ho, jaise `180 120`. Ye gayab fixed format turant pakadta hai.

**Related problems.** `rice-bags-and-loose` grams ko boron me baantne ke liye yahi `/` aur `%` jodi use karta hai. `electricity-bill-rupees` sirf poore numbers se 2 decimals chhaapta hai, hamare brute force jaisa.

**Interview follow-up.** Bachi hui balls me target `t` chase karne ke liye har over kitne runs chahiye, ye kaise nikaaloge? Ye naye inputs ke saath wahi rate formula hai: `(t - r) × 6 / (balls left)`. Cast aur 2 decimals wale print ki saavdhani bhi wahi hai.

**Overs ko `/` aur `%` se poore numbers me rakho, aur run rate ko cast aur 2 decimals wale fixed print ke saath decimals me.**
