## Samasya

**Ek poora number `n` padho, 1 se 1000000 tak. Ek `while` loop se 1 + 2 + … + `n` jodo aur total chhapo. Total 2147483647 se aage ja sakta hai, isliye use 64-bit number hona chahiye.**

```text
Input:  5
Output: 15
```

Yahan loop har round me chhapta nahi. Wo ikattha karta hai. Ek variable, jise **accumulator** kehte hain, 0 se shuru hota hai, aur har round usme ek aur number judta hai. Jawab sahi hai ya nahi, ye do baatein tay karti hain: loop ko bilkul 1 se `n` tak ke numbers dekhne chahiye, aur accumulator itna bada hona chahiye ki nateeja usme sama sake.

## Samasya samjho

**Input.** Ek poora number `n`, Parth ke game me levels ki ginti. Starter ne use pehle se `n` naam ke `int` me padh liya hai.

- Kya `n` 1 ho sakta hai? **Haan.** Tab akela level 1 coin deta hai, aur jawab 1 hai.
- Kya `n` 1000000 ho sakta hai? **Haan.** Tab jawab 500000500000 hai.
- Kya khud `n` ek `int` me aata hai? **Haan.** 1000000, 2147483647 se bahut neeche hai. Sirf total bada hai.

**Output.** Ek line me ek poora number: coins ka total.

**Process.** `total` ko 0 par aur `i` ko 1 par shuru karo. Jab tak `i` zyada se zyada `n` hai, `total` me `i` jodo aur `i` ko 1 bada karo. `total` chhapo.

> **Note:** Total kitna bada ho sakta hai? Lagbhag `n` × `n` / 2. `n` = 1000000 ke liye ye lagbhag 500000000000 hai, jo sabse bade `int` ka 200 guna se bhi zyada hai. C aur C++ me `long long` use karo, aur Java me `long`.

## Hal tak pahuncho

Chalo haath se coins jodte hain, jaise Parth apna counter check karta hai.

**Udaharan 1:** `5` → `15`

Kyun ye example? Ye pehla sample hai. 1 + 2 + 3 + 4 + 5 = 15. Ye itna chhota hai ki har round kagaz par trace ho sake.

**Udaharan 2:** `1` → `1`

Kyun ye example? Ye sabse chhota input hai. Loop 1 round chalta hai. Jo loop 0 se shuru hota hai aur `n` se pehle rukta hai, wo sirf 0 jodta hai, aur 0 chhapta hai.

**Udaharan 3:** `65536` → `2147516416`

Kyun ye example? Ye pehla `n` hai jiska total `int` me nahi aata. `n` = 65535 ke liye total 2147450880 hai, limit se thoda neeche. Ek level aur, aur `int` total ghoom kar negative number ban jaata hai.

**Udaharan 4:** `1000000` → `500000500000`

Kyun ye example? Ye sabse bada input hai. Ye 64-bit total aur speed dono check karta hai: C++ ya Java me ek-ek jod wale 1000000 round kuch milliseconds lete hain.

**Observations.**

- Jodne wale numbers 1, 2, 3, …, `n` hain. Isliye `i` 1 se shuru hota hai, aur jab `i` `n` ke barabar ho tab bhi loop chalna chahiye: condition `i <= n` hai.
- Total 0 se shuru hota hai, "khaali" jod. 1 se shuru karne par ek coin zyada gina jaata.
- `total` loop se **pehle** declare hona chahiye. Andar declare kiya to har round phir se 0 se shuru hoga.
- Sirf `total` ko 64 bits chahiye. `i` kabhi 1000001 se aage nahi jaata, isliye uske liye `int` theek hai.

### Brute force

Ek jhatpat formula hai. Pehle aur aakhri level ka joda banao: 1 + `n`, phir 2 + (`n` − 1), aur aage. Har joda `n + 1` deta hai, aur `n` / 2 jode hain:

```text
READ n
PRINT n * (n + 1) / 2
```

Ye bahut accha checker hai, aur hamara test tool ise use karta hai. Par ye chapter loops ke baare me hai, aur formula loop ko poori tarah chhod deta hai. C aur C++ me isme ek jaal bhi chhupa hai: `n * (n + 1)` pehle `int` me banta hai, aur division se pehle hi overflow ho jaata hai. Tumhe `(long long) n * (n + 1) / 2` chahiye hoga.

### Optimal

Wahi loop jo sawaal maangta hai, 64-bit accumulator ke saath:

```text
READ n
total ← 0          (64-bit)
i ← 1
WHILE i <= n:
    total ← total + i
    i ← i + 1
PRINT total
```

Ye `n` round karta hai. Har round ek level ke coins jodta hai, bilkul kahani jaisa.

