## Samasya

**Wo stretches gino jinme rainy din dry dino se zyada hain.**

```text
Input   Output
5       8
RRDRD
```

`RRDRD` ke running totals 0, 1, 2, 1, 2, 1 hain. Har jodi jisme baad wala total pehle wale se bada ho, ek wet stretch hai, aur aisi 8 jodiyan hain.

## Samasya samjho

- Stretch matlab bina gap ke lagataar din.
- `R` aur `D` barabar hon to wet nahi.
- Answer lagbhag 20 billion tak ja sakta hai, isliye 64-bit number chahiye.

> **Note:** Pehle din se pehle ka total 0 hai aur wo bhi baaki totals ki tarah gina jaata hai.

## Hal tak pahuncho

### Example 1: baarish, sookha, baarish

`RDR` ke totals 0, 1, 0, 1 hain. Din 1 ke baad ek purana total chhota hai. Din 2 ke baad total 0 hai aur koi purana total chhota nahi. Din 3 ke baad total 1 hai aur do purane totals 0 hain. Kul 1 + 0 + 2 = 3.

**Kyun ye example?** Total neeche jaakar phir upar aata hai, to chhote totals ki ginti ko sahi ghatna aur badhna padta hai.

### Brute force

Har din se shuru karke daayein chalo aur rainy minus dry rakho. 200000 dino par ye lagbhag 20 billion steps hain.

### Optimal

`R` ko +1 aur `D` ko -1 likho. Stretch wet tab hai jab end ka total start se pehle wale total se upar ho. To har din par chhote purane totals gino. Total ek upar jaaye to purani value wale totals ab chhote ho jaate hain. Ek neeche jaaye to nayi value wale totals chhote nahi rehte. Dono update ek array look-up hain.

## Code likho

Input padho, `wetStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:monsoon-stretches-wet-days-ahe-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: shuruaati total 0 bhool jaana, ya answer ko 32-bit number me rakhna.

**Balance jab ek-ek se badalta hai to dhoondhne ke bajay ginti update karo.**
