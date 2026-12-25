## Samasya

**Sabse bade gain ke liye zyada se zyada k offer din chuno, refill niyam zyada se zyada ek baar tod kar.**

```text
Input     Output
4 2       14
5 9 4 3
2 1 1 0
```

Din 1 aur 2 se 14 milte hain. Niyam ke hisaab se wo bahut paas hain, isliye ek hi chhoot unpar lagti hai.

## Samasya samjho

- `gain[i]` din `i` ke offer ki kamai hai.
- `rest[i]` agle offer ke liye agle `rest[i]` din band karta hai.
- Chhoot sirf ek padosi pair ko jodti hai, aur bina use kiye bhi reh sakti hai.

> **Note:** Agle offer ke liye sirf pichhla offer matter karta hai, isliye din ko is baat se bayan kar sakte hain ki kya allowed hai.

## Hal tak pahuncho

### Example 1: ek bada din jo phansata hai

Gains 8 10 8 1 8, rests 0 3 0 0 0 aur `k = 3` lo. Din 2 pehle lene se din 3 se 5 band ho jaate hain. Din 1, 3 aur 5 bina chhoot 24 dete hain. Chhoot ke saath din 1, 2 aur 3 se 26 milte hain: din 2 se din 3 wala pair hi toota hua hai.

**Kyun ye example?** Yahan sabse bada gain sirf chhoot ki wajah se kaam aata hai, to size dekh kar chunne par bharosa nahi kar sakte.

### Brute force

Dino ka har set try karo. Ye 2 ki power n ki tarah badhta hai, 2000 dino par bekaar.

### Optimal

(din, bache offers, chhoot bachi) ki value us din se aage ka best total maano. Din chhodo, ya offer do. Offer ke baad din `i + rest[i] + 1` par kudo, chhoot jaisi thi waisi rahe. Chhoot bachi ho to uski jagah use kharch karke din `i + 1` par ja sakte ho. Bache offers sirf ek-ek ghatte hain, isliye ek baar me ek hi layer rakho. Ye karib 800000 states hain.

## Code likho

Input padho, `bestOffers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:offer-days-with-one-waiver-run]]

Time complexity O(n · k) hai aur extra space O(n) hai.

Aam galti: Chhoot use karne ke baad bhi bachi rakhna, jisse har refill niyam muft me tootta hai.

**Ek baar wali chhoot state me ek aur haan ya na hai.**