**Ek galat mod: 0 se shuru karna.** Kuch beginners `i = 0` aur `while (i < n)` likhte hain. Saaf dikhta hai, par ye 0 + 1 + … + (`n` − 1) jodta hai. Aakhri level, `n`, kabhi nahi judta. `n` = 5 ke liye ye 10 chhapta hai, 15 nahi. 0 jodne se nuksaan nahi hota. `n` khone se hota hai.

**Ek aur galat mod: `int` total.** Loop bilkul sahi hai, par `total` ek `int` hai. `n` = 65535 tak har jawab sahi hai, isliye chhote tests pass ho jaate hain. `n` = 65536 se total 2147483647 paar karta hai aur ghoom jaata hai. `n` = 100000 ke liye Java program 5000050000 ki jagah 705082704 chhapta hai. Koi error message nahi aata; number bas galat hota hai.

> **Note:** Overflow koi chetavni nahi deta. Program chalta hai, ek number chhapta hai, aur wo number galat hota hai. Jod likhne se pehle uski sabse badi value ka andaaza lagao, aur usi andaaze se type chuno.

## Code likho

Submit se pehle ye check karo:

- Kya `total` ek `long long` (C, C++) ya `long` (Java) hai?
- Kya `total` loop se pehle 0 par set hai, uske andar nahi?
- Kya `i` 1 se shuru hota hai?
- Kya condition `i <= n` hai, taaki khud `n` bhi jude?
- Kya loop ke andar `i` 1 se badhta hai? Iske bina loop kabhi khatam nahi hota.
- C me, kya total `%lld` se chhapta hai?

[[code-tabs]]

JavaScript me ek `Number` lagbhag 9 × 10^15 tak ka har poora number bilkul sahi rakhta hai, isliye 500000500000 bina `BigInt` ke surakshit hai.

## Jaancho aur seekho

Chalo code ko pehle sample, `5`, par dry-run karte hain.

[[visual:sum-dry-run]]

| Round | i | jodne ke baad total | baad me i |
|---|---|---|---|
| 1 | 1 | 1 | 2 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | 6 | 4 |
| 4 | 4 | 10 | 5 |
| 5 | 5 | 15 | 6 |

Ab `i` 6 hai, aur `6 <= 5` false hai, isliye loop rukta hai. Program 15 chhapta hai. Dhyaan do ki round `k` ke baad `total` hamesha 1 + 2 + … + `k` hota hai. Ye vaakya loop ki har jaanch par sach rehta hai, aur isi wajah se aakhri jawab sahi hai.

**Time complexity (samay) kya hai?** O(n): `n` round, har ek me ek jod. Formula O(1) hai, par yahan dono turant chalte hain.

**Space complexity kya hai?** O(1): bas `n`, `i` aur `total`.

**Dilchasp observations.**

- Jawab `n` × `n` ki tarah badhta hai. Jab `n` 10 guna bada hota hai, total lagbhag 100 guna bada hota hai. Isiliye chhote `n` ko bhi 64 bits chahiye ho sakte hain.
- Test `65536` bilkul us kinaare par hai jahan `int` total tootta hai. Aise kinaaron wale tests wo type bugs pakadte hain jo random tests se chhoot sakte hain.
- `i = 1` ke saath `i <= n`, aur `i < n + 1`, wahi numbers dekhte hain. Wo roop chuno jo "1 se `n` tak" sabse saaf kahe.

**Aam galtiyan.**

- `int` total, jo `n` = 65536 se ghoom jaata hai.
- `i < n` ke saath 0 se shuru karna, jisse `n` kabhi nahi judta.
- `total` ko 1 se shuru karna, jisse har jawab 1 zyada aata hai.
- `total` ko loop ke andar declare karna, jisse wo har round phir se shuru hota hai.
- `i++` bhoolna, jisse loop kabhi khatam nahi hota aur judge Time Limit Exceeded kehta hai.
- `total` loop ke andar chhapna, jisse output me 1 ki jagah `n` lines aati hain.

> **Note:** Jod ke liye accumulator 0 se shuru hota hai. Guna ke liye 1 se. Guna ko 0 se shuru karne par har jawab 0 aata hai.

**Related problems.** `countdown-liftoff` wahi counting loop use karta hai, par har number jodne ki jagah chhapta hai. `even-numbers-up-to` apna counter har round 1 ki jagah 2 se badhata hai.

**Interview follow-up.** `n` tak sirf 3 ke multiples kaise jodoge? Ek tareeka hai loop wahi rakho aur `i` tabhi jodo jab `i % 3 == 0` ho. Behtar tareeka 3 se shuru hota hai aur har round `i` me 3 jodta hai, jo ek tihaai round karta hai. Phir poochho: us total ko kaunsa type chahiye?

**Accumulator loop se pehle 0 se shuru hota hai, counter `i <= n` ke saath bilkul 1 se `n` tak jaata hai, aur jo jod 2147483647 paar kar sake use 64-bit hona chahiye.**
