## Samasya

**Voucher khud tay kare ki paise dene hain ya nahi, aur apna code apne paas rakhe.**

```text
Input                  Output
7                      *****42
make red mango42 500   0
label red              fresh
redeem red mango24     500
state red              0
redeem red mango42     used
redeem red mango42
state red
```

Pehla galat code voucher ko fresh hi chhodta hai. Sahi code 500 deta hai aur use used banata hai, isliye agli koshish 0 deti hai.

## Samasya samjho

- `used` aur `blocked` aakhri hain. Sirf fresh voucher badal sakta hai.
- Galat codes ek voucher ki poori zindagi mein judte hain, aur unka lagaatar aana zaroori nahi.
- `label()` ek surakshit jawab hai, tulna nahi: kai codes ka label ek ho sakta hai.

> **Note:** Caller voucher ko kaam batata hai, uski jagah faisla nahi karta.

## Hal tak pahuncho

### Example 1: mithai ki dukaan ka festival coupon

Code kaju08 hai, worth 60. Koshish kaju80 se 0 milta hai aur ye pehli galat hai. Koshish kaju08 se 60 milte hain, aur state used hai. Phir teen aur galat code aate hain: har ek par 0, aur state ab bhi used hai.

**Kyun ye example?** Isse dikhta hai ki voucher ka kaam poora hone ke baad kuch nahi gina jaata.

### Brute force

Code lautane wala method do, aur dukaan khud milaye, gine aur nishaan lagaye. Tab secret har counter par hai, aur do counters nishaan lagana bhool sakte hain. Voucher khud kuch nahi bachata.

### Optimal

Code, worth, state aur ginti ko private rakho. `redeem` ek sawaal se shuru hota hai: voucher fresh hai? Nahi to `0` lautata hai, aur koi doosri line nahi chalti. Uske baad do hi raaste hain, sahi ya galat. `label` aur `sameCode` code chaahne ki do sachchi wajah poori karte hain: kaun sa voucher hai ye dikhana, aur judwa dhoondhna. Dono code diye bina jawab dete hain.

```text
  Voucher                       redeem, right code
  - code (hidden)              +------------------> used
  - worth, state, wrong tries  |
  ---------------------------  |
  redeem(attempt)            fresh
  state(), label()             |
  sameCode(other)              |  the third wrong code
                               +------------------> blocked
```

## Code likho

Ek `Voucher` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) for a call, c the length of a code hai aur extra space O(c) for a voucher hai.

Aam galti: `used` ko code milne ke baad hi jaanchna. Tab used voucher par galat koshishein gini jaati hain, aur teen ke baad wo `blocked` bolta hai. Labels milana doosra jaal hai: `rain42` aur `gain42` ek jaise dikhte hain.

**Secret ke baare mein jawab do, secret kabhi nahi.**
