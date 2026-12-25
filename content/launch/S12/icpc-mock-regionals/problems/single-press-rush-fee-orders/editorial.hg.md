## Samasya

**Ek press par har deadline puri karo, time cuts sabse saste khareed kar.**

```text
Input     Output
3         5
5 6 3 2
4 8 2 5
3 9 1 1
```

Deadline kram me finish times 5, 9 aur 12 hote, deadlines 6, 8 aur 9 ke saamne. Greedy kul teen minute khareedta hai, har baar rakhe gaye orders me sabse sasta, aur 5 deta hai.

## Samasya samjho

- Kisi order ka ek minute kaatne se baad ke har order ek minute pehle aate hain.
- Ek order zyada se zyada `r_i` minute de sakta hai.
- Times tay hon to deadline kram me kaam sabse achha hai.

> **Note:** Kaam ka kram cuts par depend nahi karta, kyunki earliest deadline first kisi bhi times ke liye best hai.

## Hal tak pahuncho

### Example 1: pehle wala sasta order baad wale ko bachata hai

`(t, d, r, c)` = `(4, 5, 3, 1)` aur `(4, 6, 3, 10)` lo. Pehla 4 par khatam, time par. Doosra 8 par, do late. Doosre ko kaatna 10 per minute hai, pehle ko 1, aur fayda utna hi. To pehle se 2 minute khareedo aur 2 do.

**Kyun ye example?** Isse dikhta hai ki aksar late order par paisa nahi dena hota.

### Brute force

Har order ke liye kaate gaye minutes ki har value try karo. 30000 orders me choices itni hain ki chal hi nahi sakta.

### Optimal

Deadline se sort karo. Order `i` rakhte waqt sirf ab tak rakhe orders use jaldi khatam karwa sakte hain, aur unka har minute barabar madad karta hai. Unse khareede minute aage ki deadlines me bhi kaam aate hain. To har khareed tab tak taalo jab tak deadline majboor na kare, phir sabse sasta minute lo. Swap argument: jo plan yahan mehenga minute use karta hai, wo use saste bache minute se badal sakta hai bina deadline tode. Price aur bache minutes ka min-heap rakho.

## Code likho

Input padho, `cheapestRush` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:single-press-rush-fee-orders-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf late order ko kaatna.

**Faisla majboori tak taalo, phir sabse sasti cheez badlo.**
