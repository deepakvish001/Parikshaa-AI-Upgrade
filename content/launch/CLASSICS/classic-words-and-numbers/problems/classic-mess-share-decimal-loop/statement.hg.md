Hostel mess `a` rupees ko `b` accounts me barabar baantta hai. `a` ya `b` negative ho sakte hain (refund ya correction). Notice board ko `a / b` ki exact decimal value chahiye, round ki hui nahi.

**`a / b` ko string me return karo.** Agar point ke baad ke digits kabhi khatam nahi hote, to unka ek block repeat hota hai: us block ko **ek baar, brackets me** likho, aur use jitni jaldi ho sake wahin se shuru karo. Jaise `1/6` hai `0.1(6)`.

Agar division khatam ho jaata hai, to na brackets likho na faaltu zero; poore number me point nahi hota (`8/4` hai `2`). Negative value `-` se shuru hoti hai; zero `0` hai.

Function `toDecimal(a, b)` likho (Python aur C me: `to_decimal`).
