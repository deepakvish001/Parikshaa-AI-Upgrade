## Samasya

**Hostel ka Wi-Fi Bhimrao ko raat ke liye `L` bytes deta hai (0 ≤ L ≤ 10^15). Uska app `n` videos order me download karta hai (1 ≤ n ≤ 10^5, har ek 1 se 10^9 bytes ka). Wo pehle aise video par ruk jaata hai jo bache hue data me fit nahi hota. Batao kitne videos download hue aur unka total size kya hai.**

```text
Input:  1000 5
        300 450 200 100 50
Output: 3 950
```

Loop tab tak chalta hai jab tak sab theek hai, aur pehli aisi value par khatam hota hai jo rule todti hai. Ye phir se `break` hai, par is baar test aage dekhta hai: wo poochta hai ki agli value jodne par kya **hoga**.

## Samasya samjho

**Input.** Line 1 me `L` aur `n` hain. Line 2 me `n` sizes hain, queue ke order me. Starter ne `L` aur `n` padh liye hain. Sizes aap apne loop ke andar padhte ho.

- Kya `L` 0 ho sakta hai? **Haan.** Har video kam se kam 1 byte ka hai, to kuch fit nahi hota, aur jawab `0 0` hai.
- Kya har video fit ho sakta hai? **Haan.** Tab loop `n` rounds ke baad normal tareeke se khatam hota hai.
- Kya koi video bilkul fit ho sakta hai, yaani total `L` ke barabar ho jaaye? **Haan.** "Fit" ka matlab hai `total + x <= L`, to barabar chalega.
- Agar koi video fit nahi hota, to kya baad ka chhota video phir bhi download ho sakta hai? **Nahi.** App pehle fit na hone wale video par ruk jaata hai. Yahi rule ise `break` wali problem banata hai, `continue` wali nahi.
- Total kitna bada ho sakta hai? 10^5 × 10^9 = 10^14 tak. Ye 2^31 − 1 se bahut zyada hai, jo lagbhag 2.1 × 10^9 hai. Isliye `total` aur `L` 64-bit hone chahiye. Har akela size phir bhi `int` me aa jaata hai.

**Output.** Ek line: ginti, ek space, aur bytes me total size.

> **Note:** Jodne se pehle test karo. Pehle `if (total + x > L) break;` check karo, aur uske baad hi jodo. Agar pehle jodo aur baad me check karo, to limit paar karne wala video pehle hi `total` ke andar aa chuka hai.

## Hal tak pahuncho

2 box rakho, `count = 0` aur `total = 0`. Har video ke liye uska size `x` padho. Agar `total + x > L`, to video fit nahi hota: `break`. Warna `x` ko `total` me aur 1 ko `count` me jodo. Loop ke baad dono chhapo. Box apni aakhri sahi values rakhte hain, kyunki jo video fit nahi hua wo kabhi joda hi nahi gaya.

**Udaharan 1:** `L = 1000`, sizes `300 450 200 100 50` → `3 950`

Kyun ye example? Ye pehla sample hai. Total aise badhta hai: 300, 750, 950. Phir 950 + 100 = 1050, jo 1000 se zyada hai, to hum `break` karte hain. Aakhri video, 50, fit ho jaata (950 + 50 = 1000), par app pehle hi ruk chuka hai. `continue` wala code galti se `4 1000` chhaapta.

**Udaharan 2:** `L = 3000000000`, sizes `900000000 800000000 700000000 600000000 500000000` → `4 3000000000`

Kyun ye example? Ye doosra sample hai, aur ye 2 cheezein test karta hai. 4 videos ke baad total bilkul `L` hai, jo allowed hai. Aur 3rd video ke baad total `int` ki limit paar kar jaata hai, to `int` total yahan toot jaata hai.

**Udaharan 3:** `L = 0`, sizes `5 1 2` → `0 0`

Kyun ye example? `break` sabse pehle round me hi aa jaata hai. `count` aur `total` apni shuru wali values rakhte hain, aur wahi sahi jawab hai. Koi special case nahi chahiye.

**Udaharan 4:** `L = 10`, sizes `6 5 4 1` → `1 6`

Kyun ye example? Pehle video ke baad 6 + 5 = 11 fit nahi hota, to hum `1 6` par ruk jaate hain. `continue` wala version 5 chhodta hai, 4 leta hai (total 10) aur 1 chhodta hai, to `2 10` chhaapta hai. Pehle jodne wala version `2 11` chhaapta hai.

| L | Sizes | Kahan ruka | Count | Total |
|---|---|---|---|---|
| 1000 | 300 450 200 100 50 | 100 | 3 | 950 |
| 3000000000 | 900000000 800000000 700000000 600000000 500000000 | 500000000 | 4 | 3000000000 |
| 0 | 5 1 2 | 5 | 0 | 0 |
| 10 | 6 5 4 1 | 5 | 1 | 6 |

**Observations.**

- Jaise hi koi video fit nahi hota, loop khatam hona chahiye. Line ka baaki hissa kabhi padha nahi jaata, jo theek hai kyunki program loop ke turant baad khatam ho jaata hai.
- `total` kabhi `L` se upar nahi jaata, kyunki hum har jodne se pehle check karte hain.
- `count` un rounds ki ginti hai jo jodne tak pahunche.

### Brute force

Saare videos padho, bina `break` ke. Ek flag `stopped` rakho. Pehle fit na hone wale video par `stopped` ko true karo. Video tabhi jodo jab `stopped` false ho.

```text
READ L, n
count ← 0
total ← 0
stopped ← false
REPEAT n TIMES:
    READ x
    IF NOT stopped AND total + x > L THEN stopped ← true
    IF NOT stopped THEN
        total ← total + x
        count ← count + 1
PRINT count, total
```

Ye sahi hai, kyunki flag dobara kabhi off nahi hota. Par ye har size padhta hai, jawab fix hone ke baad bhi, aur har round ko flag dekhna padta hai.

### Optimal

```text
READ L, n
count ← 0
total ← 0
REPEAT n TIMES:
    READ x
    IF total + x > L THEN BREAK
    total ← total + x
    count ← count + 1
PRINT count, total
```

**Ek galat mod: pehle jodna.** `total += x; count++; if (total > L) break;` lagbhag wahi dikhta hai. Par limit paar karne wala video check se pehle jud jaata hai. Pehle sample par ye `4 1050` chhaapta hai.

**Ek aur galat mod: `break` ki jagah `continue`.** Tab fit na hone wala video chhoot jaata hai, aur loop aage chalta hai. Baad ka chhota video phir bhi jud jaata hai. Pehle sample par ye `4 1000` chhaapta hai. Ye ek alag sawaal ka jawab hai: "jo fit na ho use chhodo".

> **Note:** Agar `total` ek `int` hai, to doosra sample toot jaata hai. 3 videos ke baad total 2400000000 hona chahiye, par `int` use ghuma kar negative number bana deta hai. Negative total `L` se kam hai, to loop mazze se aage chalta hai aur bekaar jawab chhaapta hai. C aur C++ me `long long` lo (C me `%lld` se chhapo) aur Java me `long`.

## Code likho

Submit karne se pehle ye check karo:

- Kya `L` aur `total` 64-bit hain?
- Kya `count` aur `total` loop se pehle 0 se shuru hote hain?
- Kya test `total + x > L` hai, `>` ke saath, `>=` nahi?
- Kya test jodne se pehle aata hai?
- Kya ye `break` hai, `continue` nahi?
- Kya 2 samples `3 950` aur `4 3000000000` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:data-limit-dry-run]]

| x | total + x | 1000 me fit? | count | total |
|---|---|---|---|---|
| 300 | 300 | haan | 1 | 300 |
| 450 | 750 | haan | 2 | 750 |
| 200 | 950 | haan | 3 | 950 |
| 100 | 1050 | nahi, `break` | 3 | 950 |

Size 50 kabhi padha nahi jaata. Hum `3 950` chhaapte hain.

**Time complexity (samay) kya hai?** Sabse bure case me O(n), jab har video fit ho jaaye. Jab koi shuru ka video fit nahi hota, loop jaldi ruk jaata hai. Brute force hamesha `n` rounds karta hai.

**Space complexity kya hai?** O(1): bas `L`, `n`, `x`, `count` aur `total`.

**Dilchasp observations.**

- Limit me se jo bacha hai wo `L - total` hai. Jis video ne loop roka, wo usse bada tha.
- Agar app koi bhi videos chun sakta, to sabse chhote pehle lene se sabse zyada fit hote. Uske liye sorting chahiye, jo agle chapter me aati hai. Yahan order fixed hai.

**Aam galtiyan.**

- Limit paar karne wala video jod dena.
- `continue` use karna, to baad ke chhote videos jud jaate hain.
- `>=` use karna, to `L` ko bilkul bharne wala video mana ho jaata hai.
- `total` ko `int` me rakhna, to wo lagbhag 2.1 × 10^9 ke paar overflow hota hai.

> **Note:** Hamesha ek aisa case test karo jahan total bilkul limit ke barabar ho jaaye. Yahi `>` aur `>=` ke beech ki line hai.

**Related problems.** `pin-three-tries` bhi loop ko 2 me se ek wajah se rokta hai aur loop ke baad faisla karta hai. `first-equal-neighbours` ek aur `break` search hai, jahan test ek value ko usse pehle wali se compare karta hai.

**Interview follow-up.** App apna rule badalta hai: ab wo fit na hone wale video ko chhod kar agla try karta hai. Aapke code me kya badlega? Sirf ek keyword: `break` ban jaata hai `continue`. Upar wala galat mod sahi jawab ban jaata hai, aur ab poori line padhni padti hai.

**Jodne se pehle `total + x > L` check karo, pehle fit na hone wale video par `break` karo, aur `L` aur `total` ko 64 bits me rakho.**
